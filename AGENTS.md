# AGENTS.md

This file provides guidance to AI coding agents working in this repository.

## Project Overview

This repository is a mirror/import snapshot of the `cloudflare/templates` Astro blog starter template at the `v9.0.0` tag (referenced by the repo path `https-github.com-cloudflare-templates-tree-v9.0.0-astro-blog-starter-template`).

In its current state the repository contains only placeholder metadata:

- `README.md` — one-line title matching the repo name
- `LICENSE` — full license text
- `.gitignore` — a generic (non-Node-specific) ignore set

There is **no application source code, build tooling, or package manifest** present here yet. It is effectively an empty shell/snapshot rather than a working project.

## Working in this Repository

- Do **not** assume Node.js build commands (e.g. `npm install`, `npm run build`) work — there is no `package.json`.
- If the intent is to develop the Astro blog, work in `astro-blog-starter-template` instead, which is the full, runnable template.
- Treat this repository as a placeholder unless explicitly asked to populate it with template source.
- The existing `.gitignore` does not cover Node.js artifacts; if source code is added later, update `.gitignore` to ignore `node_modules/`, `dist/`, and similar generated directories.
