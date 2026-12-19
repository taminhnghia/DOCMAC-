import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { MediaFrame } from '../components/MediaFrame';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';

export function CaseStudyPage() {
  const { slug } = useParams();
  const { lang, t, projects } = useStudio();
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  const published = projects.filter((p) => p.status === 'published');
  const currentIdx = published.findIndex((p) => p.slug === slug);
  const project = published[currentIdx];

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-28 text-center space-y-6">
        <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">404 · Archive</p>
        <h1 className="font-editorial text-4xl text-[#111111]">
          {t('Không tìm thấy Case Study này.', 'Case Study not found.')}
        </h1>
        <Link
          to="/works"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#111111] text-white text-xs font-mono-tech uppercase"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('Quay lại Danh mục Dự án', 'Back to Portfolio')}
        </Link>
      </div>
    );
  }

  const nextProject = published[(currentIdx + 1) % published.length];
  const relatedProjects = published.filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <div>
      {/* 01. Full-screen Project Hero */}
      <section className="relative min-h-[50vh] sm:min-h-[60vh] bg-[#111111] text-white flex items-end overflow-hidden">
        <img
          src={project.coverImage}
          alt={
            (lang === 'vi' ? project.coverAltVi : project.coverAltEn) ||
            (lang === 'vi' ? project.titleVi : project.titleEn)
          }
          title={project.coverTitle || (lang === 'vi' ? project.titleVi : project.titleEn)}
          width={project.coverWidth}
          height={project.coverHeight}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/25" />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-12">
          <Link
            to="/works"
            className="inline-flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-[0.16em] text-white/75 hover:text-white mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {t('Danh mục Dự án', 'All Works')}
          </Link>

          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-tech text-[#E7DFD2] mb-2">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.industry}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl leading-[1.08] max-w-4xl">
            {lang === 'vi' ? project.titleVi : project.titleEn}
          </h1>
        </div>
      </section>

      {/* 02–06. Overview & Accession Metadata */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-9 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-b border-[#111111]/12 pb-10">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
              {t('Tổng quan Dự án', 'Project Overview')}
            </p>
            <p className="font-editorial text-2xl sm:text-3xl text-[#111111] leading-snug">
              {lang === 'vi' ? project.summaryVi : project.summaryEn}
            </p>
            {project.isSampleVisual && (
              <p className="text-xs font-mono-tech text-[#444444] border border-[#111111]/15 bg-white px-4 py-3">
                {t(
                  'Ghi chú biên tập: Tên dự án được tham chiếu từ danh mục chính thức của docmac.design. Hình ảnh minh họa hiện là ảnh biên tập mẫu — quản trị viên có thể thay thế ảnh tác phẩm gốc độ phân giải cao trong Admin CMS.',
                  'Curatorial Note: Project title is referenced from official docmac.design records. Current visuals are editorial study imagery — studio admins can upload original high-res assets via Admin CMS.'
                )}
              </p>
            )}
          </div>

          <dl className="lg:col-span-5 grid grid-cols-2 gap-x-6 gap-y-6 text-sm border-t lg:border-t-0 lg:border-l border-[#111111]/12 pt-8 lg:pt-0 lg:pl-10">
            <div>
              <dt className="text-xs font-mono-tech uppercase text-[#444444] mb-1">{t('Khách hàng', 'Client')}</dt>
              <dd className="font-medium text-[#111111]">{project.clientName}</dd>
            </div>
            <div>
              <dt className="text-xs font-mono-tech uppercase text-[#444444] mb-1">{t('Ngành hàng', 'Industry')}</dt>
              <dd className="font-medium text-[#111111]">{project.industry}</dd>
            </div>
            <div>
              <dt className="text-xs font-mono-tech uppercase text-[#444444] mb-1">{t('Năm thực hiện', 'Year')}</dt>
              <dd className="font-mono-tech text-[#111111]">{project.year}</dd>
            </div>
            <div>
              <dt className="text-xs font-mono-tech uppercase text-[#444444] mb-1">{t('Phong cách', 'Aesthetic')}</dt>
              <dd className="font-medium text-[#111111]">{project.style}</dd>
            </div>
            <div className="col-span-2 pt-3 border-t border-[#111111]/10">
              <dt className="text-xs font-mono-tech uppercase text-[#444444] mb-2">{t('Phạm vi triển khai', 'Scope of Work')}</dt>
              <dd className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-[#111111]">
                {project.deliverables.map((item, idx) => (
                  <span key={item}>
                    {item}
                    {idx < project.deliverables.length - 1 ? ' ·' : ''}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        {/* 07–11. Challenge & Creative Concept */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-16 border-b border-[#111111]/12">
          <div className="lg:col-span-6 space-y-3">
            <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
              01. {t('Bối cảnh & Thách thức', 'Background & Business Challenge')}
            </p>
            <p className="text-base text-[#444444] leading-[1.85]">
              {lang === 'vi' ? project.challengeVi : project.challengeEn}
            </p>
          </div>
          <div className="lg:col-span-6 space-y-3">
            <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
              02. {t('Chiến lược & Ý tưởng Thiết kế', 'Creative Strategy & Design Concept')}
            </p>
            <p className="text-base text-[#444444] leading-[1.85]">
              {lang === 'vi' ? project.conceptVi : project.conceptEn}
            </p>
          </div>
        </div>

        {/* 12–17. Visual Showcase & Color System + Lightbox Trigger */}
        <div className="py-16 space-y-12 border-b border-[#111111]/12">
          <div className="relative group">
            <MediaFrame
              src={project.coverImage}
              alt={
                (lang === 'vi' ? project.coverAltVi : project.coverAltEn) ||
                (lang === 'vi' ? project.titleVi : project.titleEn)
              }
              title={project.coverTitle || (lang === 'vi' ? project.titleVi : project.titleEn)}
              width={project.coverWidth}
              height={project.coverHeight}
              aspectClass="aspect-[16/9]"
              caption={
                (lang === 'vi' ? project.coverCaptionVi : project.coverCaptionEn) ||
                t(
                  'Fig. 01 — Toàn cảnh ngôn ngữ thị giác và cấu trúc chất liệu chủ đạo.',
                  'Fig. 01 — Primary visual language and tactile material composition.'
                )
              }
            />
            <button
              type="button"
              onClick={() => setLightboxSrc(project.coverImage)}
              aria-label="Open full-screen viewer"
              className="absolute top-4 right-4 bg-[#111111]/80 text-white px-3.5 py-2 text-xs font-mono-tech uppercase inline-flex items-center gap-1.5 hover:bg-[#A00000] transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              {t('Toàn màn hình', 'Inspect')}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-4">
              <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
                03. {t('Hệ màu & Vật liệu', 'Color System & Materiality')}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {project.palette.map((hex) => (
                  <div key={hex} className="bg-white border border-[#111111]/12 p-2.5">
                    <div className="h-16 w-full border border-[#111111]/10" style={{ backgroundColor: hex }} />
                    <p className="mt-2 font-mono-tech text-xs text-[#111111]">{hex}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-[#444444] leading-relaxed pt-2">
                {t(
                  'Cân bằng sắc độ giữa nền trung tính tự nhiên, cấu trúc đen carbon và điểm nhấn đỏ son hoặc ánh kim mộc để giữ độ bền thị giác lâu dài.',
                  'Balancing natural neutral grounds, carbon charcoal structure, and restrained cinnabar or ochre focal accents for enduring visual poise.'
                )}
              </p>
            </div>

            <div className="md:col-span-7 space-y-6">
              {(project.galleryImages && project.galleryImages.length > 0
                ? project.galleryImages.slice(0, 2)
                : []
              ).map((boardUrl, idx) => (
                <div key={boardUrl} className="relative group">
                  <MediaFrame
                    src={boardUrl}
                    alt={`${lang === 'vi' ? project.titleVi : project.titleEn} — Board ${idx + 2}`}
                    aspectClass="aspect-[16/10]"
                    caption={t(
                      `Fig. 0${idx + 2} — Bảng trình bày chi tiết gốc từ docmac.design (${project.clientName}).`,
                      `Fig. 0${idx + 2} — Original presentation board from docmac.design (${project.clientName}).`
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxSrc(boardUrl)}
                    aria-label="Open full-screen board viewer"
                    className="absolute top-3 right-3 bg-[#111111]/80 text-white px-3 py-1.5 text-[11px] font-mono-tech uppercase inline-flex items-center gap-1.5 hover:bg-[#A00000] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3 h-3" />
                    {t('Phóng to', 'Inspect')}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Sketch / Monochrome Study vs Final Craft Slider */}
          <div className="pt-8 border-t border-[#111111]/10 space-y-4">
            <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
              04. {t('Đối chiếu Phác thảo ↔ Thành phẩm', 'Study ↔ Final Craft Comparison')}
            </p>
            <BeforeAfterSlider
              beforeSrc={project.coverImage}
              afterSrc={project.coverImage}
              beforeLabel={t('Nghiên cứu bố cục', 'Monochrome Study')}
              afterLabel={t('Thành phẩm hoàn thiện', 'Final Artwork')}
              caption={t(
                `Kéo thanh trượt để đối chiếu sắc độ, tương phản bố cục và màu sắc hoàn thiện của dự án ${project.titleVi}.`,
                `Drag to compare monochrome compositional balance against final color execution for ${project.titleEn}.`
              )}
            />
          </div>
        </div>

        {/* 21–24. Credits, Start Similar Project & Next Navigation */}
        <div className="py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-[#111111]/12">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-xs font-mono-tech uppercase tracking-[0.18em] text-[#444444]">
              {t('Thực hiện bởi', 'Creative Credits')}
            </p>
            <p className="font-editorial text-2xl text-[#111111]">
              DOCMAC Design Studio · Ho Chi Minh City, Vietnam
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            {project.sourceUrl && (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3.5 text-xs font-mono-tech tracking-[0.1em] uppercase border border-[#111111]/25 text-[#111111] hover:border-[#A00000] hover:text-[#A00000] transition-colors"
              >
                {t('Xem bản gốc docmac.design', 'View on docmac.design')} ↗
              </a>
            )}
            <Link
              to={`/start-a-project?ref=${encodeURIComponent(project.titleEn)}`}
              className="px-6 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-white"
              style={{ backgroundColor: 'var(--docmac-crimson)' }}
            >
              {t('Khởi tạo Dự án Tương tự', 'Start a Similar Project')}
            </Link>
          </div>
        </div>

        {/* Related & Next Project */}
        <div className="pt-16 space-y-10">
          <div className="flex items-center justify-between">
            <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#444444]">
              {t('Dự án Liên quan', 'Related Works')}
            </p>
            {nextProject && (
              <Link
                to={`/works/${nextProject.slug}`}
                className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase text-[#A00000] hover:text-[#111111]"
              >
                {t('Dự án kế tiếp', 'Next Project')}: {lang === 'vi' ? nextProject.titleVi : nextProject.titleEn}
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedProjects.map((rel) => (
              <Link key={rel.id} to={`/works/${rel.slug}`} className="group block">
                <MediaFrame
                  src={rel.coverImage}
                  alt={lang === 'vi' ? rel.titleVi : rel.titleEn}
                  aspectClass="aspect-[16/10]"
                />
                <div className="mt-3 space-y-1">
                  <p className="text-xs font-mono-tech text-[#444444]">{rel.category} · {rel.year}</p>
                  <h3 className="font-editorial text-2xl text-[#111111] group-hover:text-[#A00000] transition-colors">
                    {lang === 'vi' ? rel.titleVi : rel.titleEn}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxSrc && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#111111]/95 flex items-center justify-center p-6"
          onClick={() => setLightboxSrc(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxSrc(null)}
            aria-label="Close lightbox"
            className="absolute top-6 right-6 p-3 text-white hover:text-[#A00000] cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={lightboxSrc}
            alt="Full screen artwork"
            referrerPolicy="no-referrer"
            className="max-h-[88vh] max-w-[92vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
