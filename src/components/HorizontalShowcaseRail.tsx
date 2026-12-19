import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../data/docmacData';
import { useStudio } from '../context/StudioContext';

interface HorizontalShowcaseRailProps {
  projects: ProjectItem[];
}

export function HorizontalShowcaseRail({ projects }: HorizontalShowcaseRailProps) {
  const { lang, t } = useStudio();
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const scrollStartLeft = useRef(0);
  const movedRef = useRef(false);
  const [progress, setProgress] = useState(0);

  if (projects.length === 0) return null;

  const updateProgress = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? Math.min(100, Math.max(0, (el.scrollLeft / max) * 100)) : 0);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !trackRef.current) return;
    setIsDragging(true);
    movedRef.current = false;
    dragStartX.current = e.clientX;
    scrollStartLeft.current = trackRef.current.scrollLeft;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !trackRef.current) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 5) movedRef.current = true;
    trackRef.current.scrollLeft = scrollStartLeft.current - dx * 1.15;
    updateProgress();
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const nudge = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(540, el.clientWidth * 0.72), behavior: 'smooth' });
  };

  return (
    <section
      aria-label={t('Triển lãm kéo ngang', 'Horizontal Exhibition Rail')}
      className="bg-[#111111] text-white py-9 sm:py-10 lg:py-12 overflow-hidden border-y border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#B49B70]">
            {t('Hành lang Triển lãm', 'Exhibition Reel')}
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl text-white">
            {t('Kéo để Khám phá Tác phẩm', 'Drag Through the Archive')}
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label={t('Cuộn sang trái', 'Scroll left')}
            className="w-10 h-10 border border-white/25 hover:border-white hover:bg-white hover:text-[#111111] transition-colors flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label={t('Cuộn sang phải', 'Scroll right')}
            className="w-10 h-10 border border-white/25 hover:border-white hover:bg-white hover:text-[#111111] transition-colors flex items-center justify-center cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Drag Track */}
      <div
        ref={trackRef}
        data-cursor="drag"
        onScroll={updateProgress}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className={`flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar px-4 sm:px-6 lg:px-10 pb-3 select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {projects.map((project, idx) => {
          const title = lang === 'vi' ? project.titleVi : project.titleEn;
          const altText =
            (lang === 'vi' ? project.coverAltVi : project.coverAltEn) || title;
          return (
            <article
              key={project.id}
              data-cursor="view"
              className="shrink-0 w-[74vw] sm:w-[310px] lg:w-[340px] group"
            >
              <Link
                to={`/works/${project.slug}`}
                onClick={(e) => {
                  if (movedRef.current) e.preventDefault();
                }}
                draggable={false}
                className="block"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#1D1D1D]">
                  <img
                    src={project.thumbImage || project.coverImage}
                    srcSet={project.coverSrcSet}
                    sizes="(max-width: 640px) 78vw, 380px"
                    alt={altText}
                    title={project.coverTitle || title}
                    width={project.coverWidth}
                    height={project.coverHeight}
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono-tech text-white/80">
                    <span>{String(idx + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
                    <span>{project.year}</span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                    <p className="text-[11px] font-mono-tech uppercase tracking-[0.16em] text-[#E7DFD2]">
                      {project.category}
                    </p>
                    <span className="w-8 h-8 border border-white/40 group-hover:bg-[#A00000] group-hover:border-[#A00000] transition-colors flex items-center justify-center">
                      <ArrowUpRight className="w-4 h-4 text-white" />
                    </span>
                  </div>
                </div>
                <div className="mt-4 space-y-1">
                  <h3 className="font-editorial text-2xl text-white group-hover:text-[#E7DFD2] transition-colors leading-snug">
                    {title}
                  </h3>
                  <p className="text-xs text-white/60 line-clamp-1">
                    {project.clientName} · {project.style}
                  </p>
                </div>
              </Link>
            </article>
          );
        })}
      </div>

      {/* Scroll Progress Track */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mt-4">
        <div className="h-[1px] w-full bg-white/15 relative overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-[#A00000] transition-transform duration-150 origin-left"
            style={{
              width: '100%',
              transform: `scaleX(${Math.max(0.08, progress / 100)})`,
            }}
          />
        </div>
      </div>
    </section>
  );
}
