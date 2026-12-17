import { useEffect, useRef, useState } from 'react';

/* One looping clock for an animated demo card of the home page, as the
   Trust card's (LandingPage EngineTrustCard): milliseconds into the cycle,
   running only while the card is on screen. Returns [t, ref]: put the ref
   on the demo's root. */
export function useDemoClock(cycle) {
  const [t, setT] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let raf = 0;
    let t0 = 0;
    let running = false;
    const tick = (now) => {
      if (!t0) t0 = now;
      setT((now - t0) % cycle);
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        t0 = 0;
        raf = requestAnimationFrame(tick);
      } else if (!entry.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    }, { threshold: 0.2 });
    io.observe(el.closest('.engine-showcase__panel') || el.closest('.engine-row__visual') || el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [cycle]);
  return [t, ref];
}

export const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
export const easeOut = (x) => 1 - Math.pow(1 - clamp01(x), 3);

/* Fade and rise in from `start`, out before `end` (ms in the cycle). */
export function enter(t, start, end = Infinity, dur = 380) {
  const i = easeOut((t - start) / dur);
  const o = clamp01((end - t) / 260);
  const v = Math.min(i, o);
  return { opacity: v, transform: `translateY(${(1 - i) * 10}px)` };
}
