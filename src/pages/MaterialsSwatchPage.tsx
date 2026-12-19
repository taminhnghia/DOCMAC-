import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { OFFICIAL_LOGO_PATH } from '../data/docmacData';

interface PaperStock {
  id: string;
  nameVi: string;
  nameEn: string;
  gsm: string;
  origin: string;
  bg: string;
  texture: string;
  text: string;
  notesVi: string;
  notesEn: string;
}

interface PrintFinish {
  id: string;
  nameVi: string;
  nameEn: string;
  code: string;
  gradient: string;
  filter: string;
  descVi: string;
  descEn: string;
}

const PAPER_STOCKS: PaperStock[] = [
  {
    id: 'do-diep',
    nameVi: 'Giấy Dó Điệp Thủ Công',
    nameEn: 'Handmade Do Scallop Paper',
    gsm: '180 gsm',
    origin: 'Bắc Ninh, Việt Nam',
    bg: '#EFE9DC',
    texture: 'radial-gradient(rgba(180,155,112,0.22) 1px, transparent 1px), radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)',
    text: '#111111',
    notesVi: 'Thớ sợi dài tự nhiên pha ánh vỏ sò điệp, cực kỳ hợp với bao bì trà, quà Tết văn hóa và tranh minh họa.',
    notesEn: 'Long fibrous natural stock flecked with crushed scallop shell—ideal for heritage tea, Tet gift boxes, and fine prints.',
  },
  {
    id: 'cotton-textured',
    nameVi: 'Mỹ Thuật Cotton Gân Mộc',
    nameEn: 'Laid Cotton Art Board',
    gsm: '350 gsm',
    origin: 'Italy / Fedrigoni Grade',
    bg: '#F7F4EE',
    texture: 'repeating-linear-gradient(0deg, rgba(17,17,17,0.03) 0px, rgba(17,17,17,0.03) 1px, transparent 1px, transparent 4px)',
    text: '#111111',
    notesVi: 'Bề mặt gân cổ điển ăn lún cực đẹp khi dập chìm (blind deboss) và ép kim mảnh, chuẩn card visit & catalogue cao cấp.',
    notesEn: 'Classic laid grain delivering razor-sharp blind debossing and fine foil stamping for stationery and monographs.',
  },
  {
    id: 'kraft-raw',
    nameVi: 'Kraft Sợi Mộc Không Tẩy',
    nameEn: 'Unbleached Raw Kraft',
    gsm: '320 gsm',
    origin: 'Nhật Bản',
    bg: '#BC9F7B',
    texture: 'radial-gradient(rgba(68,48,28,0.12) 1px, transparent 1px)',
    text: '#111111',
    notesVi: 'Tạo cảm giác nông sản sạch, thủ công, bền vững. Nổi bật khi phối in lụa trắng, đỏ son hoặc đen carbon.',
    notesEn: 'Communicates organic provenance and sustainability; pops sharply with crisp white, crimson, or carbon black ink.',
  },
  {
    id: 'carbon-matte',
    nameVi: 'Đen Carbon Nhám Mịn',
    nameEn: 'Deep Matte Carbon Stock',
    gsm: '400 gsm',
    origin: 'Đức / Dyed-Through',
    bg: '#181818',
    texture: 'radial-gradient(rgba(255,255,255,0.035) 1px, transparent 1px)',
    text: '#FFFFFF',
    notesVi: 'Giấy nhuộm xuyên lõi không lộ mép trắng khi bế hộp cứng. Phối hợp hoàn hảo với ép kim vàng champagne.',
    notesEn: 'Dyed-through luxury core showing zero white cut edges; tailored for champagne gold foil and rigid gift boxes.',
  },
  {
    id: 'crimson-lacquer',
    nameVi: 'Đỏ Sơn Mài (DOCMAC Edition)',
    nameEn: 'Oxblood Crimson Lacquer Board',
    gsm: '380 gsm',
    origin: 'Custom Coated',
    bg: '#7D0B0B',
    texture: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 50%, rgba(0,0,0,0.22) 100%)',
    text: '#FFFFFF',
    notesVi: 'Gợi chiều sâu nhựa sơn ta cổ truyền, chuyên dụng cho hộp quà doanh nghiệp cao cấp và bộ sưu tập giới hạn.',
    notesEn: 'Inspired by layered Son Mai cinnabar lacquer—engineered for flagship corporate gifting and limited editions.',
  },
  {
    id: 'moss-linen',
    nameVi: 'Lụa Xanh Rêu Wabi-Sabi',
    nameEn: 'Muted Moss Bookcloth',
    gsm: '300 gsm',
    origin: 'Thái Lan / Bookcloth',
    bg: '#49584F',
    texture: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 3px), repeating-linear-gradient(-45deg, rgba(0,0,0,0.06) 0px, rgba(0,0,0,0.06) 1px, transparent 1px, transparent 3px)',
    text: '#FFFFFF',
    notesVi: 'Cảm giác vải dệt êm tay, chống trầy xước cao — rất phù hợp bìa menu F&B, hộp hương trầm và bao bì trà cổ thụ.',
    notesEn: 'Woven bookcloth feel offering durability and quiet warmth for restaurant menus, incense, and aged tea packaging.',
  },
];

const PRINT_FINISHES: PrintFinish[] = [
  {
    id: 'foil-gold',
    nameVi: 'Ép kim Vàng mờ',
    nameEn: 'Champagne Gold Foil',
    code: 'HOT-FOIL · AU-01',
    gradient: 'linear-gradient(125deg, #b89552 0%, #f7e3a8 45%, #8a6627 100%)',
    filter: 'sepia(1) saturate(2.8) hue-rotate(8deg) brightness(1.12) contrast(1.15)',
    descVi: 'Ánh kim sang trọng tiết chế, bắt sáng dịu mắt trên giấy Dó, đen nhám và đỏ son.',
    descEn: 'Restrained satin-gold metallic sheen reflecting softly across dark, cream, and crimson stocks.',
  },
  {
    id: 'foil-silver',
    nameVi: 'Ép kim Bạc lạnh',
    nameEn: 'Brushed Silver Foil',
    code: 'HOT-FOIL · AG-02',
    gradient: 'linear-gradient(125deg, #9da2a8 0%, #f2f4f7 48%, #6d7278 100%)',
    filter: 'grayscale(1) brightness(1.4) contrast(1.15)',
    descVi: 'Hiện đại, sắc sảo và tối giản — phù hợp thương hiệu thời trang, công nghệ và mỹ phẩm.',
    descEn: 'Crisp contemporary metallic precision favored by fashion houses, tech, and skincare brands.',
  },
  {
    id: 'foil-copper',
    nameVi: 'Ép kim Đồng ánh hồng',
    nameEn: 'Rose Copper Foil',
    code: 'HOT-FOIL · CU-03',
    gradient: 'linear-gradient(125deg, #9b5b43 0%, #f0c2ae 48%, #6d3623 100%)',
    filter: 'sepia(1) saturate(3.2) hue-rotate(-18deg) brightness(1.05)',
    descVi: 'Sắc ấm tinh tế gợi liên tưởng đến gốm nung và đồ đồng thủ công truyền thống.',
    descEn: 'Warm artisanal copper echoing terracotta kilns and heirloom brassware.',
  },
  {
    id: 'blind-deboss',
    nameVi: 'Dập chìm không mực',
    nameEn: 'Blind Deboss',
    code: 'PRESS · DB-04',
    gradient: 'linear-gradient(125deg, rgba(0,0,0,0.22), rgba(255,255,255,0.18))',
    filter: 'grayscale(1) opacity(0.36) contrast(1.45)',
    descVi: 'Tạo chiều sâu xúc giác nhờ lực ép khuôn đồng — tinh tế, không phô trương trên giấy Cotton dày.',
    descEn: 'Sculptural recessed impression pressed with brass dies—understated luxury on thick cotton boards.',
  },
  {
    id: 'spot-uv',
    nameVi: 'Phủ UV bóng cục bộ',
    nameEn: 'Raised Spot UV',
    code: 'COAT · UV-05',
    gradient: 'linear-gradient(125deg, rgba(255,255,255,0.45), rgba(255,255,255,0.06))',
    filter: 'grayscale(1) contrast(1.25) brightness(0.95)',
    descVi: 'Lớp bóng trong suốt nhô nhẹ tạo tương phản sắc nét khi nghiêng dưới ánh đèn showroom.',
    descEn: 'Clear raised gloss contrast catching gallery light against matte-laminated surfaces.',
  },
  {
    id: 'letterpress',
    nameVi: 'In Letterpress Đỏ son',
    nameEn: 'Cinnabar Letterpress',
    code: 'INK · LP-06',
    gradient: 'linear-gradient(125deg, #8a0000 0%, #c91818 50%, #5c0000 100%)',
    filter: 'sepia(1) saturate(5) hue-rotate(-34deg) brightness(0.84)',
    descVi: 'Kết hợp mực đỏ ấn triện truyền thống cùng vết hằn khuôn thủ công rõ nét khi chạm tay.',
    descEn: 'Signature cinnabar seal ink pressed deeply into tactile uncoated fibers.',
  },
];

export function MaterialsSwatchPage() {
  const { t, lang } = useStudio();
  const [paper, setPaper] = useState<PaperStock>(PAPER_STOCKS[0]);
  const [finish, setFinish] = useState<PrintFinish>(PRINT_FINISHES[0]);
  const [light, setLight] = useState({ x: 35, y: 30, rx: 0, ry: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setLight({
      x: px,
      y: py,
      rx: ((py - 50) / 50) * -8,
      ry: ((px - 50) / 50) * 10,
    });
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14 space-y-10">
      {/* Masthead */}
      <div className="pb-6 border-b border-[#111111]/12 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#A00000] inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            {t('Phòng Thử Vật Liệu & Kỹ Thuật In', 'Paper & Print Swatch Room')}
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl text-[#111111] leading-[1.08]">
            {t('Thư Viện Giấy Mỹ Thuật & Ép Kim', 'Tactile Paper & Foil Archive')}
          </h1>
          <p className="text-sm text-[#444444] leading-relaxed">
            {t(
              'Rê chuột hoặc chạm lên mẫu giấy để kiểm tra độ bắt sáng thực tế giữa từng loại giấy và kỹ thuật gia công cao cấp.',
              'Hover or drag across the specimen card to test real-time light reflection across curated stocks and print finishes.'
            )}
          </p>
        </div>

        <Link
          to="/mockup-3d"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] text-white text-xs font-mono-tech uppercase hover:bg-[#A00000] transition-colors shrink-0 self-start md:self-auto"
        >
          {t('Thử trên Hộp 3D', 'Test on 3D Box')}
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Interactive Light-Tilt Swatch Stage */}
        <div className="lg:col-span-7 space-y-4">
          <div
            onPointerMove={handleMove}
            onPointerLeave={() => setLight({ x: 35, y: 30, rx: 0, ry: 0 })}
            className="bg-[#E7DFD2]/55 border border-[#111111]/12 p-6 sm:p-12 flex items-center justify-center min-h-[380px] sm:min-h-[450px]"
            style={{ perspective: '1000px' }}
          >
            <div
              className="relative w-full max-w-[440px] aspect-[1.55/1] shadow-[0_28px_60px_rgba(17,17,17,0.28)] border border-black/10 p-7 sm:p-9 flex flex-col justify-between overflow-hidden transition-transform duration-200 ease-out"
              style={{
                backgroundColor: paper.bg,
                backgroundImage: paper.texture,
                backgroundSize: paper.id === 'do-diep' ? '26px 26px, 18px 18px' : undefined,
                color: paper.text,
                transform: `rotateX(${light.rx}deg) rotateY(${light.ry}deg)`,
              }}
            >
              {/* Moving Specular Sheen Layer */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                style={{
                  background: `radial-gradient(circle at ${light.x}% ${light.y}%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 35%, transparent 70%)`,
                  mixBlendMode: finish.id === 'spot-uv' ? 'screen' : 'soft-light',
                }}
              />

              <div className="relative z-10 flex items-start justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-[9px] font-mono-tech uppercase tracking-[0.22em] opacity-65">
                    {paper.gsm} · {paper.origin}
                  </p>
                  <p className="font-editorial text-lg leading-tight">
                    {lang === 'vi' ? paper.nameVi : paper.nameEn}
                  </p>
                </div>
                <span
                  className="w-7 h-7 rounded-full border border-current/25 shrink-0"
                  style={{ backgroundImage: finish.gradient }}
                />
              </div>

              <div className="relative z-10 flex items-center justify-center py-2">
                <img
                  src={OFFICIAL_LOGO_PATH}
                  alt="Specimen embossing preview"
                  draggable={false}
                  style={{ filter: finish.filter }}
                  className="h-14 sm:h-16 object-contain pointer-events-none"
                />
              </div>

              <div className="relative z-10 flex items-end justify-between text-[9px] font-mono-tech uppercase tracking-[0.18em] opacity-65 border-t border-current/15 pt-2.5">
                <span>{finish.code}</span>
                <span>DOCMAC ARCHIVE</span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#111111]/12 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] font-mono-tech uppercase text-[#A00000] mb-1">
                {t('Đặc tính giấy đề xuất', 'Stock Characteristics')}
              </p>
              <p className="text-xs text-[#444444] leading-relaxed">
                {lang === 'vi' ? paper.notesVi : paper.notesEn}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-mono-tech uppercase text-[#A00000] mb-1">
                {t('Hiệu ứng gia công', 'Finishing Behavior')}
              </p>
              <p className="text-xs text-[#444444] leading-relaxed">
                {lang === 'vi' ? finish.descVi : finish.descEn}
              </p>
            </div>
          </div>
        </div>

        {/* Selector Controls */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#111111]/12 p-6 space-y-3">
            <p className="text-xs font-mono-tech uppercase tracking-[0.16em] text-[#444444]">
              01. {t('Chọn chất liệu giấy nền', 'Select paper substrate')}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PAPER_STOCKS.map((item) => {
                const active = paper.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPaper(item)}
                    className={`p-3 border text-left flex items-center gap-3 cursor-pointer transition-colors ${
                      active ? 'border-[#A00000] bg-[#A00000]/5' : 'border-[#111111]/15 hover:border-[#111111]'
                    }`}
                  >
                    <span
                      className="w-8 h-8 border border-black/15 shrink-0"
                      style={{ backgroundColor: item.bg }}
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#111111] truncate">
                        {lang === 'vi' ? item.nameVi : item.nameEn}
                      </p>
                      <p className="text-[10px] font-mono-tech text-[#444444]">{item.gsm}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white border border-[#111111]/12 p-6 space-y-3">
            <p className="text-xs font-mono-tech uppercase tracking-[0.16em] text-[#444444]">
              02. {t('Chọn kỹ thuật in & ép kim', 'Select print finish')}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {PRINT_FINISHES.map((item) => {
                const active = finish.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFinish(item)}
                    className={`p-3 border text-left cursor-pointer transition-colors space-y-1.5 ${
                      active
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'border-[#111111]/15 hover:border-[#A00000]'
                    }`}
                  >
                    <span className="block w-full h-2.5 border border-black/10" style={{ backgroundImage: item.gradient }} />
                    <p className="text-xs font-medium leading-tight">
                      {lang === 'vi' ? item.nameVi : item.nameEn}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <Link
            to="/quote"
            className="block w-full text-center py-3.5 text-xs font-mono-tech uppercase tracking-[0.16em] text-white"
            style={{ backgroundColor: 'var(--docmac-crimson)' }}
          >
            {t('Yêu cầu báo giá chất liệu này →', 'Request Production Quote →')}
          </Link>
        </div>
      </div>
    </div>
  );
}
