import { useState } from 'react';
import { career } from '../content';
import { SectionHead } from './SectionHead';
import './Career.css';

export function Career() {
  const [open, setOpen] = useState(0);
  return (
    <section id="career" className="sec wrap" aria-labelledby="h-career">
      <SectionHead
        id="career"
        label="Career Moves"
        headingId="h-career"
        title={
          <>
            Where the work <em>happened</em>
          </>
        }
        deck="A co-op at one of Canada's largest banks, two years leading a student club's marketing, and two and a half years in the classroom."
      />
      <div className="acc">
        {career.map((c, i) => {
          const isOpen = open === i;
          return (
            <div className={`acc-item${isOpen ? ' open' : ''}`} key={c.org}>
              <h3 className="acc-h">
                <button
                  type="button"
                  className="acc-hd"
                  aria-expanded={isOpen}
                  aria-controls={`acc-${i}`}
                  data-cursor={isOpen ? 'Close' : 'Open'}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span className="acc-when kicker">{c.when}</span>
                  <span className="acc-org">{c.org}</span>
                  <span className="acc-role">{c.role}</span>
                  <span className="acc-ic" aria-hidden="true" />
                </button>
              </h3>
              <div className="acc-body" id={`acc-${i}`} role="region" aria-label={c.org} inert={!isOpen}>
                <div className="acc-inner">
                  <div className="acc-content">
                    <p className="acc-place kicker">{c.place}</p>
                    <ul>
                      {c.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                    <p className="acc-tags kicker">{c.tags.join(' · ')}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
