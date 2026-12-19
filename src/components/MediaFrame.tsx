import { useState } from 'react';

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  caption?: string;
  sampleNotice?: string;
  priority?: boolean;
}

export function MediaFrame({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  caption,
  sampleNotice,
  priority = false,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`group ${className}`}>
      <div className={`relative overflow-hidden bg-[#E7DFD2] ${aspectClass}`}>
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${imgClassName}`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#E7DFD2] text-[#444444]">
            <span className="text-xs font-mono-tech uppercase tracking-[0.2em] text-[#A00000] mb-2">
              DOCMAC Archive
            </span>
            <span className="font-editorial text-lg text-[#111111] max-w-xs">{alt}</span>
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
