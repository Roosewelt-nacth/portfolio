/* The gifts. Each drawn card can hand the visitor one extra thing. A gift is { init(ctx), destroy() }.
   Phase A ships eight: leap, sleight, poster, blueprint, reel, wheel, blend, review. Every one stays inside red, black and white
   and does nothing animated when the visitor prefers reduced motion. ctx = { $, D, open(slug), body, bar, card, rev, RM } */
(function () {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mk = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; };
  const G = {};
  let undo = [];
  const on = (el, ev, fn, o) => { el.addEventListener(ev, fn, o); undo.push(() => el.removeEventListener(ev, fn, o)); };
  const add = (el, host) => { (host || document.body).append(el); undo.push(() => el.remove()); return el; };
  const cls = (c) => { document.body.classList.add(c); undo.push(() => document.body.classList.remove(c)); };
  const label = (ctx, name, extra) => { const g = ctx.bar; g.innerHTML = `<div class="gift"><span class="gl"><b>Gift</b><span>${name}</span></span>${extra || ''}</div>`; return g.firstChild; };

  /* 0 The Fool: leap to a random project */
  G.leap = { init(ctx) { const g = label(ctx, 'The leap', '<button class="gb" type="button">Leap</button>');
    on(g.querySelector('.gb'), 'click', () => { const p = ctx.D.projects[Math.floor(Math.random() * ctx.D.projects.length)]; ctx.open(p.slug); }); } };

  /* I The Magician: each work row reveals the tools behind it (styled by body.g-sleight) */
  G.sleight = { init(ctx) { cls('g-sleight'); label(ctx, 'Sleight of hand'); } };

  /* III The Empress: the headline becomes a poster over the card */
  G.poster = { init(ctx) { cls('g-poster'); const g = label(ctx, 'Poster mode', '<button class="gb" type="button">Turn off</button>'), b = g.querySelector('.gb');
    on(b, 'click', () => { const o = document.body.classList.toggle('g-poster'); b.textContent = o ? 'Turn off' : 'Turn on'; }); } };

  /* IV The Emperor: show the 12-column grid the page is built on */
  G.blueprint = { init(ctx) { const o = add(mk('<div class="bp on" aria-hidden="true"></div>')); cls('g-blueprint');
    const draw = () => { const W = innerWidth, pad = Math.max(20, Math.min(72, W * .05)), max = Math.min(W, 1280), left = (W - max) / 2 + pad, cw = (max - pad * 2) / 12; o.innerHTML = Array.from({ length: 13 }, (_, i) => `<i style="left:${left + i * cw}px"></i>`).join(''); };
    draw(); on(window, 'resize', draw);
    const g = label(ctx, 'Blueprint', '<button class="gb" type="button">Hide grid</button>'), b = g.querySelector('.gb');
    on(b, 'click', () => { const s = o.classList.toggle('on'); document.body.classList.toggle('g-blueprint', s); b.textContent = s ? 'Hide grid' : 'Show grid'; }); } };

  /* VII The Chariot: the work becomes a horizontal reel */
  G.reel = { init(ctx) { cls('g-reel'); label(ctx, 'The reel'); const idx = document.getElementById('idx'); let down = false, x0 = 0, s0 = 0, moved = false;
    on(idx, 'pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; x0 = e.clientX; s0 = idx.scrollLeft; });
    on(window, 'pointermove', (e) => { if (!down) return; const dx = e.clientX - x0; if (Math.abs(dx) > 4) moved = true; idx.scrollLeft = s0 - dx; });
    on(window, 'pointerup', () => { down = false; });
    on(idx, 'click', (e) => { if (moved) { e.preventDefault(); moved = false; } }, true); } };

  /* X Wheel of Fortune: spin it, it opens a project */
  G.wheel = { init(ctx) { label(ctx, 'The wheel'); const P = ctx.D.projects.slice(0, 8), n = 8, R = 38;
    const seg = P.map((p, i) => { const a0 = (i / n) * 2 * Math.PI, a1 = ((i + 1) / n) * 2 * Math.PI, x0 = 50 + R * Math.sin(a0), y0 = 50 - R * Math.cos(a0), x1 = 50 + R * Math.sin(a1), y1 = 50 - R * Math.cos(a1);
      return `<path d="M50 50L${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}Z" fill="${i % 2 ? 'var(--red)' : 'none'}" stroke="var(--ink)" stroke-width="1"/>`; }).join('');
    const w = add(mk(`<div class="whl"><button type="button" aria-label="Spin the wheel to open a random project"><svg viewBox="0 0 100 100" aria-hidden="true"><g>${seg}</g><circle cx="50" cy="50" r="6" fill="var(--bg)" stroke="var(--ink)"/></svg></button></div>`));
    let rot = 0, busy = false; const svg = w.querySelector('svg');
    on(w.querySelector('button'), 'click', () => { if (busy) return; busy = true; const k = Math.floor(Math.random() * n); rot += 360 * 4 + (360 - (k + .5) * (360 / n)) - (rot % 360); svg.style.transform = `rotate(${rot}deg)`; setTimeout(() => { busy = false; ctx.open(P[k].slug); }, RM ? 100 : 3300); }); } };

  /* XIV Temperance: a slider that mixes the dark and light themes */
  G.blend = { init(ctx) { const g = label(ctx, 'The blend', '<input type="range" min="0" max="100" value="50" aria-label="Blend between the black and the white theme">'), r = g.querySelector('input'), root = document.documentElement;
    const A = { dark: { bg: '#0a0909', ink: '#efe8de', mute: '#8c847a', red: '#e0372b', paper: '#100e0e', cardline: '#ff5144', cardtone: '#b3140d', 'on-red': '#0a0909' }, light: { bg: '#f6f2ea', ink: '#0a0909', mute: '#6f675d', red: '#c4180f', paper: '#fbf8f1', cardline: '#0a0909', cardtone: '#c4180f', 'on-red': '#f6f2ea' } };
    const set = () => { const t = +r.value; Object.keys(A.dark).forEach((k) => root.style.setProperty('--' + k, `color-mix(in srgb, ${A.dark[k]} ${100 - t}%, ${A.light[k]} ${t}%)`)); root.style.setProperty('--line', `color-mix(in srgb, rgba(239,232,222,.14) ${100 - t}%, rgba(10,9,9,.16) ${t}%)`); };
    on(r, 'input', set); set(); undo.push(() => ['bg', 'ink', 'mute', 'red', 'paper', 'cardline', 'cardtone', 'on-red', 'line'].forEach((k) => root.style.removeProperty('--' + k))); } };

  /* XX Judgement: see which claims are confirmed and which still need checking */
  G.review = { init(ctx) { cls('g-review'); const g = label(ctx, 'Review view', '<button class="gb" type="button">Hide</button>'), b = g.querySelector('.gb');
    on(b, 'click', () => { const s = document.body.classList.toggle('g-review'); b.textContent = s ? 'Hide' : 'Show'; }); } };

  /* the golden card: the theme is the gift */
  G.gold = { init(ctx) { label(ctx, 'The golden theme'); } };

  window.GIFTS = { run(id, ctx) { G.__stop(); if (id && G[id]) { ctx.bar.innerHTML = ''; G[id].init(ctx); } else ctx.bar.innerHTML = ''; }, has: (id) => !!G[id] };
  G.__stop = () => { undo.forEach((f) => { try { f(); } catch (e) { } }); undo = []; };
})();
