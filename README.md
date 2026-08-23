# Helioforge — Gaming Foundation Graphics Platform

> The website & foundation hub for the **Helioforge Gaming Foundation**.

This repository is the **platform** pillar of a three-pillar foundation:

| Pillar | Repository | Role |
| --- | --- | --- |
| **Platform** (this repo) | `astro-blog-starter-template` | Website & foundation hub |
| **Design system** | `ux-respiratory` | Living, breathing gaming UI kit |
| **Graphics engine** | `sunflower` | Procedural gaming graphics |

## What's here

A static [Astro](https://astro.build) site with four pages:

- **Home** (`/`) — mission, the three pillars, a live `Helioforge Bloom`.
- **Graphics** (`/graphics`) — showcase rendered by the vendored Sunflower engine
  (bloom, HUD frame, sprite atlas, engine module list).
- **Foundation** (`/foundation`) — about, pillars, principles, governance.
- **Security** (`/security`) — responsible disclosure, licensing, and the
  **pending trademark registry** (the authoritative list, vendored from the
  Sunflower repo's `trademarks.json`).

## Architecture

```
src/
  layouts/Layout.astro        Shared shell (nav + footer + global.css)
  components/
    Nav.astro                  Sticky top nav
    Footer.astro               Footer with legal links + pending mark
    BloomStage.astro           Reusable canvas stage using the Sunflower engine
  pages/                      index / graphics / foundation / security
  styles/global.css            Vendored Respiratory tokens + platform base
  data/trademarks.json         Pending trademark registry (source of truth)
  vendor/sunflower/            Vendored copy of the Sunflower graphics engine
```

The Sunflower engine (`src/vendor/sunflower/`) and the trademark registry
(`src/data/trademarks.json`) are **vendored copies** kept in sync with their
canonical home in the `sunflower` repository. The design tokens in
`src/styles/global.css` mirror `ux-respiratory`'s `tokens.css`.

## Getting started

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # outputs static site to dist/
npm run preview      # preview the built site
```

## Deployment

Static output — deploy `dist/` to Cloudflare Pages, Netlify, Vercel, or any
static host.

## License

GPL-3.0-or-later. See `LICENSE`.

The **Helioforge** name and related marks are *trademarks pending*; see the
[Security page](src/pages/security.astro) and `src/data/trademarks.json`. They are
**not** licensed as open source.
