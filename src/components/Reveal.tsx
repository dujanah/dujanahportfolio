import { useRef, type CSSProperties, type ReactNode } from 'react';
import { useInView } from '../lib/motion';

/** Rises into place as it reaches the viewport. Visible at rest. */
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref);
  return (
    <div ref={ref} className={`reveal${seen ? ' is-in' : ''}${className ? ` ${className}` : ''}`} style={{ '--d': `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}
