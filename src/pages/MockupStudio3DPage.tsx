import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw, Upload } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { OFFICIAL_LOGO_PATH } from '../data/docmacData';

type ProductType = 'box' | 'tote' | 'cup';
type FinishType = 'gold-foil' | 'blind-deboss' | 'crimson-lacquer' | 'matte-carbon';

const PAPER_SWATCHES = [
  { id: 'do-paper', labelVi: 'Giấy Dó Kem', labelEn: 'Washi Cream', hex: '#EDE7DA', text: '#111111' },
  { id: 'carbon', labelVi: 'Đen Nhám', labelEn: 'Carbon Black', hex: '#1A1A1A', text: '#FFFFFF' },
  { id: 'lacquer', labelVi: 'Đỏ Sơn Mài', labelEn: 'Crimson Lacquer', hex: '#8F0F0F', text: '#FFFFFF' },
  { id: 'moss', labelVi: 'Xanh Rêu', labelEn: 'Muted Moss', hex: '#49584F', text: '#FFFFFF' },
  { id: 'kraft', labelVi: 'Giấy Kraft', labelEn: 'Natural Kraft', hex: '#B99C78', text: '#111111' },
];

const FINISHES: Array<{ id: FinishType; labelVi: string; labelEn: string; style: React.CSSProperties }> = [
  {
    id: 'gold-foil',
    labelVi: 'Ép kim Vàng',
    labelEn: 'Gold Foil',
    style: { filter: 'sepia(1) saturate(2.8) hue-rotate(8deg) brightness(1.08) contrast(1.15)' },
  },
  {
    id: 'blind-deboss',
    labelVi: 'Dập chìm',
    labelEn: 'Blind Deboss',
    style: { filter: 'grayscale(1) opacity(0.45) contrast(1.3)', mixBlendMode: 'multiply' },
  },
  {
    id: 'crimson-lacquer',
    labelVi: 'Sơn mài Đỏ',
    labelEn: 'Crimson Lacquer',
    style: { filter: 'sepia(1) saturate(4.5) hue-rotate(-32deg) brightness(0.82)' },
  },
  {
    id: 'matte-carbon',
    labelVi: 'Đen Nhám',
    labelEn: 'Matte Carbon',
    style: { filter: 'grayscale(1) brightness(0.18) contrast(1.6)' },
  },
];

const SAMPLE_MARKS = [
  { label: 'DOCMAC', url: OFFICIAL_LOGO_PATH },
  { label: 'Mikenco', url: '/assets/clients/mikenco.png' },
  { label: 'Nong', url: '/assets/clients/nong.png' },
  { label: 'Fenice', url: '/assets/clients/fenice.png' },
];

export function MockupStudio3DPage() {
  const { t, lang } = useStudio();
  const [product, setProduct] = useState<ProductType>('box');
  const [swatch, setSwatch] = useState(PAPER_SWATCHES[0]);
  const [finish, setFinish] = useState<FinishType>('gold-foil');
  const [logoSrc, setLogoSrc] = useState<string>(OFFICIAL_LOGO_PATH);
  const [logoScale, setLogoScale] = useState<number>(1);
  const [rot, setRot] = useState({ x: -12, y: 24 });
  const dragRef = useRef<{ active: boolean; x: number; y: number; rx: number; ry: number }>({
    active: false,
    x: 0,
    y: 0,
    rx: -12,
    ry: 24,
  });

  const activeFinish = FINISHES.find((f) => f.id === finish) || FINISHES[0];

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setLogoSrc(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = { active: true, x: e.clientX, y: e.clientY, rx: rot.x, ry: rot.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    setRot({
      x: Math.max(-45, Math.min(35, dragRef.current.rx - dy * 0.35)),
      y: Math.max(-85, Math.min(85, dragRef.current.ry + dx * 0.45)),
    });
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current.active = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const shade = (hex: string, factor: number) => {
    const n = parseInt(hex.slice(1), 16);
    const r = Math.min(255, Math.max(0, Math.round(((n >> 16) & 255) * factor)));
    const g = Math.min(255, Math.max(0, Math.round(((n >> 8) & 255) * factor)));
    const b = Math.min(255, Math.max(0, Math.round((n & 255) * factor)));
    return `rgb(${r}, ${g}, ${b})`;
  };

  const isLightLogo = swatch.id === 'carbon' || swatch.id === 'lacquer' || swatch.id === 'moss';

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#111111]/12">
        <div className="space-y-2 max-w-2xl">
          <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
            {t('Tương tác 3D Siêu nhẹ · 0 KB Thư viện Ngoài', 'Lightweight Interactive 3D · Instant Load')}
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl text-[#111111] leading-[1.08]">
            {t('Mockup Bao bì 3D Tương tác', 'Interactive 3D Packaging Studio')}
          </h1>
          <p className="text-sm text-[#444444]">
            {t(
              'Tải logo PNG/SVG của bạn lên (xử lý trực tiếp trên trình duyệt, không lưu máy chủ), xoay 3D để thử chất liệu giấy và kỹ thuật ép kim.',
              'Upload your PNG/SVG mark (stays strictly in browser memory) and drag to inspect foil finishes and paper stocks in 3D.'
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setRot({ x: -12, y: 24 })}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#111111]/20 bg-white text-xs font-mono-tech uppercase cursor-pointer hover:border-[#A00000] self-start md:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          {t('Đặt lại góc', 'Reset Angle')}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Interactive 3D Stage */}
        <div className="lg:col-span-7 bg-[#E7DFD2]/55 border border-[#111111]/12 overflow-hidden">
          <div
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className="relative h-[400px] sm:h-[480px] flex items-center justify-center select-none touch-none cursor-grab active:cursor-grabbing"
            style={{ perspective: '1100px' }}
          >
            {/* Soft Studio Ground Shadow */}
            <div
              aria-hidden="true"
              className="absolute bottom-14 w-60 h-10 rounded-full blur-xl opacity-25 pointer-events-none"
              style={{ backgroundColor: '#111111' }}
            />

            {/* 3D Rigid Gift Box */}
            {product === 'box' && (
              <div
                style={{
                  width: 220,
                  height: 220,
                  position: 'relative',
                  transformStyle: 'preserve-3d',
                  transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
                  transition: dragRef.current.active ? 'none' : 'transform 0.25s ease-out',
                }}
              >
                {/* Front */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center border border-black/10 p-6"
                  style={{
                    backgroundColor: swatch.hex,
                    transform: 'translateZ(80px)',
                    backgroundImage: 'radial-gradient(circle at 25% 20%, rgba(255,255,255,0.16), transparent 65%)',
                  }}
                >
                  <div className="w-full h-full border border-current/15 flex items-center justify-center" style={{ color: swatch.text }}>
                    <img
                      src={logoSrc}
                      alt="Preview logo"
                      draggable={false}
                      style={{
                        transform: `scale(${logoScale})`,
                        ...activeFinish.style,
                        ...(isLightLogo && finish === 'blind-deboss'
                          ? { filter: 'grayscale(1) invert(1) opacity(0.38)' }
                          : {}),
                      }}
                      className="max-w-[70%] max-h-[60%] object-contain pointer-events-none"
                    />
                  </div>
                  <span
                    className="mt-2 text-[8px] font-mono-tech uppercase tracking-[0.26em] opacity-55"
                    style={{ color: swatch.text }}
                  >
                    Crafted Edition
                  </span>
                </div>
                {/* Back */}
                <div
                  className="absolute inset-0 border border-black/10"
                  style={{ backgroundColor: shade(swatch.hex, 0.85), transform: 'rotateY(180deg) translateZ(80px)' }}
                />
                {/* Right */}
                <div
                  className="absolute top-0 bottom-0 left-1/2 border border-black/10"
                  style={{
                    width: 160,
                    marginLeft: -80,
                    backgroundColor: shade(swatch.hex, 0.82),
                    transform: 'rotateY(90deg) translateZ(110px)',
                  }}
                />
                {/* Left */}
                <div
                  className="absolute top-0 bottom-0 left-1/2 border border-black/10"
                  style={{
                    width: 160,
                    marginLeft: -80,
                    backgroundColor: shade(swatch.hex, 0.9),
                    transform: 'rotateY(-90deg) translateZ(110px)',
                  }}
                />
                {/* Top */}
                <div
                  className="absolute left-0 right-0 top-1/2 border border-black/10"
                  style={{
                    height: 160,
                    marginTop: -80,
                    backgroundColor: shade(swatch.hex, 1.07),
                    transform: 'rotateX(90deg) translateZ(110px)',
                  }}
                />
                {/* Bottom */}
                <div
                  className="absolute left-0 right-0 top-1/2 border border-black/10"
                  style={{
                    height: 160,
                    marginTop: -80,
                    backgroundColor: shade(swatch.hex, 0.72),
                    transform: 'rotateX(-90deg) translateZ(110px)',
                  }}
                />
                {/* Subtle Lid Rim */}
                <div
                  className="absolute left-0 right-0 top-[54px] h-[2px] bg-black/20 pointer-events-none"
                  style={{ transform: 'translateZ(80.6px)' }}
                />
              </div>
            )}

            {/* 3D Tote Bag */}
            {product === 'tote' && (
              <div
                style={{
                  transformStyle: 'preserve-3d',
                  transform: `rotateX(${rot.x * 0.65}deg) rotateY(${rot.y * 0.85}deg)`,
                  transition: dragRef.current.active ? 'none' : 'transform 0.25s ease-out',
                }}
                className="relative flex flex-col items-center"
              >
                {/* Straps */}
                <div className="flex gap-14 -mb-2">
                  <div
                    className="w-24 h-24 rounded-t-full border-[11px] border-b-0"
                    style={{ borderColor: shade(swatch.hex, 0.84) }}
                  />
                </div>
                {/* Bag body */}
                <div
                  className="w-[220px] h-[250px] border border-black/15 shadow-2xl flex flex-col items-center justify-center p-8 relative"
                  style={{
                    backgroundColor: swatch.hex,
                    backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.025) 0px, rgba(0,0,0,0.025) 2px, transparent 2px, transparent 4px)',
                  }}
                >
                  <img
                    src={logoSrc}
                    alt="Tote logo"
                    draggable={false}
                    style={{ transform: `scale(${logoScale})`, ...activeFinish.style }}
                    className="max-w-[78%] max-h-[55%] object-contain pointer-events-none"
                  />
                  <span
                    className="absolute bottom-5 text-[8px] font-mono-tech uppercase tracking-[0.24em] opacity-50"
                    style={{ color: swatch.text }}
                  >
                    DOCMAC Atelier Canvas
                  </span>
                </div>
              </div>
            )}

            {/* 3D Café Cup */}
            {product === 'cup' && (
              <div
                style={{
                  transformStyle: 'preserve-3d',
                  transform: `rotateX(${rot.x * 0.6}deg) rotateY(${rot.y * 0.8}deg)`,
                  transition: dragRef.current.active ? 'none' : 'transform 0.25s ease-out',
                }}
                className="relative flex flex-col items-center"
              >
                {/* Lid */}
                <div className="w-[186px] h-7 rounded-t-xl bg-[#111111] shadow-md z-10 border-b border-white/15" />
                <div className="w-[196px] h-3 rounded-sm bg-[#1f1f1f] shadow-md z-10" />
                {/* Tapered body */}
                <div
                  className="w-[172px] h-[225px] flex items-center justify-center relative shadow-2xl"
                  style={{
                    backgroundColor: swatch.hex,
                    clipPath: 'polygon(0 0, 100% 0, 88% 100%, 12% 100%)',
                    backgroundImage: 'linear-gradient(90deg, rgba(0,0,0,0.16) 0%, rgba(255,255,255,0.16) 35%, rgba(0,0,0,0.22) 100%)',
                  }}
                >
                  {/* Sleeve */}
                  <div
                    className="w-full h-24 flex items-center justify-center px-6"
                    style={{ backgroundColor: shade(swatch.hex, swatch.id === 'carbon' ? 1.55 : 0.92) }}
                  >
                    <img
                      src={logoSrc}
                      alt="Cup logo"
                      draggable={false}
                      style={{ transform: `scale(${logoScale})`, ...activeFinish.style }}
                      className="max-w-[75%] max-h-[75%] object-contain pointer-events-none"
                    />
                  </div>
                </div>
              </div>
            )}

            <span className="pointer-events-none absolute bottom-4 inset-x-0 text-center text-[11px] font-mono-tech uppercase tracking-[0.16em] text-[#444444]">
              {t('Kéo chuột hoặc vuốt để xoay 3D', 'Drag to rotate 3D preview')}
            </span>
          </div>
        </div>

        {/* Right: Controls */}
        <div className="lg:col-span-5 bg-white border border-[#111111]/12 p-6 sm:p-7 space-y-6">
          {/* Product */}
          <div className="space-y-2.5">
            <p className="text-xs font-mono-tech uppercase tracking-[0.16em] text-[#444444]">
              01. {t('Chọn mẫu bao bì', 'Packaging object')}
            </p>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'box', label: t('Hộp quà', 'Gift Box') },
                  { id: 'tote', label: t('Túi vải', 'Tote Bag') },
                  { id: 'cup', label: t('Ly Café', 'Café Cup') },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setProduct(item.id)}
                  className={`py-2.5 text-xs font-mono-tech uppercase border cursor-pointer transition-colors ${
                    product === item.id
                      ? 'bg-[#111111] text-white border-[#111111]'
                      : 'border-[#111111]/15 hover:border-[#A00000]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Paper Swatches */}
          <div className="space-y-2.5">
            <p className="text-xs font-mono-tech uppercase tracking-[0.16em] text-[#444444]">
              02. {t('Chất liệu / Màu nền', 'Stock / Material')}: <strong className="text-[#111111]">{lang === 'vi' ? swatch.labelVi : swatch.labelEn}</strong>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {PAPER_SWATCHES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={s.labelEn}
                  onClick={() => setSwatch(s)}
                  className={`w-10 h-10 border-2 cursor-pointer transition-transform ${
                    swatch.id === s.id ? 'border-[#A00000] scale-105' : 'border-black/15'
                  }`}
                  style={{ backgroundColor: s.hex }}
                />
              ))}
            </div>
          </div>

          {/* Finish */}
          <div className="space-y-2.5">
            <p className="text-xs font-mono-tech uppercase tracking-[0.16em] text-[#444444]">
              03. {t('Kỹ thuật gia công', 'Print finish')}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {FINISHES.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFinish(f.id)}
                  className={`py-2.5 px-3 text-xs font-mono-tech uppercase border cursor-pointer transition-colors ${
                    finish === f.id
                      ? 'bg-[#A00000] text-white border-[#A00000]'
                      : 'border-[#111111]/15 hover:border-[#A00000]'
                  }`}
                >
                  {lang === 'vi' ? f.labelVi : f.labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* Upload Logo */}
          <div className="space-y-2.5">
            <p className="text-xs font-mono-tech uppercase tracking-[0.16em] text-[#444444]">
              04. {t('Tải logo PNG / SVG của bạn', 'Upload your PNG / SVG mark')}
            </p>
            <label className="flex items-center justify-center gap-2 border border-dashed border-[#111111]/30 py-3 px-4 text-xs font-mono-tech uppercase cursor-pointer hover:border-[#A00000] hover:text-[#A00000] transition-colors">
              <Upload className="w-4 h-4" />
              <span>{t('Chọn file logo từ thiết bị', 'Choose logo file')}</span>
              <input type="file" accept="image/png,image/svg+xml,image/jpeg,image/webp" onChange={handleUpload} className="sr-only" />
            </label>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_MARKS.map((m) => (
                <button
                  key={m.label}
                  type="button"
                  onClick={() => setLogoSrc(m.url)}
                  className={`px-2.5 py-1 text-[11px] font-mono-tech border cursor-pointer ${
                    logoSrc === m.url ? 'border-[#A00000] text-[#A00000]' : 'border-[#111111]/15 text-[#444444]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Scale Slider */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono-tech text-[#444444]">
              <span>{t('Kích thước logo', 'Logo scale')}</span>
              <span>{Math.round(logoScale * 100)}%</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={1.4}
              step={0.05}
              value={logoScale}
              onChange={(e) => setLogoScale(Number(e.target.value))}
              className="w-full accent-[#A00000]"
            />
          </div>

          <Link
            to="/quote"
            className="block w-full text-center py-3.5 text-xs font-mono-tech uppercase tracking-[0.16em] text-white"
            style={{ backgroundColor: 'var(--docmac-crimson)' }}
          >
            {t('Báo giá sản xuất mẫu này →', 'Estimate Packaging Quote →')}
          </Link>
        </div>
      </div>
    </div>
  );
}
