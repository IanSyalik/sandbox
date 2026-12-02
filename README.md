# Sandbox

Personal playground for Svelte landing pages, hosted on GitHub Pages:
**https://iansyalik.github.io/sandbox/**

| Page | Link | Source |
|---|---|---|
| Not Wedding | [/not-wedding](https://iansyalik.github.io/sandbox/not-wedding) | [ui/src/pages/not-wedding](ui/src/pages/not-wedding) |
| Rabbit | [/rabbit](https://iansyalik.github.io/sandbox/rabbit) | [ui/src/pages/rabbit](ui/src/pages/rabbit) |
| Component samples | [/samples](https://iansyalik.github.io/sandbox/samples) | [ui/src/samples](ui/src/samples) |

Built with Svelte 5, TypeScript, Vite, Tailwind CSS 4 and Vitest. Started from the
[codeborne/svelte-sample](https://github.com/codeborne/svelte-sample) template, which
provides the form and UI components in `ui/src/components` and `ui/src/forms`.

## Running locally

Requires Node.js 22.12 or newer.

```bash
cd ui
npm install
npm start          # dev server on http://localhost:8000
```

| Command | What it does |
|---|---|
| `npm start` | Dev server with hot reload and background type checking |
| `npm test` | Unit tests in watch mode |
| `npm run test:ci` | Unit tests once |
| `npm run check` | Type check (svelte-check) |
| `npm run build` | Production build into `ui/build` |

## Adding a page

1. Create a folder under `ui/src/pages/` with a `SomethingPage.svelte`.
2. Add a `<Route path="/something" component={SomethingPage}/>` in `ui/src/App.svelte`.
3. Optionally add a button for it on `ui/src/pages/HomePage.svelte`.

Top-level routes are picked up by `ui/scripts/route-pages.mjs` during the build, so
deep links like `/something` work on GitHub Pages without a 404.

## Deploying

Every push to `master` is built, type-checked, tested and deployed to GitHub Pages by
[.github/workflows/deploy.yml](.github/workflows/deploy.yml) in about a minute. Pull
requests run the same checks without deploying. If a check fails, the live site stays
as it was.
