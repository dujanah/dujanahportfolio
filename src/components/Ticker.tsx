import { useEffect, useRef } from 'react';
import { tickerWords } from '../content';
import { reducedMotion } from '../lib/motion';
import './Ticker.css';

/** A runway-style ticker that speeds up with your scroll and follows its direction. */
export function Ticker() {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = inner.current;
    const box = wrap.current;
    if (!el || !box || reducedMotion()) return;
    let off = 0, last = performance.now(), lastY = window.scrollY, v = 0, dir = -1, raf = 0, visible = false;
    const loop = (t: number) => {
      raf = 0;
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      v += ((dt > 0 ? dy / dt : 0) - v) * 0.12;
      if (dy !== 0) dir = dy > 0 ? -1 : 1;
      const speed = 60 + Math.min(2400, Math.abs(v)) * 0.5;
      off += dir * speed * dt;
      const half = el.scrollWidth / 2;
      if (half > 0) {
        if (off <= -half) off += half;
        if (off > 0) off -= half;
      }
      el.style.transform = `translate3d(${off.toFixed(1)}px, 0, 0)`;
      if (visible) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        lastY = window.scrollY;
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(box);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const row = (k: string) =>
    tickerWords.map((w) => (
      <span className="tk-w" key={`${k}-${w}`}>
        <em>{w}</em>
        <i className="tk-dm" aria-hidden="true" />
      </span>
    ));

  return (
    <div className="ticker" ref={wrap} role="img" aria-label={`Skills: ${tickerWords.join(', ')}`}>
      <div className="ticker-in" ref={inner} aria-hidden="true">
        {row('a')}
        {row('b')}
      </div>
    </div>
  );
}
