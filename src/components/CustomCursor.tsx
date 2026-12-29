import { useEffect, useRef, useState } from 'react';

/**
 * Sleek silver-white precision cursor with lagging chrome ring.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let tx = -100;
    let ty = -100;
    let rx = -100;
    let ry = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%)`;
      }
      const el = e.target as HTMLElement | null;
      setHovered(Boolean(el?.closest('a, button, input, textarea, select, [data-cursor="expand"]')));
    };

    const loop = () => {
      rx += (tx - rx) * 0.16;
      ry += (ty - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="custom-cursor-layer pointer-events-none fixed inset-0 z-[110]" aria-hidden="true">
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-[#FFFFFF] shadow-[0_0_10px_rgba(255,255,255,0.65)]"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full border transition-all duration-200 ${
          hovered
            ? 'h-11 w-11 border-[#FFFFFF] bg-[#E5E7EB]/10'
            : 'h-8 w-8 border-[#9CA3AF]/60'
        }`}
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
    </div>
  );
}
