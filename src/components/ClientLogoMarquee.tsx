import { useState } from 'react';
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
  const [paused, setPaused] = useState(false);
  const activeLogos = (logos ?? clientLogos).filter((item) => item.active);

  if (activeLogos.length === 0) return null;

  const renderTrack = (prefix: string, duplicate = false) => (
    <div aria-hidden={duplicate || undefined} className="flex items-center gap-7 sm:gap-10 lg:gap-12 pr-7 sm:pr-10 lg:pr-12">
      {activeLogos.map((client) => {
        const inner = (
          <div
            title={`${client.name} · ${client.sector}`}
            className="group flex items-center justify-center shrink-0 select-none h-10 sm:h-12 px-1 opacity-80 hover:opacity-100 transition-opacity duration-200"
          >
            {client.logoUrl ? (
              <img
                src={client.logoUrl}
                alt={client.altText || `Logo ${client.name}`}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-8 sm:h-10 w-auto max-w-[104px] sm:max-w-[124px] object-contain mix-blend-multiply grayscale contrast-115 transition-all duration-300 group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-105"
              />
            ) : (
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 border border-[#111111]/25 group-hover:border-[#A00000] group-hover:bg-[#A00000] group-hover:text-white transition-colors flex items-center justify-center font-mono-tech text-[9px] tracking-[0.06em] text-[#111111]">
                  {client.monogram}
                </span>
                <span
                  className={`${getWordmarkClass(client.wordmarkStyle)} text-[#111111] whitespace-nowrap group-hover:text-[#A00000] transition-colors`}
                >
                  {client.name}
                </span>
              </div>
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
              tabIndex={duplicate ? -1 : undefined}
              className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A00000]"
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
      className={`bg-white border-b border-[#111111]/12 py-4 sm:py-5 overflow-hidden ${className}`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mb-2.5 flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-[#444444]">
          {t(
            'Khách hàng & đối tác',
            'Clients & partners'
          )}
        </p>
        <button type="button" onClick={() => setPaused((value) => !value)} aria-pressed={paused} className="client-motion-control text-sm text-[#444444] underline underline-offset-4 hover:text-[#A00000] focus-visible:outline-2 cursor-pointer">
          {paused ? t('Tiếp tục', 'Play') : t('Tạm dừng', 'Pause')}
        </button>
      </div>

      <div className="marquee-mask-edges client-marquee-viewport overflow-hidden">
        <div className={`animate-client-marquee items-center ${paused ? 'client-marquee-paused' : ''}`}>
          {renderTrack('a')}
          {renderTrack('b', true)}
        </div>
      </div>
    </section>
  );
}
