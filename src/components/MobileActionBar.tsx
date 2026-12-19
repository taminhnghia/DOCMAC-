import { Link, useLocation } from 'react-router-dom';
import { Briefcase, Calculator, MessageCircle, Phone } from 'lucide-react';
import { useStudio } from '../context/StudioContext';

export function MobileActionBar() {
  const { t, siteSettings } = useStudio();
  const location = useLocation();

  // Hide inside full-screen admin dashboard or client pitch deck viewer
  if (
    location.pathname.startsWith('/admin') ||
    location.pathname.startsWith('/deck/')
  ) {
    return null;
  }

  const rawPhone = (siteSettings.contactPhone || '0908942208').split(/[–-]/)[0].replace(/\D/g, '') || '0908942208';
  const isWorks = location.pathname.startsWith('/works');
  const isQuote = location.pathname.startsWith('/quote');

  return (
    <nav
      aria-label={t('Thanh tác vụ nhanh trên di động', 'Mobile quick actions')}
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-[#111111]/95 backdrop-blur-md border-t border-white/15 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-4 h-14">
        <Link
          to="/works"
          className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-mono-tech uppercase tracking-[0.06em] transition-colors ${
            isWorks ? 'text-[#E7DFD2]' : 'text-white/75 hover:text-white'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>{t('Dự án', 'Works')}</span>
        </Link>

        <Link
          to="/quote"
          className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-mono-tech uppercase tracking-[0.06em] transition-colors ${
            isQuote ? 'bg-[#A00000] text-white' : 'bg-[#A00000]/90 text-white hover:bg-[#A00000]'
          }`}
        >
          <Calculator className="w-4 h-4" />
          <span>{t('Báo giá', 'Quote')}</span>
        </Link>

        <a
          href={`tel:${rawPhone}`}
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-mono-tech uppercase tracking-[0.06em] text-white/80 hover:text-white transition-colors"
        >
          <Phone className="w-4 h-4" />
          <span>{t('Gọi ngay', 'Call')}</span>
        </a>

        <a
          href={`https://zalo.me/${rawPhone}`}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-mono-tech uppercase tracking-[0.06em] text-white/80 hover:text-white transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Zalo</span>
        </a>
      </div>
    </nav>
  );
}
