# Findings and results: THE 53RD CARD portfolio

Closing record, 21 Dec 2026. Live site: https://roosewelt-nacth.github.io/portfolio/ (GitHub Pages, `main`, repo root, `noindex`). This repo is the only copy that matters; the local working folder was deleted after this was pushed. Read `CLAUDE.md` for how the site is built.

## What was delivered
- A portfolio dealt as a tarot deck. Arrival shows 22 shuffled card backs, the visitor picks one, and the card decides the theme, section order, headline and a "gift" (a small interactive feature).
- **Art:** Sola Busca tarot (c. 1491, public domain, Wikimedia Commons), 22 trumps plus a court card as the golden card. Each is stored as two alpha-mask WebPs (tone and line) so one file serves every theme.
- **Themes:** dark (red and black), light (white and red), gold. Reversed cards (about 20%) flip the theme and use a reversed reading.
- **Collection:** progress kept in the browser (`localStorage` key `c53`). Rare cards 0, 12, 16, 21 (about 11% of draws). The golden card comes by a 1-in-53 draw or is guaranteed once all 22 are collected. A card of the day is date-seeded. A deck book shows what is collected.
- **22 gifts plus the golden theme, all live:** leap, sleight, poster, blueprint, reel, wheel, blend, review, gold (phase A); veil (with a scripted "Ask" panel), lesson, overlap, bugs, lantern, compare, flip, tombs, chain, break, stars, phase (real moon phase), live, tour (phase B).
- Content in `data.js` only states what the project history supports. No invented roles or metrics; unfinished entries say "Details still to be confirmed."

## Results (what was checked)
- All 22 cards, upright and reversed: theme, section order, art load, no console errors.
- Draw statistics over many draws: golden about 1.9%, rare about 10.9%; the golden guarantee fires after all 22 are seen; no immediate repeats.
- Every gift runs when its card is drawn and cleans up fully when another card is drawn.
- Phone width 390 px: no sideways scroll, gift bars fit.
- Live site after the final push: page, scripts (`gifts.js?v=5`), art and fonts all served with 200.

## Not verified
- A real phone (only emulated widths).
- Mid-flight animation frames by eye (checked by geometry and state, not frame by frame).
- Visuals of most phase B gifts beyond numeric checks and one screenshot of the chain graph.
- Browsers other than Chromium.

## Open items for the owner
1. Confirm what the project history shows as author identity before naming any person or employer publicly.
2. Fill the thin entries (a few work projects, an invitation, a video) with real details.
3. Permission to name employer, clients and communities.
4. Real contact email, LinkedIn or a form endpoint, and real screenshots.
5. Remove `noindex` from `index.html` when the site is approved.
6. Possible later: distinct gifts for reversed cards, a real-phone pass.

## Lessons and gotchas
- Wikimedia throttles original scans: use a generic user agent, a slow pace and 330 px thumbnails (`tools/fetch_thumbs.py`); `tools/convert_deck.py` makes the masks.
- Golden card index 53 is sparse: loop over `R22 = CARDS.slice(0,22)`, never the whole `CARDS`.
- `.cap` is the skills panel; the card caption class is `.ct`.
- Bump the `?v=` numbers in `index.html` whenever a file changes (now `site.css` 8, `data.js` 4, `cards.js` 3, `deck.js` 4, `gifts.js` 5, `app.js` 8).
- The preview pane crops screenshots near 800 px, so check geometry with JavaScript.
- Pushing: if more than one GitHub account is signed in, the active one may lack write access (403). Switch with `gh auth switch --user Roosewelt-nacth`, or push once with that account's token.
- Debug aids: `?debug=1` (exposes `window.__c53`), `?card=N&rev=1`, `?draw=0`.

## Restoring a working copy
```bash
git clone https://github.com/Roosewelt-nacth/portfolio.git
cd portfolio
python -m http.server 5180
```
