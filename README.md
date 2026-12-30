# Chiffon BD — শিফন

Offline bilingual (EN/বাংলা) guide to chiffon for Bangladesh's saree shops, boutiques, garment floors and classrooms. Factory run #786 (2026-12-29, 17:00 slot).

**Live:** https://fahad3235.github.io/chiffon-bd/ · **Repo:** https://github.com/fahad3235/chiffon-bd

## Problem

"Chiffon" on a label names a construction (fine, highly twisted yarns in a plain weave), not a fibre — so buyers cannot tell silk from polyester, how sheer a cloth will be, or how much a saree-length order weighs, from the name alone.

## Features

1. **Guide** — 8 source-labelled facts (construction vs fibre, S/Z twist, ~30–60 GSM, sheerness/lining, French *chiffe* origin, nylon 1938 / polyester 1958, Bangladesh saree/dupatta/three-piece use, care & fraying). Retailer/press claims are labelled as such.
2. **Types** — 8 types by fibre (silk, polyester, nylon, viscose) and finish/look-alike (crinkle, printed, double/heavy, georgette), with EN/বাংলা search, filter and favourites.
3. **Planner** — pieces × metres/piece (saree default 6.4 m ≈ 7 yards) × width × GSM → total cloth, area, weight, kg/piece; optional user price per metre (no price is bundled).
4. **Layers** — layer-opacity model: one layer letting T% of light through, n layers let Tⁿ through, plus stacked GSM, a labelled sheer band, and GSM ↔ oz/yd² conversion.
5. **Log** — buy/use/garments-out cloth log in metres (localStorage, future dates rejected, running balance).
6. **Quiz** — 8 bilingual questions with persisted best score.
7. **Data** — JSON export, strict import validation, erase-all. EN/বাংলা toggle persisted with Bengali digits. Zero network requests.

## Stack

Vanilla HTML/CSS/JS, no dependencies, no build step. Pure logic in `js/core.js` (browser + Node), DOM in `js/app.js`.

## Prerequisites

Any modern browser. Node.js only for running tests.

## Install / run

```bash
git clone https://github.com/fahad3235/chiffon-bd.git
cd chiffon-bd
# open index.html directly, or serve it:
python3 -m http.server 8000
```

## Testing

```bash
node tests/run-tests.js   # 42 unit checks
node tests/smoke.mjs      # 32 headless-Chromium smoke checks @1280px + @390px
```

See `TEST_RESULTS.md` for the recorded run.

## Environment

No environment variables, no secrets, no network calls. All state stays in the browser's localStorage.

## Deployment

GitHub Pages, `main` branch, root folder.

## Limitations

- Planner and layer-opacity outputs are labelled estimates/models, not lab measurements; estimate single-layer transmittance against a window.
- GSM ranges vary by supplier; the guide flags this rather than asserting one figure.
- No live prices; any price shown is the user's own input.
- Bangladesh usage facts rest on retailer/press sources, labelled in the Guide.

## Status

PUBLISHED_AND_VERIFIED if the live URL above returns HTTP 200; otherwise see the factory ledger row for run #786 for the honest current status.
