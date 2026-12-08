# website

Our website at https://kiff.website. It is built with [Nimbus](https://nimbus-docs.com), a docs framework for [Astro](https://astro.build), and served by a Cloudflare Worker with static assets.

## Run it locally

Needs Node.js 22.23.4 or later.

```sh
npm install
npm run dev          # http://localhost:4321
npm run build        # writes the static site to dist/
npm run preview:cf   # builds, then serves dist/ with wrangler as Cloudflare would
```

## Where things are

- `src/pages/index.astro`: the home page.
- `src/content/docs/about.md`: the About page.
- `src/content/docs/projects/`: one Markdown file per project. The `project` block at the top of each file (pitch, status, licence, what it runs on, repo) feeds the home page cards and the facts box on the project page.
- `src/components/logo.ts`: the logo, a plain wordmark until branding is decided.
- `src/styles/globals.css`: colours, fonts and other design tokens, for light and dark mode.
- `AGENT.md`: notes for coding agents working on the site.

### Add a project

Copy a file in `src/content/docs/projects/`, rename it, and change the text and the `project` block. Use `sidebar.order` to set its place in the list.

## Deploy

`wrangler.jsonc` keeps the Worker name `kiff-website` and the custom domains `kiff.website` and `www.kiff.website`. `npm run deploy` checks, builds and deploys.

## Licence

The website is under the AGPL-3.0 licence (see `LICENSE`). Each KIFF project has its own licence.
