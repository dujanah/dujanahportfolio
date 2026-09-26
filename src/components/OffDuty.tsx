import type { CSSProperties } from 'react';
import { offDuty } from '../content';
import { pad } from '../lib/motion';
import { Reveal } from './Reveal';
import { SectionHead } from './SectionHead';
import './OffDuty.css';

export function OffDuty() {
  return (
    <section id="off-duty" className="sec wrap" aria-labelledby="h-off">
      <SectionHead
        id="off-duty"
        label="Off-Duty"
        headingId="h-off"
        title={
          <>
            Away from <em>the keyboard</em>
          </>
        }
        deck="Hobbies and interests, in no particular order."
      />
      <div className="off">
        {offDuty.map((o, i) => (
          <Reveal key={o.title} delay={(i % 3) * 90} className={`tile t${i}`}>
            <div className="tile-in" style={{ '--rot': `${i % 2 ? 1.2 : -1.2}deg` } as CSSProperties}>
              <span className="kicker tile-n">{pad(i + 1)}</span>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
