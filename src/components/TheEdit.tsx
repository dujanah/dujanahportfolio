import { useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { skills } from '../content';
import { pad } from '../lib/motion';
import { SectionHead } from './SectionHead';
import './TheEdit.css';

const ALL = 'All';
const total = skills.reduce((n, g) => n + g.items.length, 0);

export function TheEdit() {
  const tabs = [ALL, ...skills.map((g) => g.group)];
  const [tab, setTab] = useState(ALL);
  const list = useRef<HTMLDivElement>(null);
  const ind = useRef<HTMLSpanElement>(null);

  const items =
    tab === ALL
      ? skills.flatMap((g) => g.items.map((name) => ({ name, group: g.group })))
      : (skills.find((g) => g.group === tab)?.items ?? []).map((name) => ({ name, group: tab }));

  // Slide the underline to the active tab.
  useLayoutEffect(() => {
    const place = () => {
      const btn = list.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]');
      const el = ind.current;
      if (!btn || !el) return;
      el.style.width = `${btn.offsetWidth}px`;
      el.style.transform = `translate3d(${btn.offsetLeft}px, ${btn.offsetTop + btn.offsetHeight + 6}px, 0)`;
    };
    place();
    window.addEventListener('resize', place);
    document.fonts?.ready.then(place).catch(() => {});
    return () => window.removeEventListener('resize', place);
  }, [tab]);

  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = tabs.indexOf(tab);
    const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    setTab(next);
    requestAnimationFrame(() => list.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]')?.focus());
  };

  return (
    <section id="edit" className="sec wrap" aria-labelledby="h-edit">
      <SectionHead
        id="edit"
        label="The Edit"
        headingId="h-edit"
        title={
          <>
            {total} essentials, <em>edited</em>
          </>
        }
        deck="The toolkit, from languages to cloud. Pick a department to narrow the edit."
      />
      <div className="tabs" role="tablist" aria-label="Skill departments" ref={list} onKeyDown={onKey}>
        {tabs.map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            id={`tab-${t}`}
            aria-selected={tab === t}
            aria-controls="edit-panel"
            tabIndex={tab === t ? 0 : -1}
            className="tab kicker"
            onClick={() => setTab(t)}
          >
            {t}
            <sup>{t === ALL ? total : skills.find((g) => g.group === t)?.items.length}</sup>
          </button>
        ))}
        <span className="tab-ind" ref={ind} aria-hidden="true" />
      </div>
      <ul className="items" id="edit-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
        {items.map((it, i) => (
          <li className="item" key={`${tab}-${it.name}`} style={{ '--i': i } as CSSProperties}>
            <span className="kicker item-n">Nº {pad(i + 1)}</span>
            <b>{it.name}</b>
            <span className="item-g">{it.group}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
