import { education } from '../content';
import { Reveal } from './Reveal';
import { SectionHead } from './SectionHead';
import './Education.css';

export function Education() {
  return (
    <section id="education" className="sec wrap" aria-labelledby="h-education">
      <SectionHead
        id="education"
        label="Class of 2027"
        headingId="h-education"
        title={
          <>
            The <em>syllabus</em>
          </>
        }
      />
      <div className="edu">
        <Reveal className="edu-school">
          <h3>{education.school}</h3>
          <p className="edu-degree">
            {education.degree}, <em>{education.stream}</em>
          </p>
          <p className="kicker edu-exp">{education.expected}</p>
        </Reveal>
        <ol className="syllabus" aria-label="Relevant coursework">
          {education.courses.map((c) => (
            <li key={c.name} className={c.next ? 'next' : ''}>
              <span className="kicker syl-term">{c.term}</span>
              <span className="syl-name">{c.name}</span>
              <span className="kicker syl-tag">{c.next ? 'Up next' : 'In progress'}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
