import { useEffect, useRef } from 'react';

export function CursorGlow() {
  const containerRef = useRef(null);
  const bloomRef = useRef(null);
  const spreadRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const bloom = bloomRef.current;
    const spread = spreadRef.current;
    if (!container || !bloom || !spread) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReducedMotion || !hasFinePointer) return;

    let rafId = 0;
    let targetX = -999;
    let targetY = -999;
    let bloomX = -999;
    let bloomY = -999;
    let spreadX = -999;
    let spreadY = -999;
    let visible = false;

    const tick = () => {
      if (bloomX < -500) {
        bloomX = targetX;
        bloomY = targetY;
        spreadX = targetX;
        spreadY = targetY;
      } else {
        bloomX += (targetX - bloomX) * 0.18;
        bloomY += (targetY - bloomY) * 0.18;
        spreadX += (targetX - spreadX) * 0.065;
        spreadY += (targetY - spreadY) * 0.065;
      }

      bloom.style.transform = `translate3d(${(bloomX - 200).toFixed(1)}px, ${(bloomY - 200).toFixed(1)}px, 0)`;
      spread.style.transform = `translate3d(${(spreadX - 340).toFixed(1)}px, ${(spreadY - 340).toFixed(1)}px, 0)`;

      container.style.setProperty('--cursor-x', `${bloomX.toFixed(1)}px`);
      container.style.setProperty('--cursor-y', `${bloomY.toFixed(1)}px`);

      if (!visible) {
        visible = true;
        container.style.opacity = '1';
      }

      const settled =
        Math.abs(targetX - bloomX) < 0.3 &&
        Math.abs(targetY - bloomY) < 0.3 &&
        Math.abs(targetX - spreadX) < 0.4 &&
        Math.abs(targetY - spreadY) < 0.4;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const handlePointerMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerLeave = () => {
      visible = false;
      container.style.opacity = '0';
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
      ref={containerRef}
      aria-hidden="true"
      style={{ zIndex: -1, opacity: 0 }}
      className="cursor-glow pointer-events-none fixed inset-0 -z-10 overflow-hidden transition-opacity duration-300"
    >
      {/* Slower trailing color spread (680px) */}
      <div
        ref={spreadRef}
        style={{ background: 'var(--cursor-spread)' }}
        className="absolute top-0 left-0 h-[680px] w-[680px] rounded-full blur-3xl will-change-transform"
      />

      {/* Responsive inner cursor bloom (400px) */}
      <div
        ref={bloomRef}
        style={{ background: 'var(--cursor-bloom)' }}
        className="absolute top-0 left-0 h-[400px] w-[400px] rounded-full blur-2xl will-change-transform"
      />

      {/* Illuminated dot-grid spotlight around pointer */}
      <div
        style={{
          backgroundImage: 'radial-gradient(var(--grid-dot) 1.25px, transparent 1.25px)',
          backgroundSize: '24px 24px',
          maskImage:
            'radial-gradient(300px circle at var(--cursor-x, -999px) var(--cursor-y, -999px), black 0%, transparent 78%)',
          WebkitMaskImage:
            'radial-gradient(300px circle at var(--cursor-x, -999px) var(--cursor-y, -999px), black 0%, transparent 78%)',
        }}
        className="absolute inset-0"
      />
    </div>
  );
}
