import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  title?: string;
  width?: number;
  height?: number;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  caption?: string;
  sampleNotice?: string;
  priority?: boolean;
  overlayKicker?: string;
  overlayMeta?: string;
  showHoverArrow?: boolean;
}

export function MediaFrame({
  src,
  srcSet,
  sizes,
  alt,
  title,
  width,
  height,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  caption,
  sampleNotice,
  priority = false,
  overlayKicker,
  overlayMeta,
  showHoverArrow = false,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <figure className={`group ${className}`}>
      <div className={`relative overflow-hidden bg-[#E7DFD2] ${aspectClass}`}>
        {!failed ? (
          <img
            src={src}
            srcSet={srcSet}
            sizes={sizes}
            alt={alt}
            title={title || alt}
            width={width}
            height={height}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            fetchPriority={priority ? 'high' : 'auto'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045] ${imgClassName}`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#E7DFD2] text-[#444444]">
            <span className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000] mb-2">
              DOCMAC Archive
            </span>
            <span className="font-editorial text-lg text-[#111111] max-w-xs">{alt}</span>
          </div>
        )}

        {(overlayKicker || overlayMeta || showHoverArrow) && !failed && (
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-5 text-white">
            <div className="translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              {overlayKicker && (
                <p className="text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#E7DFD2]">
                  {overlayKicker}
                </p>
              )}
              {overlayMeta && (
                <p className="text-xs text-white/90 mt-0.5">{overlayMeta}</p>
              )}
            </div>
            {showHoverArrow && (
              <span className="w-9 h-9 bg-white text-[#111111] flex items-center justify-center translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            )}
          </div>
        )}
      </div>

      {(caption || sampleNotice) && (
        <figcaption className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#444444]">
          {caption && <span className="font-editorial italic text-[#444444]">{caption}</span>}
          {sampleNotice && (
            <span className="font-mono-tech text-[11px] text-[#444444]/80">{sampleNotice}</span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
