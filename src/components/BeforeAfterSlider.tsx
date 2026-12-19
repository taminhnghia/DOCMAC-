import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { useStudio } from '../context/StudioContext';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  caption?: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  caption,
}: BeforeAfterSliderProps) {
  const { t } = useStudio();
  const containerRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(52);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.min(96, Math.max(4, next)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        data-cursor="drag"
        role="slider"
        aria-label={t('So sánh phác thảo và thành phẩm', 'Compare sketch and final craft')}
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(percent)}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setPercent((p) => Math.max(4, p - 4));
          if (e.key === 'ArrowRight') setPercent((p) => Math.min(96, p + 4));
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#111111] select-none touch-none cursor-ew-resize focus-visible:outline-2 focus-visible:outline-[#A00000]"
      >
        {/* Base Layer: Final Executed Work */}
        <img
          src={afterSrc}
          alt={afterLabel}
          draggable={false}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Top Clipped Layer: Sketch / Hand-Craft Study */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
        >
          <img
            src={beforeSrc}
            alt={beforeLabel}
            draggable={false}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover grayscale contrast-[1.08]"
          />
          <div className="absolute inset-0 bg-[#111111]/12" />
        </div>

        {/* Crisp Corner Labels */}
        <span className="pointer-events-none absolute top-4 left-4 bg-[#111111]/80 text-white px-3 py-1.5 text-[11px] font-mono-tech uppercase tracking-[0.14em]">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-4 right-4 bg-[#A00000]/90 text-white px-3 py-1.5 text-[11px] font-mono-tech uppercase tracking-[0.14em]">
          {afterLabel}
        </span>

        {/* Divider Line & Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-[1.5px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
          style={{ left: `${percent}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white text-[#111111] shadow-lg flex items-center justify-center border border-[#111111]/15">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>

      {caption && (
        <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#444444]">
          <p className="font-editorial italic">{caption}</p>
          <span className="font-mono-tech text-[11px] text-[#444444]/80">
            {t('Kéo thanh trượt để đối chiếu trực tiếp', 'Drag slider to compare')}
          </span>
        </div>
      )}
    </div>
  );
}
