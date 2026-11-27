# DealScope — Black Friday 2026 deal finder

A static, self-contained deal finder of real Black Friday and Cyber Monday 2026 deals. Every deal was found and price-checked from a store page or a named deals source during the sale week (27 Nov 2026, WIB), then published here as plain HTML/CSS/JS with no network calls, no build step, and no trackers.

Each card shows: product name, store, store link, sale price, usual price, discount, check time, the source the price was read in, and an honest verdict — TRUE LOW, STRONG DEAL, ROUTINE SALE or INFLATED — with the reasoning behind it. Search, filter by category/store/minimum discount, sort by biggest discount / lowest price / best verdict, and open any deal's detail page.

Everything runs in the browser from files under `app/`; nothing is fetched from another origin (store links are plain `<a>` links, not loads).

## Tech

- `app/index.html`, `app/style.css` — one page, own design
- `app/app.js` — routing, search, filters, sort
- `app/format.js` — money/discount/date formatting and verdict classes
- `app/filters.js` — search/filter/sort logic
- `app/views.js` — HTML rendering (list + detail)
- `app/deals.js` — the deal data, in the site's own file
- `main.ts` — hands the entry in: copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored `vendor/makefun-frontend.ts`
- `vendor/makefun-frontend.ts` — kit copy, unchanged
- `LICENSE` — MIT (OSI-approved)

## Badges

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/arianda17/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/arianda17/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

## Run locally

From this repo root, with Node 22:

```
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
ls out/app out/screenshots out/dossier.json
```

To preview the site, serve `app/` from any static server with `app/` as the root, e.g. `python3 -m http.server -d app 8080`, then open `http://localhost:8080` on desktop and at a phone size.

No GitHub repo is created or pushed here; another agent handles submission.