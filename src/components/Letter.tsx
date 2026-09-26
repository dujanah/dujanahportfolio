import { letter, person } from '../content';
import { Reveal } from './Reveal';
import { SectionHead } from './SectionHead';
import './Letter.css';

export function Letter() {
  return (
    <section id="letter" className="sec wrap" aria-labelledby="h-letter">
      <SectionHead
        id="letter"
        label="Editor's Letter"
        headingId="h-letter"
        title={
          <>
            Welcome to <em>the first issue</em>
          </>
        }
      />
      <div className="letter">
        <figure className="letter-quote">
          <blockquote>“{letter.quote}”</blockquote>
          <figcaption className="kicker">{letter.quoteCredit}</figcaption>
        </figure>
        <div className="letter-body">
          {letter.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 80}>
              <p>{p}</p>
            </Reveal>
          ))}
          <Reveal delay={320} className="sig">
            <span className="sig-name">{person.first}</span>
            <span className="kicker">Editor-in-chief, writer and engineer</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
