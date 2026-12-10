import { useEffect, useState } from 'react';

const CIPHER_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_/<>[]#*';
const FRONTIER_WIDTH = 4;
const STEP_MS = 34;

function randomGlyph(seedChar) {
  if (seedChar === ' ' || seedChar === '\n') return seedChar;
  return CIPHER_GLYPHS[Math.floor(Math.random() * CIPHER_GLYPHS.length)];
}

export function CipherText({ text, duration = 1150 }) {
  const [state, setState] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return { lockedCount: text.length, scramble: '', done: true };
    }
    return { lockedCount: 0, scramble: '', done: false };
  });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setState({ lockedCount: text.length, scramble: '', done: true });
      return;
    }

    let rafId = 0;
    let startTime = 0;
    let lastScrambleTime = 0;
    let cachedScramble = '';

    const tick = (now) => {
      if (!startTime) {
        startTime = now;
        lastScrambleTime = now - STEP_MS;
      }

      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Ease-out curve so typing decelerates naturally as the sentence finishes
      const eased = 1 - Math.pow(1 - progress, 1.5);
      const lockedCount = Math.floor(eased * text.length);

      if (lockedCount >= text.length) {
        setState({ lockedCount: text.length, scramble: '', done: true });
        return;
      }

      if (now - lastScrambleTime >= STEP_MS) {
        lastScrambleTime = now;
        const frontierEnd = Math.min(text.length, lockedCount + FRONTIER_WIDTH);
        let nextScramble = '';
        for (let i = lockedCount; i < frontierEnd; i += 1) {
          nextScramble += randomGlyph(text[i]);
        }
        cachedScramble = nextScramble;
      }

      setState({ lockedCount, scramble: cachedScramble, done: false });
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [text, duration]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="relative block" aria-hidden="true">
        <span className="invisible select-none">{text}</span>
        <span className="absolute inset-0">
          {state.done ? (
            text
          ) : (
            <>
              <span>{text.slice(0, state.lockedCount)}</span>
              <span className="text-accent/75">{state.scramble}</span>
              <span className="ml-0.5 inline-block h-[0.88em] w-[2px] translate-y-[0.08em] bg-accent align-baseline" />
            </>
          )}
        </span>
      </span>
    </>
  );
}
