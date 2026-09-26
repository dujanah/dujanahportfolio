import { useEffect, useRef, type CSSProperties } from 'react';
import { issue, person, sections } from '../content';
import { pad } from '../lib/motion';
import { scrollToId } from '../lib/scroll';
import './Contents.css';

/** Full-screen "Inside this issue" menu. */
export function Contents({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.documentElement.classList.add('locked');
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('locked');
      previous?.focus?.();
    };
  }, [open, onClose]);

  const go = (id: string) => {
    onClose();
    window.setTimeout(() => scrollToId(id), 80);
  };

  return (
    <div className={`contents${open ? ' open' : ''}`} role="dialog" aria-modal="true" aria-label="Inside this issue" inert={!open}>
      <div className="ct-hd">
        <span className="ct-logo">{person.first.toUpperCase()}</span>
        <span className="kicker ct-meta">
          Inside Nº {issue.no} · {issue.season}
        </span>
        <button ref={closeBtn} type="button" className="ct-close kicker" onClick={onClose}>
          Close <i aria-hidden="true" />
        </button>
      </div>
      <ol className="ct-list">
        {sections.map((s, i) => (
          <li key={s.id} style={{ '--i': i } as CSSProperties}>
            <a
              href={`#${s.id}`}
              onClick={(e) => {
                e.preventDefault();
                go(s.id);
              }}
            >
              <span className="ct-no kicker">{pad(i + 1)}</span>
              <span className="ct-title">{s.title}</span>
              <span className="ct-deck">{s.deck}</span>
            </a>
          </li>
        ))}
      </ol>
      <p className="ct-foot kicker">{person.status}</p>
    </div>
  );
}
