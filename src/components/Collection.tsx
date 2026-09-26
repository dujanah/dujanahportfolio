import { useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { looks, sectionNo, type Look, type ProjectState } from '../content';
import { pad, reducedMotion, useMediaQuery, useScrollFrame } from '../lib/motion';
import './Collection.css';

function LookCard({ look, i }: { look: Look; i: number }) {
  const vis = useRef<HTMLDivElement>(null);

  // A gentle 3D tilt and a light that follows the pointer.
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = vis.current;
    if (!el || reducedMotion()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--rx', `${(x * 8).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(-y * 8).toFixed(2)}deg`);
    el.style.setProperty('--mx', `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${((y + 0.5) * 100).toFixed(1)}%`);
  };
  const onLeave = () => {
    vis.current?.style.setProperty('--rx', '0deg');
    vis.current?.style.setProperty('--ry', '0deg');
  };

  const inProgress = look.state === 'progress';
  const year = look.when.match(/\d{4}/)?.[0] ?? '';
  const tape = Array.from({ length: 8 }, () => 'Work in progress').join('  ·  ');

  return (
    <article className={`look v${i % 3} ${inProgress ? 'is-progress' : 'is-complete'}`} aria-labelledby={`look-${look.state}-${look.no}`}>
      <div className="look-vis" ref={vis} onPointerMove={onMove} onPointerLeave={onLeave} data-cursor={`Look ${look.no}`}>
        <span className="lv-no kicker">Look {look.no}</span>
        <span className="lv-when kicker">{look.when}</span>
        <span className="lv-big" aria-hidden="true">{look.initial}</span>
        {inProgress ? (
          <span className="lv-tape" aria-hidden="true">
            <span className="kicker">
              {tape}  ·  {tape}  ·
            </span>
          </span>
        ) : (
          <span className="lv-stamp" aria-hidden="true">
            <span className="kicker">{look.status}</span>
            <b>{year}</b>
          </span>
        )}
        <span className="lv-ttl" aria-hidden="true">{look.title}</span>
      </div>
      <div className="look-txt">
        <p className="kicker look-k">
          Look {look.no} · <span className={inProgress ? 'live' : ''}>{look.status}</span>
        </p>
        <h3 id={`look-${look.state}-${look.no}`}>{look.title}</h3>
        <p className="look-deck">{look.deck}</p>
        <p className="look-body">{look.body}</p>
        {look.stat && (
          <p className="look-stat">
            <b>{look.stat.value}</b>
            <span className="kicker">{look.stat.label}</span>
          </p>
        )}
        <dl className="look-meta">
          <div>
            <dt className="kicker">Season</dt>
            <dd>{look.when}</dd>
          </div>
          <div>
            <dt className="kicker">Credits</dt>
            <dd>{look.credits}</dd>
          </div>
          <div className="wide">
            <dt className="kicker">Materials</dt>
            <dd>{look.materials.join(' · ')}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

type Props = {
  id: string;
  state: ProjectState;
  label: string;
  title: ReactNode;
  deck: string;
};

/**
 * A page of projects. On wide screens the section pins and vertical
 * scrolling slides the looks sideways, like walking a runway. On phones
 * it is a swipeable row.
 */
export function ProjectPage({ id, state, label, title, deck }: Props) {
  const items = looks.filter((l) => l.state === state);
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const pinned = useMediaQuery('(min-width: 900px) and (min-height: 640px)');
  const [dist, setDist] = useState(0);

  useLayoutEffect(() => {
    const t = track.current;
    if (!pinned || !t) {
      setDist(0);
      if (t) t.style.transform = '';
      return;
    }
    const measure = () => setDist(Math.max(0, t.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [pinned]);

  useScrollFrame(() => {
    const s = sec.current;
    const t = track.current;
    if (!s || !t || !pinned) return;
    const r = s.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
    t.style.transform = `translate3d(${(-p * dist).toFixed(1)}px, 0, 0)`;
    if (bar.current) bar.current.style.transform = `scaleX(${p.toFixed(4)})`;
    if (count.current) count.current.textContent = pad(Math.min(items.length, Math.floor(p * items.length) + 1));
  }, [pinned, dist]);

  const headingId = `h-${id}`;
  return (
    <section
      id={id}
      ref={sec}
      className={`collection ${state === 'progress' ? 'page-progress' : 'page-complete'}${pinned ? ' is-pinned' : ''}`}
      style={pinned ? { height: `calc(100vh + ${dist}px)` } : undefined}
      aria-labelledby={headingId}
    >
      <div className="col-pin">
        <div className="col-track" ref={track}>
          <header className="col-intro">
            <p className="sh-k kicker">
              <span>Nº {sectionNo(id)}</span>
              <span>{label}</span>
            </p>
            <h2 className="col-h" id={headingId}>
              {title}
            </h2>
            <p className="col-d">{deck}</p>
            <p className="kicker col-hint">
              {pad(items.length)} {items.length === 1 ? 'project' : 'projects'} · {pinned ? 'Keep scrolling' : 'Swipe'} →
            </p>
          </header>
          {items.map((l, i) => (
            <LookCard key={l.no} look={l} i={state === 'progress' ? i : i + 2} />
          ))}
        </div>
        {pinned && (
          <div className="col-foot wrap" aria-hidden="true">
            <span className="kicker">
              <span ref={count}>01</span> / {pad(items.length)}
            </span>
            <span className="col-rail">
              <span ref={bar} />
            </span>
            <span className="kicker">{label}</span>
          </div>
        )}
      </div>
    </section>
  );
}
