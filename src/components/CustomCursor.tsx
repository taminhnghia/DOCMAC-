import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

type CursorMode = 'default' | 'view' | 'zoom' | 'drag' | 'link' | 'hide';

const LABELS: Record<CursorMode, { vi: string; en: string }> = {
  default: { vi: '', en: '' },
  view: { vi: 'XEM', en: 'VIEW' },
  zoom: { vi: 'PHÓNG', en: 'ZOOM' },
  drag: { vi: 'KÉO', en: 'DRAG' },
  link: { vi: '', en: '' },
  hide: { vi: '', en: '' },
};

export function CustomCursor({ lang = 'vi' }: { lang?: 'vi' | 'en' }) {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 32, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 32, mass: 0.45 });

  useEffect(() => {
    if (prefersReduced) return;
    const mq = window.matchMedia('(pointer: fine) and (hover: hover)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) {
        setMode('default');
        return;
      }

      const cursorEl = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorEl) {
        const attr = cursorEl.getAttribute('data-cursor') as CursorMode;
        if (attr === 'view' || attr === 'zoom' || attr === 'drag' || attr === 'hide') {
          setMode(attr);
          return;
        }
      }

      const interactive = target.closest('a, button, [role="button"], select, input, textarea');
      setMode(interactive ? 'link' : 'default');
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    window.addEventListener('pointerdown', handleDown);
    window.addEventListener('pointerup', handleUp);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [enabled, visible, mouseX, mouseY]);

  if (!enabled || prefersReduced) return null;

  const isLabel = mode === 'view' || mode === 'zoom' || mode === 'drag';
  const labelText = lang === 'vi' ? LABELS[mode].vi : LABELS[mode].en;

  const ringSize = isLabel ? 76 : mode === 'link' ? 42 : 28;

  return (
    <>
      {/* Sharp inner dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[90] rounded-full mix-blend-difference"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isLabel || mode === 'hide' ? 0 : pressed ? 10 : 6,
          height: isLabel || mode === 'hide' ? 0 : pressed ? 10 : 6,
          opacity: visible && !isLabel && mode !== 'hide' ? 1 : 0,
        }}
        transition={{ duration: 0.14 }}
      >
        <div className="w-full h-full rounded-full bg-white" />
      </motion.div>

      {/* Spring outer ring / contextual label badge */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[89] flex items-center justify-center rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          scale: pressed ? 0.9 : 1,
          opacity: visible && mode !== 'hide' ? 1 : 0,
          backgroundColor: isLabel ? 'var(--docmac-crimson)' : 'rgba(17,17,17,0)',
          borderColor: isLabel
            ? 'rgba(160,0,0,0)'
            : mode === 'link'
              ? 'rgba(160,0,0,0.65)'
              : 'rgba(17,17,17,0.35)',
        }}
        transition={{
          type: 'spring',
          stiffness: 420,
          damping: 32,
          mass: 0.4,
        }}
      >
        <div
          className={`w-full h-full rounded-full flex items-center justify-center border ${
            isLabel ? 'border-transparent text-white' : 'border-inherit'
          }`}
        >
          {isLabel && (
            <span className="font-mono-tech text-[10px] tracking-[0.2em] font-semibold">
              {labelText}
            </span>
          )}
        </div>
      </motion.div>
    </>
  );
}
