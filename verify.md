# Verify

Use this checklist before shipping. The site is a single-page Next.js App Router app: `/` is the illustrated study, and every section opens as a modal.

## Commands

From the repo root, with `package-lock.json`:

```bash
npm install
npm run lint
npx tsc --noEmit
npm run build
npm run dev
```

- `npm run lint` runs `next lint`. Exit code must be 0. Existing `@next/next/no-img-element` warnings in `components/Room.tsx` and `components/DeskCharacter.tsx` are currently present.
- There is no `typecheck` script. `npx tsc --noEmit` is the standalone check; `npm run build` also lints and typechecks.
- `npm run dev` serves `http://localhost:3000`.
- After `npm run build`, `npm run start` serves the production build on port 3000.

Journal entries load from Notion when both env vars are set:

```bash
NOTION_TOKEN=...
NOTION_DATABASE_ID=...
```

Put them in `.env.local` for local runs. Without them, `lib/getDispatches.ts` falls back to markdown in `/dispatches` (that folder is currently absent, so the Journal modal shows the empty state). The home page sets `revalidate = 300`.

## Deploy

Vercel project `personal-site` deploys `main` to [https://www.willreynoir.com](https://www.willreynoir.com). `https://willreynoir.com` redirects there. Production already has `NOTION_TOKEN` and `NOTION_DATABASE_ID`. After merge, confirm the production deployment is Ready and `https://www.willreynoir.com` serves the new commit.

## Routes

These must return HTTP 200:

| Path | Expect |
| --- | --- |
| `/` | Room scene HTML, title `Will Reynoir` |
| `/api/substack` | JSON with a `posts` array (Blog modal fetches this) |
| `/room-day.png`, `/room-night.png` | Scene backgrounds |
| `/sketches/croquet_club.png`, `/sketches/costa_rica.png`, `/sketches/icebreakr.png`, `/sketches/12cities12months.jpg` | Project sketches |
| `/photos/*` | Every `src` in `data/photos.ts` |

Unknown paths such as `/does-not-exist` return 404.

```bash
curl -sI http://localhost:3000/ | head -1
curl -sI http://localhost:3000/api/substack | head -1
curl -sS http://localhost:3000/api/substack | head -c 200
```

## Browser checks

Run the same pass at **desktop ~1440px** and **mobile ~390px**, against local (`http://localhost:3000`) and, after deploy, production.

On each viewport:

1. `/` returns 200 and paints the day room (`/room-day.png`) letterboxed on black. Check both `document.documentElement.scrollWidth <= window.innerWidth` and whether any visible UI (especially the top nav) is clipped by the `overflow-hidden` shell.
2. Top nav is usable: **Blog, Projects, Journal, Books, Photos, About, Contact**. Each item opens the matching modal. **Close** and backdrop click dismiss it.
3. Room hotspots still hit: computer → Blog, desk sketches → Projects, leather journal → Journal, bookshelf → Books, photo frame → Photos, bulletin board → About, telephone → Contact. Light switch toggles `/room-night.png`.
4. Images in the scene, Projects sketches, and Photos grid load (no broken-image icons). Photo lightbox prev/next works.
5. External links resolve: project URLs in `data/projects.ts`, contact links in `data/contact.ts`, Goodreads profile, About “Read →” URLs, Substack “Continue reading” / publication links.
6. DevTools console and the Next.js overlay show no runtime errors. Failed optional fetches may log, but the page must stay interactive. A `/favicon.ico` 404 is currently present.

Mobile-specific: the uppercase nav is a single non-wrapping row. At ~390px, **Photos**, **About**, and **Contact** currently sit past the right edge of the clipped shell (`overflow-hidden` on `main`), so `scrollWidth` can still equal the viewport. Confirm all seven labels are visible or reachable, and that opening a modal does not spill past the viewport.

## Notion-backed Journal

Open **Journal** (nav or leather journal hotspot).

- With Notion configured (production, or local `.env.local`): entries render latest-first with title, `YYYY-MM-DD` date, and markdown body from the Daily Journal database (`Title`, `Date`, `Entry`). Confirm at least one real entry is visible and the list scrolls inside the modal.
- Without Notion and without `/dispatches`: the empty copy appears (`No dispatches yet…`) and the rest of the room still works.
- Server logs must not show `Failed to fetch dispatches from Notion` on a successful production/local Notion run.

## Modal content

- **Projects:** four cards from `data/projects.ts` (Central Park Croquet Club, A Costa Rican Christmas, Icebreakr, 12 Cities in 12 Months) with sketches and working links.
- **Blog:** loading state, then posts from `/api/substack`, or the empty/error copy with a Substack fallback link. Cover images that are present must load.
- **Books:** Goodreads widgets mount for currently-reading and read; profile link opens.
- **About:** sticky notes switch among About Will, Worldview Shifters, and How to Approach Life.
- **Contact:** email, X, LinkedIn, Instagram, Telegram, GitHub from `data/contact.ts`.
- **Photos:** grid of `data/photos.ts`; selecting a photo opens the lightbox.

Ship only after lint, typecheck, and build succeed, both viewports pass the checks above, and production `/` plus Journal still load Notion entries.
