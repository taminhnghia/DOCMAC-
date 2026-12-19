import 'dotenv/config';
import express from 'express';
import path from 'path';
import zlib from 'zlib';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

// Simple in-memory rate limiter for public API routes
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
function checkRateLimit(ip: string, maxRequests = 25, windowMs = 60_000): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) return false;
  entry.count += 1;
  return true;
}

const DOCMAC_SYSTEM_KNOWLEDGE = `
You are MÁC — DOCMAC Creative Assistant, the official digital concierge for ĐỘC MÁC DESIGN (DOCMAC DESIGN / Công ty TNHH Thiết kế Độc Mác).

VERIFIED STUDIO FACTS (SOURCE OF TRUTH — NEVER INVENT UNVERIFIED CLAIMS):
- Brand Name: ĐỘC MÁC DESIGN (International: DOCMAC DESIGN)
- Legal Entity: Công ty TNHH Thiết kế Độc Mác (Docmac Design Co., Ltd)
- Founded: 2017 in Vietnam
- Studio Address: 35 Lê Văn Huân, Phường Tân Bình, TP. Hồ Chí Minh, Việt Nam
- Official Email: info@thietkedocmac.com
- Official Hotline / Zalo: 0908 942 208 – 0966 667 515
- Website: https://docmac.design | Portfolio: https://www.behance.net/docmacdesign
- Core Philosophy: "Rooted in Culture. Designed for Tomorrow." ("Gốc rễ văn hóa. Sáng tạo cho tương lai.") Blending Vietnamese cultural heritage (tranh dân gian Đông Hồ, mỹ thuật bản địa, nghệ thuật vẽ tay thủ công) with Wabi-Sabi minimalism and contemporary international design.
- Core Services:
  01. Brand Strategy (Chiến lược thương hiệu)
  02. Brand Identity (Nhận diện thương hiệu)
  03. Packaging Design & Printing Solutions (Thiết kế bao bì & giải pháp in ấn)
  04. Illustration & Cultural Art (Minh họa mỹ thuật & vẽ tay thủ công)
  05. Art Direction (Định hướng mỹ thuật)
  06. Interior & Brand Space (Thiết kế kiến trúc & thi công nội thất F&B, café, bar, văn phòng, local brand)
  07. Digital Experience (Thiết kế trải nghiệm số)
- 6-Step Working Process: 01. Discover (Khám phá) -> 02. Research (Nghiên cứu) -> 03. Define (Định hướng) -> 04. Create (Sáng tạo) -> 05. Refine (Hoàn thiện) -> 06. Deliver (Bàn giao).
- Verified Notable Works: Trầu Việt, Hạt Điều Đông Hồ (Packaging & Illustration), Nong – Farm to Grill, Fenice Bar, Lagoon Bar, Xóm Cải Coffee, Miami Caffế, Mikenco, Pavet Local Fashion.
- Vietnamese Art Library Topics: Tranh Đông Hồ, Tranh Hàng Trống, Sơn mài (Son Mai), Gốm truyền thống, Hoa văn cung đình, Tranh lụa, Typography Việt Nam.

STRICT CONDUCT RULES:
1. Respond in the same language the user writes in (Vietnamese or English), with refined, warm, curatorial, studio-level tone.
2. NEVER invent pricing quotes, fixed delivery promises, unverified awards, fake revenue, or unverified client lists.
3. If asked for pricing or timeline commitment, explain that every project is scoped individually after discovery, and invite the user to submit a Creative Brief via /start-a-project or contact info@thietkedocmac.com / 0908 942 208.
4. Keep responses concise (under 180 words unless summarizing a Creative Brief), structured clearly without markdown clutter or robotic jargon.
`;

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '200kb' }));

  // Health & AI status endpoint
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      aiConfigured: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'),
      timestamp: new Date().toISOString(),
    });
  });

  // Dynamic robots.txt
  app.get('/robots.txt', (req, res) => {
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /client-portal\nSitemap: ${baseUrl}/sitemap.xml\n`
    );
  });

  // Dynamic XML Sitemap
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
    const routes = [
      '/',
      '/studio',
      '/services',
      '/works',
      '/art-library',
      '/exhibition',
      '/journal',
      '/process',
      '/experience',
      '/contact',
      '/start-a-project',
      '/quote',
      '/audit',
      '/mockup-3d',
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
      .map((route) => `  <url><loc>${baseUrl}${route}</loc><changefreq>weekly</changefreq></url>`)
      .join('\n')}\n</urlset>`;
    res.type('application/xml').send(xml);
  });

  // MÁC – DOCMAC AI Creative Concierge (Server-side Gemini API)
  app.post('/api/mac-assistant', async (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(ip)) {
      res.status(429).json({ error: 'Too many requests. Please pause briefly before asking MÁC again.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error: 'AI_NOT_CONFIGURED',
        message: 'Gemini API key is not configured on the server. Please configure GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const { message, history, lang, cmsContext } = req.body as {
      message?: string;
      history?: Array<{ role: 'user' | 'model'; text: string }>;
      lang?: 'vi' | 'en';
      cmsContext?: string;
    };

    if (!message || typeof message !== 'string' || message.trim().length === 0 || message.length > 2000) {
      res.status(400).json({ error: 'Invalid message payload.' });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const safeHistory = Array.isArray(history)
        ? history.slice(-8).map((item) => ({
            role: item.role === 'model' ? 'model' : 'user',
            parts: [{ text: String(item.text || '').slice(0, 1200) }],
          }))
        : [];

      const extraCms = typeof cmsContext === 'string' && cmsContext.trim()
        ? `\nLIVE CMS SNAPSHOT:\n${cmsContext.slice(0, 1800)}`
        : '';

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: [
          ...safeHistory,
          { role: 'user', parts: [{ text: message.trim() }] },
        ],
        config: {
          systemInstruction: `${DOCMAC_SYSTEM_KNOWLEDGE}${extraCms}\nPreferred interface language: ${lang === 'en' ? 'English' : 'Vietnamese'}.`,
        },
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({ error: 'Empty response from Gemini API.' });
        return;
      }

      res.json({ reply: replyText });
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Unexpected Gemini API error';
      console.error('[MAC Assistant Error]:', errorMsg);
      res.status(500).json({ error: errorMsg });
    }
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const compressibleRe = /\.(?:js|mjs|css|html|json|svg|xml|txt)$/i;

    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      const acceptEncoding = String(req.headers['accept-encoding'] || '');
      if (!acceptEncoding.includes('gzip') || !compressibleRe.test(req.path)) {
        next();
        return;
      }
      const safeRel = path.normalize(req.path).replace(/^(\.\.(\/|\\|$))+/, '');
      const fullPath = path.join(distDir, safeRel);
      if (!fullPath.startsWith(distDir) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
        next();
        return;
      }
      const ext = path.extname(fullPath).toLowerCase();
      const mimeMap: Record<string, string> = {
        '.js': 'application/javascript; charset=utf-8',
        '.mjs': 'application/javascript; charset=utf-8',
        '.css': 'text/css; charset=utf-8',
        '.html': 'text/html; charset=utf-8',
        '.json': 'application/json; charset=utf-8',
        '.svg': 'image/svg+xml',
        '.xml': 'application/xml; charset=utf-8',
        '.txt': 'text/plain; charset=utf-8',
      };
      res.setHeader('Content-Type', mimeMap[ext] || 'application/octet-stream');
      res.setHeader('Content-Encoding', 'gzip');
      res.setHeader('Vary', 'Accept-Encoding');
      if (/\/assets\/[^/]+\.(?:js|css)$/i.test(req.path)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      } else if (ext === '.html') {
        res.setHeader('Cache-Control', 'no-cache');
      } else {
        res.setHeader('Cache-Control', 'public, max-age=604800');
      }
      fs.createReadStream(fullPath).pipe(zlib.createGzip({ level: 6 })).pipe(res);
    });

    app.use(
      express.static(distDir, {
        maxAge: '7d',
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          } else if (filePath.includes(`${path.sep}assets${path.sep}`) && /\.(?:js|css)$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
        },
      })
    );
    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DOCMAC Digital Studio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
