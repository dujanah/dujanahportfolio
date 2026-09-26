import { flushSync } from 'react-dom';
import type { Edition } from '../content';
import { reducedMotion } from './motion';

const KEY = 'dz-edition';
const EDITIONS: Edition[] = ['blanc', 'noir', 'rouge', 'blush'];

export function storedEdition(): Edition | null {
  try {
    const v = localStorage.getItem(KEY);
    return v && (EDITIONS as string[]).includes(v) ? (v as Edition) : null;
  } catch {
    return null;
  }
}

/** Light viewers get Blanc, dark viewers get Noir, unless they already picked a cover. */
export function themeEdition(): Edition {
  const theme = document.documentElement.getAttribute('data-theme');
  if (theme === 'dark') return 'noir';
  if (theme === 'light') return 'blanc';
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'noir' : 'blanc';
}

export function initialEdition(): Edition {
  return storedEdition() ?? themeEdition();
}

type ViewTransitionDoc = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> };
};

/**
 * Switches the cover colourway. Where the browser supports the
 * View Transitions API, the new edition grows out of the clicked
 * swatch as a circle; elsewhere it swaps instantly.
 */
export function switchEdition(next: Edition, x: number, y: number, setState: (e: Edition) => void, remember = true): void {
  const root = document.documentElement;
  const apply = () => {
    flushSync(() => setState(next));
    root.dataset.edition = next;
    if (remember) {
      try {
        localStorage.setItem(KEY, next);
      } catch {
        /* storage can be unavailable; the switch still works */
      }
    }
  };
  const doc = document as ViewTransitionDoc;
  if (!doc.startViewTransition || reducedMotion()) {
    apply();
    return;
  }
  const t = doc.startViewTransition(apply);
  t.ready
    .then(() => {
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 800, easing: 'cubic-bezier(.7,0,.2,1)', pseudoElement: '::view-transition-new(root)' },
      );
    })
    .catch(() => {});
}
