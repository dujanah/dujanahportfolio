import { useEffect, useRef } from 'react';
import { reducedMotion } from '../lib/motion';
import './Cursor.css';

/**
 * A soft follower ring for mouse users. It grows over links and shows a
 * word over anything marked `data-cursor="Word"`. Touch devices and
 * reduced-motion users never see it.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || reducedMotion()) return;
    const el = ring.current;
    const txt = label.current;
    if (!el || !txt) return;
    let x = -100, y = -100, cx = -100, cy = -100, raf = 0;

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.classList.add('on');
      const target = (e.target as Element | null)?.closest?.('a, button, [data-cursor], label, input') ?? null;
      const word = target?.getAttribute('data-cursor') ?? '';
      el.dataset.state = target ? (word ? 'label' : 'link') : '';
      if (txt.textContent !== word) txt.textContent = word;
    };
    const onLeave = () => el.classList.remove('on');
    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="cursor" ref={ring} aria-hidden="true">
      <span className="cursor-dot">
        <span ref={label} className="cursor-label" />
      </span>
    </div>
  );
}
