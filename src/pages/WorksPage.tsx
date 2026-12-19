import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Grid3X3,
  LayoutGrid,
  List,
  Maximize2,
  Search,
  X,
} from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { MediaFrame } from '../components/MediaFrame';
import { CurtainReveal, TiltCard } from '../components/MotionPrimitives';

export function WorksPage() {
  const { lang, t, projects } = useStudio();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStyle, setSelectedStyle] = useState('All');
  const [viewMode, setViewMode] = useState<'gallery' | 'grid3' | 'index'>('grid3');
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const publishedProjects = useMemo(
    () => projects.filter((p) => p.status === 'published'),
    [projects]
  );

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(publishedProjects.map((p) => p.category)))],
    [publishedProjects]
  );

  const styles = useMemo(
    () => ['All', ...Array.from(new Set(publishedProjects.map((p) => p.style)))],
    [publishedProjects]
  );

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return publishedProjects.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedStyle !== 'All' && p.style !== selectedStyle) return false;
      if (!q) return true;
      return (
        p.titleVi.toLowerCase().includes(q) ||
        p.titleEn.toLowerCase().includes(q) ||
        p.clientName.toLowerCase().includes(q) ||
        p.industry.toLowerCase().includes(q) ||
        p.summaryVi.toLowerCase().includes(q) ||
        p.summaryEn.toLowerCase().includes(q)
      );
    });
  }, [publishedProjects, searchTerm, selectedCategory, selectedStyle]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, filtered.length]);

  const activePreview = filtered[hoveredIdx] || filtered[0];
  const lightboxProject = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  const hasFilters = searchTerm.trim() !== '' || selectedCategory !== 'All' || selectedStyle !== 'All';

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-7 sm:py-9 lg:py-11">
      {/* Compact Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#111111]/12">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
            {t(
              `Danh mục Tác phẩm · ${publishedProjects.length} dự án xác thực`,
              `Selected Archive · ${publishedProjects.length} Verified Works`
            )}
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#111111] leading-[1.08]">
            {t('Dự án & Case Studies', 'Portfolio & Case Studies')}
          </h1>
          <p className="text-xs sm:text-sm text-[#444444] leading-relaxed">
            {t(
              'Tổng hợp dự án thương hiệu, bao bì, minh họa mỹ thuật và không gian tiêu biểu từ Độc Mác Design.',
              'Curated commissions spanning brand identity, packaging, folk illustration, and Wabi-Sabi brand spaces.'
            )}
          </p>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
          <button
            type="button"
            onClick={() => setViewMode('gallery')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-mono-tech uppercase whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
              viewMode === 'gallery'
                ? 'bg-[#111111] text-white border-[#111111]'
                : 'bg-white text-[#444444] border-[#111111]/15 hover:text-[#111111]'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            {t('Triển lãm', 'Editorial')}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid3')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-mono-tech uppercase whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
              viewMode === 'grid3'
                ? 'bg-[#111111] text-white border-[#111111]'
                : 'bg-white text-[#444444] border-[#111111]/15 hover:text-[#111111]'
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5" />
            {t('Lưới', 'Grid')}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('index')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-mono-tech uppercase whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
              viewMode === 'index'
                ? 'bg-[#111111] text-white border-[#111111]'
                : 'bg-white text-[#444444] border-[#111111]/15 hover:text-[#111111]'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            {t('Mục lục', 'Index')}
          </button>
        </div>
      </div>

      {/* Single-Row Compact Filter Toolbar */}
      <div className="py-3 border-b border-[#111111]/12 flex flex-col md:flex-row md:items-center gap-2.5">
        <div className="relative flex-1 min-w-0 md:max-w-sm">
          <Search className="w-3.5 h-3.5 text-[#444444] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t('Tìm dự án, ngành hàng, từ khóa...', 'Search works, industry, keyword...')}
            className="w-full h-9 bg-white border border-[#111111]/15 pl-9 pr-3 text-xs sm:text-sm text-[#111111] focus:outline-none focus:border-[#A00000]"
          />
        </div>

        <div className="grid grid-cols-2 sm:flex items-center gap-2 flex-wrap md:flex-nowrap md:ml-auto">
          <select
            aria-label={t('Lọc theo dịch vụ', 'Filter by discipline')}
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="h-9 bg-white border border-[#111111]/15 px-2.5 text-xs font-mono-tech text-[#111111] focus:outline-none focus:border-[#A00000] min-w-0"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? t('Dịch vụ: Tất cả', 'Discipline: All') : cat}
              </option>
            ))}
          </select>

          <select
            id="style-filter"
            aria-label={t('Lọc theo phong cách', 'Filter by style')}
            value={selectedStyle}
            onChange={(e) => setSelectedStyle(e.target.value)}
            className="h-9 bg-white border border-[#111111]/15 px-2.5 text-xs font-mono-tech text-[#111111] focus:outline-none focus:border-[#A00000] min-w-0"
          >
            {styles.map((s) => (
              <option key={s} value={s}>
                {s === 'All' ? t('Phong cách: Tất cả', 'Style: All') : s}
              </option>
            ))}
          </select>

          <div className="col-span-2 sm:col-span-1 flex items-center justify-between sm:justify-end gap-2 pl-1">
            <span className="text-[11px] font-mono-tech text-[#444444] whitespace-nowrap">
              {filtered.length}/{publishedProjects.length} {t('dự án', 'works')}
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                  setSelectedStyle('All');
                }}
                className="h-8 px-2.5 border border-[#A00000]/35 text-[11px] font-mono-tech uppercase text-[#A00000] hover:bg-[#A00000] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                {t('Xóa lọc', 'Reset')}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Single-Row Scrollable Quick Category Strip (Mobile + Desktop) */}
      <div className="py-2.5 border-b border-[#111111]/10 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1 text-[11px] font-mono-tech transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              selectedCategory === cat
                ? 'bg-[#A00000] text-white'
                : 'bg-white border border-[#111111]/12 text-[#444444] hover:border-[#111111]'
            }`}
          >
            {cat === 'All' ? t('Tất cả', 'All') : cat}
          </button>
        ))}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="py-24 text-center space-y-4">
          <p className="font-editorial text-2xl text-[#111111]">
            {t('Không tìm thấy dự án phù hợp.', 'No matching projects found.')}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All');
              setSelectedStyle('All');
            }}
            className="px-5 py-2.5 bg-[#111111] text-white text-xs font-mono-tech uppercase cursor-pointer"
          >
            {t('Đặt lại bộ lọc', 'Reset Filters')}
          </button>
        </div>
      ) : viewMode === 'gallery' ? (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-8 md:gap-x-6">
          {filtered.map((project, idx) => {
            const altText =
              (lang === 'vi' ? project.coverAltVi : project.coverAltEn) ||
              (lang === 'vi' ? project.titleVi : project.titleEn);
            return (
              <article
                key={project.id}
                className={idx % 3 === 0 ? 'lg:col-span-7' : 'lg:col-span-5'}
              >
                <div className="relative">
                  <Link to={`/works/${project.slug}`} data-cursor="view" className="block group">
                    <CurtainReveal delay={idx % 2 === 0 ? 0 : 0.08}>
                      <MediaFrame
                        src={project.thumbImage || project.coverImage}
                        srcSet={project.coverSrcSet}
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        alt={altText}
                        title={project.coverTitle || altText}
                        width={project.coverWidth}
                        height={project.coverHeight}
                        aspectClass={idx % 3 === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'}
                        priority={idx < 2}
                        overlayKicker={`${project.category} · ${project.year}`}
                        overlayMeta={t('Mở Case Study', 'Open Case Study')}
                        showHoverArrow
                        sampleNotice={
                          project.isSampleVisual
                            ? t('Ảnh biên tập mẫu · Thay trong CMS', 'Editorial visual · CMS replaceable')
                            : undefined
                        }
                      />
                    </CurtainReveal>
                  </Link>
                  <button
                    type="button"
                    data-cursor="zoom"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={t('Xem ảnh lớn', 'Inspect image')}
                    className="absolute top-3.5 right-3.5 w-8 h-8 bg-[#111111]/75 text-white hover:bg-[#A00000] transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <Link to={`/works/${project.slug}`} className="block mt-4 space-y-2 group">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech text-[#444444]">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.industry}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.year}</span>
                  </div>
                  <h2 className="font-editorial text-2xl sm:text-3xl text-[#111111] group-hover:text-[#A00000] transition-colors">
                    {lang === 'vi' ? project.titleVi : project.titleEn}
                  </h2>
                  <p className="text-sm text-[#444444] leading-relaxed">
                    {lang === 'vi' ? project.summaryVi : project.summaryEn}
                  </p>
                </Link>
              </article>
            );
          })}
        </div>
      ) : viewMode === 'grid3' ? (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-7 lg:gap-x-6 lg:gap-y-8">
          {filtered.map((project, idx) => {
            const altText =
              (lang === 'vi' ? project.coverAltVi : project.coverAltEn) ||
              (lang === 'vi' ? project.titleVi : project.titleEn);
            return (
              <article key={project.id} className="group">
                <TiltCard maxTilt={4}>
                  <div className="relative">
                    <Link to={`/works/${project.slug}`} data-cursor="view" className="block">
                      <MediaFrame
                        src={project.thumbImage || project.coverImage}
                        srcSet={project.coverSrcSet}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        alt={altText}
                        title={project.coverTitle || altText}
                        width={project.coverWidth}
                        height={project.coverHeight}
                        aspectClass="aspect-[4/3]"
                        priority={idx < 3}
                        overlayKicker={project.style}
                        overlayMeta={project.year}
                        showHoverArrow
                      />
                    </Link>
                    <button
                      type="button"
                      data-cursor="zoom"
                      onClick={() => setLightboxIdx(idx)}
                      aria-label={t('Xem ảnh lớn', 'Inspect image')}
                      className="absolute top-3 right-3 w-8 h-8 bg-[#111111]/75 text-white hover:bg-[#A00000] transition-colors flex items-center justify-center cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </TiltCard>
                <Link to={`/works/${project.slug}`} className="block mt-3.5 space-y-1.5">
                  <p className="text-[11px] font-mono-tech text-[#444444]">
                    {project.category} · {project.year}
                  </p>
                  <h2 className="font-editorial text-xl text-[#111111] group-hover:text-[#A00000] transition-colors leading-snug">
                    {lang === 'vi' ? project.titleVi : project.titleEn}
                  </h2>
                </Link>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-[#111111]/12 divide-y divide-[#111111]/10">
            {filtered.map((project, idx) => {
              const isActive = idx === hoveredIdx;
              return (
                <Link
                  key={project.id}
                  to={`/works/${project.slug}`}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onFocus={() => setHoveredIdx(idx)}
                  className={`p-5 flex items-baseline justify-between gap-4 transition-colors ${
                    isActive ? 'bg-[#F5F2EB]' : 'hover:bg-[#F5F2EB]/60'
                  }`}
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span className="font-mono-tech text-xs text-[#A00000] shrink-0">
                      {project.year}
                    </span>
                    <div className="min-w-0">
                      <p className="font-editorial text-xl text-[#111111]">
                        {lang === 'vi' ? project.titleVi : project.titleEn}
                      </p>
                      <p className="text-xs font-mono-tech text-[#444444] mt-0.5">
                        {project.category} · {project.industry} · {project.style}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-[#A00000]" />
                </Link>
              );
            })}
          </div>

          {activePreview && (
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
              <MediaFrame
                src={activePreview.coverImage}
                alt={
                  (lang === 'vi' ? activePreview.coverAltVi : activePreview.coverAltEn) ||
                  (lang === 'vi' ? activePreview.titleVi : activePreview.titleEn)
                }
                title={activePreview.coverTitle}
                width={activePreview.coverWidth}
                height={activePreview.coverHeight}
                aspectClass="aspect-[4/3]"
                overlayKicker={activePreview.clientName}
                overlayMeta={activePreview.category}
              />
              <p className="text-sm text-[#444444] leading-relaxed">
                {lang === 'vi' ? activePreview.summaryVi : activePreview.summaryEn}
              </p>
              <Link
                to={`/works/${activePreview.slug}`}
                className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase text-[#A00000] hover:text-[#111111]"
              >
                {t('Đọc Case Study đầy đủ', 'Read Full Case Study')}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Lightbox Modal with Keyboard Navigation */}
      {lightboxProject && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#111111]/95 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 p-3 text-white hover:text-[#A00000] cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length);
                }}
                aria-label="Previous image"
                className="absolute left-3 sm:left-6 p-3 text-white/80 hover:text-white cursor-pointer"
              >
                <ChevronLeft className="w-7 h-7" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx + 1) % filtered.length);
                }}
                aria-label="Next image"
                className="absolute right-3 sm:right-6 p-3 text-white/80 hover:text-white cursor-pointer"
              >
                <ChevronRight className="w-7 h-7" />
              </button>
            </>
          )}

          <div
            className="max-w-5xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxProject.coverImage}
              alt={
                (lang === 'vi' ? lightboxProject.coverAltVi : lightboxProject.coverAltEn) ||
                (lang === 'vi' ? lightboxProject.titleVi : lightboxProject.titleEn)
              }
              title={lightboxProject.coverTitle}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-auto max-w-full object-contain"
            />
            <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-white border-t border-white/15 pt-3">
              <div>
                <p className="font-editorial text-xl">
                  {lang === 'vi' ? lightboxProject.titleVi : lightboxProject.titleEn}
                </p>
                <p className="text-xs font-mono-tech text-white/65">
                  {lightboxProject.category} · {lightboxProject.year} · {lightboxIdx + 1}/{filtered.length}
                </p>
              </div>
              <Link
                to={`/works/${lightboxProject.slug}`}
                onClick={() => setLightboxIdx(null)}
                className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase text-[#E7DFD2] hover:text-white"
              >
                {t('Mở Case Study', 'Open Case Study')}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
