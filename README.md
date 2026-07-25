# AI-DPI Middleware – Documentation Site

Documentation site for the [AI-DPI Middleware](https://github.com/Data-Science-Nigeria/ai-dpi-middleware)
project (Data Science Nigeria). Self-contained, client-side, deployment-ready for Vercel.

## Stack

- **Vite 7** – dev server + static build (no framework runtime needed).
- **dc-runtime** (`public/support.js`) – the design's React renderer that mounts the
  `<x-dc>` template from `index.html` and the `window.DOCS` content.
- **React 18.3.1 (UMD)** and **Prism 1.29** – vendored under `public/vendor/`.
  Nothing is fetched from a CDN at runtime, so the site works fully offline once loaded.
- Content lives as plain JS that populates `window.DOCS` (`public/content-*.js`):
  7 nav sections, 46 pages.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build & preview locally

```bash
npm run build      # outputs static site to dist/
npm run preview    # serves dist/ at http://localhost:4173
```

## Deploy to Vercel

The repo includes `vercel.json` (framework: `vite`, output: `dist`). Either:

- **Dashboard** – import the repo; Vercel auto-detects Vite. No config needed.
- **CLI** —
  ```bash
  npm i -g vercel
  vercel            # preview deploy
  vercel --prod     # production deploy
  ```

Routing is hash-based (`#/page-id`), so a single static `index.html` serves every page —
no SPA rewrite rules required.

## Project layout

```
index.html              # page shell + <x-dc> template + dc-runtime boot script tags
public/
  support.js            # dc-runtime (renderer) – do not edit
  content-helpers.js    # ICO() icons + DIAGRAM_* SVG diagrams (load first)
  content-*.js          # page content -> window.DOCS
  vendor/               # React UMD + Prism (vendored, no runtime CDN)
  dsn-logo.png
vite.config.js
vercel.json
```

### Editing content

Edit the relevant `public/content-*.js` file. Each page is registered as
`window.DOCS.pages["page-id"] = { title, section, description, body }` where `body`
is an HTML string. Sidebar order is defined by `window.DOCS.nav` in `content-core.js`.

## Notes

- `AI-DPI Middleware Docs.dc.html`, `.thumbnail`, and `design-screenshots/` are the
  original claude-design source/preview artifacts. They are not part of the build and
  can be removed once you no longer need them as reference.
