import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp, ArrowUpRight, Menu, X } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { DocmacLogo } from './DocmacLogo';
import { SERVICES_DATA } from '../data/docmacData';
import { MacAssistantDrawer } from './MacAssistantDrawer';
import { CustomCursor } from './CustomCursor';
import { MobileActionBar } from './MobileActionBar';

const routePrefetchMap: Record<string, () => Promise<unknown>> = {
  '/works': () => import('../pages/WorksPage'),
  '/studio': () => import('../pages/StudioServicesProcessPages'),
  '/services': () => import('../pages/StudioServicesProcessPages'),
  '/art-library': () => import('../pages/ArtLibraryPage'),
  '/journal': () => import('../pages/ExhibitionJournalPages'),
  '/quote': () => import('../pages/QuoteEstimatorPage'),
  '/audit': () => import('../pages/DesignAuditPage'),
  '/mockup-3d': () => import('../pages/MockupStudio3DPage'),
  '/story': () => import('../pages/BrandStoryPage'),
  '/materials': () => import('../pages/MaterialsSwatchPage'),
  '/profile': () => import('../pages/CompanyProfilePage'),
};

export function Layout({ children }: { children: React.ReactNode }) {
  const { lang, setLang, t, siteSettings, projects, subscribeNewsletter, user, isAdmin, isSuperAdmin } = useStudio();
  const location = useLocation();
  const isHeroRoute = location.pathname === '/';

  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 48);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = isHeroRoute ? [
    { to: '/works', label: t('Dự án', 'Works') },
    { to: '/studio', label: t('Về Độc Mác', 'Studio') },
    { to: '/services', label: t('Dịch vụ', 'Services') },
    { to: '/journal', label: t('Tin tức', 'News') },
  ] : [
    { to: '/works', label: t('Dự án', 'Works') },
    { to: '/studio', label: t('Studio', 'Studio') },
    { to: '/services', label: t('Dịch vụ', 'Services') },
    { to: '/art-library', label: t('Thư viện', 'Art Library') },
    { to: '/journal', label: t('Tạp chí', 'Journal') },
  ];

  const transparentHeader = isHeroRoute && !scrolled && !mobileMenuOpen;

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) return;
    setNewsletterStatus('submitting');
    try {
      await subscribeNewsletter(newsletterEmail);
      setNewsletterEmail('');
      setNewsletterStatus('success');
    } catch {
      setNewsletterStatus('error');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F2EB] text-[#111111] overflow-x-clip">
      {/* Desktop Contextual Custom Cursor (Taranto / Gega / Moreau style) */}
      <CustomCursor lang={lang} />

      {/* Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 h-[2px] z-50 transition-[width] duration-100"
        style={{
          width: `${scrollProgress}%`,
          backgroundColor: 'var(--docmac-crimson)',
        }}
      />

      {/* Premium 3-Zone Top Bar */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          transparentHeader
            ? 'bg-gradient-to-b from-black/65 to-transparent text-white border-b border-white/10'
            : 'bg-[#F5F2EB]/95 backdrop-blur-md text-[#111111] border-b border-[#111111]/12'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-[58px] sm:h-[64px] flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand Logo & Wordmark */}
          <Link
            to="/"
            aria-label="DOCMAC Design Home"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A00000]"
          >
            <DocmacLogo surface={transparentHeader ? 'dark' : 'light'} size="md" showWordmark />
          </Link>

          {/* Zone 2: 5 Clean Single-Line Navigation Links */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8 text-sm font-medium">
            {navItems.map((item) => {
              const active = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onPointerEnter={() => routePrefetchMap[item.to]?.()}
                  onFocus={() => routePrefetchMap[item.to]?.()}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    active
                      ? transparentHeader
                        ? 'text-white'
                        : 'text-[#A00000]'
                      : transparentHeader
                        ? 'text-white/85 hover:text-white'
                        : 'text-[#444444] hover:text-[#111111]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px]"
                      style={{ backgroundColor: transparentHeader ? '#FFFFFF' : 'var(--docmac-crimson)' }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher + Primary Action */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <div className="flex items-center gap-1.5 text-xs font-mono-tech">
              <button
                type="button"
                onClick={() => setLang('vi')}
                className={`px-1.5 py-1 cursor-pointer transition-colors whitespace-nowrap ${
                  lang === 'vi'
                    ? transparentHeader
                      ? 'text-white font-semibold underline underline-offset-4'
                      : 'text-[#A00000] font-semibold underline underline-offset-4'
                    : transparentHeader
                      ? 'text-white/60 hover:text-white'
                      : 'text-[#444444] hover:text-[#111111]'
                }`}
              >
                VI
              </button>
              <span aria-hidden="true" className={transparentHeader ? 'text-white/35' : 'text-[#111111]/25'}>
                /
              </span>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-1.5 py-1 cursor-pointer transition-colors whitespace-nowrap ${
                  lang === 'en'
                    ? transparentHeader
                      ? 'text-white font-semibold underline underline-offset-4'
                      : 'text-[#A00000] font-semibold underline underline-offset-4'
                    : transparentHeader
                      ? 'text-white/60 hover:text-white'
                      : 'text-[#444444] hover:text-[#111111]'
                }`}
              >
                EN
              </button>
            </div>

            <Link
              to="/start-a-project"
              className="px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-white transition-colors duration-200 whitespace-nowrap shrink-0"
              style={{ backgroundColor: 'var(--docmac-crimson)' }}
            >
              {t('Bắt đầu dự án', 'Start a Project')}
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              type="button"
              onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
              className={`px-2.5 py-2 text-xs font-mono-tech uppercase cursor-pointer ${
                transparentHeader ? 'text-white' : 'text-[#111111]'
              }`}
            >
              {lang === 'vi' ? 'EN' : 'VI'}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className={`p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer ${
                transparentHeader ? 'text-white' : 'text-[#111111]'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Creative Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-[#111111] text-white pt-24 pb-10 px-6 flex flex-col justify-between overflow-y-auto lg:hidden">
          <div className="space-y-4">
            {(isHeroRoute ? [
              ...navItems,
              { to: '/contact', label: t('Liên hệ', 'Contact') },
              { to: '/client-portal', label: t('Cổng khách hàng', 'Client Portal') },
            ] : [
              ...navItems,
              { to: '/quote', label: t('Báo giá nhanh 30 giây', 'Quick Quote 30s') },
              { to: '/story', label: t('Tạp chí Brand Story', 'Brand Story Showreel') },
              { to: '/materials', label: t('Phòng Vật liệu & Ép kim', 'Paper & Foil Swatch Room') },
              { to: '/profile', label: t('Hồ sơ Năng lực PDF', 'Company Profile PDF') },
              { to: '/mockup-3d', label: t('Mockup Bao bì 3D', '3D Packaging Mockup') },
              { to: '/audit', label: t('Đặt lịch Design Audit 1-1', 'Book 1-1 Design Audit') },
              { to: '/deck/docmac-vip-demo', label: t('Pitch Deck bảo mật', 'Protected Pitch Deck') },
              { to: '/exhibition', label: t('Triển lãm ảo', 'Virtual Exhibition') },
              { to: '/experience', label: t('Công cụ sáng tạo', 'Creative Experience') },
              { to: '/process', label: t('Quy trình làm việc', 'Process') },
              { to: '/contact', label: t('Liên hệ', 'Contact') },
              { to: '/client-portal', label: t('Cổng Khách hàng', 'Client Portal') },
              { to: '/admin', label: t('Quản trị CMS & CRM', 'Admin CMS') },
            ]).map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-baseline justify-between py-2.5 border-b border-white/10 group"
              >
                <span className="font-editorial text-2xl sm:text-3xl text-white group-hover:text-[#E7DFD2] transition-colors">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>

          <div className="pt-8 space-y-4">
            <Link
              to="/start-a-project"
              className="block w-full text-center py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-white"
              style={{ backgroundColor: 'var(--docmac-crimson)' }}
            >
              {t('Bắt đầu dự án', 'Start a Project')}
            </Link>
            <p className="text-xs text-white/60">
              {siteSettings.contactEmail} · {siteSettings.contactPhone}
            </p>
          </div>
        </div>
      )}

      {/* Main Content with smooth editorial route transition */}
      <main className={`flex-1 ${isHeroRoute ? '' : 'pb-14 lg:pb-0 pt-[58px] sm:pt-[64px]'}`}>
        {prefersReduced ? (
          children
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      {/* Section 16: Compact Mega Footer */}
      {isHeroRoute ? (
        <footer className="bg-[#171E16] text-[#F5F2EB] border-t border-white/15">
          <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 py-9">
            <div className="grid md:grid-cols-3 gap-8 items-start">
              <Link to="/" className="inline-flex w-fit" aria-label="DOCMAC Design">
                <DocmacLogo surface="dark" size="md" showWordmark />
              </Link>
              <div className="space-y-2 text-sm text-white/80">
                <p>{lang === 'vi' ? siteSettings.studioAddressVi : siteSettings.studioAddressEn}</p>
                <a href={`mailto:${siteSettings.contactEmail}`} className="block hover:text-white">{siteSettings.contactEmail}</a>
                <p>{siteSettings.contactPhone}</p>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm md:justify-end">
                <a href="https://www.behance.net/docmacdesign" target="_blank" rel="noreferrer" className="hover:underline">Behance</a>
                <a href="https://www.facebook.com/thietkeinandocmac" target="_blank" rel="noreferrer" className="hover:underline">Facebook</a>
                <a href="https://www.instagram.com/khanh_designer/" target="_blank" rel="noreferrer" className="hover:underline">Instagram</a>
                <Link to="/client-portal" className="hover:underline">{t('Cổng khách hàng', 'Client portal')}</Link>
                {isAdmin && <Link to="/admin" className="hover:underline">{t('Quản trị', 'Admin')}</Link>}
              </div>
            </div>
            <div className="mt-8 pt-5 border-t border-white/15 flex flex-wrap gap-3 justify-between items-center text-sm text-white/60">
              <p>© {new Date().getFullYear()} DOCMAC DESIGN</p>
              <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })} className="hover:text-white cursor-pointer">{t('Lên đầu trang', 'Back to top')}</button>
            </div>
          </div>
        </footer>
      ) : (
      <footer className="bg-[#111111] text-white border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-9 pb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-white/12">
            {/* Brand Statement */}
            <div className="lg:col-span-4 space-y-5">
              <Link to="/">
                <DocmacLogo surface="dark" size="md" showWordmark />
              </Link>
              <p className="font-editorial text-xl text-white/95 leading-snug max-w-sm">
                {t('Gốc rễ văn hóa. Sáng tạo cho tương lai.', 'Rooted in Culture. Designed for Tomorrow.')}
              </p>
              <p className="text-sm text-white/65 leading-relaxed max-w-sm">
                {t(
                  'Công ty TNHH Thiết kế Độc Mác — Xưởng sáng tạo độc lập thành lập năm 2017 tại TP. Hồ Chí Minh, kết nối di sản mỹ thuật Việt Nam và thiết kế đương đại.',
                  'Docmac Design Co., Ltd — Independent creative studio founded in 2017 in Ho Chi Minh City, bridging Vietnamese artistic heritage with contemporary international design.'
                )}
              </p>
              <div className="pt-1 text-xs font-mono-tech text-white/55 space-y-1">
                <p>{lang === 'vi' ? siteSettings.studioAddressVi : siteSettings.studioAddressEn}</p>
                <p>
                  <a href={`mailto:${siteSettings.contactEmail}`} className="hover:text-white transition-colors">
                    {siteSettings.contactEmail}
                  </a>{' '}
                  · {siteSettings.contactPhone}
                </p>
              </div>
            </div>

            {/* Studio & Ecosystem Navigation */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xs font-mono-tech tracking-[0.16em] uppercase text-white/45">
                {t('Điều hướng', 'Navigation')}
              </h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                <li><Link to="/studio" className="hover:text-white transition-colors">{t('Về Độc Mác', 'Studio')}</Link></li>
                <li><Link to="/works" className="hover:text-white transition-colors">{t('Dự án tiêu biểu', 'Selected Works')}</Link></li>
                <li><Link to="/art-library" className="hover:text-white transition-colors">{t('Thư viện Mỹ thuật', 'Art Library')}</Link></li>
                <li><Link to="/story" className="hover:text-white transition-colors">{t('Brand Story Tạp chí', 'Brand Story')}</Link></li>
                <li><Link to="/materials" className="hover:text-white transition-colors">{t('Vật liệu & Ép kim', 'Swatch Room')}</Link></li>
                <li><Link to="/exhibition" className="hover:text-white transition-colors">{t('Triển lãm Kỹ thuật số', 'Virtual Gallery')}</Link></li>
                <li><Link to="/experience" className="hover:text-white transition-colors">{t('Trải nghiệm Sáng tạo', 'Creative Tools')}</Link></li>
                <li><Link to="/process" className="hover:text-white transition-colors">{t('Quy trình làm việc', 'Process')}</Link></li>
                <li><Link to="/journal" className="hover:text-white transition-colors">{t('Tạp chí Sáng tạo', 'Journal')}</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs font-mono-tech tracking-[0.16em] uppercase text-white/45">
                {t('Lĩnh vực Chuyên môn', 'Expertise')}
              </h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                {SERVICES_DATA.map((service) => (
                  <li key={service.slug}>
                    <Link to={`/services#${service.slug}`} className="hover:text-white transition-colors">
                      {lang === 'vi' ? service.titleVi : service.titleEn}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Platform, Newsletter & Social */}
            <div className="lg:col-span-3 space-y-6">
              <div className="space-y-3">
                <h3 className="text-xs font-mono-tech tracking-[0.16em] uppercase text-white/45">
                  {t('Nền tảng Studio', 'Studio Platform')}
                </h3>
                <ul className="space-y-2 text-sm text-white/75">
                  <li>
                    <Link to="/start-a-project" className="hover:text-white transition-colors">
                      {t('Đăng ký Dự án / Creative Brief', 'Start a Project')}
                    </Link>
                  </li>
                  <li>
                    <Link to="/quote" className="hover:text-white transition-colors">
                      {t('Báo giá nhanh 30 giây', 'Quick Quote 30s')}
                    </Link>
                  </li>
                  <li>
                    <Link to="/profile" className="hover:text-white transition-colors">
                      {t('Hồ sơ Năng lực PDF', 'Company Profile Builder')}
                    </Link>
                  </li>
                  <li>
                    <Link to="/mockup-3d" className="hover:text-white transition-colors">
                      {t('Mockup Bao bì 3D', '3D Packaging Mockup')}
                    </Link>
                  </li>
                  <li>
                    <Link to="/audit" className="hover:text-white transition-colors">
                      {t('Đặt lịch Design Audit 1-1', '1-1 Design Audit')}
                    </Link>
                  </li>
                  <li>
                    <Link to="/deck/docmac-vip-demo" className="hover:text-white transition-colors">
                      {t('Pitch Deck bảo mật (Demo)', 'Client Pitch Deck')}
                    </Link>
                  </li>
                  <li>
                    <Link to="/client-portal" className="hover:text-white transition-colors">
                      {t('Cổng Khách hàng (Client Portal)', 'Client Portal')}
                      {user ? ` · ${user.displayName?.split(' ')[0]}` : ''}
                    </Link>
                  </li>
                  <li>
                    <Link to="/admin" className="hover:text-white transition-colors">
                      {t('Quản trị CMS & CRM', 'Admin CMS & CRM')}
                      {isSuperAdmin ? ' · Super Admin' : isAdmin ? ' · Admin' : ''}
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="hover:text-white transition-colors">
                      {t('Liên hệ & Lịch hẹn', 'Contact Studio')}
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xs font-mono-tech tracking-[0.16em] uppercase text-white/45">
                  {t('Bản tin Mỹ thuật', 'Editorial Dispatch')}
                </h3>
                <form onSubmit={handleNewsletterSubmit} className="flex border border-white/20">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder={t('Email của bạn...', 'Your email...')}
                    className="flex-1 bg-transparent px-3 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none min-w-0"
                  />
                  <button
                    type="submit"
                    disabled={newsletterStatus === 'submitting'}
                    className="px-4 py-2.5 text-xs uppercase tracking-widest bg-white text-[#111111] hover:bg-[#A00000] hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    {newsletterStatus === 'submitting' ? '...' : t('Gửi', 'Join')}
                  </button>
                </form>
                {newsletterStatus === 'success' && (
                  <p className="text-xs text-[#E7DFD2]">
                    {t('Đã đăng ký nhận bản tin Độc Mác thành công.', 'Subscribed to DOCMAC Dispatch.')}
                  </p>
                )}
                {newsletterStatus === 'error' && (
                  <p className="text-xs text-red-300">
                    {t('Không thể lưu lúc này. Vui lòng thử lại.', 'Unable to save right now. Please try again.')}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-5 text-xs font-mono-tech text-white/70">
                <a
                  href="https://docmac.design"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  docmac.design <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://www.behance.net/docmacdesign"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  Behance <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Featured Index Strip + Bottom Legal */}
          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/50">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>© {new Date().getFullYear()} DOCMAC DESIGN (Công ty TNHH Thiết kế Độc Mác).</span>
              <span aria-hidden="true">·</span>
              <span>{projects.length} {t('dự án biên mục', 'cataloged works')}</span>
            </div>

            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
                className="font-mono-tech uppercase hover:text-white transition-colors cursor-pointer"
              >
                {lang === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'}
              </button>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
              >
                {t('Lên đầu trang', 'Back to top')} <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </footer>
      )}

      {/* MÁC – DOCMAC AI Creative Concierge Drawer (optional, feature-flagged in CMS) */}
      {!isHeroRoute && siteSettings.showAiConcierge && <MacAssistantDrawer />}

      {/* Thumb-friendly Sticky Mobile Bottom Action Bar */}
      {!isHeroRoute && <MobileActionBar />}
    </div>
  );
}
