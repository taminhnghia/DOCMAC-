import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, Printer, Save, Send } from 'lucide-react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { useStudio } from '../context/StudioContext';
import { DESIGN_STYLES, STUDIO_VISUALS } from '../data/docmacData';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

type ToolTab = 'brand-discovery' | 'style-finder' | 'moodboard' | 'packaging-lab';

const PACKAGING_FORMATS = [
  { id: 'rigid-gift', vi: 'Hộp cứng quà tặng (Rigid Gift Box)', en: 'Rigid Gift Box' },
  { id: 'tea-tin', vi: 'Hộp thiếc / Hộp trà truyền thống', en: 'Artisan Tea & Botanical Tin' },
  { id: 'pouch-paper', vi: 'Túi giấy mỹ thuật & Nhãn niêm phong', en: 'Tactile Paper Pouch & Seal' },
  { id: 'bottle-label', vi: 'Nhãn chai thủy tinh & Hộp ống', en: 'Glass Bottle Label & Tube' },
];

const PACKAGING_MATERIALS = [
  { id: 'cotton-unbleached', vi: 'Giấy Cotton không tẩy trắng (350gsm)', en: 'Unbleached Cotton Stock (350gsm)' },
  { id: 'do-textured', vi: 'Giấy mỹ thuật vân giấy Dó bản địa', en: 'Fibrous Do-Inspired Fine Paper' },
  { id: 'kraft-stone', vi: 'Giấy Kraft mộc & Bìa cát-tông tái chế', en: 'Raw Kraft & Recycled Board' },
  { id: 'lacquer-wood', vi: 'Hộp gỗ sơn mài phiên bản giới hạn', en: 'Limited Son Mai Lacquered Wood' },
];

const PACKAGING_FINISHES = [
  { id: 'blind-deboss', vi: 'Dập chìm không nhũ (Blind Debossing)', en: 'Blind Debossing' },
  { id: 'wax-cord', vi: 'Dây dù đỏ son & Dấu sáp thủ công', en: 'Crimson Silk Cord & Wax Seal' },
  { id: 'muted-foil', vi: 'Ép kim vàng mờ (Muted Gold Foil)', en: 'Muted Gold Hot Foil' },
  { id: 'letterpress', vi: 'In Letterpress nổi khối trên giấy dày', en: 'Deep Tactile Letterpress' },
];

const PALETTE_SWATCHES = ['#A00000', '#111111', '#FFFFFF', '#F5F2EB', '#E7DFD2', '#444444', '#B49B70', '#596B60'];
const VISUAL_REFERENCES = [
  { id: 'atelier', label: 'DOCMAC Atelier', src: STUDIO_VISUALS.heroAtelier },
  { id: 'dongho', label: 'Dong Ho Woodblock', src: STUDIO_VISUALS.dongHoCraft },
  { id: 'lacquer', label: 'Son Mai & Stoneware', src: STUDIO_VISUALS.lacquerCeramic },
  { id: 'packaging', label: 'Cotton Gift Box', src: STUDIO_VISUALS.packagingStudy },
  { id: 'wabisabi', label: 'Wabi-Sabi Interior', src: STUDIO_VISUALS.interiorWabisabi },
  { id: 'sketch', label: 'Botanical Ink Sketch', src: STUDIO_VISUALS.craftSketching },
];

export function ExperiencePage() {
  const { lang, t, user, signInWithGoogle } = useStudio();
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab') as ToolTab | null;
  const [activeTab, setActiveTab] = useState<ToolTab>(
    tabParam && ['brand-discovery', 'style-finder', 'moodboard', 'packaging-lab'].includes(tabParam)
      ? tabParam
      : 'brand-discovery'
  );

  useEffect(() => {
    if (tabParam && ['brand-discovery', 'style-finder', 'moodboard', 'packaging-lab'].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [tabParam]);

  const switchTab = (tab: ToolTab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  // Tool 01: Brand Discovery State
  const [brandName, setBrandName] = useState('');
  const [goal, setGoal] = useState('launch');
  const [audience, setAudience] = useState('');
  const [values, setValues] = useState<string[]>(['Cultural Depth', 'Craftsmanship']);
  const [personality, setPersonality] = useState('Refined & Rooted');

  // Tool 02: Style Finder State
  const [selectedStyles, setSelectedStyles] = useState<string[]>(['Heritage', 'Wabi-Sabi']);

  // Tool 03: Moodboard Builder State
  const [boardTitle, setBoardTitle] = useState('DOCMAC Direction Study');
  const [boardPalette, setBoardPalette] = useState<string[]>(['#A00000', '#111111', '#F5F2EB', '#B49B70']);
  const [boardTypography, setBoardTypography] = useState('Noto Serif Display + Be Vietnam Pro');
  const [boardImages, setBoardImages] = useState<string[]>([STUDIO_VISUALS.packagingStudy, STUDIO_VISUALS.dongHoCraft]);
  const [boardNotes, setBoardNotes] = useState('');
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  // Tool 04: Packaging Lab State
  const [pkgFormat, setPkgFormat] = useState(PACKAGING_FORMATS[0].id);
  const [pkgMaterial, setPkgMaterial] = useState(PACKAGING_MATERIALS[0].id);
  const [pkgFinish, setPkgFinish] = useState(PACKAGING_FINISHES[0].id);
  const [pkgBaseColor, setPkgBaseColor] = useState('#F5F2EB');
  const [pkgAccentColor, setPkgAccentColor] = useState('#A00000');

  const toggleValue = (val: string) => {
    setValues((prev) => (prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val].slice(0, 5)));
  };

  const toggleStyle = (id: string) => {
    setSelectedStyles((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id].slice(0, 4)));
  };

  const toggleSwatch = (hex: string) => {
    setBoardPalette((prev) =>
      prev.includes(hex) ? prev.filter((x) => x !== hex) : [...prev, hex].slice(0, 6)
    );
  };

  const toggleImage = (src: string) => {
    setBoardImages((prev) =>
      prev.includes(src) ? prev.filter((x) => x !== src) : [...prev, src].slice(0, 4)
    );
  };

  const saveToolArtifact = async (toolType: ToolTab, title: string, notes: string) => {
    if (!user) {
      await signInWithGoogle();
      return;
    }
    setSaveState('saving');
    const id = `mb-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    try {
      await setDoc(doc(db, 'moodboards', id), {
        ownerUid: user.uid,
        title: title.trim().slice(0, 140) || 'DOCMAC Creative Study',
        toolType,
        palette: boardPalette.slice(0, 8),
        selectedStyles: selectedStyles.slice(0, 10),
        typography: boardTypography.slice(0, 100),
        notes: notes.slice(0, 2000),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSaveState('saved');
      window.setTimeout(() => setSaveState('idle'), 3000);
    } catch (error) {
      setSaveState('error');
      handleFirestoreError(error, OperationType.CREATE, `moodboards/${id}`);
    }
  };

  const discoverySummaryText = `Brand: ${brandName || 'Untitled Brand'} | Goal: ${goal} | Audience: ${audience || 'Discerning modern customers'} | Core Values: ${values.join(', ')} | Personality: ${personality}`;
  const matchedStyles = DESIGN_STYLES.filter((s) => selectedStyles.includes(s.id));
  const selectedFormatObj = PACKAGING_FORMATS.find((f) => f.id === pkgFormat) || PACKAGING_FORMATS[0];
  const selectedMaterialObj = PACKAGING_MATERIALS.find((m) => m.id === pkgMaterial) || PACKAGING_MATERIALS[0];
  const selectedFinishObj = PACKAGING_FINISHES.find((f) => f.id === pkgFinish) || PACKAGING_FINISHES[0];

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24 space-y-12">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
          {t('Phòng Thí Nghiệm Sáng Tạo', 'DOCMAC Creative Experience')}
        </p>
        <h1 className="font-editorial text-4xl sm:text-6xl text-[#111111] leading-[1.06]">
          {t('Công Cụ Định Hướng Thương Hiệu & Mỹ Thuật', 'Interactive Brand & Craft Tools')}
        </h1>
        <p className="text-base text-[#444444] leading-relaxed">
          {t(
            'Khám phá định vị, thử nghiệm phong cách, phối bảng Moodboard hoặc mô phỏng định hướng bao bì trước khi làm việc trực tiếp cùng giám đốc sáng tạo Độc Mác.',
            'Clarify brand positioning, explore aesthetics, assemble moodboards, and prototype packaging directions before your creative discovery session.'
          )}
        </p>
      </div>

      {/* Tool Tabs */}
      <div className="flex flex-wrap border border-[#111111]/15 bg-white">
        {(
          [
            { id: 'brand-discovery', label: t('01. Khám phá Thương hiệu', '01. Brand Discovery') },
            { id: 'style-finder', label: t('02. Khám phá Phong cách', '02. Style Finder') },
            { id: 'moodboard', label: t('03. Moodboard Builder', '03. Moodboard Builder') },
            { id: 'packaging-lab', label: t('04. Packaging Lab', '04. Packaging Lab') },
          ] as Array<{ id: ToolTab; label: string }>
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => switchTab(tab.id)}
            className={`flex-1 min-w-[180px] py-4 px-5 text-xs font-mono-tech uppercase tracking-wider border-r last:border-r-0 border-b lg:border-b-0 border-[#111111]/12 transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-[#111111] text-white'
                : 'text-[#444444] hover:bg-[#F5F2EB] hover:text-[#111111]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TOOL 01: BRAND DISCOVERY */}
      {activeTab === 'brand-discovery' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 bg-white border border-[#111111]/12 p-8 space-y-6">
            <div className="space-y-2">
              <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                {t('Tên Thương hiệu / Dự án', 'Brand or Project Name')}
              </label>
              <input
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder={t('Ví dụ: Trà Cổ Thụ Hà Giang', 'e.g. Ancient Highland Tea Co.')}
                className="w-full border border-[#111111]/18 px-4 py-3 text-sm focus:outline-none focus:border-[#A00000]"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                {t('Mục tiêu chiến lược chính', 'Primary Brand Objective')}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'launch', vi: 'Ra mắt thương hiệu mới', en: 'New Brand Launch' },
                  { id: 'rebrand', vi: 'Tái định vị & Nâng tầm', en: 'Strategic Rebrand' },
                  { id: 'expansion', vi: 'Mở rộng dòng sản phẩm / Không gian', en: 'Product / Space Expansion' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setGoal(opt.id)}
                    className={`p-3.5 text-left text-xs border cursor-pointer transition-colors ${
                      goal === opt.id
                        ? 'border-[#A00000] bg-[#A00000]/5 text-[#111111] font-medium'
                        : 'border-[#111111]/15 text-[#444444] hover:border-[#111111]'
                    }`}
                  >
                    {lang === 'vi' ? opt.vi : opt.en}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                {t('Khách hàng mục tiêu', 'Target Audience')}
              </label>
              <input
                type="text"
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
                placeholder={t('Ví dụ: Khách hàng yêu sản phẩm thủ công cao cấp tại Việt Nam & Quốc tế', 'e.g. Design-conscious hospitality & gifting buyers')}
                className="w-full border border-[#111111]/18 px-4 py-3 text-sm focus:outline-none focus:border-[#A00000]"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                {t('Giá trị cốt lõi (chọn tối đa 5)', 'Core Brand Values (up to 5)')}
              </label>
              <div className="flex flex-wrap gap-2">
                {['Cultural Depth', 'Craftsmanship', 'Wabi-Sabi Calm', 'Bold Originality', 'Sustainability', 'Quiet Luxury', 'Storytelling'].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => toggleValue(v)}
                    className={`px-3.5 py-2 text-xs font-mono-tech border cursor-pointer transition-colors ${
                      values.includes(v)
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-white text-[#444444] border-[#111111]/15 hover:border-[#111111]'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                {t('Cá tính Thương hiệu', 'Brand Personality')}
              </label>
              <select
                value={personality}
                onChange={(e) => setPersonality(e.target.value)}
                className="w-full border border-[#111111]/18 px-4 py-3 text-sm bg-white focus:outline-none focus:border-[#A00000]"
              >
                <option value="Refined & Rooted">Refined & Rooted (Tinh tế & Có chiều sâu văn hóa)</option>
                <option value="Bold & Architectural">Bold & Architectural (Mạnh mẽ & Kiến trúc)</option>
                <option value="Warm & Tactile">Warm & Tactile (Mộc mạc & Thủ công gần gũi)</option>
                <option value="Poetic & Editorial">Poetic & Editorial (Giàu tự sự & Mỹ thuật)</option>
              </select>
            </div>
          </div>

          <aside className="lg:col-span-5 bg-[#111111] text-white p-8 space-y-6">
            <p className="text-xs font-mono-tech uppercase tracking-[0.18em] text-[#B49B70]">
              {t('Tóm tắt Khám phá Thương hiệu', 'Brand Discovery Summary')}
            </p>
            <h2 className="font-editorial text-3xl text-white">
              {brandName || t('Thương hiệu của bạn', 'Your Brand Blueprint')}
            </h2>
            <dl className="space-y-3 text-sm border-y border-white/15 py-5">
              <div>
                <dt className="text-xs font-mono-tech text-white/50 uppercase">{t('Mục tiêu', 'Objective')}</dt>
                <dd className="text-white/90 capitalize">{goal}</dd>
              </div>
              <div>
                <dt className="text-xs font-mono-tech text-white/50 uppercase">{t('Đối tượng mục tiêu', 'Audience')}</dt>
                <dd className="text-white/90">{audience || t('Đang xác định...', 'To be refined in discovery')}</dd>
              </div>
              <div>
                <dt className="text-xs font-mono-tech text-white/50 uppercase">{t('Trụ cột giá trị', 'Core Values')}</dt>
                <dd className="text-white/90">{values.join(' · ') || '—'}</dd>
              </div>
              <div>
                <dt className="text-xs font-mono-tech text-white/50 uppercase">{t('Cá tính chủ đạo', 'Personality')}</dt>
                <dd className="text-white/90">{personality}</dd>
              </div>
            </dl>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => saveToolArtifact('brand-discovery', brandName || 'Brand Discovery', discoverySummaryText)}
                className="inline-flex items-center gap-2 px-5 py-3 bg-white text-[#111111] text-xs font-mono-tech uppercase cursor-pointer hover:bg-[#E7DFD2]"
              >
                <Save className="w-3.5 h-3.5" />
                {saveState === 'saved' ? t('Đã lưu vào tài khoản', 'Saved to Cloud') : t('Lưu Bản tóm tắt', 'Save Summary')}
              </button>
              <Link
                to={`/start-a-project?brief=${encodeURIComponent(discoverySummaryText)}`}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-mono-tech uppercase text-white"
                style={{ backgroundColor: 'var(--docmac-crimson)' }}
              >
                <Send className="w-3.5 h-3.5" />
                {t('Gửi vào Creative Brief', 'Send to Brief')}
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* TOOL 02: STYLE FINDER */}
      {activeTab === 'style-finder' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DESIGN_STYLES.map((style) => {
              const active = selectedStyles.includes(style.id);
              return (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => toggleStyle(style.id)}
                  className={`text-left p-5 border transition-colors cursor-pointer space-y-3 ${
                    active
                      ? 'bg-[#111111] text-white border-[#111111]'
                      : 'bg-white text-[#111111] border-[#111111]/12 hover:border-[#A00000]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-editorial text-xl">
                      {lang === 'vi' ? style.nameVi : style.nameEn}
                    </span>
                    {active && <Check className="w-4 h-4 text-[#A00000]" />}
                  </div>
                  <p className={`text-xs leading-relaxed ${active ? 'text-white/70' : 'text-[#444444]'}`}>
                    {style.mood}
                  </p>
                  <div className="flex gap-1.5 pt-1">
                    {style.palette.map((c) => (
                      <span key={c} className="w-5 h-3 border border-black/15" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="bg-white border border-[#111111]/15 p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-mono-tech uppercase text-[#A00000]">
                {t('Đề xuất Định hướng Mỹ thuật', 'Recommended Aesthetic Direction')}
              </p>
              <h2 className="font-editorial text-3xl text-[#111111]">
                {selectedStyles.length > 0 ? selectedStyles.join(' × ') : t('Chọn tối đa 4 phong cách', 'Select up to 4 styles')}
              </h2>
              <p className="text-sm text-[#444444]">
                {matchedStyles.map((m) => m.mood).join(' ')}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => switchTab('moodboard')}
                className="px-5 py-3 border border-[#111111] text-xs font-mono-tech uppercase cursor-pointer hover:bg-[#111111] hover:text-white transition-colors"
              >
                {t('Chuyển sang Moodboard', 'Open in Moodboard')}
              </button>
              <Link
                to={`/start-a-project?brief=${encodeURIComponent(`Preferred Styles: ${selectedStyles.join(', ')}`)}`}
                className="px-5 py-3 text-xs font-mono-tech uppercase text-white"
                style={{ backgroundColor: 'var(--docmac-crimson)' }}
              >
                {t('Đính kèm vào Dự án', 'Attach to Project')}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* TOOL 03: MOODBOARD BUILDER */}
      {activeTab === 'moodboard' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 bg-white border border-[#111111]/12 p-7 space-y-6">
            <div className="space-y-2">
              <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                {t('Tiêu đề Moodboard', 'Moodboard Title')}
              </label>
              <input
                type="text"
                value={boardTitle}
                onChange={(e) => setBoardTitle(e.target.value)}
                className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#A00000]"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                {t('Chọn Bảng màu (tối đa 6)', 'Select Palette Swatches (up to 6)')}
              </label>
              <div className="flex flex-wrap gap-2">
                {PALETTE_SWATCHES.map((hex) => {
                  const chosen = boardPalette.includes(hex);
                  return (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => toggleSwatch(hex)}
                      className={`flex items-center gap-2 px-2.5 py-1.5 border text-xs font-mono-tech cursor-pointer ${
                        chosen ? 'border-[#A00000] bg-[#F5F2EB]' : 'border-[#111111]/15'
                      }`}
                    >
                      <span className="w-4 h-4 border border-black/15" style={{ backgroundColor: hex }} />
                      {hex}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                {t('Hệ Typography đề xuất', 'Typography Pairing')}
              </label>
              <select
                value={boardTypography}
                onChange={(e) => setBoardTypography(e.target.value)}
                className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm bg-white"
              >
                <option value="Noto Serif Display + Be Vietnam Pro">Noto Serif Display + Be Vietnam Pro (Editorial Heritage)</option>
                <option value="Be Vietnam Pro + IBM Plex Mono">Be Vietnam Pro + IBM Plex Mono (Architectural Modernist)</option>
                <option value="Noto Serif Display + IBM Plex Mono">Noto Serif Display + IBM Plex Mono (Museum Monograph)</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                {t('Chọn Tư liệu hình ảnh (tối đa 4)', 'Curated Studio References (up to 4)')}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {VISUAL_REFERENCES.map((ref) => {
                  const chosen = boardImages.includes(ref.src);
                  return (
                    <button
                      key={ref.id}
                      type="button"
                      onClick={() => toggleImage(ref.src)}
                      className={`border p-1 cursor-pointer text-left ${
                        chosen ? 'border-[#A00000] ring-1 ring-[#A00000]' : 'border-[#111111]/15 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img src={ref.src} alt={ref.label} referrerPolicy="no-referrer" className="w-full aspect-[4/3] object-cover" />
                      <span className="block text-[10px] font-mono-tech truncate mt-1">{ref.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                {t('Ghi chú Cảm hứng', 'Curatorial Notes')}
              </label>
              <textarea
                rows={3}
                value={boardNotes}
                onChange={(e) => setBoardNotes(e.target.value)}
                placeholder={t('Ghi chú về chất liệu, không khí hoặc cảm xúc mong muốn...', 'Notes on materiality, mood, or cultural inspiration...')}
                className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#A00000]"
              />
            </div>
          </div>

          {/* Live Editorial Moodboard Canvas */}
          <div className="lg:col-span-7 bg-white border border-[#111111]/15 p-8 space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#111111]/12 pb-4">
              <div>
                <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
                  DOCMAC Moodboard Sheet
                </p>
                <h2 className="font-editorial text-3xl text-[#111111] mt-1">{boardTitle}</h2>
              </div>
              <p className="text-xs font-mono-tech text-[#444444]">{boardTypography}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {boardImages.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`Moodboard reference ${i + 1}`}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover border border-[#111111]/10"
                />
              ))}
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
              {boardPalette.map((hex) => (
                <div key={hex} className="border border-[#111111]/12 p-1.5">
                  <div className="h-12 w-full" style={{ backgroundColor: hex }} />
                  <p className="font-mono-tech text-[11px] mt-1.5">{hex}</p>
                </div>
              ))}
            </div>

            {boardNotes && (
              <p className="text-sm text-[#444444] italic border-t border-[#111111]/10 pt-4">
                “{boardNotes}”
              </p>
            )}

            <div className="pt-4 border-t border-[#111111]/12 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => saveToolArtifact('moodboard', boardTitle, boardNotes || boardTypography)}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#111111] text-white text-xs font-mono-tech uppercase cursor-pointer hover:bg-[#A00000] transition-colors"
              >
                <Save className="w-3.5 h-3.5" />
                {saveState === 'saved'
                  ? t('Đã lưu lên Cloud', 'Saved to Firestore')
                  : user
                    ? t('Lưu Moodboard', 'Save Moodboard')
                    : t('Đăng nhập để Lưu', 'Sign In to Save')}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#111111]/20 text-xs font-mono-tech uppercase cursor-pointer hover:border-[#111111]"
              >
                <Printer className="w-3.5 h-3.5" />
                {t('In / Xuất PDF', 'Print / Export PDF')}
              </button>
              <Link
                to={`/start-a-project?brief=${encodeURIComponent(`Moodboard: ${boardTitle} | Palette: ${boardPalette.join(', ')} | Typography: ${boardTypography} | Notes: ${boardNotes}`)}`}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-mono-tech uppercase text-white"
                style={{ backgroundColor: 'var(--docmac-crimson)' }}
              >
                <Send className="w-3.5 h-3.5" />
                {t('Gửi kèm Yêu cầu Dự án', 'Send with Project Inquiry')}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* TOOL 04: PACKAGING LAB */}
      {activeTab === 'packaging-lab' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 bg-white border border-[#111111]/12 p-7 space-y-5">
            <div className="space-y-2">
              <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                {t('Loại kết cấu bao bì', 'Structural Format')}
              </label>
              <select
                value={pkgFormat}
                onChange={(e) => setPkgFormat(e.target.value)}
                className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm bg-white"
              >
                {PACKAGING_FORMATS.map((f) => (
                  <option key={f.id} value={f.id}>{lang === 'vi' ? f.vi : f.en}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                {t('Chất liệu giấy / vật liệu', 'Material Substrate')}
              </label>
              <select
                value={pkgMaterial}
                onChange={(e) => setPkgMaterial(e.target.value)}
                className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm bg-white"
              >
                {PACKAGING_MATERIALS.map((m) => (
                  <option key={m.id} value={m.id}>{lang === 'vi' ? m.vi : m.en}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                {t('Kỹ thuật gia công hoàn thiện', 'Finishing Craft')}
              </label>
              <select
                value={pkgFinish}
                onChange={(e) => setPkgFinish(e.target.value)}
                className="w-full border border-[#111111]/18 px-3.5 py-2.5 text-sm bg-white"
              >
                {PACKAGING_FINISHES.map((f) => (
                  <option key={f.id} value={f.id}>{lang === 'vi' ? f.vi : f.en}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                  {t('Màu nền hộp', 'Base Tone')}
                </label>
                <div className="flex gap-2">
                  {['#F5F2EB', '#E7DFD2', '#111111', '#596B60'].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setPkgBaseColor(c)}
                      className={`w-8 h-8 border cursor-pointer ${pkgBaseColor === c ? 'ring-2 ring-[#A00000]' : 'border-black/20'}`}
                      style={{ backgroundColor: c }}
                      aria-label={`Select base color ${c}`}
                    />
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-mono-tech uppercase text-[#444444]">
                  {t('Màu nhấn / niêm phong', 'Seal Accent')}
                </label>
                <div className="flex gap-2">
                  {['#A00000', '#B49B70', '#111111', '#FFFFFF'].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setPkgAccentColor(c)}
                      className={`w-8 h-8 border cursor-pointer ${pkgAccentColor === c ? 'ring-2 ring-[#A00000]' : 'border-black/20'}`}
                      style={{ backgroundColor: c }}
                      aria-label={`Select accent color ${c}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <p className="text-xs text-[#444444] border-t border-[#111111]/10 pt-4 leading-relaxed">
              {t(
                'Lưu ý chuyên môn: Packaging Lab là công cụ định hướng mỹ thuật ban đầu, không thay thế bản vẽ khuôn bế kỹ thuật (dieline) và bản in mẫu sản xuất.',
                'Studio Note: Packaging Lab is an exploratory creative-direction studio tool and does not replace technical dielines or pre-press production proofs.'
              )}
            </p>
          </div>

          {/* Interactive Packaging Spec Preview */}
          <div className="lg:col-span-7 bg-white border border-[#111111]/15 p-8 space-y-6">
            <div className="relative p-10 sm:p-14 flex items-center justify-center bg-[#E7DFD2]/50 border border-[#111111]/10">
              {/* Architectural tactile box preview */}
              <div
                className="relative w-72 sm:w-80 aspect-[4/3] border border-black/15 shadow-lg flex flex-col items-center justify-center p-6 transition-colors duration-300"
                style={{ backgroundColor: pkgBaseColor }}
              >
                {/* Vertical ribbon / cord accent */}
                <div
                  className="absolute inset-y-0 right-12 w-2.5 opacity-90"
                  style={{ backgroundColor: pkgAccentColor }}
                />
                {/* Wax seal emblem */}
                <div
                  className="absolute right-8 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-[10px] font-mono-tech text-white shadow"
                  style={{ backgroundColor: pkgAccentColor }}
                >
                  DM
                </div>
                <div className="border border-current/25 px-5 py-4 text-center mr-10" style={{ color: pkgBaseColor === '#111111' || pkgBaseColor === '#596B60' ? '#F5F2EB' : '#111111' }}>
                  <p className="text-[10px] font-mono-tech uppercase tracking-[0.22em] opacity-70">
                    Edition Study
                  </p>
                  <p className="font-editorial text-xl mt-1">DOCMAC Craft</p>
                </div>
              </div>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm border-y border-[#111111]/10 py-5">
              <div>
                <dt className="text-xs font-mono-tech uppercase text-[#444444]">{t('Kết cấu', 'Format')}</dt>
                <dd className="font-medium mt-1">{lang === 'vi' ? selectedFormatObj.vi : selectedFormatObj.en}</dd>
              </div>
              <div>
                <dt className="text-xs font-mono-tech uppercase text-[#444444]">{t('Chất liệu', 'Substrate')}</dt>
                <dd className="font-medium mt-1">{lang === 'vi' ? selectedMaterialObj.vi : selectedMaterialObj.en}</dd>
              </div>
              <div>
                <dt className="text-xs font-mono-tech uppercase text-[#444444]">{t('Gia công', 'Finish')}</dt>
                <dd className="font-medium mt-1">{lang === 'vi' ? selectedFinishObj.vi : selectedFinishObj.en}</dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-3">
              <Link
                to={`/start-a-project?service=Packaging%20Design&brief=${encodeURIComponent(`Packaging Lab Direction — Format: ${selectedFormatObj.en} | Material: ${selectedMaterialObj.en} | Finish: ${selectedFinishObj.en} | Colors: ${pkgBaseColor} + ${pkgAccentColor}`)}`}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-mono-tech uppercase text-white"
                style={{ backgroundColor: 'var(--docmac-crimson)' }}
              >
                <Send className="w-3.5 h-3.5" />
                {t('Nhận Tư vấn & Dieline Bao bì', 'Request Packaging Consultation')}
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
