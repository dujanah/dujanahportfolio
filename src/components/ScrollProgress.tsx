import { useRef } from 'react';
import { useScrollFrame } from '../lib/motion';

export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollFrame(() => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? Math.min(1, h.scrollTop / max) : 0})`;
  });
  return <div className="progress" ref={ref} aria-hidden="true" />;
}
