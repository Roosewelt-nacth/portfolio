# The 53rd Card

A multidisciplinary builder's portfolio, dealt as a deck of tarot cards. Draw a card and the site rearranges itself around it: theme, headline, section order, lead projects and one small gift.

Plain HTML, CSS and JavaScript. No build step, no tracking, no cookies.

- **Run locally:** `python -m http.server 5173`, then open http://localhost:5173
- **Content:** everything lives in `data.js`. To add a project, copy one object in `projects`.
- **Cards:** the 22 trumps and their paths are in `cards.js`; gifts are in `gifts.js`.
- **Test a card:** add `?card=0` to `?card=21` (and `&rev=1` for reversed), or `?card=53` for the golden card. `?draw=0` skips the intro.
- **Card art:** Sola Busca tarot (Italy, c. 1491), public domain, from Wikimedia Commons. `tools/` has the scripts that fetch the scans and turn them into two-colour masks.
- **Fonts:** Fraunces and Inter, SIL Open Font License 1.1.

The deck, the card of the day and the golden card are saved in your own browser only.
