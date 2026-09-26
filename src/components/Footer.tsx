import { issue, person } from '../content';
import { scrollToId } from '../lib/scroll';
import './Footer.css';

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-cols">
        <p>
          <b className="kicker">Colophon</b>
          Set in Bodoni Moda and Jost. Built with React, TypeScript and Vite, with hand-built scroll and motion hooks and the View Transitions API.
        </p>
        <p>
          <b className="kicker">Credits</b>
          Written and built by {person.name}.
        </p>
        <p>
          <b className="kicker">This issue</b>
          Nº {issue.no}, {issue.season}. {person.location}.
        </p>
        <p>
          <b className="kicker">Elsewhere</b>
          <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <br />
          <a
            href="#cover"
            onClick={(e) => {
              e.preventDefault();
              scrollToId('cover');
            }}
          >
            Back to the cover ↑
          </a>
        </p>
      </div>
      <p className="foot-mast" aria-hidden="true">
        {person.first.toUpperCase()}
      </p>
    </footer>
  );
}
