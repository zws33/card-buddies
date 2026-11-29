# Card Buddies

A small reference site for choosing and teaching card games. Built with Astro, TypeScript, Preact (interactive islands) and Tailwind. Hosted on GitHub Pages at https://zws33.github.io/card-buddies/.

## Requirements

Node 22.23.4 or newer.

## Commands

| Command | Action |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at localhost:4321/card-buddies/ |
| `npm run build` | Build to `./dist` |
| `npm run preview` | Preview the production build |
| `npx astro check` | Type-check |

## Structure

- `src/content/games/*.md`: one file per game. Frontmatter drives the matrix; the body holds rules and examples. Schema is in `src/content.config.ts`.
- `src/components/GameMatrix.tsx`: Preact island for the filterable matrix on the landing page.
- `src/components/cards/Card.tsx`: custom SVG playing card component (`rank`, `suit`, `state`) with accessibility labels and card-state markers.
- `src/components/cards/CardLayouts.tsx`: gameplay layouts (fanned hand, trick by seat, meld row, discard/draw piles, community board).
- `src/lib/cards.ts`: strict `CardCode` parser/validator (`KS`, `10H`, `JD`, `JOKER`) and card-label helpers.
- `src/pages/index.astro`: landing page. `src/pages/games/[slug].astro`: game pages.
- `src/pages/dev/cards/index.astro`: temporary visual showcase at `/card-buddies/dev/cards/`.
- `.github/workflows/deploy.yml`: builds and deploys to GitHub Pages on push to `main`.

## Deploying

In the GitHub repo settings, set Pages source to GitHub Actions. If the repo name or owner changes, update `site` and `base` in `astro.config.mjs`.
