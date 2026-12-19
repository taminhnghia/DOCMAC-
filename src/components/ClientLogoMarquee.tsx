import { ClientLogoItem } from '../data/docmacData';
import { useStudio } from '../context/StudioContext';

interface ClientLogoMarqueeProps {
  logos?: ClientLogoItem[];
  className?: string;
}

function getWordmarkClass(style?: ClientLogoItem['wordmarkStyle']): string {
  switch (style) {
    case 'wide':
      return 'font-sans font-semibold text-sm tracking-[0.26em] uppercase';
    case 'italic':
      return 'font-editorial italic text-xl tracking-[-0.01em]';
    case 'mono':
      return 'font-mono-tech font-medium text-sm tracking-[0.16em] uppercase';
    case 'bold':
      return 'font-sans font-extrabold text-[15px] tracking-[0.06em] uppercase';
    case 'serif':
    default:
      return 'font-editorial font-medium text-lg tracking-[-0.01em]';
  }
}

export function ClientLogoMarquee({ logos, className = '' }: ClientLogoMarqueeProps) {
  const { t, clientLogos } = useStudio();
  const activeLogos = (logos ?? clientLogos).filter((item) => item.active);

  if (activeLogos.length === 0) return null;

  const renderTrack = (prefix: string) => (
    <div className="flex items-center gap-10 sm:gap-12 pr-10 sm:pr-12">
      {activeLogos.map((client) => {
        const inner = (
          <div className="group flex items-center gap-2.5 shrink-0 select-none opacity-75 hover:opacity-100 transition-opacity duration-200">
            {client.logoUrl ? (
              <img
                src={client.logoUrl}
                alt={client.altText || `Logo ${client.name}`}
                title={`${client.name} · ${client.sector}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-8 sm:h-9 w-auto max-w-[128px] object-contain grayscale contrast-125 transition-all duration-300 group-hover:grayscale-0 group-hover:contrast-100"
              />
            ) : (
              <>
                <span className="w-6 h-6 border border-[#111111]/25 group-hover:border-[#A00000] group-hover:bg-[#A00000] group-hover:text-white transition-colors flex items-center justify-center font-mono-tech text-[9px] tracking-[0.06em] text-[#111111]">
                  {client.monogram}
                </span>
                <div className="flex items-baseline gap-2 leading-none">
                  <span
                    className={`${getWordmarkClass(client.wordmarkStyle)} text-[#111111] whitespace-nowrap group-hover:text-[#A00000] transition-colors`}
                  >
                    {client.name}
                  </span>
                </div>
              </>
            )}
          </div>
        );

        if (client.websiteUrl && /^https?:\/\//i.test(client.websiteUrl)) {
          return (
            <a
              key={`${prefix}-${client.id}`}
              href={client.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={client.name}
              className="focus:outline-none"
            >
              {inner}
            </a>
          );
        }

        return <div key={`${prefix}-${client.id}`}>{inner}</div>;
      })}
    </div>
  );

  return (
    <section
      aria-label={t('Khách hàng và đối tác tiêu biểu', 'Selected clients and partners')}
      className={`bg-white border-b border-[#111111]/12 py-6 sm:py-7 overflow-hidden ${className}`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-4 flex items-center justify-between gap-4">
        <p className="text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#444444]">
          {t(`${activeLogos.length} Khách hàng & Thương hiệu tiêu biểu`, `${activeLogos.length} Verified Clients & Brands`)}
        </p>
        <p className="hidden sm:block text-[11px] font-mono-tech text-[#444444]/70">
          {t('Nguồn: docmac.design · Thay file SVG/PNG tại /admin', 'Source: docmac.design · Upload SVG/PNG in /admin')}
        </p>
      </div>

      <div className="marquee-mask-edges overflow-hidden">
        <div className="animate-client-marquee items-center">
          {renderTrack('a')}
          {renderTrack('b')}
        </div>
      </div>
    </section>
  );
}
