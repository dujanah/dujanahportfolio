# DUJANAH — Issue Nº 01

Dujanah Zayn's portfolio, designed as a fashion-magazine issue.
React 19 + TypeScript + Vite, plain CSS, no animation libraries.

## Run it

```bash
npm install
npm run dev        # local dev server
npm run build      # production build in dist/
npm run preview    # serve the build locally
```

## Add your portrait

Save a PNG of yourself as **`public/portrait.png`**. It replaces the
placeholder on the cover automatically.

A cut-out PNG with a transparent background looks best: the cover puts the
portrait in front of the DUJANAH masthead, so your head overlaps the letters
like a magazine cover. Portrait orientation around 4:5 fits the frame.

You can also drop an image onto the placeholder in the browser to preview
it. That preview is saved only in your browser, so use `public/portrait.png`
for the real site.

## Edit the words

All copy lives in **`src/content.ts`**: cover lines, the editor's letter,
projects ("looks"), numbers, career, skills, education and hobbies.

## What's inside

| Section | What moves |
| --- | --- |
| Cover | Masthead letters rise in; portrait, masthead and name drift at different depths with the pointer and scroll |
| Cover editions | Four colourways (Blanc, Noir, Rouge, Blush); the new one grows out of the swatch with the View Transitions API |
| In Progress / Completed | Two project pages that pin on desktop and scroll sideways; cards tilt and catch the light; in-progress work gets moving "work in progress" tape, finished work gets a stamp |
| Ticker | Speeds up with scroll velocity and follows scroll direction |
| By the Numbers | Figures count up as they arrive |
| Career Moves | Accordion with a colour sweep on hover |
| The Skills | Skill departments with a sliding underline |
| Everywhere | Custom cursor with labels, reading progress bar, film grain |

Everything respects `prefers-reduced-motion`. Dark-mode visitors start on
the Noir edition.

## Structure

```
src/
  content.ts          all copy and data
  App.tsx             page order
  lib/                motion hooks, edition switching, scrolling
  components/         one component + one CSS file per section
  styles/global.css   colour tokens for each edition, shared styles
```

## Deploy

`npm run build` outputs a static site in `dist/` with relative paths, so it
works on Vercel, Netlify, GitHub Pages or any static host.
