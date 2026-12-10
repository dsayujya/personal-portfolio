import { useEffect, useMemo, useRef, useState } from 'react';

function parseMetric(value) {
  const match = String(value).match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, numStr, suffix] = match;
  const target = parseFloat(numStr);
  const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
  return { prefix, target, decimals, suffix };
}

export function AnimatedMetric({ value, duration = 850 }) {
  const parsed = useMemo(() => parseMetric(value), [value]);
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!parsed) {
      setDisplay(value);
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }

    const node = ref.current;
    if (!node) return;

    let rafId = 0;

    const startAnimation = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      let startTime = 0;

      const tick = (now) => {
        if (!startTime) startTime = now;
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = parsed.target * eased;
        const formatted =
          parsed.decimals > 0
            ? current.toFixed(parsed.decimals)
            : Math.round(current).toString();

        setDisplay(`${parsed.prefix}${formatted}${parsed.suffix}`);

        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setDisplay(value);
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [parsed, value, duration]);

  return <span ref={ref}>{display}</span>;
}
