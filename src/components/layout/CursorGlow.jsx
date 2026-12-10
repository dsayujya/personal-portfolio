import { useEffect, useRef } from 'react';

export function CursorGlow() {
  const glowRef = useRef(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReducedMotion || !hasFinePointer) return;

    let rafId = 0;
    let nextX = -999;
    let nextY = -999;
    let visible = false;

    const flush = () => {
      rafId = 0;
      el.style.setProperty('--cursor-x', `${nextX}px`);
      el.style.setProperty('--cursor-y', `${nextY}px`);
      if (!visible) {
        visible = true;
        el.style.opacity = '1';
      }
    };

    const handlePointerMove = (event) => {
      nextX = event.clientX;
      nextY = event.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    const handlePointerLeave = () => {
      visible = false;
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      style={{
        zIndex: -1,
        opacity: 0,
        background:
          'radial-gradient(560px circle at var(--cursor-x, -999px) var(--cursor-y, -999px), rgba(37, 99, 235, 0.08), rgba(253, 226, 210, 0.24) 42%, transparent 72%)',
      }}
      className="cursor-glow pointer-events-none fixed inset-0 -z-10 transition-opacity duration-300"
    />
  );
}
