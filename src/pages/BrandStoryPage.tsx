import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useStudio } from '../context/StudioContext';

export function BrandStoryPage() {
  const { t, lang, projects } = useStudio();
  const [activeChapter, setActiveChapter] = useState(0);

  const chapters = useMemo(() => {
    const published = projects.filter((p) => p.status === 'published');
    return published.slice(0, 6);
  }, [projects]);

  const scrollToChapter = (idx: number) => {
    setActiveChapter(idx);
    const el = document.getElementById(`story-chapter-${idx}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-[#111111] text-white min-h-screen">
      {/* Editorial Story Masthead */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-8 border-b border-white/15 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-3xl">
          <p className="text-[11px] font-mono-tech uppercase tracking-[0.22em] text-[#B49B70] inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            {t('Trình chiếu Câu chuyện Thương hiệu · 06 Chương', 'Interactive Brand Story · 06 Chapters')}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.04]">
            {t('Hành Trình Sáng Tạo Qua Từng Chương.', 'Selected Craft Told in Chapters.')}
          </h1>
          <p className="text-sm text-white/70 max-w-2xl leading-relaxed">
            {t(
              'Cuộn mượt qua các dự án tiêu biểu của Độc Mác theo phong cách tạp chí nghệ thuật — từ bối cảnh văn hóa, hệ màu khoáng chất đến thành phẩm cuối cùng.',
              'Scroll through flagship DOCMAC engagements curated like a living monograph—from cultural thesis and mineral palettes to finished craft.'
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to="/profile"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#A00000] text-white text-xs font-mono-tech uppercase tracking-[0.12em] hover:bg-white hover:text-[#111111] transition-colors"
          >
            {t('Xuất Hồ sơ Năng lực PDF', 'Export Profile PDF')}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* Sticky Chapter Index Strip */}
      <div className="sticky top-[58px] sm:top-[64px] z-30 bg-[#111111]/95 backdrop-blur-md border-b border-white/12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {chapters.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => scrollToChapter(idx)}
              className={`px-3 py-1.5 text-[11px] font-mono-tech whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                activeChapter === idx
                  ? 'bg-[#A00000] border-[#A00000] text-white'
                  : 'border-white/15 text-white/70 hover:text-white hover:border-white/40'
              }`}
            >
              {String(idx + 1).padStart(2, '0')} · {lang === 'vi' ? proj.clientName : proj.clientName}
            </button>
          ))}
        </div>
      </div>

      {/* Magazine Story Chapters */}
      <div className="divide-y divide-white/12">
        {chapters.map((proj, idx) => {
          const reverse = idx % 2 === 1;
          return (
            <motion.article
              key={proj.id}
              id={`story-chapter-${idx}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              onViewportEnter={() => setActiveChapter(idx)}
              viewport={{ once: false, amount: 0.35 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center scroll-mt-32"
            >
              <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
                <Link to={`/works/${proj.slug}`} data-cursor="view" className="block group overflow-hidden border border-white/12 bg-black">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={proj.coverImage}
                      alt={lang === 'vi' ? proj.titleVi : proj.titleEn}
                      loading={idx < 2 ? 'eager' : 'lazy'}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 bg-[#111111]/85 border border-white/15 px-3 py-1 text-[10px] font-mono-tech uppercase tracking-[0.18em] text-[#B49B70]">
                      Chapter {String(idx + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}
                    </span>
                  </div>
                </Link>
              </div>

              <div className={`lg:col-span-5 space-y-5 ${reverse ? 'lg:order-1' : ''}`}>
                <div className="flex items-center gap-2 text-[11px] font-mono-tech uppercase text-[#B49B70]">
                  <span>{proj.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{proj.year}</span>
                </div>

                <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.08]">
                  {lang === 'vi' ? proj.titleVi : proj.titleEn}
                </h2>

                <p className="text-sm sm:text-base text-white/75 leading-[1.8]">
                  {lang === 'vi' ? proj.summaryVi : proj.summaryEn}
                </p>

                <div className="pt-2 space-y-2">
                  <p className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-white/45 inline-flex items-center gap-1.5">
                    <Layers className="w-3 h-3" />
                    {t('Bảng sắc độ chương này', 'Chapter Color System')}
                  </p>
                  <div className="flex items-center gap-2">
                    {proj.palette.slice(0, 5).map((hex) => (
                      <div key={hex} className="space-y-1 text-center">
                        <span className="block w-10 h-6 border border-white/20" style={{ backgroundColor: hex }} />
                        <span className="block text-[9px] font-mono-tech text-white/45">{hex}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 flex flex-wrap items-center gap-4">
                  <Link
                    to={`/works/${proj.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#111111] text-xs font-mono-tech uppercase tracking-[0.12em] hover:bg-[#A00000] hover:text-white transition-colors"
                  >
                    {t('Đọc Case Study đầy đủ', 'Open Full Case Study')}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to={`/start-a-project?ref=${encodeURIComponent(proj.titleEn)}`}
                    className="text-xs font-mono-tech uppercase text-[#B49B70] hover:text-white underline underline-offset-4"
                  >
                    {t('Làm dự án tương tự', 'Commission Similar')}
                  </Link>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <section className="border-t border-white/15 bg-[#A00000] text-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-[11px] font-mono-tech uppercase tracking-[0.18em] text-white/75">
              {t('Chương tiếp theo', 'Next Chapter')}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl mt-1">
              {t('Khám phá Thư viện Vật liệu & Ép kim.', 'Explore our Tactile Swatch Room.')}
            </h2>
          </div>
          <Link
            to="/materials"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-[#111111] text-xs font-mono-tech uppercase tracking-[0.14em] hover:bg-[#111111] hover:text-white transition-colors shrink-0"
          >
            {t('Mở Swatch Room', 'Open Swatch Room')}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
