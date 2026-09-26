import type { CSSProperties } from 'react';
import { editions, type Edition } from '../content';

type Props = {
  edition: Edition;
  onEdition: (e: Edition, x: number, y: number) => void;
  compact?: boolean;
};

export function EditionPicker({ edition, onEdition, compact = false }: Props) {
  const current = editions.find((e) => e.id === edition);
  return (
    <div className={`picker${compact ? ' compact' : ''}`} role="group" aria-label="Cover edition">
      {!compact && (
        <span className="picker-l kicker">
          Cover edition · <em>{current?.label}</em>
        </span>
      )}
      {/* <div className="picker-sw">
        {editions.map((e) => (
          <button
            key={e.id}
            type="button"
            className="sw"
            style={{ '--c': e.bg, '--k': e.ink } as CSSProperties}
            aria-pressed={edition === e.id}
            aria-label={`${e.label} edition`}
            title={`${e.label} edition`}
            data-cursor={compact ? '' : e.label}
            onClick={(ev) => {
              const r = ev.currentTarget.getBoundingClientRect();
              onEdition(e.id, r.left + r.width / 2, r.top + r.height / 2);
            }}
          />
        ))}
      </div> */}
    </div>
  );
}
