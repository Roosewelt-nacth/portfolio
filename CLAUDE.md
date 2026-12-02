# CLAUDE.md: The 53rd Card (personal portfolio)

Standalone static site, separate from the AJ GROUPS repositories. Never copy this into them, and never push AJ GROUPS files here.

- Black theme = black and red, white theme = white and red, golden card = black and gold (the one exception). Fraunces for display, Inter for text. Keep it minimal.
- Flow: intro (the deck shuffles, fans out as 22 backs, you pick one) -> reveal -> `applyCard(n, rev)` in `app.js`. Each card is a brief in `cards.js` (theme, headline, section order, lead projects, gift). Rare cards (0, 12, 16, 21) about 1 draw in 10, reversed about 1 in 5. The golden card (`CARDS[53]`) is a 1-in-53 chance and guaranteed once all 22 are drawn. Deck progress is in `localStorage` key `c53`.
- Gifts are in `gifts.js`, and all 22 plus the golden theme are live. Phase B added: veil (with a few scripted questions), guided lesson, overlap, bug log, lantern, compare, flip, tombstones, chain graph, break it, constellation, moon phase, live row and the tour. Each is `{ init(ctx) }` with cleanup through the shared `undo` list, so drawing a new card removes the old gift completely.
- Content is only what the owner's files and history support. Unknowns are marked "to confirm" in `data.js`. Do not invent projects, metrics or clients. Private and licensed work shows text only, never code or screenshots.
- Bump the `?v=` numbers in `index.html` when a script or stylesheet changes.
- The page is `noindex` until the owner has reviewed every project and added a real contact route.
