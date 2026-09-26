import { reducedMotion } from './motion';

/** Smooth-scrolls to a section, leaving room for the sticky masthead bar. */
export function scrollToId(id: string): void {
  if (id === 'cover') {
    window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  const bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar')) || 56;
  const top = el.getBoundingClientRect().top + window.scrollY - bar;
  window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion() ? 'auto' : 'smooth' });
}
