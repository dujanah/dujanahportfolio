import { useEffect, useRef } from 'react';
import { numbers } from '../content';
import { reducedMotion, useInView } from '../lib/motion';
import { SectionHead } from './SectionHead';
import './Numbers.css';

/** Shows its final value at rest and counts up the moment it scrolls into view. */
function Count({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, '0px');
  useEffect(() => {
    const el = ref.current;
    if (!seen || !el || reducedMotion()) return;
    const start = performance.now();
    const dur = 1700;
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = `${Math.round(to * eased)}${suffix}`;
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      el.textContent = `${to}${suffix}`;
    };
  }, [seen, to, suffix]);
  return <b ref={ref}>{`${to}${suffix}`}</b>;
}

export function Numbers() {
  return (
    <section id="numbers" className="sec wrap" aria-labelledby="h-numbers">
      <SectionHead
        id="numbers"
        label="By the Numbers"
        headingId="h-numbers"
        title={
          <>
            The figures <em>behind the work</em>
          </>
        }
        deck="Six numbers from the co-op, the projects, the club and the classroom."
      />
      <ul className="nums">
        {numbers.map((n) => (
          <li className="num" key={n.label}>
            <span className="kicker num-src">{n.source}</span>
            <Count to={n.to} suffix={n.suffix} />
            <p>{n.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
