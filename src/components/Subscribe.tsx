import { useRef, useState } from 'react';
import { person, sectionNo } from '../content';
import { Reveal } from './Reveal';
import './Subscribe.css';

export function Subscribe() {
  const [msg, setMsg] = useState('');
  const mail = useRef<HTMLSpanElement>(null);

  const copy = () => {
    const done = (text: string) => {
      setMsg(text);
      window.setTimeout(() => setMsg(''), 2000);
    };
    const selectIt = () => {
      const el = mail.current;
      if (!el) return;
      const range = document.createRange();
      range.selectNodeContents(el);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
      done('Address selected');
    };
    try {
      navigator.clipboard.writeText(person.email).then(() => done('Copied to clipboard'), selectIt);
    } catch {
      selectIt();
    }
  };

  return (
    <section id="subscribe" className="sub wrap" aria-labelledby="h-sub">
      <Reveal>
        <p className="kicker sub-k">
          Nº {sectionNo('subscribe')} · Subscribe
        </p>
        <h2 className="sub-h" id="h-sub">
          Get the <em>next issue.</em>
        </h2>
        <p className="sub-lede">{person.status}. Based in {person.location}.</p>
        <p className="sub-mail">
          <span ref={mail}>{person.email}</span>
        </p>
        <div className="sub-actions">
          <button type="button" className="btn solid" onClick={copy} data-cursor="Copy">
            Copy email
          </button>
          <a className="btn" href={person.linkedin} target="_blank" rel="noopener noreferrer" data-cursor="Open">
            LinkedIn ↗
          </a>
        </div>
        <p className="sub-msg kicker" role="status" aria-live="polite">
          {msg}
        </p>
      </Reveal>
    </section>
  );
}
