import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import {
  SERVICES_DATA,
  STUDIO_VISUALS,
  WORKING_PROCESS,
} from '../data/docmacData';
import { MediaFrame } from '../components/MediaFrame';
import { ClientLogoMarquee } from '../components/ClientLogoMarquee';

export function HomePage() {
  const { lang, t, siteSettings, projects, artLibrary, journalPosts } = useStudio();
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [showcaseMode, setShowcaseMode] = useState<'grid' | 'index'>('grid');
  const [hoveredProjIdx, setHoveredProjIdx] = useState(0);

  const featuredProjects = projects.filter((p) => p.status === 'published').slice(0, 6);
  const activePreviewProject = featuredProjects[hoveredProjIdx] || featuredProjects[0];
  const activeService = SERVICES_DATA[activeServiceIdx] || SERVICES_DATA[0];
  const activeStep = WORKING_PROCESS[activeStepIdx] || WORKING_PROCESS[0];

  const heroHeadline = lang === 'vi' ? siteSettings.heroHeadlineVi : siteSettings.heroHeadlineEn;
  const heroSubline = lang === 'vi' ? siteSettings.heroSublineVi : siteSettings.heroSublineEn;
  const manifestoTitle = lang === 'vi' ? siteSettings.manifestoTitleVi : siteSettings.manifestoTitleEn;

  return (
    <div>
      {/* SECTION 03: Full-Screen Cinematic Hero */}
      <section className="relative min-h-[92vh] w-full flex items-end bg-[#111111] text-white overflow-hidden">
        <img
          src={STUDIO_VISUALS.heroAtelier}
          alt="DOCMAC Design Studio Atelier"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
        />
        {/* Measured scrim guaranteeing >= 4.5:1 text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30" />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-36 pb-16 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-9 space-y-6">
              <p className="text-xs font-mono-tech tracking-[0.22em] uppercase text-[#E7DFD2]">
                {t(
                  'Independent Creative Design Studio · Thành lập 2017 · Việt Nam',
                  'Independent Creative Design Studio · Est. 2017 · Ho Chi Minh City, Vietnam'
                )}
              </p>

              <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[4.6rem] font-medium leading-[1.06] tracking-[-0.015em] text-white max-w-4xl">
                {heroHeadline}
              </h1>

              <p className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed font-light">
                {heroSubline}
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <Link
                  to="/works"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-white transition-colors"
                  style={{ backgroundColor: 'var(--docmac-crimson)' }}
                >
                  {t('Khám phá Dự án', 'Explore Our Works')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/start-a-project"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-white border border-white/40 hover:bg-white hover:text-[#111111] transition-colors"
                >
                  {t('Bắt đầu Dự án', 'Start a Project')}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-3 lg:text-right border-t lg:border-t-0 lg:border-l border-white/20 pt-5 lg:pt-0 lg:pl-6 space-y-1.5">
              <p className="text-xs font-mono-tech uppercase tracking-[0.16em] text-white/60">
                {t('Định hướng Sáng tạo', 'Curatorial Axis')}
              </p>
              <p className="text-sm text-white/90 leading-relaxed">
                Vietnamese Cultural Heritage × Wabi-Sabi Craft × Contemporary International Design
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Marquee Divider */}
      <div className="border-y border-[#111111]/12 bg-[#FFFFFF] py-3.5 overflow-hidden">
        <div className="animate-docmac-marquee text-xs font-mono-tech tracking-[0.2em] uppercase text-[#444444]">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="inline-flex items-center gap-8 px-4 whitespace-nowrap">
              <span>Brand Strategy</span>
              <span className="text-[#A00000]">·</span>
              <span>Brand Identity</span>
              <span className="text-[#A00000]">·</span>
              <span>Packaging Design</span>
              <span className="text-[#A00000]">·</span>
              <span>Vietnamese Cultural Illustration</span>
              <span className="text-[#A00000]">·</span>
              <span>Wabi-Sabi Interior & Brand Space</span>
              <span className="text-[#A00000]">·</span>
              <span>Digital Experience</span>
              <span className="text-[#A00000]">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Client Logo Infinite Marquee (docmac.design / Moreau inspired) */}
      <ClientLogoMarquee />

      {/* Concise Studio Snapshot Strip (Thông tin doanh nghiệp ngắn gọn) */}
      <section
        aria-label={t('Thông tin doanh nghiệp', 'Company Snapshot')}
        className="bg-[#F5F2EB] border-b border-[#111111]/12"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#111111]/12">
          <div className="py-6 lg:pr-6">
            <p className="text-[10px] font-mono-tech uppercase tracking-[0.18em] text-[#A00000] mb-1">
              {t('Pháp nhân', 'Legal Entity')}
            </p>
            <p className="text-sm font-medium text-[#111111] leading-snug">
              {t('Công ty TNHH Thiết kế Độc Mác', 'DOCMAC Design Co., Ltd.')}
            </p>
          </div>
          <div className="py-6 sm:px-6">
            <p className="text-[10px] font-mono-tech uppercase tracking-[0.18em] text-[#444444]/80 mb-1">
              {t('Thành lập', 'Established')}
            </p>
            <p className="text-sm font-medium text-[#111111] leading-snug font-mono-tech">
              2017 · HCMC
            </p>
          </div>
          <div className="py-6 sm:px-6">
            <p className="text-[10px] font-mono-tech uppercase tracking-[0.18em] text-[#444444]/80 mb-1">
              {t('Xưởng sáng tạo', 'Studio Address')}
            </p>
            <p className="text-sm text-[#111111] leading-snug">
              {lang === 'vi'
                ? '35 Lê Văn Huân, P. Tân Bình, TP. HCM'
                : '35 Le Van Huan, Tan Binh, HCMC'}
            </p>
          </div>
          <div className="py-6 sm:px-6">
            <p className="text-[10px] font-mono-tech uppercase tracking-[0.18em] text-[#444444]/80 mb-1">
              {t('Liên hệ nhanh', 'Direct Desk')}
            </p>
            <p className="text-sm text-[#111111] leading-snug font-mono-tech text-[13px]">
              0908 942 208
            </p>
            <p className="text-xs text-[#444444] mt-0.5">{siteSettings.contactEmail}</p>
          </div>
          <div className="py-6 lg:pl-6 flex flex-col justify-between gap-2">
            <div>
              <p className="text-[10px] font-mono-tech uppercase tracking-[0.18em] text-[#444444]/80 mb-1">
                {t('Lĩnh vực cốt lõi', 'Core Scope')}
              </p>
              <p className="text-xs text-[#111111] leading-relaxed">
                Branding · Packaging · Illustration · Interior
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: Studio Manifesto */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
              {t('Tuyên ngôn Độc Mác', 'Studio Manifesto')}
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl leading-[1.12] text-[#111111]">
              {manifestoTitle}
            </h2>
            <p className="text-base text-[#444444] leading-[1.8]">
              {t(
                'Tại Độc Mác Design, thiết kế không bắt đầu từ những khuôn mẫu có sẵn. Chúng tôi kết nối chiều sâu mỹ thuật truyền thống Việt Nam — từ tinh thần tranh dân gian Đông Hồ đến triết lý Wabi-Sabi mộc mạc — cùng tư duy chiến lược sắc bén để tạo nên những thương hiệu có linh hồn và sức sống bền vững.',
                'At DOCMAC Design, design never begins with off-the-shelf formulas. We weave Vietnamese fine art heritage—from Dong Ho woodblock discipline to Wabi-Sabi tactile restraint—into strategic brand systems built for commercial longevity.'
              )}
            </p>

            <div className="pt-4 border-t border-[#111111]/12 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  num: '01',
                  title: t('Gốc rễ Văn hóa', 'Cultural Roots'),
                  desc: t('Khai thác chất liệu bản địa Việt Nam một cách sâu sắc, không sao chép hời hợt.', 'Drawing from authentic Vietnamese craft rather than surface nostalgia.'),
                },
                {
                  num: '02',
                  title: t('Chiều sâu Mỹ thuật', 'Artistic Depth'),
                  desc: t('Đề cao nét vẽ tay thủ công, tỷ lệ hình học chuẩn mực và cảm xúc vật liệu.', 'Honoring hand-drawn craft, disciplined grids, and honest materials.'),
                },
                {
                  num: '03',
                  title: t('Tư duy Chiến lược', 'Strategic Clarity'),
                  desc: t('Mọi quyết định thị giác đều phục vụ định vị khác biệt và giá trị thương mại.', 'Every visual choice anchors commercial positioning and distinction.'),
                },
                {
                  num: '04',
                  title: t('Khả năng Đổi mới', 'Forward Craft'),
                  desc: t('Đối thoại tự tin với chuẩn mực thiết kế đương đại quốc tế và trải nghiệm số.', 'Fluently translating heritage into contemporary global and digital stages.'),
                },
              ].map((pillar) => (
                <div key={pillar.num} className="space-y-1.5">
                  <p className="text-xs font-mono-tech text-[#A00000]">{pillar.num}</p>
                  <h3 className="text-sm font-semibold text-[#111111]">{pillar.title}</h3>
                  <p className="text-sm text-[#444444] leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to="/studio"
                className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#111111] hover:text-[#A00000] transition-colors"
              >
                {t('Đọc câu chuyện & Triết lý Độc Mác', 'Read Studio Story & Philosophy')}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <MediaFrame
              src={STUDIO_VISUALS.craftSketching}
              alt={t('Quá trình phác thảo vẽ tay mỹ thuật tại xưởng Độc Mác', 'Hand-drawn botanical illustration process at DOCMAC atelier')}
              aspectClass="aspect-[4/3]"
              caption={t(
                'Fig. 01 — Nét vẽ mực tay và bảng màu đỏ son – đen carbon trong quá trình phát triển ý tưởng.',
                'Fig. 01 — Hand-inked linework and crimson-carbon material studies during concept exploration.'
              )}
            />
          </div>
        </div>
      </section>

      {/* SECTION 05: Featured Works (Taranto / Gega / Moreau Inspired Showcase) */}
      <section className="bg-white border-y border-[#111111]/10 py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#111111]/12">
            <div className="space-y-3">
              <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
                {t('Tuyển chọn Tác phẩm', 'Selected Works')}
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl text-[#111111]">
                {t('Dự án Tiêu biểu', 'Featured Case Studies')}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="inline-flex border border-[#111111]/15 bg-[#F5F2EB]/60">
                <button
                  type="button"
                  onClick={() => setShowcaseMode('grid')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] font-mono-tech uppercase cursor-pointer transition-colors ${
                    showcaseMode === 'grid'
                      ? 'bg-[#111111] text-white'
                      : 'text-[#444444] hover:text-[#111111]'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  {t('Triển lãm', 'Gallery')}
                </button>
                <button
                  type="button"
                  onClick={() => setShowcaseMode('index')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] font-mono-tech uppercase cursor-pointer transition-colors ${
                    showcaseMode === 'index'
                      ? 'bg-[#111111] text-white'
                      : 'text-[#444444] hover:text-[#111111]'
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                  {t('Mục lục tương tác', 'Interactive Index')}
                </button>
              </div>

              <Link
                to="/works"
                className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#111111] hover:text-[#A00000] transition-colors whitespace-nowrap"
              >
                {t('Xem tất cả', 'View All')}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {showcaseMode === 'grid' ? (
            <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-y-14 md:gap-x-10">
              {featuredProjects.map((project, index) => {
                const isWide = index === 0 || index === 3;
                const altText =
                  (lang === 'vi' ? project.coverAltVi : project.coverAltEn) ||
                  (lang === 'vi' ? project.titleVi : project.titleEn);
                return (
                  <article
                    key={project.id}
                    className={isWide ? 'md:col-span-7' : 'md:col-span-5'}
                  >
                    <Link to={`/works/${project.slug}`} className="block group">
                      <MediaFrame
                        src={project.coverImage}
                        alt={altText}
                        title={project.coverTitle || altText}
                        width={project.coverWidth}
                        height={project.coverHeight}
                        aspectClass={isWide ? 'aspect-[16/10]' : 'aspect-[4/3]'}
                        overlayKicker={`${project.category} · ${project.year}`}
                        overlayMeta={t('Xem Case Study chi tiết', 'Open Case Study')}
                        showHoverArrow
                        sampleNotice={
                          project.isSampleVisual
                            ? t('Ảnh biên tập mẫu · Thay trong CMS', 'Editorial visual · CMS replaceable')
                            : undefined
                        }
                      />
                      <div className="mt-4 space-y-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech text-[#444444]">
                          <span className="text-[#A00000]">0{index + 1}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.year}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.style}</span>
                        </div>
                        <h3 className="font-editorial text-2xl sm:text-[1.75rem] text-[#111111] group-hover:text-[#A00000] transition-colors leading-snug">
                          {lang === 'vi' ? project.titleVi : project.titleEn}
                        </h3>
                        <p className="text-sm text-[#444444] leading-relaxed max-w-xl">
                          {lang === 'vi' ? project.summaryVi : project.summaryEn}
                        </p>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 divide-y divide-[#111111]/12 border-b border-[#111111]/12">
                {featuredProjects.map((project, idx) => {
                  const isActive = idx === hoveredProjIdx;
                  return (
                    <Link
                      key={project.id}
                      to={`/works/${project.slug}`}
                      onMouseEnter={() => setHoveredProjIdx(idx)}
                      onFocus={() => setHoveredProjIdx(idx)}
                      className="py-6 flex items-baseline justify-between gap-6 group transition-colors"
                    >
                      <div className="flex items-baseline gap-5 min-w-0">
                        <span
                          className={`text-xs font-mono-tech shrink-0 ${
                            isActive ? 'text-[#A00000] font-semibold' : 'text-[#444444]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <h3
                            className={`font-editorial text-2xl sm:text-3xl leading-snug transition-colors ${
                              isActive ? 'text-[#A00000]' : 'text-[#111111] group-hover:text-[#A00000]'
                            }`}
                          >
                            {lang === 'vi' ? project.titleVi : project.titleEn}
                          </h3>
                          <p className="text-xs font-mono-tech text-[#444444] mt-1">
                            {project.category} · {project.industry} · {project.year}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                          isActive ? 'translate-x-1 -translate-y-0.5 text-[#A00000]' : 'text-[#444444]/40'
                        }`}
                      />
                    </Link>
                  );
                })}
              </div>

              {activePreviewProject && (
                <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
                  <Link to={`/works/${activePreviewProject.slug}`} className="block group">
                    <MediaFrame
                      src={activePreviewProject.coverImage}
                      alt={
                        (lang === 'vi' ? activePreviewProject.coverAltVi : activePreviewProject.coverAltEn) ||
                        (lang === 'vi' ? activePreviewProject.titleVi : activePreviewProject.titleEn)
                      }
                      title={activePreviewProject.coverTitle}
                      width={activePreviewProject.coverWidth}
                      height={activePreviewProject.coverHeight}
                      aspectClass="aspect-[4/3]"
                      overlayKicker={activePreviewProject.style}
                      overlayMeta={activePreviewProject.clientName}
                      showHoverArrow
                    />
                  </Link>
                  <p className="text-sm text-[#444444] leading-relaxed">
                    {lang === 'vi' ? activePreviewProject.summaryVi : activePreviewProject.summaryEn}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 06: Our Expertise (Large Editorial Typography + Interactive Visual) */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3">
            <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
              {t('Năng lực Chuyên môn', 'Our Expertise')}
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#111111]">
              {t('Bảy Trụ Cột Sáng Tạo', 'Seven Creative Disciplines')}
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#111111] hover:text-[#A00000] transition-colors"
          >
            {t('Khám phá chi tiết dịch vụ', 'Explore All Services')}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 divide-y divide-[#111111]/12 border-y border-[#111111]/12">
            {SERVICES_DATA.map((service, idx) => {
              const isActive = idx === activeServiceIdx;
              return (
                <button
                  key={service.slug}
                  type="button"
                  onMouseEnter={() => setActiveServiceIdx(idx)}
                  onFocus={() => setActiveServiceIdx(idx)}
                  onClick={() => setActiveServiceIdx(idx)}
                  className="w-full text-left py-5 flex items-baseline justify-between gap-6 group cursor-pointer transition-colors"
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={`text-xs font-mono-tech ${
                        isActive ? 'text-[#A00000] font-semibold' : 'text-[#444444]'
                      }`}
                    >
                      {service.number}.
                    </span>
                    <span
                      className={`font-editorial text-2xl sm:text-3xl transition-colors ${
                        isActive ? 'text-[#A00000]' : 'text-[#111111] group-hover:text-[#A00000]'
                      }`}
                    >
                      {lang === 'vi' ? service.titleVi : service.titleEn}
                    </span>
                  </div>
                  <ArrowRight
                    className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                      isActive ? 'translate-x-1 text-[#A00000]' : 'text-[#444444]/50'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <MediaFrame
              src={activeService.image}
              alt={lang === 'vi' ? activeService.titleVi : activeService.titleEn}
              aspectClass="aspect-[4/3]"
            />
            <div className="space-y-3 pt-1">
              <p className="text-xs font-mono-tech uppercase tracking-[0.16em] text-[#A00000]">
                {activeService.number}. {lang === 'vi' ? activeService.titleVi : activeService.titleEn}
              </p>
              <p className="text-sm text-[#444444] leading-relaxed">
                {lang === 'vi' ? activeService.descriptionVi : activeService.descriptionEn}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-5 text-xs font-mono-tech uppercase tracking-[0.14em]">
                <Link
                  to={`/services#${activeService.slug}`}
                  className="text-[#111111] hover:text-[#A00000] underline underline-offset-4"
                >
                  {t('Chi tiết dịch vụ', 'Service Details')}
                </Link>
                <Link
                  to={`/works/${activeService.relatedProjectSlug}`}
                  className="text-[#444444] hover:text-[#111111]"
                >
                  {t('Case Study liên quan', 'Related Case Study')} →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07: The Art of Vietnamese Heritage (Dark Museum Exhibition Wing) */}
      <section className="bg-[#111111] text-white py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-white/15 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs font-mono-tech uppercase tracking-[0.22em] text-[#B49B70]">
                {t('Phòng Trưng bày Di sản', 'Curatorial Wing')}
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl leading-[1.08] text-white">
                {t('Nghệ Thuật Di Sản Việt Nam', 'The Art of Vietnamese Heritage')}
              </h2>
              <p className="text-base text-white/75 max-w-2xl leading-relaxed">
                {t(
                  'Thư viện nghiên cứu và lưu trữ mỹ thuật bản địa do Độc Mác biên soạn — từ tranh khắc gỗ Đông Hồ, sơn mài truyền thống, tranh Hàng Trống đến gốm mộc và nghệ thuật chữ tiếng Việt.',
                  'An evolving curatorial archive researching Vietnamese craft—from Dong Ho woodblocks and Son Mai lacquerware to Hang Trong prints, raw ceramics, and Vietnamese typographic form.'
                )}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-4">
              <Link
                to="/art-library"
                className="px-6 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-white transition-colors"
                style={{ backgroundColor: 'var(--docmac-crimson)' }}
              >
                {t('Khám phá Thư viện Mỹ thuật', 'Explore Art Library')}
              </Link>
              {siteSettings.showVirtualGallery && (
                <Link
                  to="/exhibition"
                  className="px-6 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-white border border-white/30 hover:bg-white hover:text-[#111111] transition-colors"
                >
                  {t('Vào Triển lãm Ảo', 'Enter Virtual Gallery')}
                </Link>
              )}
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
            {artLibrary.slice(0, 3).map((item) => (
              <Link
                key={item.id}
                to={`/art-library/${item.slug}`}
                className="group block border border-white/12 p-5 hover:border-white/35 transition-colors"
              >
                <MediaFrame
                  src={item.imageUrl}
                  alt={lang === 'vi' ? item.titleVi : item.titleEn}
                  aspectClass="aspect-[4/3]"
                />
                <div className="mt-5 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono-tech text-[#B49B70]">
                    <span>{item.accessionNo}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                  </div>
                  <h3 className="font-editorial text-2xl text-white group-hover:text-[#E7DFD2] transition-colors">
                    {lang === 'vi' ? item.titleVi : item.titleEn}
                  </h3>
                  <p className="text-sm text-white/65 leading-relaxed line-clamp-3">
                    {lang === 'vi' ? item.descriptionVi : item.descriptionEn}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08 & 09: Behind the Craft + Interactive 6-Step Working Process */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
              {t('Quy trình Sáu Bước', 'Behind the Craft & Process')}
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#111111]">
              {t('Kỷ Luật Trong Từng Nét Thủ Công', 'Discipline Behind Every Craft')}
            </h2>
            <p className="text-sm text-[#444444] leading-relaxed">
              {t(
                'Từ nghiên cứu văn hóa, phác thảo tay, lựa chọn giấy – vật liệu đến giám sát in ấn và thi công không gian, quy trình 6 bước giúp khách hàng theo dõi minh bạch tiến độ qua Client Portal.',
                'From cultural research and hand sketching to material selection, prototyping, and final production, our six-step method keeps every milestone transparent via the Client Portal.'
              )}
            </p>
            <Link
              to="/process"
              className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#111111] hover:text-[#A00000] transition-colors"
            >
              {t('Xem chi tiết Quy trình & Client Portal', 'View Full Process & Portal')}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-7 space-y-8">
            {/* Step Selector Bar */}
            <div className="grid grid-cols-3 sm:grid-cols-6 border border-[#111111]/15 bg-white">
              {WORKING_PROCESS.map((step, idx) => {
                const selected = idx === activeStepIdx;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={`py-4 px-2 text-center border-r last:border-r-0 border-[#111111]/10 transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#111111] text-white'
                        : 'text-[#444444] hover:bg-[#F5F2EB] hover:text-[#111111]'
                    }`}
                  >
                    <span className="block font-mono-tech text-xs opacity-70">{step.number}</span>
                    <span className="block text-xs font-medium mt-1 whitespace-nowrap">
                      {lang === 'vi' ? step.titleVi : step.titleEn}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Step Detail Card */}
            <div className="bg-white border border-[#111111]/12 p-8 sm:p-10 space-y-5">
              <div className="flex items-baseline justify-between gap-4 border-b border-[#111111]/10 pb-4">
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#111111]">
                  {activeStep.number}. {lang === 'vi' ? `${activeStep.titleVi} — ${activeStep.titleEn}` : activeStep.titleEn}
                </h3>
                <span className="text-xs font-mono-tech text-[#A00000] uppercase">
                  {t('Giai đoạn', 'Phase')} {activeStep.number}/06
                </span>
              </div>
              <p className="text-base text-[#444444] leading-relaxed">
                {lang === 'vi' ? activeStep.detailVi : activeStep.detailEn}
              </p>
              <div className="pt-2 text-xs font-mono-tech text-[#111111]">
                <span className="text-[#444444] uppercase mr-2">{t('Đầu ra chính:', 'Primary Deliverable:')}</span>
                <span>{lang === 'vi' ? activeStep.outputVi : activeStep.outputEn}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: DOCMAC Creative Experience Tools */}
      <section className="bg-[#E7DFD2]/55 border-y border-[#111111]/10 py-24 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
                {t('Phòng Thí Nghiệm Sáng Tạo', 'DOCMAC Creative Experience')}
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl text-[#111111]">
                {t('Khởi Tạo Định Hướng Cùng Độc Mác', 'Interactive Brand & Craft Tools')}
              </h2>
            </div>
            <Link
              to="/experience"
              className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#111111] hover:text-[#A00000]"
            >
              {t('Mở Không gian Trải nghiệm', 'Open Creative Lab')}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                to: '/experience?tab=brand-discovery',
                title: t('Khám phá Thương hiệu', 'Brand Discovery'),
                desc: t('Trả lời bộ câu hỏi chiến lược để xuất Bản tóm tắt Định vị Thương hiệu.', 'Answer guided strategy prompts to generate a Brand Discovery Summary.'),
              },
              {
                num: '02',
                to: '/experience?tab=style-finder',
                title: t('Khám phá Phong cách', 'Style Finder'),
                desc: t('Đối chiếu 12 hệ thẩm mỹ từ Wabi-Sabi, Indochine đến Mỹ thuật Dân gian Việt.', 'Compare 12 curated aesthetics from Wabi-Sabi and Indochine to Folk Heritage.'),
              },
              {
                num: '03',
                to: '/experience?tab=moodboard',
                title: t('Xây dựng Moodboard', 'Moodboard Builder'),
                desc: t('Phối bảng màu, kiểu chữ, tư liệu ảnh và lưu trực tiếp vào tài khoản hoặc gửi dự án.', 'Compose palettes, typography, and visual references—save or attach to your brief.'),
              },
              {
                num: '04',
                to: '/experience?tab=packaging-lab',
                title: t('Phòng thử nghiệm Bao bì', 'Packaging Lab'),
                desc: t('Thử nghiệm định hướng chất liệu giấy, kiểu hộp và kỹ thuật hoàn thiện in ấn.', 'Explore structural formats, tactile stocks, and finishing techniques.'),
              },
              {
                num: '05',
                to: '/start-a-project',
                title: t('Xây dựng Creative Brief', 'Project Brief Builder'),
                desc: t('Biểu mẫu nhiều bước lưu trực tiếp vào hệ thống CRM tư vấn của Độc Mác.', 'Multi-step brief builder connected directly to DOCMAC studio CRM.'),
              },
              {
                num: '06',
                to: '/exhibition',
                title: t('Triển lãm Kỹ thuật số', 'Virtual Gallery'),
                desc: t('Không gian triển lãm 2D biên tập kết hợp chế độ xem toàn màn hình tác phẩm.', 'Curated digital art exhibition with full-screen museum study mode.'),
              },
            ].map((tool) => (
              <Link
                key={tool.num}
                to={tool.to}
                className="bg-white border border-[#111111]/12 p-7 hover:border-[#A00000] transition-colors flex flex-col justify-between gap-6 group"
              >
                <div className="space-y-3">
                  <span className="text-xs font-mono-tech text-[#A00000]">{tool.num}</span>
                  <h3 className="font-editorial text-2xl text-[#111111] group-hover:text-[#A00000] transition-colors">
                    {tool.title}
                  </h3>
                  <p className="text-sm text-[#444444] leading-relaxed">{tool.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-[0.14em] text-[#111111]">
                  {t('Trải nghiệm ngay', 'Launch Tool')} <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11 & 12: Verified Studio Fact Strip (Strict Honesty — Numbers Section Only Shown if Enabled in CMS) */}
      {siteSettings.showNumbersSection && (
        <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 border-b border-[#111111]/12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <p className="font-editorial text-4xl text-[#111111] font-mono-tech">2017</p>
              <p className="text-xs font-mono-tech uppercase tracking-wider text-[#444444] mt-1">
                {t('Năm thành lập tại Việt Nam', 'Founded in Vietnam')}
              </p>
            </div>
            <div>
              <p className="font-editorial text-4xl text-[#111111] font-mono-tech">07</p>
              <p className="text-xs font-mono-tech uppercase tracking-wider text-[#444444] mt-1">
                {t('Nhóm dịch vụ cốt lõi', 'Core Creative Disciplines')}
              </p>
            </div>
            <div>
              <p className="font-editorial text-4xl text-[#111111] font-mono-tech">HCMC</p>
              <p className="text-xs font-mono-tech uppercase tracking-wider text-[#444444] mt-1">
                {t('Xưởng sáng tạo Tân Bình', 'Ho Chi Minh City Atelier')}
              </p>
            </div>
            <div>
              <p className="font-editorial text-4xl text-[#111111] font-mono-tech">VI / EN</p>
              <p className="text-xs font-mono-tech uppercase tracking-wider text-[#444444] mt-1">
                {t('Thị trường Việt Nam & Quốc tế', 'Vietnam & Global Practice')}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 13: Journal & Insights */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#111111]/12">
          <div className="space-y-3">
            <p className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
              {t('Tạp chí & Góc nhìn', 'Journal & Insights')}
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#111111]">
              {t('Chuyện Nghề & Mỹ Thuật Việt', 'Essays on Brand & Craft')}
            </h2>
          </div>
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#111111] hover:text-[#A00000]"
          >
            {t('Đọc tất cả bài viết', 'Read All Essays')}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10">
          {journalPosts.filter((p) => p.status === 'published').slice(0, 3).map((post) => (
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
                  <span>{post.readTimeMinutes} {t('phút đọc', 'min read')}</span>
                </div>
                <h3 className="font-editorial text-2xl text-[#111111] group-hover:text-[#A00000] transition-colors leading-snug">
                  {lang === 'vi' ? post.titleVi : post.titleEn}
                </h3>
                <p className="text-sm text-[#444444] leading-relaxed">
                  {lang === 'vi' ? post.excerptVi : post.excerptEn}
                </p>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 15: Contact Manifesto (Bold DOCMAC Crimson) */}
      <section
        className="text-white py-24 lg:py-32"
        style={{ backgroundColor: 'var(--docmac-crimson)' }}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8 space-y-6">
              <p className="text-xs font-mono-tech uppercase tracking-[0.22em] text-white/75">
                {t('Bắt đầu Cuộc Đối Thoại', 'Commission & Collaboration')}
              </p>
              <h2 className="font-editorial text-4xl sm:text-6xl lg:text-[4.5rem] leading-[1.04] text-white">
                {t('Cùng Nhau Tạo Nên Những Giá Trị Khác Biệt.', "Let's Create Something Meaningful.")}
              </h2>
            </div>

            <div className="lg:col-span-4 space-y-6 lg:border-l lg:border-white/25 lg:pl-8">
              <p className="text-sm text-white/85 leading-relaxed">
                {t(
                  'Chia sẻ tầm nhìn thương hiệu, dự án bao bì, minh họa mỹ thuật hay không gian của bạn. Đội ngũ Độc Mác sẽ phản hồi trực tiếp từ xưởng sáng tạo tại TP. Hồ Chí Minh.',
                  'Share your brand vision, packaging direction, cultural illustration, or spatial project. Our studio directors in Ho Chi Minh City respond personally.'
                )}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/start-a-project"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-[#111111] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#111111] hover:text-white transition-colors"
                >
                  {t('Bắt đầu Dự án', 'Start Your Project')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/45 text-white text-xs font-medium tracking-[0.14em] uppercase hover:bg-white/10 transition-colors"
                >
                  {t('Liên hệ Trực tiếp', 'Direct Contact')}
                </Link>
              </div>
              <div className="text-xs font-mono-tech text-white/75 space-y-1 pt-2">
                <p>{siteSettings.contactEmail}</p>
                <p>Hotline / Zalo: {siteSettings.contactPhone}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
