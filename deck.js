/* Card rendering. Art is two alpha masks per card (tone and line) drawn in the theme colours, so the same engraving
   reads red on black in the black theme and red and black on white in the white theme. */
(function () {
  const ROM = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];
  const pad = (n) => String(n).padStart(2, '0');
  /* o.theme: 'dark' | 'light' forces a look (used in the intro and the book); otherwise it follows the page */
  const card = (n, o = {}) => { const c = window.CARDS[n];
    return `<span class="card ${o.theme === 'light' ? 'lt' : o.theme === 'dark' ? 'dk' : o.theme === 'gold' ? 'gd' : ''}${o.rev ? ' rev' : ''}" style="--m:url(deck/${pad(n)}.webp);--ml:url(deck/${pad(n)}-l.webp)" role="img" aria-label="${c.name}, ${c.key}${o.rev ? ', reversed' : ''}"><i class="tone"></i><i class="line"></i><span class="ct">${ROM[n]} &middot; ${c.name}</span></span>`; };
  const back = (min) => `<span class="card back${min ? ' min' : ''}" aria-hidden="true"></span>`;
  ROM[53] = '53';
  window.DECK = { card, back, ROM };
})();
