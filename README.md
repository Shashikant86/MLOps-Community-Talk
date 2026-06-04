# Building Your Own Memory Layer for Coding Agents

Talk slides (React + Vite + Framer Motion) for Shashi Jagtap, Founder @ Superagentic AI.

An animated, self-contained slide deck on designing real memory systems for coding
agents — taxonomy, governance, hybrid retrieval, SpecMem + Qdrant, and why you should
build your own.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build the static site

```bash
npm run build    # outputs to ./dist  (fully static, ready for any host)
npm run preview  # preview the production build locally
```

The `dist/` folder is a static site — you can drag-drop it to Netlify, copy it to any
web server, or publish it to GitHub Pages.

## Presenting

| Key | Action |
|-----|--------|
| `→` / `Space` / click | Next slide |
| `←` | Previous slide |
| `F` | Toggle fullscreen |
| `Home` / `End` | Jump to first / last slide |

The terminal "demo" slide animates automatically each time you land on it.

## Deploy to GitHub Pages

**Option A — automatic (recommended).** Push to GitHub, then in the repo go to
**Settings → Pages → Build and deployment → Source: GitHub Actions**. The included
workflow (`.github/workflows/deploy.yml`) builds and publishes on every push to `main`.

**Option B — manual one-liner.** From your machine:

```bash
npm run deploy   # builds and pushes ./dist to the gh-pages branch
```

Then set **Settings → Pages → Source: Deploy from a branch → `gh-pages` / root**.

`vite.config.js` uses `base: './'`, so the site works at any subpath
(`https://<user>.github.io/<repo>/`) with no further configuration. A `.nojekyll`
file is included so GitHub Pages serves the `_`-prefixed asset folders correctly.
