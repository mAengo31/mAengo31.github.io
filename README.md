# maengo31.github.io

Personal site of Edward (Mingeon) Kim. Live at [maengo31.github.io](https://maengo31.github.io).

The hero is a particle field: hover to push, hold to pull, let go to burst, or type a word to reshape it. ⌘K opens a command menu.

## Layout

```
site/                 Next.js source (static export)
  app/                layout, page, styles
  components/         hero (particle field), work grid, command menu, clock
  lib/data.ts         all content: links, projects, timeline
  deploy.sh           build and copy the export to the repo root
index.html, _next/    built output served by GitHub Pages
```

## Develop

```bash
cd site && npm install && npm run dev
```

## Deploy

```bash
cd site && bash deploy.sh && cd .. && git add -A && git commit -m "deploy" && git push
```

Next.js 15, TypeScript, Tailwind CSS 4. Fonts: Geist, Geist Mono, Instrument Serif.
