import { issue, person, type Edition } from '../content';
import { scrollToId } from '../lib/scroll';
import { EditionPicker } from './EditionPicker';

type Props = {
  edition: Edition;
  onEdition: (e: Edition, x: number, y: number) => void;
  onMenu: () => void;
};

export function TopBar({ edition, onEdition, onMenu }: Props) {
  return (
    <header className="bar">
      <div className="wrap bar-in">
        <a
          className="bar-logo"
          href="#cover"
          aria-label="Back to the cover"
          onClick={(e) => {
            e.preventDefault();
            scrollToId('cover');
          }}
        >
          {person.first.toUpperCase()}
        </a>
        <span className="bar-meta kicker">
          Nº {issue.no} · {issue.season}
        </span>
        <div className="bar-right">
          <EditionPicker compact edition={edition} onEdition={onEdition} />
          <button className="menu-btn" type="button" onClick={onMenu} aria-haspopup="dialog">
            <span className="kicker">Inside</span>
            <i aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
