import type { ReactNode } from 'react';
import { sectionNo } from '../content';
import { Reveal } from './Reveal';

export function SectionHead({ id, label, title, deck, headingId }: { id: string; label: string; title: ReactNode; deck?: ReactNode; headingId?: string }) {
  return (
    <Reveal className="sh">
      <p className="sh-k kicker">
        <span>Nº {sectionNo(id)}</span>
        <span>{label}</span>
      </p>
      <h2 className="sh-h" id={headingId}>{title}</h2>
      {deck ? <p className="sh-d">{deck}</p> : null}
    </Reveal>
  );
}
