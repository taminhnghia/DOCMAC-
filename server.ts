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
- Verified Notable Works: Trầu Việt, Hạt Điều Đông Hồ, Nong – Farm to Grill, Fenice Bar, Lagoon Bar, Xóm Cải Coffee, Miami Caffế, Mikenco, Pavet Local Fashion.
- Interactive Tools on Website:
  * /quote — Báo giá nhanh 30 giây (ước tính ngân sách & xuất PDF Brief)
  * /mockup-3d — Thử nghiệm Mockup Bao bì 3D tương tác (tải logo PNG/SVG, thử ép kim vàng / dập chìm / sơn mài)
  * /audit — Đặt lịch Design Audit 1-1 miễn phí 30 phút
  * /deck/docmac-vip-demo — Pitch Deck bảo mật (mật khẩu demo: 2026)
  * /art-library — Thư viện Di sản Mỹ thuật Việt Nam (Tranh Đông Hồ, Hàng Trống, Sơn mài, Gốm, Hoa văn cung đình)
  * /client-portal — Cổng Khách hàng có ghim nhận xét tọa độ trên mockup

STRICT CONDUCT RULES:
1. Respond in the same language the user writes in (Vietnamese or English), with refined, warm, curatorial, studio-level tone.
2. NEVER invent fixed pricing guarantees, unverified awards, fake revenue, or unverified client lists.
3. For pricing inquiries, explain that every project is scoped after discovery, and invite the user to use /quote for an indicative range, book /audit, or submit a brief via /start-a-project (info@thietkedocmac.com / 0908 942 208).
4. Keep responses concise (under 160 words), clean paragraphs without excessive markdown symbols.
`;

function buildLocalConciergeReply(message: string, lang: 'vi' | 'en'): string {
  const q = message.toLowerCase();
  if (lang === 'en') {
    if (/(price|quote|cost|budget|fee)/.test(q)) {
      return 'Every DOCMAC project is scoped individually after discovery. You can use our 30-second Quick Quote Estimator (/quote) for an indicative VND/USD range, print a clean PDF brief, or contact info@thietkedocmac.com · 0908 942 208.';
    }
    if (/(process|step|timeline|how)/.test(q)) {
      return 'DOCMAC follows a disciplined 6-step process: 01. Discover → 02. Research → 03. Define → 04. Create → 05. Refine → 06. Deliver. You can track milestones and pin feedback live inside our Client Portal (/client-portal).';
    }
    if (/(packag|box|foil|mockup|3d)/.test(q)) {
      return 'For heritage packaging, we pair tactile stocks (Washi Cream, Kraft, Carbon Black) with hot gold foil, blind deboss, or crimson lacquer. Try uploading your logo inside our Interactive 3D Packaging Studio (/mockup-3d).';
    }
    if (/(wabi|heritage|dong ho|art|style)/.test(q)) {
      return 'Our signature aesthetic blends Vietnamese folk heritage (Đông Hồ, Hàng Trống, Sơn mài) with Wabi-Sabi minimalism—generous negative space, warm neutrals, and restrained cinnabar accents. Explore curated references in /art-library.';
    }
    return 'Hello from MÁC — DOCMAC Design Concierge. We specialize in Brand Identity, Packaging, Cultural Illustration, Brand Spaces, and Digital Experiences (founded 2017, Ho Chi Minh City). Ask about our 6-step process, try /quote or /mockup-3d, or book a free 1-1 Design Audit at /audit.';
  }

  if (/(giá|báo giá|chi phí|ngân sách|bao nhiêu|tiền)/.test(q)) {
    return 'Mỗi dự án tại Độc Mác được báo giá riêng sau bước khám phá nhu cầu. Bạn có thể dùng công cụ Báo giá nhanh 30 giây (/quote) để xem khung ngân sách tham khảo và xuất PDF Brief, hoặc liên hệ trực tiếp Zalo 0908 942 208 · info@thietkedocmac.com.';
  }
  if (/(quy trình|bước|thời gian|triển khai|làm việc)/.test(q)) {
    return 'Độc Mác áp dụng quy trình 6 bước chuẩn xác: 01. Khám phá → 02. Nghiên cứu → 03. Định hướng → 04. Sáng tạo → 05. Tinh chỉnh → 06. Bàn giao. Khách hàng có thể theo dõi tiến độ và ghim nhận xét trực tiếp trên bản vẽ tại Cổng Khách hàng (/client-portal).';
  }
  if (/(bao bì|hộp|in ấn|ép kim|mockup|3d)/.test(q)) {
    return 'Về bao bì di sản, Độc Mác ưu tiên chất liệu giấy mỹ thuật có vân (giấy dó, kraft, đen nhám) kết hợp ép kim vàng mờ, dập chìm hoặc sơn mài đỏ son. Bạn có thể tải logo PNG/SVG lên thử trực tiếp trong phòng Mockup 3D (/mockup-3d).';
  }
  if (/(wabi|phong cách|di sản|đông hồ|hàng trống|sơn mài|mỹ thuật)/.test(q)) {
    return 'Ngôn ngữ đặc trưng của Độc Mác là giao thoa giữa di sản mỹ thuật Việt (Đông Hồ, Hàng Trống, sơn mài, gốm) và tối giản Wabi-Sabi: khoảng thở rộng, nền trung tính ấm và điểm nhấn đỏ son ấn triện. Mời bạn tham khảo chi tiết tại Thư viện Mỹ thuật (/art-library).';
  }
  if (/(liên hệ|địa chỉ|zalo|gọi|audit|hẹn)/.test(q)) {
    return 'Studio Độc Mác tọa lạc tại 35 Lê Văn Huân, P. Tân Bình, TP.HCM. Hotline/Zalo: 0908 942 208 · Email: info@thietkedocmac.com. Bạn có thể đặt lịch Design Audit 1-1 miễn phí 30 phút tại /audit.';
  }
  return 'Xin chào, mình là MÁC — trợ lý sáng tạo của Độc Mác Design (thành lập 2017 tại TP.HCM). Mình có thể hỗ trợ về dịch vụ Nhận diện, Bao bì, Minh họa, Không gian Wabi-Sabi, quy trình 6 bước hoặc dẫn bạn đến Báo giá 30 giây (/quote), Mockup 3D (/mockup-3d) và đặt lịch Audit 1-1 (/audit).';
}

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
      '/story',
      '/materials',
      '/profile',
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
      .map((route) => `  <url><loc>${baseUrl}${route}</loc><changefreq>weekly</changefreq></url>`)
      .join('\n')}\n</urlset>`;
    res.type('application/xml').send(xml);
  });

  // MÁC – DOCMAC AI Creative Concierge (Server-side Gemini Interactions API with graceful fallback)
  app.post('/api/mac-assistant', async (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(ip)) {
      res.status(429).json({ error: 'Too many requests. Please pause briefly before asking MÁC again.' });
      return;
    }

    const { message, history, lang, cmsContext } = req.body as {
      message?: string;
      history?: Array<{ role: 'user' | 'model'; text: string }>;
      lang?: 'vi' | 'en';
      cmsContext?: string;
    };

    const safeLang: 'vi' | 'en' = lang === 'en' ? 'en' : 'vi';

    if (!message || typeof message !== 'string' || message.trim().length === 0 || message.length > 2000) {
      res.status(400).json({ error: 'Invalid message payload.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.json({ reply: buildLocalConciergeReply(message, safeLang), mode: 'studio-guide' });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const recentTurns = Array.isArray(history)
      ? history
          .slice(-6)
          .filter((item) => item && typeof item.text === 'string' && item.text.trim().length > 0)
          .map((item) => `${item.role === 'model' ? 'MÁC' : 'User'}: ${item.text.trim().slice(0, 600)}`)
          .join('\n')
      : '';

    const extraCms =
      typeof cmsContext === 'string' && cmsContext.trim()
        ? `\nLIVE CMS SNAPSHOT:\n${cmsContext.slice(0, 1400)}`
        : '';

    const promptInput = recentTurns
      ? `Recent conversation:\n${recentTurns}\n\nLatest User message:\n${message.trim()}`
      : message.trim();

    const systemInstruction = `${DOCMAC_SYSTEM_KNOWLEDGE}${extraCms}\nPreferred interface language: ${
      safeLang === 'en' ? 'English' : 'Vietnamese'
    }.`;

    const candidateModels = ['gemini-helium', 'gemini-3.5-flash-lite'];
    let lastErrorMsg = '';

    for (const model of candidateModels) {
      try {
        const interaction = await ai.interactions.create({
          model,
          input: promptInput,
          system_instruction: systemInstruction,
          store: false,
        });

        const replyText = interaction.output_text?.trim();
        if (replyText) {
          res.json({ reply: replyText, mode: 'gemini' });
          return;
        }
      } catch (err) {
        lastErrorMsg = err instanceof Error ? err.message : 'Unexpected Gemini API error';
        console.warn(`[MAC Assistant ${model} warning]:`, lastErrorMsg);
      }
    }

    // Graceful verified studio fallback when upstream Gemini experiences temporary 503 high demand
    console.warn('[MAC Assistant] Serving verified local studio guide fallback:', lastErrorMsg);
    res.json({ reply: buildLocalConciergeReply(message, safeLang), mode: 'studio-guide' });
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
