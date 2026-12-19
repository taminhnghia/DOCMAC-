import { ClientLogoItem } from '../data/docmacData';
import { useStudio } from '../context/StudioContext';

interface ClientLogoMarqueeProps {
  logos?: ClientLogoItem[];
  className?: string;
}

export function ClientLogoMarquee({ logos, className = '' }: ClientLogoMarqueeProps) {
  const { t, clientLogos } = useStudio();
  const activeLogos = (logos ?? clientLogos).filter((item) => item.active);

  if (activeLogos.length === 0) return null;

  // Render two identical tracks so the CSS translate3d(-50%) loop is completely seamless
  const renderTrack = (prefix: string) => (
    <div className="flex items-center gap-12 sm:gap-16 lg:gap-20 pr-12 sm:pr-16 lg:pr-20">
      {activeLogos.map((client) => {
        const inner = (
          <div className="group flex items-center gap-3.5 shrink-0 select-none transition-opacity duration-300 opacity-75 hover:opacity-100">
            {client.logoUrl ? (
              <img
                src={client.logoUrl}
                alt={client.altText || `Logo ${client.name}`}
                title={client.name}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-9 sm:h-11 w-auto max-w-[140px] object-contain grayscale contrast-125 transition-all duration-300 group-hover:grayscale-0 group-hover:contrast-100"
              />
            ) : (
              <>
                <span className="w-8 h-8 border border-[#111111]/25 group-hover:border-[#A00000] group-hover:text-[#A00000] transition-colors flex items-center justify-center font-mono-tech text-[11px] tracking-[0.08em] text-[#111111]">
                  {client.monogram}
                </span>
                <div className="flex flex-col leading-none">
                  <span className="font-editorial text-lg sm:text-xl text-[#111111] tracking-[-0.01em] whitespace-nowrap group-hover:text-[#A00000] transition-colors">
                    {client.name}
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#444444]/80 mt-1 whitespace-nowrap">
                    {client.sector}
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
      className={`bg-white border-b border-[#111111]/12 py-10 sm:py-12 overflow-hidden ${className}`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <p className="text-[11px] font-mono-tech uppercase tracking-[0.22em] text-[#444444]">
          {t('Khách hàng & Đối tác đã đồng hành', 'Selected Clients & Partners')}
        </p>
        <p className="text-[11px] font-mono-tech text-[#444444]/75">
          {t(
            'Rê chuột để tạm dừng · Cập nhật logo gốc trong Admin CMS',
            'Hover to pause · Replace with SVG/PNG marks in Admin CMS'
          )}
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
