import { OFFICIAL_LOGO_PATH } from '../data/docmacData';

interface DocmacLogoProps {
  surface?: 'light' | 'dark' | 'crimson';
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

/**
 * Official DOCMAC Design Brand Mark.
 * Strictly preserves the original attached logo geometry, crimson-black-white
 * colors, and camera aperture symbol without distortion or redesign.
 */
export function DocmacLogo({
  surface = 'light',
  size = 'md',
  showWordmark = true,
  className = '',
}: DocmacLogoProps) {
  const frameSize =
    size === 'sm'
      ? 'h-9 w-12'
      : size === 'lg'
        ? 'h-20 w-28'
        : 'h-10 w-14';

  const isDarkSurface = surface === 'dark' || surface === 'crimson';

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 select-none ${className}`}>
      <span
        className={`relative inline-flex items-center justify-center overflow-hidden shrink-0 ${frameSize} ${
          isDarkSurface ? 'bg-white px-1.5 py-0.5 border border-white/15' : ''
        }`}
      >
        <img
          src={OFFICIAL_LOGO_PATH}
          alt="DOCMAC Design Official Logo"
          referrerPolicy="no-referrer"
          className={`h-full w-full object-contain scale-[1.35] ${
            isDarkSurface ? '' : 'docmac-logo-light'
          }`}
        />
      </span>
      {showWordmark && (
        <span
          className={`text-sm font-semibold tracking-[0.18em] uppercase whitespace-nowrap ${
            isDarkSurface ? 'text-white' : 'text-[#111111]'
          }`}
        >
          DOCMAC
        </span>
      )}
    </span>
  );
}
