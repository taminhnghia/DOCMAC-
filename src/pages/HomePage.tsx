import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowRight, ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import {
  SERVICES_DATA,
  STUDIO_VISUALS,
  WORKING_PROCESS,
} from '../data/docmacData';
import { MediaFrame } from '../components/MediaFrame';
import { ClientLogoMarquee } from '../components/ClientLogoMarquee';
import { HorizontalShowcaseRail } from '../components/HorizontalShowcaseRail';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import {
  CurtainReveal,
  MagneticWrap,
  MaskTextReveal,
  RevealSection,
  TiltCard,
} from '../components/MotionPrimitives';

type StudioHubTab = 'services' | 'process' | 'craft';

export function HomePage() {
  const { lang, t, siteSettings, projects, artLibrary, journalPosts } = useStudio();
  const prefersReduced = useReducedMotion();
  const [showcaseMode, setShowcaseMode] = useState<'grid' | 'index'>('grid');
  const [hoveredProjIdx, setHoveredProjIdx] = useState(0);
  const [indexCursorActive, setIndexCursorActive] = useState(false);

  // Unified compact Studio Hub state (combines Services + Process + Before/After cleanly!)
  const [hubTab, setHubTab] = useState<StudioHubTab>('services');
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  // Hero scroll parallax (GPU transform-only)
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImgY = useTransform(heroScroll, [0, 1], ['0%', '16%']);
  const heroImgScale = useTransform(heroScroll, [0, 1], [1.02, 1.1]);
  const heroTextY = useTransform(heroScroll, [0, 1], ['0%', '10%']);
  const heroTextOpacity = useTransform(heroScroll, [0, 0.85], [1, 0.35]);

  // Moreau-style floating preview tracking pointer on Interactive Index rows
  const floatX = useMotionValue(0);
  const floatY = useMotionValue(0);
  const smoothFloatX = useSpring(floatX, { stiffness: 260, damping: 28, mass: 0.45 });
  const smoothFloatY = useSpring(floatY, { stiffness: 260, damping: 28, mass: 0.45 });

  const handleIndexMove = (e: React.PointerEvent<HTMLDivElement>) => {
    floatX.set(e.clientX + 24);
    floatY.set(e.clientY - 110);
  };

  const publishedProjects = projects.filter((p) => p.status === 'published');
  const featuredProjects = publishedProjects.slice(0, 6);
  const reelProjects = publishedProjects.slice(6, 14);
  const activePreviewProject = featuredProjects[hoveredProjIdx] || featuredProjects[0];
  const activeService = SERVICES_DATA[activeServiceIdx] || SERVICES_DATA[0];
  const activeStep = WORKING_PROCESS[activeStepIdx] || WORKING_PROCESS[0];

  const heroHeadline = lang === 'vi' ? siteSettings.heroHeadlineVi : siteSettings.heroHeadlineEn;
  const heroSubline = lang === 'vi' ? siteSettings.heroSublineVi : siteSettings.heroSublineEn;

  return (
    <div>
      {/* 01. Compact Cinematic Hero (72vh so marquee & company info peek above the fold) */}
      <section
        ref={heroRef}
        className="relative min-h-[54vh] sm:min-h-[64vh] lg:min-h-[68vh] max-h-[600px] w-full flex items-end bg-[#111111] text-white overflow-hidden"
      >
        <motion.img
          src={STUDIO_VISUALS.heroAtelier}
          alt="DOCMAC Design Studio Atelier"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          style={prefersReduced ? undefined : { y: heroImgY, scale: heroImgScale }}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-80 will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/25" />

        <motion.div
          style={prefersReduced ? undefined : { y: heroTextY, opacity: heroTextOpacity }}
          className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 pt-20 sm:pt-24 pb-8 sm:pb-10 lg:pb-12 will-change-transform"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-9 space-y-3">
              <MaskTextReveal delay={0.04}>
                <p className="text-[10px] sm:text-[11px] font-mono-tech tracking-[0.2em] uppercase text-[#E7DFD2]">
                  {t(
                    'Independent Creative Design Studio · Est. 2017 · TP. Hồ Chí Minh',
                    'Independent Creative Design Studio · Est. 2017 · Ho Chi Minh City'
                  )}
                </p>
              </MaskTextReveal>

              <MaskTextReveal delay={0.12}>
                <h1 className="font-editorial text-[1.95rem] sm:text-4xl lg:text-[3.5rem] font-medium leading-[1.08] tracking-[-0.015em] text-white max-w-4xl">
                  {heroHeadline}
                </h1>
              </MaskTextReveal>

              <MaskTextReveal delay={0.2}>
                <p className="text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed font-light">
                  {heroSubline}
                </p>
              </MaskTextReveal>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="pt-2 flex flex-wrap items-center gap-3.5"
              >
                <MagneticWrap>
                  <Link
                    to="/works"
                    data-cursor="view"
                    className="inline-flex items-center gap-2 px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase text-white transition-colors"
                    style={{ backgroundColor: 'var(--docmac-crimson)' }}
                  >
                    {t('Khám phá Dự án', 'Explore Works')}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </MagneticWrap>
                <MagneticWrap strength={0.18}>
                  <Link
                    to="/start-a-project"
                    className="inline-flex items-center gap-2 px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase text-white border border-white/40 hover:bg-white hover:text-[#111111] transition-colors"
                  >
                    {t('Bắt đầu Dự án', 'Start a Project')}
                  </Link>
                </MagneticWrap>
              </motion.div>
            </div>

            <div className="hidden lg:block lg:col-span-3 text-right border-l border-white/20 pl-6 space-y-1.5">
              <p className="text-[11px] font-mono-tech uppercase tracking-[0.16em] text-white/60">
                {t('Định hướng', 'Axis')}
              </p>
              <p className="text-xs text-white/85 leading-relaxed">
                Vietnamese Heritage × Wabi-Sabi × Contemporary Brand Craft
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 02. Real Verified Client Logo Marquee (16 brands from docmac.design) */}
      <ClientLogoMarquee />

      {/* 03. Compact Company Profile Strip (One-Glance Overview) */}
      <section
        aria-label={t('Thông tin doanh nghiệp', 'Company Snapshot')}
        className="bg-[#F5F2EB] border-b border-[#111111]/12"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-[#111111]/12">
          <div className="py-3 pr-3">
            <p className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#A00000]">
              {t('Pháp nhân', 'Studio')}
            </p>
            <p className="text-xs sm:text-sm font-medium text-[#111111] mt-0.5 truncate">
              {t('Cty TNHH Thiết kế Độc Mác', 'DOCMAC Design Co., Ltd.')}
            </p>
          </div>
          <div className="py-4 sm:px-4">
            <p className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#444444]/80">
              {t('Thành lập', 'Est.')}
            </p>
            <p className="text-xs sm:text-sm font-medium text-[#111111] mt-0.5 font-mono-tech">
              2017 · HCMC
            </p>
          </div>
          <div className="py-4 lg:px-4">
            <p className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#444444]/80">
              {t('Xưởng sáng tạo', 'Address')}
            </p>
            <p className="text-xs sm:text-sm text-[#111111] mt-0.5 truncate">
              {lang === 'vi' ? '35 Lê Văn Huân, P. Tân Bình' : '35 Le Van Huan, Tan Binh'}
            </p>
          </div>
          <div className="py-4 lg:px-4">
            <p className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#444444]/80">
              {t('Liên hệ nhanh', 'Direct')}
            </p>
            <div className="flex flex-wrap items-center gap-x-2 text-xs sm:text-[13px] mt-0.5">
              <a href="tel:0908942208" className="font-mono-tech text-[#111111] hover:text-[#A00000]">
                0908 942 208
              </a>
              <span className="text-[#111111]/25">·</span>
              <a href={`mailto:${siteSettings.contactEmail}`} className="text-[#444444] hover:text-[#A00000] truncate">
                {siteSettings.contactEmail}
              </a>
            </div>
          </div>
          <div className="col-span-2 lg:col-span-1 py-4 lg:pl-4 flex items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-[#444444]/80">
                {t('Lĩnh vực', 'Scope')}
              </p>
              <p className="text-xs text-[#111111] mt-0.5">
                Branding · Packaging · Interior
              </p>
            </div>
            <Link
              to="/studio"
              className="text-[11px] font-mono-tech uppercase text-[#A00000] hover:underline whitespace-nowrap shrink-0"
            >
              {t('Hồ sơ', 'Profile')} →
            </Link>
          </div>
        </div>
      </section>

      {/* 04. Compact Featured Works (All 6 Projects Visible in 2 Clean Rows) */}
      <section className="bg-white border-b border-[#111111]/10 py-9 sm:py-11 lg:py-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-[#111111]/12">
            <div>
              <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
                {t('Tuyển chọn Tác phẩm', 'Selected Works')}
              </p>
              <h2 className="font-editorial text-2xl sm:text-4xl text-[#111111] mt-1">
                {t('Dự án Tiêu biểu', 'Featured Case Studies')}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex border border-[#111111]/15 bg-[#F5F2EB]/60">
                <button
                  type="button"
                  onClick={() => setShowcaseMode('grid')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono-tech uppercase cursor-pointer transition-colors ${
                    showcaseMode === 'grid'
                      ? 'bg-[#111111] text-white'
                      : 'text-[#444444] hover:text-[#111111]'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  {t('Lưới 3 cột', '3-Col Grid')}
                </button>
                <button
                  type="button"
                  onClick={() => setShowcaseMode('index')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono-tech uppercase cursor-pointer transition-colors ${
                    showcaseMode === 'index'
                      ? 'bg-[#111111] text-white'
                      : 'text-[#444444] hover:text-[#111111]'
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                  {t('Mục lục', 'Index')}
                </button>
              </div>

              <Link
                to="/works"
                className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-[0.14em] text-[#111111] hover:text-[#A00000] whitespace-nowrap"
              >
                {t(`Xem tất cả (${publishedProjects.length})`, `All Works (${publishedProjects.length})`)}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {showcaseMode === 'grid' ? (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-7 lg:gap-x-6 lg:gap-y-8">
              {featuredProjects.map((project, index) => {
                const altText =
                  (lang === 'vi' ? project.coverAltVi : project.coverAltEn) ||
                  (lang === 'vi' ? project.titleVi : project.titleEn);
                return (
                  <article key={project.id} className="group">
                    <Link
                      to={`/works/${project.slug}`}
                      data-cursor="view"
                      className="block"
                    >
                      <CurtainReveal delay={index % 3 * 0.06}>
                        <MediaFrame
                          src={project.thumbImage || project.coverImage}
                          srcSet={project.coverSrcSet}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          alt={altText}
                          title={project.coverTitle || altText}
                          width={project.coverWidth}
                          height={project.coverHeight}
                          aspectClass="aspect-[16/10]"
                          priority={index < 3}
                          overlayKicker={`${project.category} · ${project.year}`}
                          overlayMeta={t('Xem Case Study', 'Open Case Study')}
                          showHoverArrow
                        />
                      </CurtainReveal>
                      <div className="mt-3 space-y-1">
                        <div className="flex items-center gap-2 text-[11px] font-mono-tech text-[#444444]">
                          <span className="text-[#A00000]">0{index + 1}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.year}</span>
                        </div>
                        <h3 className="font-editorial text-xl text-[#111111] group-hover:text-[#A00000] transition-colors leading-snug line-clamp-1">
                          {lang === 'vi' ? project.titleVi : project.titleEn}
                        </h3>
                        <p className="text-xs text-[#444444] leading-relaxed line-clamp-2">
                          {lang === 'vi' ? project.summaryVi : project.summaryEn}
                        </p>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          ) : (
            <div
              onPointerEnter={() => setIndexCursorActive(true)}
              onPointerLeave={() => setIndexCursorActive(false)}
              onPointerMove={handleIndexMove}
              className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative"
            >
              <div className="lg:col-span-7 divide-y divide-[#111111]/12 border-b border-[#111111]/12">
                {featuredProjects.map((project, idx) => {
                  const isActive = idx === hoveredProjIdx;
                  return (
                    <Link
                      key={project.id}
                      to={`/works/${project.slug}`}
                      data-cursor="view"
                      onMouseEnter={() => setHoveredProjIdx(idx)}
                      onFocus={() => setHoveredProjIdx(idx)}
                      className="py-4 flex items-baseline justify-between gap-4 group transition-colors"
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span
                          className={`text-xs font-mono-tech shrink-0 ${
                            isActive ? 'text-[#A00000] font-semibold' : 'text-[#444444]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <h3
                            className={`font-editorial text-xl sm:text-2xl leading-snug transition-all duration-200 ${
                              isActive ? 'text-[#A00000] translate-x-1' : 'text-[#111111] group-hover:text-[#A00000]'
                            }`}
                          >
                            {lang === 'vi' ? project.titleVi : project.titleEn}
                          </h3>
                          <p className="text-[11px] font-mono-tech text-[#444444] mt-0.5">
                            {project.category} · {project.industry} · {project.year}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                          isActive ? 'translate-x-0.5 -translate-y-0.5 text-[#A00000]' : 'text-[#444444]/40'
                        }`}
                      />
                    </Link>
                  );
                })}
              </div>

              {activePreviewProject && (
                <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-3">
                  <Link to={`/works/${activePreviewProject.slug}`} data-cursor="view" className="block group">
                    <MediaFrame
                      src={activePreviewProject.thumbImage || activePreviewProject.coverImage}
                      srcSet={activePreviewProject.coverSrcSet}
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      alt={
                        (lang === 'vi' ? activePreviewProject.coverAltVi : activePreviewProject.coverAltEn) ||
                        (lang === 'vi' ? activePreviewProject.titleVi : activePreviewProject.titleEn)
                      }
                      title={activePreviewProject.coverTitle}
                      aspectClass="aspect-[16/10]"
                      overlayKicker={activePreviewProject.style}
                      overlayMeta={activePreviewProject.clientName}
                      showHoverArrow
                    />
                  </Link>
                  <p className="text-xs text-[#444444] leading-relaxed">
                    {lang === 'vi' ? activePreviewProject.summaryVi : activePreviewProject.summaryEn}
                  </p>
                </div>
              )}

              {/* Moreau-style Floating Preview Image following pointer on desktop */}
              {!prefersReduced && indexCursorActive && activePreviewProject && (
                <motion.div
                  aria-hidden="true"
                  className="hidden xl:block pointer-events-none fixed top-0 left-0 z-30 w-52 aspect-[16/10] overflow-hidden shadow-2xl border border-white/60 bg-[#111111]"
                  style={{ x: smoothFloatX, y: smoothFloatY }}
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 0.96, scale: 1 }}
                  transition={{ duration: 0.18 }}
                >
                  <img
                    src={activePreviewProject.coverImage}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 05. Compact Horizontal Drag Exhibition Reel (8 Distinct Projects — Zero Duplicates on Home) */}
      <HorizontalShowcaseRail projects={reelProjects.length > 0 ? reelProjects : featuredProjects} />

      {/* 06. Unified Interactive Studio Hub (Services + 6-Step Process + Before/After Slider in ONE crisp view!) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-9 sm:py-11 lg:py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#111111]/12">
          <div>
            <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
              {t('Năng lực & Quy trình', 'Capabilities & Craft')}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl lg:text-4xl text-[#111111] mt-1">
              {t('Khám phá Cách Độc Mác Làm Việc', 'How DOCMAC Crafts Brands')}
            </h2>
          </div>

          <div className="flex border border-[#111111]/15 bg-white overflow-x-auto no-scrollbar max-w-full">
            {(
              [
                { id: 'services', label: t('01. 7 Dịch vụ', '01. Disciplines') },
                { id: 'process', label: t('02. Quy trình 6 bước', '02. 6-Step Process') },
                { id: 'craft', label: t('03. Trước & Sau', '03. Before / After') },
              ] as Array<{ id: StudioHubTab; label: string }>
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setHubTab(item.id)}
                className={`px-4 py-2 text-[11px] font-mono-tech uppercase whitespace-nowrap cursor-pointer transition-colors ${
                  hubTab === item.id
                    ? 'bg-[#111111] text-white'
                    : 'text-[#444444] hover:bg-[#F5F2EB] hover:text-[#111111]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {hubTab === 'services' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 divide-y divide-[#111111]/12 border-b border-[#111111]/12">
              {SERVICES_DATA.map((service, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <button
                    key={service.slug}
                    type="button"
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    onFocus={() => setActiveServiceIdx(idx)}
                    onClick={() => setActiveServiceIdx(idx)}
                    className="w-full text-left py-3.5 flex items-baseline justify-between gap-4 group cursor-pointer transition-colors"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`text-xs font-mono-tech ${
                          isActive ? 'text-[#A00000] font-semibold' : 'text-[#444444]'
                        }`}
                      >
                        {service.number}.
                      </span>
                      <span
                        className={`font-editorial text-xl sm:text-2xl transition-colors ${
                          isActive ? 'text-[#A00000]' : 'text-[#111111] group-hover:text-[#A00000]'
                        }`}
                      >
                        {lang === 'vi' ? service.titleVi : service.titleEn}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isActive ? 'translate-x-1 text-[#A00000]' : 'text-[#444444]/40'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-6 space-y-4">
              <MediaFrame
                src={activeService.image}
                alt={lang === 'vi' ? activeService.titleVi : activeService.titleEn}
                aspectClass="aspect-[16/9]"
              />
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <p className="text-sm text-[#444444] leading-relaxed max-w-lg">
                  {lang === 'vi' ? activeService.descriptionVi : activeService.descriptionEn}
                </p>
                <Link
                  to={`/services#${activeService.slug}`}
                  className="text-xs font-mono-tech uppercase text-[#A00000] hover:underline whitespace-nowrap shrink-0"
                >
                  {t('Xem chi tiết', 'Details')} →
                </Link>
              </div>
            </div>
          </div>
        )}

        {hubTab === 'process' && (
          <div className="mt-8 space-y-5">
            <div className="grid grid-cols-3 sm:grid-cols-6 border border-[#111111]/15 bg-white">
              {WORKING_PROCESS.map((step, idx) => {
                const selected = idx === activeStepIdx;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={`py-3.5 px-2 text-center border-r last:border-r-0 border-[#111111]/10 transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#111111] text-white'
                        : 'text-[#444444] hover:bg-[#F5F2EB] hover:text-[#111111]'
                    }`}
                  >
                    <span className="block font-mono-tech text-[11px] opacity-70">{step.number}</span>
                    <span className="block text-xs font-medium mt-0.5 whitespace-nowrap">
                      {lang === 'vi' ? step.titleVi : step.titleEn}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="bg-white border border-[#111111]/12 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#111111]">
                  {activeStep.number}. {lang === 'vi' ? `${activeStep.titleVi} — ${activeStep.titleEn}` : activeStep.titleEn}
                </h3>
                <p className="text-sm text-[#444444] leading-relaxed">
                  {lang === 'vi' ? activeStep.detailVi : activeStep.detailEn}
                </p>
                <p className="text-xs font-mono-tech text-[#111111] pt-1">
                  <span className="text-[#444444] uppercase mr-2">{t('Đầu ra:', 'Deliverable:')}</span>
                  {lang === 'vi' ? activeStep.outputVi : activeStep.outputEn}
                </p>
              </div>
              <Link
                to="/process"
                className="px-5 py-2.5 bg-[#111111] text-white text-xs font-mono-tech uppercase whitespace-nowrap shrink-0 hover:bg-[#A00000] transition-colors"
              >
                {t('Xem quy trình đầy đủ', 'Full Process')}
              </Link>
            </div>
          </div>
        )}

        {hubTab === 'craft' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-mono-tech uppercase tracking-[0.18em] text-[#A00000]">
                {t('Biến hóa Thủ công', 'Craft Transformation')}
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#111111] leading-snug">
                {t('Từ Nét Phác Thảo Tay đến Thành Phẩm Độc Bản', 'From Ink Sketch to Final Artifact')}
              </h3>
              <p className="text-sm text-[#444444] leading-relaxed">
                {t(
                  'Kéo thanh trượt để đối chiếu nghiên cứu mỹ thuật đơn sắc với thành phẩm bao bì hoàn thiện giàu chất liệu.',
                  'Drag the handle to compare the monochrome sketch study against the finished tactile brand execution.'
                )}
              </p>
            </div>
            <div className="lg:col-span-8">
              <BeforeAfterSlider
                beforeSrc={STUDIO_VISUALS.craftSketching}
                afterSrc={STUDIO_VISUALS.packagingStudy}
                beforeLabel={t('01. Phác thảo & Nghiên cứu', '01. Concept Study')}
                afterLabel={t('02. Thành phẩm Thương hiệu', '02. Final Execution')}
              />
            </div>
          </div>
        )}
      </section>

      {/* 07. Compact Dark Heritage Wing + 3D Tilt Cards */}
      <section className="bg-[#111111] text-white py-9 sm:py-11 lg:py-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/15">
            <div>
              <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#B49B70]">
                {t('Thư viện Di sản Mỹ thuật', 'Curatorial Wing')}
              </p>
              <h2 className="font-editorial text-2xl sm:text-4xl text-white mt-1">
                {t('Nghệ Thuật Di Sản Việt Nam', 'The Art of Vietnamese Heritage')}
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/art-library"
                className="px-5 py-2.5 text-xs font-mono-tech uppercase text-white"
                style={{ backgroundColor: 'var(--docmac-crimson)' }}
              >
                {t('Thư viện Mỹ thuật', 'Art Library')}
              </Link>
              {siteSettings.showVirtualGallery && (
                <Link
                  to="/exhibition"
                  className="px-5 py-2.5 text-xs font-mono-tech uppercase text-white border border-white/30 hover:bg-white hover:text-[#111111] transition-colors"
                >
                  {t('Triển lãm Ảo', 'Virtual Gallery')}
                </Link>
              )}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {artLibrary.slice(0, 3).map((item, idx) => (
              <RevealSection key={item.id} delay={idx * 0.06}>
                <TiltCard maxTilt={4}>
                  <Link
                    to={`/art-library/${item.slug}`}
                    data-cursor="view"
                    className="group block border border-white/12 p-4 hover:border-white/35 transition-colors bg-[#111111]"
                  >
                    <MediaFrame
                      src={item.imageUrl}
                      alt={lang === 'vi' ? item.titleVi : item.titleEn}
                      aspectClass="aspect-[16/10]"
                    />
                    <div className="mt-3.5 space-y-1.5">
                      <p className="text-[11px] font-mono-tech text-[#B49B70]">
                        {item.accessionNo} · {item.category}
                      </p>
                      <h3 className="font-editorial text-xl text-white group-hover:text-[#E7DFD2] transition-colors">
                        {lang === 'vi' ? item.titleVi : item.titleEn}
                      </h3>
                      <p className="text-xs text-white/65 leading-relaxed line-clamp-2">
                        {lang === 'vi' ? item.descriptionVi : item.descriptionEn}
                      </p>
                    </div>
                  </Link>
                </TiltCard>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 08. Compact Creative Tools + Journal Split Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-9 sm:py-11 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Left: Interactive Creative Lab (Compact 2×2 + 2) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-end justify-between gap-4 pb-4 border-b border-[#111111]/12">
            <div>
              <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
                {t('Phòng Thí Nghiệm Sáng Tạo', 'Interactive Lab')}
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#111111] mt-1">
                {t('Công cụ Định hướng Thương hiệu', 'Brand & Craft Tools')}
              </h2>
            </div>
            <Link to="/experience" className="text-xs font-mono-tech uppercase text-[#A00000] hover:underline whitespace-nowrap">
              {t('Mở tất cả', 'Open Lab')} →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { num: '01', to: '/experience?tab=brand-discovery', title: t('Khám phá Thương hiệu', 'Brand Discovery'), desc: t('Xuất bản tóm tắt định vị thương hiệu nhanh.', 'Generate a strategic brand positioning summary.') },
              { num: '02', to: '/experience?tab=style-finder', title: t('Khám phá Phong cách', 'Style Finder'), desc: t('Đối chiếu 12 hệ thẩm mỹ Wabi-Sabi, Indochine, Dân gian.', 'Compare 12 curated cultural & modern aesthetics.') },
              { num: '03', to: '/experience?tab=moodboard', title: t('Xây dựng Moodboard', 'Moodboard Builder'), desc: t('Phối màu, chữ, ảnh & lưu vào tài khoản.', 'Compose palettes, typography & visual references.') },
              { num: '04', to: '/experience?tab=packaging-lab', title: t('Phòng thử Bao bì', 'Packaging Lab'), desc: t('Thử nghiệm chất liệu giấy, cấu trúc hộp & ép kim.', 'Explore tactile stocks, structures & finishes.') },
            ].map((tool) => (
              <Link
                key={tool.num}
                to={tool.to}
                className="bg-white border border-[#111111]/12 p-5 hover:border-[#A00000] transition-colors flex flex-col justify-between gap-4 group"
              >
                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono-tech text-[#A00000]">{tool.num}</span>
                  <h3 className="font-editorial text-xl text-[#111111] group-hover:text-[#A00000] transition-colors">
                    {tool.title}
                  </h3>
                  <p className="text-xs text-[#444444] leading-relaxed">{tool.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono-tech uppercase text-[#111111]">
                  {t('Mở công cụ', 'Launch')} <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            {[
              { to: '/quote', title: t('Báo giá 30 giây', '30s Quote'), sub: t('Ước tính & Xuất PDF', 'Instant PDF brief') },
              { to: '/mockup-3d', title: t('Mockup 3D', '3D Mockup'), sub: t('Thử logo ép kim', 'Test your logo') },
              { to: '/audit', title: t('Audit 1-1', '1-1 Audit'), sub: t('Đặt lịch miễn phí', 'Free 30m call') },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="bg-[#111111] text-white px-4 py-3.5 hover:bg-[#A00000] transition-colors flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="font-editorial text-lg leading-tight truncate">{item.title}</p>
                  <p className="text-[10px] font-mono-tech text-white/65 truncate">{item.sub}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-[#B49B70]" />
              </Link>
            ))}
          </div>
        </div>

        {/* Right: Latest Journal (Compact List) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-end justify-between gap-4 pb-4 border-b border-[#111111]/12">
            <div>
              <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#A00000]">
                {t('Tạp chí & Góc nhìn', 'Journal')}
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#111111] mt-1">
                {t('Chuyện Nghề Mới nhất', 'Latest Essays')}
              </h2>
            </div>
            <Link to="/journal" className="text-xs font-mono-tech uppercase text-[#A00000] hover:underline whitespace-nowrap">
              {t('Xem hết', 'All')} →
            </Link>
          </div>

          <div className="divide-y divide-[#111111]/12 border-b border-[#111111]/12">
            {journalPosts
              .filter((p) => p.status === 'published')
              .slice(0, 3)
              .map((post) => (
                <Link
                  key={post.id}
                  to={`/journal/${post.slug}`}
                  className="py-4 flex items-center gap-4 group"
                >
                  <div className="w-24 aspect-[4/3] bg-[#E7DFD2] overflow-hidden shrink-0">
                    <img
                      src={post.coverImage}
                      alt={lang === 'vi' ? post.titleVi : post.titleEn}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <p className="text-[10px] font-mono-tech uppercase text-[#444444]">
                      {post.category} · {post.readTimeMinutes} {t('phút', 'min')}
                    </p>
                    <h3 className="font-editorial text-lg text-[#111111] group-hover:text-[#A00000] transition-colors leading-snug line-clamp-2">
                      {lang === 'vi' ? post.titleVi : post.titleEn}
                    </h3>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* 09. Crisp Final Crimson CTA */}
      <section
        className="text-white py-9 sm:py-11 lg:py-12"
        style={{ backgroundColor: 'var(--docmac-crimson)' }}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-white/75">
              {t('Bắt đầu Dự án Mới', 'Commission & Collaboration')}
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl leading-[1.08] text-white">
              {t('Cùng Nhau Tạo Nên Giá Trị Khác Biệt.', "Let's Create Something Meaningful.")}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <MagneticWrap>
              <Link
                to="/start-a-project"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-[#111111] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#111111] hover:text-white transition-colors"
              >
                {t('Gửi Brief Dự án', 'Start Your Project')}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </MagneticWrap>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/45 text-white text-xs font-medium tracking-[0.14em] uppercase hover:bg-white/10 transition-colors"
            >
              {t('Liên hệ Trực tiếp', 'Direct Contact')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
