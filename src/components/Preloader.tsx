import { useEffect, useState } from 'react';
import { OFFICIAL_LOGO_PATH } from '../data/docmacData';

export function Preloader() {
  const [visible, setVisible] = useState(() => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      return sessionStorage.getItem('docmac_preloader_seen') !== '1';
    } catch {
      return false;
    }
  });
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!visible) return;
    try {
      sessionStorage.setItem('docmac_preloader_seen', '1');
    } catch {
      // ignore storage errors
    }
    const exitTimer = window.setTimeout(() => setExiting(true), 950);
    const hideTimer = window.setTimeout(() => setVisible(false), 1350);
    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#111111] text-white transition-opacity duration-400 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex items-center justify-center w-44 h-44">
        {/* Aperture-inspired geometric outer ring — rotates cleanly without touching logo geometry */}
        <svg
          viewBox="0 0 180 180"
          className="absolute inset-0 w-full h-full animate-aperture-ring"
          fill="none"
        >
          <circle cx="90" cy="90" r="82" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" />
          <line x1="90" y1="8" x2="90" y2="26" stroke="#A00000" strokeWidth="1.5" />
          <line x1="90" y1="154" x2="90" y2="172" stroke="#A00000" strokeWidth="1.5" />
          <line x1="8" y1="90" x2="26" y2="90" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1" />
          <line x1="154" y1="90" x2="172" y2="90" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1" />
        </svg>

        {/* Official DOCMAC Logo preserved intact inside crisp white gallery plate */}
        <div className="relative z-10 w-28 h-20 bg-white flex items-center justify-center px-2 py-1 overflow-hidden">
          <img
            src={OFFICIAL_LOGO_PATH}
            alt="DOCMAC Design"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain scale-[1.32]"
          />
        </div>
      </div>

      <p className="mt-8 text-xs font-mono-tech tracking-[0.28em] uppercase text-white/75">
        Creative Design Studio
      </p>
    </div>
  );
}
