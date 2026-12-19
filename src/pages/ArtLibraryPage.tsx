import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, Search } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { MediaFrame } from '../components/MediaFrame';

export function ArtLibraryPage() {
  const { lang, t, artLibrary } = useStudio();
  const [queryText, setQueryText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('docmac_saved_art') || '[]');
    } catch {
      return [];
    }
  });

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(artLibrary.map((a) => a.category)))],
    [artLibrary]
  );

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem('docmac_saved_art', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const filtered = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return artLibrary.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.titleVi.toLowerCase().includes(q) ||
        item.titleEn.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q) ||
        item.medium.toLowerCase().includes(q) ||
        item.descriptionVi.toLowerCase().includes(q)
      );
    });
  }, [artLibrary, queryText, selectedCategory]);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 lg:py-12">
      {/* Archival Masthead */}
      <div className="pb-6 border-b border-[#111111]/12 grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
        <div className="lg:col-span-8 space-y-2.5">
          <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
            {t('Thư viện Tri thức Mỹ thuật', 'DOCMAC Art Library')}
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#111111] leading-[1.08]">
            {t('Lưu Trữ Di Sản Mỹ Thuật Việt Nam', 'Vietnamese Visual Heritage Archive')}
          </h1>
          <p className="text-xs sm:text-sm text-[#444444] max-w-2xl leading-relaxed">
            {t(
              'Hồ sơ nghiên cứu loại hình, vùng miền, chất liệu, bảng màu khoáng chất và khả năng ứng dụng đương đại của mỹ thuật truyền thống Việt Nam.',
              'Curatorial monographs cataloging regional techniques, mineral palettes, symbolic motifs, and contemporary design applications across Vietnamese fine art.'
            )}
          </p>
        </div>
        <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2">
          <Link
            to="/materials"
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#111111]/20 bg-white text-[#111111] text-xs font-mono-tech uppercase tracking-[0.12em] hover:border-[#A00000] hover:text-[#A00000] transition-colors"
          >
            {t('Phòng Vật liệu & Ép kim', 'Swatch Room')}
          </Link>
          <Link
            to="/exhibition"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#111111] text-white text-xs font-mono-tech uppercase tracking-[0.12em] hover:bg-[#A00000] transition-colors"
          >
            {t('Triển lãm Ảo', 'Virtual Exhibition')}
          </Link>
        </div>
      </div>

      {/* Compact Single-Row Filters */}
      <div className="py-3.5 border-b border-[#111111]/12 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative md:w-64 w-full shrink-0">
            <Search className="w-3.5 h-3.5 text-[#444444] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              placeholder={t('Tìm loại hình, vùng miền, chất liệu...', 'Search craft, region, medium...')}
              className="w-full h-9 bg-white border border-[#111111]/15 pl-9 pr-3 text-xs sm:text-sm text-[#111111] focus:outline-none focus:border-[#A00000]"
            />
          </div>
          <span className="text-[11px] font-mono-tech text-[#444444] whitespace-nowrap shrink-0">
            {filtered.length}/{artLibrary.length} {t('hồ sơ', 'items')}
          </span>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-[11px] font-mono-tech whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#111111] text-white'
                  : 'bg-white border border-[#111111]/12 text-[#444444] hover:border-[#111111]'
              }`}
            >
              {cat === 'All' ? t('Tất cả', 'All') : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Archive Grid */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {filtered.map((item) => {
          const isSaved = savedIds.includes(item.id);
          return (
            <article key={item.id} className="bg-white border border-[#111111]/12 flex flex-col justify-between">
              <div>
                <Link to={`/art-library/${item.slug}`} className="block">
                  <MediaFrame
                    src={item.imageUrl}
                    alt={lang === 'vi' ? item.titleVi : item.titleEn}
                    aspectClass="aspect-[4/3]"
                  />
                </Link>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono-tech text-[#444444]">
                    <span>{item.accessionNo} · {item.category}</span>
                    <button
                      type="button"
                      onClick={() => toggleSave(item.id)}
                      aria-label="Save archive entry"
                      className={`p-1.5 cursor-pointer transition-colors ${
                        isSaved ? 'text-[#A00000]' : 'text-[#444444] hover:text-[#111111]'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <Link to={`/art-library/${item.slug}`}>
                    <h2 className="font-editorial text-2xl text-[#111111] hover:text-[#A00000] transition-colors">
                      {lang === 'vi' ? item.titleVi : item.titleEn}
                    </h2>
                  </Link>
                  <p className="text-xs font-mono-tech text-[#444444]">{item.region} · {item.period}</p>
                  <p className="text-sm text-[#444444] leading-relaxed line-clamp-3">
                    {lang === 'vi' ? item.descriptionVi : item.descriptionEn}
                  </p>
                </div>
              </div>
              <div className="px-6 py-4 border-t border-[#111111]/10 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  {item.palette.slice(0, 4).map((hex) => (
                    <span
                      key={hex}
                      title={hex}
                      className="w-4 h-4 border border-[#111111]/15 inline-block"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
                <Link
                  to={`/art-library/${item.slug}`}
                  className="text-xs font-mono-tech uppercase text-[#A00000] hover:text-[#111111]"
                >
                  {t('Đọc hồ sơ', 'Read Dossier')} →
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function ArtLibraryDetailPage() {
  const { slug } = useParams();
  const { lang, t, artLibrary } = useStudio();
  const entry = artLibrary.find((a) => a.slug === slug);

  if (!entry) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-28 text-center space-y-5">
        <h1 className="font-editorial text-3xl text-[#111111]">
          {t('Không tìm thấy tư liệu mỹ thuật.', 'Archive entry not found.')}
        </h1>
        <Link to="/art-library" className="text-xs font-mono-tech uppercase text-[#A00000] underline">
          {t('Quay lại Thư viện Mỹ thuật', 'Back to Art Library')}
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-24">
      <Link
        to="/art-library"
        className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#444444] hover:text-[#111111] mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        {t('Thư viện Mỹ thuật Độc Mác', 'DOCMAC Art Library')}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <MediaFrame
            src={entry.imageUrl}
            alt={lang === 'vi' ? entry.titleVi : entry.titleEn}
            aspectClass="aspect-[4/3]"
            caption={entry.copyrightNote}
          />
          <div className="bg-white border border-[#111111]/12 p-8 space-y-6">
            <div>
              <h2 className="text-xs font-mono-tech uppercase tracking-[0.18em] text-[#A00000] mb-2">
                {t('Bối cảnh Lịch sử & Đặc điểm Mỹ thuật', 'Historical Context & Craft Characteristics')}
              </h2>
              <p className="text-base text-[#111111] leading-[1.85]">
                {lang === 'vi' ? entry.descriptionVi : entry.descriptionEn}
              </p>
            </div>
            <div className="pt-5 border-t border-[#111111]/10">
              <h2 className="text-xs font-mono-tech uppercase tracking-[0.18em] text-[#A00000] mb-2">
                {t('Ý nghĩa Biểu tượng & Giá trị Văn hóa', 'Symbolism & Cultural Value')}
              </h2>
              <p className="text-base text-[#444444] leading-[1.85]">
                {lang === 'vi' ? entry.symbolismVi : entry.symbolismEn}
              </p>
            </div>
            <div className="pt-5 border-t border-[#111111]/10">
              <h2 className="text-xs font-mono-tech uppercase tracking-[0.18em] text-[#A00000] mb-2">
                {t('Ứng dụng Thiết kế Đương đại', 'Contemporary Design Application')}
              </h2>
              <p className="text-base text-[#444444] leading-[1.85]">
                {lang === 'vi' ? entry.contemporaryAppVi : entry.contemporaryAppEn}
              </p>
            </div>
          </div>
        </div>

        {/* Museum Accession Metadata Sheet */}
        <aside className="lg:col-span-5 lg:sticky lg:top-28 bg-white border border-[#111111]/15 p-8 space-y-6">
          <div className="space-y-2 pb-5 border-b border-[#111111]/12">
            <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
              {entry.accessionNo}
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl text-[#111111] leading-tight">
              {lang === 'vi' ? entry.titleVi : entry.titleEn}
            </h1>
          </div>

          <dl className="divide-y divide-[#111111]/10 text-sm">
            <div className="py-3 flex justify-between gap-4">
              <dt className="font-mono-tech text-xs uppercase text-[#444444]">{t('Loại hình', 'Category')}</dt>
              <dd className="text-right font-medium text-[#111111]">{entry.category}</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="font-mono-tech text-xs uppercase text-[#444444]">{t('Thời kỳ', 'Period')}</dt>
              <dd className="text-right text-[#111111]">{entry.period}</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="font-mono-tech text-xs uppercase text-[#444444]">{t('Vùng miền', 'Region')}</dt>
              <dd className="text-right text-[#111111]">{entry.region}</dd>
            </div>
            <div className="py-3 space-y-1">
              <dt className="font-mono-tech text-xs uppercase text-[#444444]">{t('Chất liệu & Kỹ thuật', 'Medium & Technique')}</dt>
              <dd className="text-[#111111] leading-relaxed">{entry.medium}</dd>
            </div>
          </dl>

          <div className="space-y-2.5 pt-2">
            <p className="font-mono-tech text-xs uppercase text-[#444444]">{t('Bảng màu Di sản', 'Heritage Palette')}</p>
            <div className="flex flex-wrap gap-2">
              {entry.palette.map((hex) => (
                <div key={hex} className="flex items-center gap-2 border border-[#111111]/12 px-2.5 py-1.5">
                  <span className="w-3.5 h-3.5 border border-[#111111]/15" style={{ backgroundColor: hex }} />
                  <span className="font-mono-tech text-xs">{hex}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#111111]/10">
            <Link
              to={`/start-a-project?ref=${encodeURIComponent(entry.titleEn)}`}
              className="block w-full text-center py-3.5 text-xs font-mono-tech uppercase tracking-[0.14em] text-white"
              style={{ backgroundColor: 'var(--docmac-crimson)' }}
            >
              {t('Ứng dụng Di sản này vào Thương hiệu', 'Apply Heritage to Your Brand')}
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
