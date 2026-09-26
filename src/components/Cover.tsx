import { useEffect, useMemo, useRef, type CSSProperties } from 'react';
import { coverLines, issue, person, type CoverLine, type Edition } from '../content';
import { reducedMotion } from '../lib/motion';
import { scrollToId } from '../lib/scroll';
import { EditionPicker } from './EditionPicker';
import { Portrait } from './Portrait';
import './Cover.css';

function Line({ c, i, align }: { c: CoverLine; i: number; align: 'left' | 'right' }) {
  return (
    <a
      className={`cl cl-${align}`}
      href={`#${c.target}`}
      style={{ '--i': i } as CSSProperties}
      data-cursor="Read"
      onClick={(e) => {
        e.preventDefault();
        scrollToId(c.target);
      }}
    >
      <span className="kicker cl-k">{c.kicker}</span>
      <span className="cl-h">
        {c.head} <em>{c.italic}</em>
      </span>
      <span className="cl-d">{c.deck}</span>
    </a>
  );
}

function Barcode() {
  const { bars, width } = useMemo(() => {
    const seed = `DZ${issue.no}${issue.season}TORONTO`;
    const out: { x: number; w: number }[] = [];
    let x = 0;
    for (let i = 0; i < 46; i++) {
      const w = 1 + ((seed.charCodeAt(i % seed.length) * (i + 7)) % 3);
      if (i % 2 === 0) out.push({ x, w });
      x += w + 1;
    }
    return { bars: out, width: x };
  }, []);
  return (
    <div className="barcode" aria-hidden="true">
      <svg viewBox={`0 0 ${width} 40`} preserveAspectRatio="none">
        {bars.map((b, i) => (
          <rect key={i} x={b.x} y={0} width={b.w} height={40} />
        ))}
      </svg>
      <span className="kicker">
        Nº {issue.no} · {issue.season}
      </span>
    </div>
  );
}

type Props = { edition: Edition; onEdition: (e: Edition, x: number, y: number) => void };

export function Cover({ edition, onEdition }: Props) {
  const root = useRef<HTMLElement>(null);
  const mast = useRef<HTMLDivElement>(null);
  const pic = useRef<HTMLDivElement>(null);
  const name = useRef<HTMLDivElement>(null);

  // Depth: the masthead, portrait and name drift at different speeds
  // with the pointer and with scroll.
  useEffect(() => {
    const el = root.current;
    if (!el || reducedMotion()) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, visible = true;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
    };
    const loop = () => {
      raf = 0;
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      const s = Math.min(window.scrollY, window.innerHeight * 1.2);
      if (mast.current) {
        mast.current.style.transform = `translate3d(${(x * -10).toFixed(2)}px, ${(y * -6 + s * 0.2).toFixed(2)}px, 0)`;
        mast.current.style.opacity = String(Math.max(0.2, 1 - s / 700));
      }
      if (pic.current) pic.current.style.transform = `translate3d(${(x * 16).toFixed(2)}px, ${(y * 10 - s * 0.06).toFixed(2)}px, 0)`;
      if (name.current) name.current.style.transform = `translate3d(${(x * -22).toFixed(2)}px, 0, 0)`;
      if (visible) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(el);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      io.disconnect();
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="cover" className="cover" ref={root} aria-label="Cover">
      <div className="cv-top">
        <span className="kicker">{issue.theme}</span>
        <span className="kicker cv-mid">Portfolio · {person.location}</span>
        <span className="kicker">
          {issue.season} · Nº {issue.no}
        </span>
      </div>

      <div className="cv-mast" ref={mast}>
        <h1 className="masthead">
          <span className="sr-only">Dujanah Zayn, software engineer. Portfolio.</span>
          <span aria-hidden="true">
            {person.first.toUpperCase().split('').map((ch, i) => (
              <span className="ch" key={i} style={{ '--i': i } as CSSProperties}>
                {ch}
              </span>
            ))}
          </span>
        </h1>
      </div>

      <div className="cv-portrait" ref={pic}>
        <div className="cv-portrait-in">
          <Portrait />
        </div>
      </div>

      <div className="cv-left">
        {coverLines.left.map((c, i) => (
          <Line key={c.kicker} c={c} i={i} align="left" />
        ))}
      </div>
      <div className="cv-right">
        {coverLines.right.map((c, i) => (
          <Line key={c.kicker} c={c} i={i + 3} align="right" />
        ))}
      </div>

      <div className="cv-name-wrap" ref={name}>
        <p className="cv-name">
          <span className="kicker cv-name-k">Cover star</span>
          {person.name}
        </p>
      </div>

      <div className="cv-foot">
        <EditionPicker edition={edition} onEdition={onEdition} />
        <Barcode />
      </div>
    </section>
  );
}
