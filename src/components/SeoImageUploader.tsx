import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Image as ImageIcon,
  Info,
  Link2,
  Upload,
  AlertCircle,
} from 'lucide-react';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, storage, handleFirestoreError, OperationType } from '../lib/firebase';
import { useStudio } from '../context/StudioContext';
import { MediaAssetItem } from '../data/docmacData';

interface SeoImageUploaderProps {
  defaultCategory?: 'portfolio' | 'client-logo' | 'journal' | 'art-library';
  compact?: boolean;
  onAssetReady?: (asset: MediaAssetItem) => void;
  showGuide?: boolean;
}

function toSeoSlug(raw: string): string {
  return raw
    .replace(/\.[^/.]+$/, '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function formatRatio(w: number, h: number): string {
  if (!w || !h) return '—';
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const d = gcd(w, h);
  const rw = Math.round(w / d);
  const rh = Math.round(h / d);
  if (rw > 30 || rh > 30) {
    return `${(w / h).toFixed(2)}:1`;
  }
  return `${rw}:${rh}`;
}

export function SeoImageUploader({
  defaultCategory = 'portfolio',
  compact = false,
  onAssetReady,
  showGuide = true,
}: SeoImageUploaderProps) {
  const { t } = useStudio();
  const inputRef = useRef<HTMLInputElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [optimizedBlob, setOptimizedBlob] = useState<Blob | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [manualUrl, setManualUrl] = useState<string>('');

  const [category, setCategory] = useState<'portfolio' | 'client-logo' | 'journal' | 'art-library'>(
    defaultCategory
  );
  const [maxWidth, setMaxWidth] = useState<number>(defaultCategory === 'client-logo' ? 600 : 1600);
  const [quality, setQuality] = useState<number>(0.84);

  const [slug, setSlug] = useState('');
  const [altVi, setAltVi] = useState('');
  const [altEn, setAltEn] = useState('');
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');

  const [dims, setDims] = useState({ width: 0, height: 0 });
  const [origSizeKb, setOrigSizeKb] = useState(0);
  const [optSizeKb, setOptSizeKb] = useState(0);
  const [format, setFormat] = useState('webp');

  const [processing, setProcessing] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const optimizeFile = useCallback(
    async (file: File, targetMaxWidth: number, targetQuality: number) => {
      setProcessing(true);
      setFeedback(null);
      try {
        setOrigSizeKb(Math.max(1, Math.round(file.size / 1024)));

        // Keep SVG intact as vector
        if (file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg')) {
          const url = URL.createObjectURL(file);
          setPreviewUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return url;
          });
          setOptimizedBlob(file);
          setFormat('svg');
          setOptSizeKb(Math.max(1, Math.round(file.size / 1024)));
          setDims({ width: 512, height: 512 });
          return;
        }

        const bitmap = await createImageBitmap(file);
        const scale = bitmap.width > targetMaxWidth ? targetMaxWidth / bitmap.width : 1;
        const w = Math.max(1, Math.round(bitmap.width * scale));
        const h = Math.max(1, Math.round(bitmap.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas unavailable');

        ctx.drawImage(bitmap, 0, 0, w, h);
        bitmap.close();

        const encodedBlob = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob(
            (b) => {
              if (b) return resolve(b);
              canvas.toBlob(
                (jb) => (jb ? resolve(jb) : reject(new Error('Không thể nén ảnh'))),
                'image/jpeg',
                targetQuality
              );
            },
            'image/webp',
            targetQuality
          );
        });

        const url = URL.createObjectURL(encodedBlob);
        setPreviewUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return url;
        });
        setOptimizedBlob(encodedBlob);
        setFormat(encodedBlob.type.includes('webp') ? 'webp' : 'jpg');
        setOptSizeKb(Math.max(1, Math.round(encodedBlob.size / 1024)));
        setDims({ width: w, height: h });
      } catch (err) {
        setFeedback({
          type: 'err',
          msg: err instanceof Error ? err.message : t('Không đọc được tệp ảnh.', 'Could not process image file.'),
        });
      } finally {
        setProcessing(false);
      }
    },
    [t]
  );

  const handleSelectedFile = useCallback(
    async (file: File) => {
      if (!file.type.startsWith('image/')) {
        setFeedback({
          type: 'err',
          msg: t('Vui lòng chọn tệp hình ảnh (WebP, PNG, JPG, SVG).', 'Please select an image file (WebP, PNG, JPG, SVG).'),
        });
        return;
      }
      setSourceFile(file);
      const suggestedSlug = toSeoSlug(file.name) || `docmac-${Date.now()}`;
      setSlug(suggestedSlug);
      const cleanReadable = file.name
        .replace(/\.[^/.]+$/, '')
        .replace(/[-_]+/g, ' ')
        .trim();
      if (!altVi) {
        setAltVi(`${cleanReadable} — Độc Mác Design`);
      }
      if (!title) {
        setTitle(cleanReadable);
      }
      await optimizeFile(file, maxWidth, quality);
    },
    [altVi, title, maxWidth, quality, optimizeFile, t]
  );

  // Re-compress when user adjusts maxWidth or quality after picking a file
  useEffect(() => {
    if (sourceFile && sourceFile.type !== 'image/svg+xml') {
      const timer = window.setTimeout(() => {
        optimizeFile(sourceFile, maxWidth, quality);
      }, 220);
      return () => window.clearTimeout(timer);
    }
  }, [maxWidth, quality, sourceFile, optimizeFile]);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleSelectedFile(file);
    }
  };

  const finalFilename = `${toSeoSlug(slug || 'docmac-image') || 'docmac-image'}.${format}`;
  const savingsPercent =
    origSizeKb > 0 && optSizeKb > 0 ? Math.max(0, Math.round((1 - optSizeKb / origSizeKb) * 100)) : 0;

  const seoChecks = useMemo(() => {
    const clean = toSeoSlug(slug);
    const slugValid = clean.length >= 3 && /^[a-z0-9-]+$/.test(clean);
    const altLen = altVi.trim().length;
    const altValid = altLen >= 10 && altLen <= 140;
    const sizeLimit = category === 'client-logo' ? 150 : 350;
    const sizeValid = optSizeKb > 0 && optSizeKb <= sizeLimit;
    const dimValid =
      category === 'client-logo' ? dims.width >= 120 : dims.width >= 800;
    const formatValid = format === 'webp' || format === 'svg';

    const items = [
      { label: t('Tên file chuẩn SEO (không dấu, gạch ngang)', 'SEO filename (lowercase hyphenated)'), ok: slugValid },
      { label: t(`Alt text tiếng Việt 10–140 ký tự (${altLen})`, `Alt text length 10–140 chars (${altLen})`), ok: altValid },
      { label: t(`Dung lượng nén tối ưu (≤ ${sizeLimit} KB)`, `Compressed size (≤ ${sizeLimit} KB)`), ok: sizeValid },
      { label: t('Độ phân giải phù hợp hiển thị', 'Optimal resolution for display'), ok: dimValid },
      { label: t('Định dạng tối ưu WebP / SVG', 'Modern format WebP / SVG'), ok: formatValid },
    ];
    const score = Math.round((items.filter((i) => i.ok).length / items.length) * 100);
    return { items, score };
  }, [slug, altVi, optSizeKb, dims.width, format, category, t]);

  const handleDownloadOptimized = () => {
    if (!optimizedBlob) return;
    const url = URL.createObjectURL(optimizedBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = finalFilename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const persistMetadata = async (finalUrl: string): Promise<MediaAssetItem> => {
    const cleanSlug = toSeoSlug(slug || 'docmac-asset') || `docmac-${Date.now()}`;
    const asset: MediaAssetItem = {
      id: cleanSlug,
      slug: cleanSlug,
      filename: finalFilename,
      url: finalUrl.slice(0, 500),
      altVi: (altVi.trim() || title.trim() || cleanSlug).slice(0, 200),
      altEn: altEn.trim().slice(0, 200),
      title: (title.trim() || altVi.trim() || cleanSlug).slice(0, 160),
      caption: caption.trim().slice(0, 300),
      width: dims.width || 0,
      height: dims.height || 0,
      sizeKb: optSizeKb || 0,
      format: format.slice(0, 32),
      category,
    };
    try {
      await setDoc(doc(db, 'mediaLibrary', cleanSlug), {
        slug: asset.slug,
        filename: asset.filename,
        url: asset.url,
        altVi: asset.altVi,
        altEn: asset.altEn,
        title: asset.title,
        caption: asset.caption,
        width: asset.width,
        height: asset.height,
        sizeKb: asset.sizeKb,
        format: asset.format,
        category: asset.category,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `mediaLibrary/${cleanSlug}`);
    }
    return asset;
  };

  const handleUploadToStorage = async () => {
    if (!optimizedBlob) return;
    setUploading(true);
    setFeedback(null);
    try {
      const storageRef = ref(storage, `docmac/${category}/${finalFilename}`);
      const uploadPromise = uploadBytes(storageRef, optimizedBlob, {
        contentType: optimizedBlob.type || (format === 'svg' ? 'image/svg+xml' : 'image/webp'),
        cacheControl: 'public,max-age=31536000,immutable',
        customMetadata: {
          altVi: altVi.slice(0, 200),
          title: title.slice(0, 160),
        },
      });
      const timeoutPromise = new Promise<never>((_, reject) =>
        window.setTimeout(
          () =>
            reject(
              new Error(
                t(
                  'Firebase Storage chưa phản hồi. Hãy kiểm tra quyền Storage Rules trong Firebase Console, hoặc tải file .webp về và dán URL.',
                  'Firebase Storage timed out. Please verify Storage Rules in Firebase Console, or download the optimized .webp file and paste a hosted URL.'
                )
              )
            ),
          15000
        )
      );
      await Promise.race([uploadPromise, timeoutPromise]);
      const downloadUrl = await getDownloadURL(storageRef);
      const asset = await persistMetadata(downloadUrl);
      setManualUrl(downloadUrl);
      onAssetReady?.(asset);
      setFeedback({
        type: 'ok',
        msg: t(
          `Đã tải lên Firebase Storage & lưu metadata SEO (${finalFilename}).`,
          `Uploaded to Firebase Storage & saved SEO metadata (${finalFilename}).`
        ),
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setFeedback({
        type: 'err',
        msg: msg.includes('storage/unauthorized')
          ? t(
              'Chưa có quyền ghi Firebase Storage (storage/unauthorized). Bạn có thể bật Storage Rules trong Firebase Console hoặc tải file .webp đã nén bên dưới rồi dán link ảnh HTTPS.',
              'Firebase Storage write denied (storage/unauthorized). Enable Storage Rules in Firebase Console or download the optimized .webp and paste an HTTPS URL.'
            )
          : msg,
      });
    } finally {
      setUploading(false);
    }
  };

  const handleSaveByUrl = async () => {
    const cleanUrl = manualUrl.trim();
    if (!cleanUrl || (!/^https?:\/\//i.test(cleanUrl) && !cleanUrl.startsWith('/'))) {
      setFeedback({
        type: 'err',
        msg: t(
          'Vui lòng nhập đường dẫn ảnh hợp lệ (bắt đầu bằng https:// hoặc /).',
          'Please enter a valid image URL (starting with https:// or /).'
        ),
      });
      return;
    }
    setUploading(true);
    setFeedback(null);
    try {
      const asset = await persistMetadata(cleanUrl);
      onAssetReady?.(asset);
      setFeedback({
        type: 'ok',
        msg: t(
          'Đã lưu đường dẫn & thông tin SEO vào Media Library.',
          'Saved image URL & SEO metadata to Media Library.'
        ),
      });
    } catch (err) {
      setFeedback({
        type: 'err',
        msg: err instanceof Error ? err.message : t('Không thể lưu metadata.', 'Failed to save metadata.'),
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={`space-y-6 ${compact ? '' : 'bg-white border border-[#111111]/12 p-6 sm:p-8'}`}>
      {!compact && (
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#111111]/10">
          <div>
            <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
              SEO Media Pipeline
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#111111] mt-1">
              {t('Tải Ảnh Kéo Thả & Tối Ưu Chuẩn SEO', 'Drag-and-Drop SEO Image Uploader')}
            </h2>
          </div>
          {sourceFile && (
            <span className="text-xs font-mono-tech text-[#596B60]">
              SEO Score: {seoChecks.score}/100
            </span>
          )}
        </div>
      )}

      {/* Drag & Drop Zone */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click();
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed p-6 sm:p-8 text-center transition-colors cursor-pointer ${
          isDragging
            ? 'border-[#A00000] bg-[#A00000]/5'
            : 'border-[#111111]/20 bg-[#F5F2EB]/60 hover:border-[#A00000]'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/svg+xml"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleSelectedFile(f);
          }}
          className="hidden"
        />

        {previewUrl ? (
          <div className="flex flex-col sm:flex-row items-center gap-5 text-left">
            <img
              src={previewUrl}
              alt={altVi || 'Preview'}
              className="w-28 h-24 object-contain bg-white border border-[#111111]/12 shrink-0"
            />
            <div className="space-y-1 min-w-0">
              <p className="font-mono-tech text-xs text-[#111111] truncate">{finalFilename}</p>
              <p className="text-xs text-[#444444]">
                {dims.width} × {dims.height}px · {formatRatio(dims.width, dims.height)} ·{' '}
                {origSizeKb}KB → <strong className="text-[#596B60]">{optSizeKb}KB</strong>
                {savingsPercent > 0 ? ` (-${savingsPercent}%)` : ''}
              </p>
              <p className="text-[11px] font-mono-tech text-[#A00000]">
                {processing
                  ? t('Đang nén WebP...', 'Optimizing WebP...')
                  : t('Kéo ảnh khác vào đây hoặc bấm để thay thế', 'Drop another image or click to replace')}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-2 py-2">
            <Upload className="w-6 h-6 mx-auto text-[#A00000]" />
            <p className="text-sm font-medium text-[#111111]">
              {t(
                'Kéo & thả hình ảnh vào đây, hoặc bấm để chọn từ máy tính',
                'Drag & drop an image here, or click to browse'
              )}
            </p>
            <p className="text-xs text-[#444444]">
              {t(
                'Tự động đổi tên chuẩn SEO, nén WebP giảm dung lượng & kiểm tra Alt Text',
                'Auto SEO slug rename, WebP compression, dimensions & alt-text audit'
              )}
            </p>
          </div>
        )}
      </div>

      {/* Controls & SEO Fields */}
      <div className={`grid grid-cols-1 ${compact ? '' : 'lg:grid-cols-12'} gap-6`}>
        <div className={`${compact ? '' : 'lg:col-span-7'} space-y-3.5`}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-mono-tech uppercase text-[#444444] mb-1">
                {t('Nhóm ảnh', 'Asset Group')}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as typeof category)}
                className="w-full border border-[#111111]/18 px-3 py-2 text-xs bg-white"
              >
                <option value="portfolio">Portfolio</option>
                <option value="client-logo">Client Logo</option>
                <option value="journal">Journal</option>
                <option value="art-library">Art Library</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-mono-tech uppercase text-[#444444] mb-1">
                {t('Chiều rộng tối đa', 'Max Width')}
              </label>
              <select
                value={maxWidth}
                onChange={(e) => setMaxWidth(Number(e.target.value))}
                className="w-full border border-[#111111]/18 px-3 py-2 text-xs bg-white font-mono-tech"
              >
                <option value={600}>600px (Logo)</option>
                <option value={1200}>1200px (Card / Blog)</option>
                <option value={1600}>1600px (Portfolio)</option>
                <option value={1920}>1920px (Hero)</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-mono-tech uppercase text-[#444444] mb-1">
                {t(`Chất lượng: ${Math.round(quality * 100)}%`, `Quality: ${Math.round(quality * 100)}%`)}
              </label>
              <input
                type="range"
                min={0.65}
                max={0.95}
                step={0.01}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full accent-[#A00000] mt-2"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono-tech uppercase text-[#444444] mb-1">
              {t('Tên file chuẩn SEO (Slug)', 'SEO Filename Slug')}
            </label>
            <div className="flex items-center border border-[#111111]/18 bg-white">
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="bao-bi-hat-dieu-dong-ho"
                className="w-full px-3 py-2 text-xs font-mono-tech focus:outline-none"
              />
              <span className="px-3 py-2 text-xs font-mono-tech text-[#444444] border-l border-[#111111]/10 bg-[#F5F2EB]">
                .{format}
              </span>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono-tech uppercase text-[#444444] mb-1">
              {t('Thẻ Alt Tiếng Việt (quan trọng cho SEO Google Hình ảnh)', 'Alt Text (Vietnamese)')}
            </label>
            <input
              type="text"
              value={altVi}
              onChange={(e) => setAltVi(e.target.value)}
              placeholder={t(
                'VD: Thiết kế bao bì hạt điều cảm hứng tranh Đông Hồ — Độc Mác Design',
                'e.g. Dong Ho folk-inspired cashew packaging by DOCMAC Design'
              )}
              className="w-full border border-[#111111]/18 px-3 py-2 text-sm bg-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-mono-tech uppercase text-[#444444] mb-1">
                Alt Text (EN)
              </label>
              <input
                type="text"
                value={altEn}
                onChange={(e) => setAltEn(e.target.value)}
                placeholder="English image description..."
                className="w-full border border-[#111111]/18 px-3 py-2 text-xs bg-white"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono-tech uppercase text-[#444444] mb-1">
                Image Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t('Tiêu đề hiển thị khi rê chuột', 'Hover title attribute')}
                className="w-full border border-[#111111]/18 px-3 py-2 text-xs bg-white"
              />
            </div>
          </div>

          {!compact && (
            <div>
              <label className="block text-[11px] font-mono-tech uppercase text-[#444444] mb-1">
                {t('Chú thích (Caption)', 'Editorial Caption')}
              </label>
              <input
                type="text"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder={t('VD: Fig. 01 — Bao bì giấy mỹ thuật ép kim đỏ son.', 'e.g. Fig. 01 — Blind-debossed cotton paper study.')}
                className="w-full border border-[#111111]/18 px-3 py-2 text-xs bg-white"
              />
            </div>
          )}

          {/* Direct URL Fallback / Sync */}
          <div>
            <label className="block text-[11px] font-mono-tech uppercase text-[#444444] mb-1">
              {t('Hoặc dán URL ảnh HTTPS đã lưu sẵn', 'Or paste a hosted HTTPS / public image URL')}
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={manualUrl}
                onChange={(e) => setManualUrl(e.target.value)}
                placeholder="https://... hoặc /src/assets/images/..."
                className="flex-1 border border-[#111111]/18 px-3 py-2 text-xs font-mono-tech bg-white"
              />
              <button
                type="button"
                onClick={handleSaveByUrl}
                disabled={uploading || !manualUrl.trim()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#111111]/20 bg-white text-xs font-mono-tech uppercase hover:border-[#A00000] disabled:opacity-40 cursor-pointer"
              >
                <Link2 className="w-3.5 h-3.5" />
                {t('Áp dụng', 'Apply')}
              </button>
            </div>
          </div>

          {/* Primary Buttons */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              type="button"
              onClick={handleUploadToStorage}
              disabled={!optimizedBlob || uploading || processing}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono-tech uppercase text-white disabled:opacity-40 cursor-pointer"
              style={{ backgroundColor: 'var(--docmac-crimson)' }}
            >
              <Upload className="w-3.5 h-3.5" />
              {uploading ? t('Đang tải lên...', 'Uploading...') : t('Upload lên Firebase Storage', 'Upload to Storage')}
            </button>
            <button
              type="button"
              onClick={handleDownloadOptimized}
              disabled={!optimizedBlob}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#111111]/25 bg-white text-xs font-mono-tech uppercase text-[#111111] hover:border-[#111111] disabled:opacity-40 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              {t(`Tải file ${finalFilename}`, `Download .${format}`)}
            </button>
          </div>

          {feedback && (
            <div
              className={`flex items-start gap-2 px-3.5 py-2.5 text-xs border ${
                feedback.type === 'ok'
                  ? 'bg-[#596B60]/10 border-[#596B60]/30 text-[#111111]'
                  : 'bg-[#A00000]/8 border-[#A00000]/30 text-[#A00000]'
              }`}
            >
              {feedback.type === 'ok' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 text-[#596B60] mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <span>{feedback.msg}</span>
            </div>
          )}
        </div>

        {/* Right SEO Audit + Google Preview */}
        {!compact && (
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[#F5F2EB] border border-[#111111]/12 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-mono-tech uppercase tracking-[0.16em] text-[#111111]">
                  {t('Kiểm tra Chuẩn SEO', 'SEO Readiness Checklist')}
                </p>
                <span className="font-mono-tech text-xs font-semibold text-[#A00000]">
                  {seoChecks.score}%
                </span>
              </div>
              <ul className="space-y-2 text-xs">
                {seoChecks.items.map((item) => (
                  <li key={item.label} className="flex items-center gap-2">
                    <span
                      className={`w-2 h-2 shrink-0 ${
                        item.ok ? 'bg-[#596B60]' : 'bg-[#111111]/20'
                      }`}
                    />
                    <span className={item.ok ? 'text-[#111111]' : 'text-[#444444]'}>
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#111111]/12 p-5 space-y-3 bg-white">
              <p className="text-[11px] font-mono-tech uppercase tracking-[0.16em] text-[#444444]">
                {t('Mô phỏng Google Image Snippet', 'Google Image Preview')}
              </p>
              <div className="flex items-start gap-3">
                <div className="w-16 h-16 bg-[#E7DFD2] shrink-0 overflow-hidden flex items-center justify-center">
                  {previewUrl || manualUrl ? (
                    <img
                      src={previewUrl || manualUrl}
                      alt={altVi}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ImageIcon className="w-5 h-5 text-[#444444]/60" />
                  )}
                </div>
                <div className="min-w-0 space-y-0.5">
                  <p className="text-[11px] font-mono-tech text-[#596B60] truncate">
                    docmac.design/media/{finalFilename}
                  </p>
                  <p className="text-sm font-medium text-[#111111] truncate">
                    {title || t('Tiêu đề hình ảnh dự án', 'Project Image Title')}
                  </p>
                  <p className="text-xs text-[#444444] line-clamp-2">
                    {altVi || t('Nhập thẻ Alt mô tả rõ chủ thể, phong cách và thương hiệu Độc Mác.', 'Add descriptive alt text for search engines.')}
                  </p>
                </div>
              </div>
            </div>

            {showGuide && (
              <div className="border border-[#111111]/12 p-5 space-y-2.5 bg-[#F5F2EB]/60 text-xs text-[#444444] leading-relaxed">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#111111] flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-[#A00000]" />
                  {t('Quy trình up hình chuẩn SEO', 'SEO Upload Checklist')}
                </p>
                <ol className="list-decimal list-inside space-y-1">
                  <li>{t('Ảnh dự án nên tỷ lệ 4:3 hoặc 16:10, rộng 1200–1600px, dung lượng dưới 300KB.', 'Portfolio visuals: 4:3 or 16:10, 1200–1600px wide, under 300KB.')}</li>
                  <li>{t('Logo khách hàng ưu tiên SVG hoặc PNG nền trong suốt, rộng 300–600px.', 'Client logos: transparent SVG or PNG, 300–600px wide.')}</li>
                  <li>{t('Đặt tên file không dấu, gạch ngang, có từ khóa (vd: thiet-ke-bao-bi-trau-viet.webp).', 'Use lowercase hyphenated keyword filenames.')}</li>
                  <li>{t('Viết Alt Text mô tả nội dung thật trong ảnh, ngắn gọn dưới 125 ký tự.', 'Write natural Alt text under 125 characters.')}</li>
                </ol>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
