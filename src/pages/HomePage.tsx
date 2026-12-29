import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useStudio } from '../context/StudioContext';
import { STUDIO_VISUALS } from '../data/docmacData';
import { MediaFrame } from '../components/MediaFrame';
import { ClientLogoMarquee } from '../components/ClientLogoMarquee';
import { CurtainReveal, MagneticWrap, MaskTextReveal, RevealSection, TiltCard } from '../components/MotionPrimitives';

export function HomePage() {
  const { lang, t, siteSettings, projects, journalPosts } = useStudio();
  const reduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const works = projects.filter((project) => project.status === 'published');
  const featured = works.slice(0, 10);
  const news = journalPosts.filter((post) => post.status === 'published').slice(0, 3);
  const headline = lang === 'vi' ? siteSettings.heroHeadlineVi : siteSettings.heroHeadlineEn;
  const subline = lang === 'vi' ? siteSettings.heroSublineVi : siteSettings.heroSublineEn;
  const hero = featured[0];
  const heroAlt = hero ? (lang === 'vi' ? hero.coverAltVi || hero.titleVi : hero.coverAltEn || hero.titleEn) : t('Xưởng sáng tạo Độc Mác', 'DOCMAC creative studio');

  return (
    <div className="bg-[#F5F2EB]">
      <section ref={heroRef} className="relative overflow-hidden bg-[#171E16] text-[#F5F2EB] pt-[58px] sm:pt-[64px]">
        <div className="max-w-[1600px] mx-auto grid lg:grid-cols-[1.02fr_1fr] min-h-[520px] lg:min-h-[calc(82svh-64px)]">
          <div className="flex flex-col justify-center px-6 sm:px-10 lg:px-14 py-14 sm:py-20 lg:py-24">
            <MaskTextReveal delay={0.04}>
              <p className="text-sm tracking-[0.14em] uppercase text-[#E7DFD2]/85">{t('Xưởng sáng tạo độc lập · Từ 2017', 'Independent design studio · Since 2017')}</p>
            </MaskTextReveal>
            <MaskTextReveal delay={0.12}>
              <h1 className="font-editorial text-[clamp(2.6rem,6.3vw,6.6rem)] leading-[1.03] tracking-[-0.055em] mt-7 max-w-[13ch] break-words">{headline}</h1>
            </MaskTextReveal>
            <MaskTextReveal delay={0.22}>
              <p className="mt-6 text-base sm:text-lg leading-relaxed max-w-md text-[#F5F2EB]/80">{subline}</p>
            </MaskTextReveal>
            <div className="mt-9">
              <MagneticWrap strength={0.16}>
                <a href="#selected-work" className="inline-block rounded-full border border-[#F5F2EB]/60 px-7 py-3.5 text-sm text-[#F5F2EB] hover:bg-[#F5F2EB] hover:text-[#171E16] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-colors">{t('Khám phá dự án', 'Explore our work')}</a>
              </MagneticWrap>
            </div>
          </div>
          <div className="relative overflow-hidden min-h-[300px] sm:min-h-[400px] lg:min-h-full border-t lg:border-t-0 lg:border-l border-white/10">
            <motion.div initial={reduced ? false : { opacity: 0.7, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
              <motion.div style={reduced ? undefined : { y: imageY, scale: imageScale }} className="absolute inset-0">
                <MediaFrame src={hero?.coverImage || STUDIO_VISUALS.heroAtelier} srcSet={hero?.coverSrcSet} sizes="(max-width: 1023px) 100vw, 50vw" alt={heroAlt} aspectClass="h-full" className="h-full" priority />
              </motion.div>
            </motion.div>
            {hero && <Link to={`/works/${hero.slug}`} className="absolute bottom-5 left-5 right-5 sm:left-8 sm:right-8 flex items-center justify-between gap-3 bg-[#171E16]/90 text-white p-4 sm:p-5 hover:bg-[#171E16] transition-colors" data-cursor="view">
              <span className="font-editorial text-lg sm:text-xl">{lang === 'vi' ? hero.titleVi : hero.titleEn}</span>
              <span className="text-sm shrink-0">{t('Xem dự án', 'View project')}</span>
            </Link>}
          </div>
        </div>
      </section>

      <section id="selected-work" className="scroll-mt-20 max-w-[1600px] mx-auto px-5 sm:px-10 lg:px-14 py-16 sm:py-24">
        <RevealSection>
          <div className="flex items-end justify-between gap-4 flex-wrap border-b border-[#111111]/20 pb-7 mb-8 sm:mb-12">
            <h2 className="font-editorial text-4xl sm:text-6xl tracking-[-0.045em] leading-none text-[#111111]">{t('Dự án chọn lọc', 'Selected work')}</h2>
            <Link to="/works" className="text-sm font-medium underline underline-offset-4 hover:text-[var(--docmac-crimson)]">{t('Tất cả dự án', 'All projects')}</Link>
          </div>
        </RevealSection>
        {featured.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 lg:gap-x-10 gap-y-10 sm:gap-y-14">
            {featured.map((project, idx) => {
              const title = lang === 'vi' ? project.titleVi : project.titleEn;
              const alt = (lang === 'vi' ? project.coverAltVi : project.coverAltEn) || title;
              return (
                <article key={project.id} className="group min-w-0">
                  <Link to={`/works/${project.slug}`} data-cursor="view" className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--docmac-crimson)]">
                    <CurtainReveal delay={(idx % 2) * 0.09}>
                      <TiltCard maxTilt={2.2}>
                        <MediaFrame src={project.thumbImage || project.coverImage} srcSet={project.coverSrcSet} sizes="(max-width: 767px) 100vw, 50vw" alt={alt} title={project.coverTitle || alt} width={project.coverWidth} height={project.coverHeight} aspectClass="aspect-[5/4]" overlayMeta={t('Khám phá dự án', 'Discover the project')} />
                      </TiltCard>
                    </CurtainReveal>
                    <div className="mt-4 flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="font-editorial text-2xl sm:text-3xl leading-tight tracking-[-0.025em] group-hover:text-[var(--docmac-crimson)] transition-colors">{title}</h3>
                        <p className="text-sm text-[#444444] mt-2">{project.category}</p>
                      </div>
                      <span className="font-mono-tech text-sm text-[#444444] pt-1">{project.year}</span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        ) : <p className="text-base text-[#444444]">{t('Các dự án sẽ được cập nhật tại đây.', 'Projects will appear here.')}</p>}
      </section>

      <ClientLogoMarquee className="!py-8 sm:!py-10" />

      <section className="bg-white">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-10 lg:px-14 py-16 sm:py-24">
          <RevealSection>
            <div className="flex flex-wrap gap-4 items-end justify-between border-b border-[#111111]/15 pb-7 mb-8 sm:mb-12">
              <h2 className="font-editorial text-4xl sm:text-6xl tracking-[-0.045em] text-[#111111] leading-none">{t('Tin tức & góc nhìn', 'News & perspectives')}</h2>
              <Link to="/journal" className="text-sm font-medium underline underline-offset-4 hover:text-[var(--docmac-crimson)]">{t('Xem tất cả bài viết', 'All articles')}</Link>
            </div>
          </RevealSection>
          {news.length ? <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
            {news.map((post, idx) => {
              const title = lang === 'vi' ? post.titleVi : post.titleEn;
              return <RevealSection key={post.id} delay={idx * 0.08}>
                <article>
                  <Link data-cursor="view" to={`/journal/${post.slug}`} className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--docmac-crimson)]">
                    <MediaFrame src={post.coverImage} alt={title} aspectClass="aspect-[16/10]" />
                    <p className="mt-4 text-sm text-[#444444]">{post.category} · {post.readTimeMinutes} {t('phút', 'min')}</p>
                    <h3 className="font-editorial text-2xl leading-snug mt-2 group-hover:text-[var(--docmac-crimson)] transition-colors">{title}</h3>
                  </Link>
                </article>
              </RevealSection>;
            })}
          </div> : <p className="text-base text-[#444444]">{t('Bài viết mới đang được chuẩn bị.', 'New articles are in preparation.')}</p>}
        </div>
      </section>

      <section className="bg-[#171E16] text-[#F5F2EB]">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 py-16 sm:py-24 flex flex-col md:flex-row md:items-end justify-between gap-9">
          <RevealSection>
            <h2 className="font-editorial text-4xl sm:text-6xl lg:text-7xl tracking-[-0.04em] leading-[1.05] max-w-[15ch]">{t('Mỗi dự án bắt đầu từ một câu chuyện.', 'Every project starts with a story.')}</h2>
            <a href={`mailto:${siteSettings.contactEmail}`} className="inline-block mt-5 text-base sm:text-lg underline underline-offset-4">{siteSettings.contactEmail}</a>
          </RevealSection>
          <MagneticWrap strength={0.18}>
            <Link to="/contact" className="inline-flex items-center justify-center rounded-full px-8 py-5 text-base bg-[#F5F2EB] text-[#171E16] hover:bg-white transition-colors whitespace-nowrap">{t('Kể chúng tôi nghe', 'Tell us your story')}</Link>
          </MagneticWrap>
        </div>
      </section>
    </div>
  );
}
