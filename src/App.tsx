import { useCallback, useEffect, useState } from 'react';
import type { Edition } from './content';
import { initialEdition, storedEdition, switchEdition, themeEdition } from './lib/edition';
import { ScrollProgress } from './components/ScrollProgress';
import { TopBar } from './components/TopBar';
import { Cover } from './components/Cover';
import { Letter } from './components/Letter';
import { ProjectPage } from './components/Collection';
import { Ticker } from './components/Ticker';
import { Numbers } from './components/Numbers';
import { Career } from './components/Career';
import { TheEdit } from './components/TheEdit';
import { Education } from './components/Education';
import { OffDuty } from './components/OffDuty';
import { Subscribe } from './components/Subscribe';
import { Footer } from './components/Footer';
import { Contents } from './components/Contents';
import { Cursor } from './components/Cursor';

export default function App() {
  const [edition, setEdition] = useState<Edition>(initialEdition);
  const [menuOpen, setMenuOpen] = useState(false);

  const changeEdition = useCallback((next: Edition, x: number, y: number) => {
    switchEdition(next, x, y, setEdition);
  }, []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Until someone picks a cover, follow the viewer's light/dark setting.
  useEffect(() => {
    const follow = () => {
      if (storedEdition()) return;
      const next = themeEdition();
      document.documentElement.dataset.edition = next;
      setEdition(next);
    };
    const mo = new MutationObserver(follow);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', follow);
    return () => {
      mo.disconnect();
      mq.removeEventListener('change', follow);
    };
  }, []);

  return (
    <>
      <ScrollProgress />
      <TopBar edition={edition} onEdition={changeEdition} onMenu={() => setMenuOpen(true)} />
      <main>
        <Cover edition={edition} onEdition={changeEdition} />
        <Letter />
        <ProjectPage
          id="in-progress"
          state="progress"
          label="In Progress"
          title={
            <>
              Still in <em>the studio</em>
            </>
          }
          deck="What I'm building right now. Both projects started this fall, and each one connects to a course I'm taking."
        />
        <ProjectPage
          id="completed"
          state="complete"
          label="Completed"
          title={
            <>
              From <em>the archive</em>
            </>
          }
          deck="Finished work: a planner deployed on AWS and a full-stack app I built on my own."
        />
        <Ticker />
        <Numbers />
        <Career />
        <TheEdit />
        <Education />
        <OffDuty />
        <Subscribe />
      </main>
      <Footer />
      <Contents open={menuOpen} onClose={closeMenu} />
      <Cursor />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
