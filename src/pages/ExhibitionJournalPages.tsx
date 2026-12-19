import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { MediaFrame } from '../components/MediaFrame';

export function ExhibitionPage() {
  const { lang, t, artLibrary } = useStudio();
  const [mode, setMode] = useState<'curated' | 'immersive'>('curated');
  const [activeIndex, setActiveIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  const activeWork = artLibrary[activeIndex] || artLibrary[0];

  const prev = () => setActiveIndex((i) => (i - 1 + artLibrary.length) % artLibrary.length);
  const next = () => setActiveIndex((i) => (i + 1) % artLibrary.length);

  return (
    <div className="bg-[#111111] text-white min-h-[85vh]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 space-y-6 lg:space-y-8">
        {/* Header & Mode Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-white/15">
          <div className="space-y-2">
            <p className="text-[11px] font-mono-tech uppercase tracking-[0.22em] text-[#B49B70]">
              {t('Triển lãm Kỹ thuật số DOCMAC', 'DOCMAC Virtual Gallery')}
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-white">
              {t('Đối Thoại Giữa Di Sản & Đương Đại', 'Dialogues: Heritage × Contemporary')}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMode('curated')}
              className={`px-4 py-2.5 text-xs font-mono-tech uppercase cursor-pointer border transition-colors ${
                mode === 'curated'
                  ? 'bg-white text-[#111111] border-white'
                  : 'border-white/25 text-white/75 hover:text-white'
              }`}
            >
              {t('Phòng 2D Biên tập', '2D Curated Wing')}
            </button>
            <button
              type="button"
              onClick={() => setMode('immersive')}
              className={`px-4 py-2.5 text-xs font-mono-tech uppercase cursor-pointer border transition-colors ${
                mode === 'immersive'
                  ? 'bg-[#A00000] text-white border-[#A00000]'
                  : 'border-white/25 text-white/75 hover:text-white'
              }`}
            >
              {t('Chế độ Tĩnh lặng', 'Immersive Walk')}
            </button>
          </div>
        </div>

        {/* Active Exhibition Room */}
        {activeWork && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className={mode === 'immersive' ? 'lg:col-span-9' : 'lg:col-span-7'}>
              <div className="relative bg-black border border-white/15 p-3 sm:p-6">
                <img
                  src={activeWork.imageUrl}
                  alt={lang === 'vi' ? activeWork.titleVi : activeWork.titleEn}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[52vh] sm:max-h-[58vh] object-contain mx-auto"
                />
                <button
                  type="button"
                  onClick={() => setFullscreen(true)}
                  aria-label="Fullscreen view"
                  className="absolute bottom-5 right-5 bg-[#111111]/85 border border-white/25 px-3 py-2 text-xs font-mono-tech uppercase inline-flex items-center gap-1.5 hover:bg-[#A00000] transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  {t('Phóng lớn', 'Full Screen')}
                </button>
              </div>
            </div>

            <div className={`${mode === 'immersive' ? 'lg:col-span-3' : 'lg:col-span-5'} space-y-5`}>
              <p className="text-xs font-mono-tech text-[#B49B70]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(artLibrary.length).padStart(2, '0')} · {activeWork.accessionNo}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-white leading-tight">
                {lang === 'vi' ? activeWork.titleVi : activeWork.titleEn}
              </h2>
              <p className="text-xs font-mono-tech text-white/60">
                {activeWork.region} · {activeWork.period}
              </p>
              <p className="text-sm text-white/80 leading-relaxed">
                {lang === 'vi' ? activeWork.descriptionVi : activeWork.descriptionEn}
              </p>
              <p className="text-xs text-white/60 italic border-t border-white/12 pt-4">
                {lang === 'vi' ? activeWork.contemporaryAppVi : activeWork.contemporaryAppEn}
              </p>

              <div className="flex items-center gap-3 pt-3">
                <button
                  type="button"
                  onClick={prev}
                  className="p-3 border border-white/25 hover:bg-white hover:text-[#111111] transition-colors cursor-pointer"
                  aria-label="Previous artwork"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="p-3 border border-white/25 hover:bg-white hover:text-[#111111] transition-colors cursor-pointer"
                  aria-label="Next artwork"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <Link
                  to={`/art-library/${activeWork.slug}`}
                  className="ml-auto text-xs font-mono-tech uppercase tracking-wider text-[#E7DFD2] hover:text-white underline underline-offset-4"
                >
                  {t('Hồ sơ chi tiết', 'Full Dossier')}
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Interactive Exhibition Strip */}
        <div className="pt-6 border-t border-white/12 grid grid-cols-2 sm:grid-cols-5 gap-4">
          {artLibrary.map((work, idx) => (
            <button
              key={work.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`text-left p-2.5 border transition-colors cursor-pointer ${
                idx === activeIndex
                  ? 'border-[#A00000] bg-white/10'
                  : 'border-white/12 hover:border-white/35 opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={work.imageUrl}
                alt={work.titleEn}
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover mb-2"
              />
              <p className="text-[11px] font-mono-tech text-[#B49B70]">{work.accessionNo}</p>
              <p className="text-xs text-white truncate">{lang === 'vi' ? work.titleVi : work.titleEn}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Artwork Modal */}
      {fullscreen && activeWork && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center p-6"
          onClick={() => setFullscreen(false)}
        >
          <button
            type="button"
            onClick={() => setFullscreen(false)}
            className="absolute top-6 right-6 p-3 text-white hover:text-[#A00000] cursor-pointer"
            aria-label="Close fullscreen"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={activeWork.imageUrl}
            alt={activeWork.titleEn}
            referrerPolicy="no-referrer"
            className="max-h-[82vh] max-w-[92vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="mt-4 font-editorial text-lg text-white/90">
            {lang === 'vi' ? activeWork.titleVi : activeWork.titleEn} — {activeWork.accessionNo}
          </p>
        </div>
      )}
    </div>
  );
}

export function JournalPage() {
  const { lang, t, journalPosts } = useStudio();
  const published = journalPosts.filter((p) => p.status === 'published');

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 lg:py-12">
      <div className="pb-6 border-b border-[#111111]/12 space-y-2.5 max-w-3xl">
        <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
          {t('Tạp chí Sáng tạo Độc Mác', 'DOCMAC Journal')}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#111111] leading-[1.08]">
          {t('Nghiên Cứu Văn Hóa & Tư Duy Thiết Kế', 'Cultural Essays & Design Thinking')}
        </h1>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {published.map((post) => (
          <article key={post.id} className="group">
            <Link to={`/journal/${post.slug}`} className="block space-y-4">
              <MediaFrame
                src={post.coverImage}
                alt={lang === 'vi' ? post.titleVi : post.titleEn}
                aspectClass="aspect-[4/3]"
              />
              <div className="flex items-center gap-2 text-xs font-mono-tech text-[#444444]">
                <span>{post.category}</span>
                <span aria-hidden="true">·</span>
                <span>{post.dateLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{post.readTimeMinutes} {t('phút', 'min')}</span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#111111] group-hover:text-[#A00000] transition-colors leading-snug">
                {lang === 'vi' ? post.titleVi : post.titleEn}
              </h2>
              <p className="text-sm text-[#444444] leading-relaxed">
                {lang === 'vi' ? post.excerptVi : post.excerptEn}
              </p>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}

export function JournalDetailPage() {
  const { slug } = useParams();
  const { lang, t, journalPosts } = useStudio();
  const post = journalPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-28 text-center space-y-4">
        <h1 className="font-editorial text-3xl text-[#111111]">{t('Không tìm thấy bài viết.', 'Essay not found.')}</h1>
        <Link to="/journal" className="text-xs font-mono-tech uppercase text-[#A00000] underline">
          {t('Quay lại Tạp chí', 'Back to Journal')}
        </Link>
      </div>
    );
  }

  const paragraphs = (lang === 'vi' ? post.bodyVi : post.bodyEn).split('\n\n');

  return (
    <article className="max-w-4xl mx-auto px-5 sm:px-8 py-16 lg:py-24">
      <Link
        to="/journal"
        className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#444444] hover:text-[#111111] mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        {t('Tạp chí Sáng tạo', 'DOCMAC Journal')}
      </Link>

      <div className="space-y-4 pb-8 border-b border-[#111111]/12">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech text-[#A00000]">
          <span>{post.category}</span>
          <span aria-hidden="true">·</span>
          <span>{post.author}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readTimeMinutes} {t('phút đọc', 'min read')}</span>
        </div>
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#111111] leading-[1.1]">
          {lang === 'vi' ? post.titleVi : post.titleEn}
        </h1>
      </div>

      <div className="my-10">
        <MediaFrame
          src={post.coverImage}
          alt={lang === 'vi' ? post.titleVi : post.titleEn}
          aspectClass="aspect-[16/9]"
        />
      </div>

      <div className="max-w-2xl mx-auto space-y-6 text-base sm:text-lg text-[#111111]/90 leading-[1.85]">
        {paragraphs.map((para, idx) => (
          <p
            key={idx}
            className={
              idx === 0
                ? 'first-letter:text-5xl first-letter:font-editorial first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#A00000]'
                : ''
            }
          >
            {para}
          </p>
        ))}
      </div>
    </article>
  );
}
