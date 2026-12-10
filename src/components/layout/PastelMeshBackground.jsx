import { useEffect, useRef } from 'react';

export function PastelMeshBackground() {
  const peachRef = useRef(null);
  const sageRef = useRef(null);
  const lavenderRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReducedMotion || !hasFinePointer) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      currentX += dx * 0.06;
      currentY += dy * 0.06;

      if (peachRef.current) {
        peachRef.current.style.transform = `translate3d(${currentX * 42}px, ${currentY * 32}px, 0)`;
      }
      if (sageRef.current) {
        sageRef.current.style.transform = `translate3d(${currentX * -48}px, ${currentY * 38}px, 0)`;
      }
      if (lavenderRef.current) {
        lavenderRef.current.style.transform = `translate3d(${currentX * 34}px, ${currentY * -42}px, 0)`;
      }

      if (Math.abs(dx) > 0.001 || Math.abs(dy) > 0.001) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const handlePointerMove = (event) => {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      targetX = nx;
      targetY = ny;
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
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
      aria-hidden="true"
      style={{ zIndex: -1 }}
      className="pastel-mesh-bg pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle architectural dot matrix at rest */}
      <div
        style={{
          backgroundImage: 'radial-gradient(var(--grid-dot) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          opacity: 0.25,
        }}
        className="absolute inset-0"
      />

      {/* Vibrant Warm Peach Orb with Mouse Parallax */}
      <div ref={peachRef} className="absolute -top-28 -left-24 will-change-transform">
        <div
          style={{
            backgroundColor: 'var(--orb-peach)',
            opacity: 'var(--orb-opacity)',
          }}
          className="animate-mesh-peach h-[34rem] w-[34rem] rounded-full blur-3xl transition-colors duration-500 sm:h-[46rem] sm:w-[46rem]"
        />
      </div>

      {/* Vibrant Soft Sage Orb with Mouse Parallax */}
      <div ref={sageRef} className="absolute top-[16%] -right-24 will-change-transform">
        <div
          style={{
            backgroundColor: 'var(--orb-sage)',
            opacity: 'var(--orb-opacity)',
          }}
          className="animate-mesh-sage h-[32rem] w-[32rem] rounded-full blur-3xl transition-colors duration-500 sm:h-[44rem] sm:w-[44rem]"
        />
      </div>

      {/* Vibrant Muted Lavender Orb with Mouse Parallax */}
      <div ref={lavenderRef} className="absolute -bottom-32 left-[10%] will-change-transform">
        <div
          style={{
            backgroundColor: 'var(--orb-lavender)',
            opacity: 'var(--orb-opacity)',
          }}
          className="animate-mesh-lavender h-[34rem] w-[34rem] rounded-full blur-3xl transition-colors duration-500 sm:h-[46rem] sm:w-[46rem]"
        />
      </div>
    </div>
  );
}
