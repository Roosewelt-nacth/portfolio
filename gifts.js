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

  /* ================= phase B ================= */
  const q = (s, r = document) => r.querySelector(s), qa = (s, r = document) => [...r.querySelectorAll(s)];
  const E = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ST = { live: 'Live', done: 'Completed', wip: 'In progress', plan: 'Planned', exp: 'Experiment', draft: 'To review' };
  const smooth = () => (RM ? 'auto' : 'smooth');
  const scrollSel = (s) => { const el = q(s); if (el) el.scrollIntoView({ behavior: smooth(), block: 'start' }); };

  /* II The High Priestess: a veil over the page that lifts as you read, and a few questions to ask */
  G.veil = { init(ctx) { cls('g-veil'); const T = qa('.head,.rooms,.filters,.idx,.stages,.stage,.map,.log,.expl,.ab,.cgrid'); T.forEach((t) => t.classList.add('vl'));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('vu'); }), { threshold: .25, rootMargin: '0px 0px -10% 0px' }); T.forEach((t) => io.observe(t));
    undo.push(() => { io.disconnect(); T.forEach((t) => t.classList.remove('vl', 'vu')); });
    const D = ctx.D, P = (s) => D.projects.find((p) => p.slug === s), fact = (k) => (D.about.facts.find((f) => f[0] === k) || [0, ''])[1], fail = D.log.find((l) => l.fail);
    const QA = [['What do you do?', () => [fact('Day work') + ' ' + fact('Beyond it'), '#work', 'See the work']], ['What are you proudest of?', () => [P('embree-prefetch').short, '#/work/embree-prefetch', 'Read the case study']],
      ['What did not work?', () => [fail.title + ': ' + fail.outcome, '#log', 'See the log']], ['What are you learning?', () => [D.exploring.map((x) => x.title).join(', ') + '.', '#exploring', 'See what is next']], ['Can we work together?', () => ['Yes. Use the form at the bottom, or the links beside it.', '#contact', 'Say hello']]];
    const g = label(ctx, 'The veil', '<button class="gb" type="button" aria-expanded="false">Ask</button>'), b = g.querySelector('.gb');
    const p = add(mk('<div class="ask" hidden><p class="lab">Ask the priestess</p><div class="qs"></div><p class="ans" aria-live="polite"></p><a class="u" hidden></a></div>'));
    const qs = q('.qs', p), ans = q('.ans', p), lk = q('a', p);
    qs.innerHTML = QA.map((x, i) => `<button type="button" data-i="${i}">${E(x[0])}</button>`).join('');
    on(qs, 'click', (e) => { const t = e.target.closest('button'); if (!t) return; const [a, h, l] = QA[+t.dataset.i][1](); ans.textContent = a; lk.href = h; lk.textContent = l; lk.hidden = false; });
    on(b, 'click', () => { p.hidden = !p.hidden; b.setAttribute('aria-expanded', !p.hidden); }); } };

  /* V The Hierophant: a numbered walk through the method */
  G.lesson = { init(ctx) { let i = -1; const g = label(ctx, 'Guided lesson', '<button class="gb" type="button">Start</button>'), b = g.querySelector('.gb'), lab = g.querySelector('.gl span');
    on(b, 'click', () => { i = (i + 1) % ctx.D.stages.length; if (i === 0) scrollSel('#way'); const btn = qa('#stages button')[i]; if (btn) btn.click(); lab.textContent = `Step ${i + 1} of ${ctx.D.stages.length}: ${ctx.D.stages[i].title}`; b.textContent = i === ctx.D.stages.length - 1 ? 'Again' : 'Next'; }); } };

  /* VI The Lovers: pick two disciplines, see only the work where they meet */
  G.overlap = { init(ctx) { const R = ctx.D.rooms, opts = R.map((r, i) => `<option value="${i}">${E(r.title)}</option>`).join('');
    const g = label(ctx, 'The overlap', `<select aria-label="First discipline">${opts}</select><span class="gl">+</span><select aria-label="Second discipline">${opts}</select><span class="gl" id="ovn"></span>`), s = qa('select', g), n = q('#ovn', g); s[0].selectedIndex = 1; s[1].selectedIndex = 3;
    const idx = q('#idx'), apply = () => { const A = new Set(R[+s[0].value].projects), B = R[+s[1].value].projects.filter((x) => A.has(x)); qa('#idx li').forEach((li) => { if (li.dataset.slug) li.hidden = !B.includes(li.dataset.slug); }); n.textContent = B.length ? B.length + ' where they meet' : 'none yet'; };
    const mo = new MutationObserver(() => { mo.disconnect(); apply(); mo.observe(idx, { childList: true }); }); mo.observe(idx, { childList: true });
    on(g, 'change', () => { apply(); scrollSel('#work'); }); apply(); undo.push(() => { mo.disconnect(); qa('#idx li').forEach((li) => { li.hidden = false; }); }); } };

  /* VIII Strength: each project leads with its hardest problem */
  G.bugs = { init(ctx) { cls('g-bugs'); label(ctx, 'Bug log'); } };

  /* IX The Hermit: a red lantern follows the pointer and reveals the page */
  G.lantern = { init(ctx) { const o = add(mk('<div class="lantern" aria-hidden="true"></div>')); let x = innerWidth / 2, y = innerHeight / 2; const set = () => { o.style.setProperty('--x', x + 'px'); o.style.setProperty('--y', y + 'px'); }; set();
    on(window, 'pointermove', (e) => { x = e.clientX; y = e.clientY; set(); }, { passive: true }); on(window, 'touchmove', (e) => { const t = e.touches[0]; if (t) { x = t.clientX; y = t.clientY; set(); } }, { passive: true });
    const g = label(ctx, 'The lantern', '<button class="gb" type="button">Light off</button>'), b = g.querySelector('.gb'); on(b, 'click', () => { o.hidden = !o.hidden; b.textContent = o.hidden ? 'Light on' : 'Light off'; }); } };

  /* XI Justice: two projects, side by side */
  G.compare = { init(ctx) { const D = ctx.D, P = D.projects.filter((p) => p.status !== 'draft'), opts = P.map((p) => `<option value="${p.slug}">${E(p.name)}</option>`).join('');
    const g = label(ctx, 'Compare', `<select aria-label="First project">${opts}</select><span class="gl">vs</span><select aria-label="Second project">${opts}</select><button class="gb" type="button">Compare</button>`), s = qa('select', g); s[1].selectedIndex = 1;
    const cat = (id) => (D.cats.find((c) => c.id === id) || {}).label || id, ROWS = [['Category', (p) => cat(p.cat)], ['Status', (p) => ST[p.status] || p.status], ['Timeline', (p) => p.timeline || 'To be confirmed'], ['My part', (p) => p.partLabel || 'See case study'], ['Tools', (p) => (p.tech || []).join(', ') || 'To be added'], ['Outcome', (p) => p.outcome || p.short]];
    const o = add(mk('<div class="cmp" hidden role="dialog" aria-modal="true" aria-label="Compare two projects"><div class="box"></div></div>')), box = q('.box', o);
    const close = () => { o.hidden = true; }; on(o, 'click', (e) => { if (e.target === o || e.target.closest('.x')) close(); }); on(window, 'keydown', (e) => { if (e.key === 'Escape') close(); });
    on(q('.gb', g), 'click', () => { const a = D.projects.find((p) => p.slug === s[0].value), b = D.projects.find((p) => p.slug === s[1].value);
      box.innerHTML = `<button class="tbtn x" type="button">Close</button><div class="cg"><span></span><h3>${E(a.name)}</h3><h3>${E(b.name)}</h3>${ROWS.map(([k, f]) => `<span class="lab">${k}</span><p>${E(f(a))}</p><p>${E(f(b))}</p>`).join('')}</div>`; o.hidden = false; }); } };

  /* XII The Hanged Man: turn the whole page upside down */
  G.flip = { init(ctx) { const g = label(ctx, 'Flip the page', '<button class="gb" type="button">Turn it over</button>'), b = g.querySelector('.gb');
    on(b, 'click', () => { const s = document.body.classList.toggle('g-flip'); b.textContent = s ? 'Turn it back' : 'Turn it over'; scrollTo({ top: 0, behavior: 'instant' }); }); undo.push(() => document.body.classList.remove('g-flip')); } };

  /* XIII Death: the failed experiments, each with its lesson */
  G.tombs = { init(ctx) { const T = ctx.D.tombs || [], host = q('#log .wrap .head'); if (!host) return; label(ctx, 'Tombstones');
    const el = mk(`<div class="tombs">${T.map((t) => `<article><span class="lab">${E(t.date)}</span><h3>${E(t.title)}</h3><p>${E(t.lesson)}</p></article>`).join('')}</div>`); host.after(el); undo.push(() => el.remove()); } };

  /* XV The Devil: which tools bind which projects (drag the nodes) */
  G.chain = { init(ctx) { const D = ctx.D, P = D.projects.filter((p) => p.status !== 'draft' && (p.tech || []).length), count = {}; P.forEach((p) => p.tech.forEach((t) => { count[t] = (count[t] || 0) + 1; }));
    const tools = Object.keys(count).filter((t) => count[t] >= 2).sort((a, b) => count[b] - count[a]).slice(0, 10), W = 900, H = Math.max(tools.length, P.length) * 34 + 40, NS = 'http://www.w3.org/2000/svg';
    const host = q('#map .wrap .head'); if (!host) return; label(ctx, 'The chain');
    const wrap = mk('<div class="chain"><p class="lab">Which tools bind which projects. Drag a node to untangle it.</p></div>'), svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'Graph of tools and the projects that use them'); wrap.append(svg); host.after(wrap);
    const N = [], link = [], mkEl = (n, a, t) => { const e = document.createElementNS(NS, n); Object.entries(a || {}).forEach(([k, v]) => e.setAttribute(k, v)); if (t != null) e.textContent = t; return e; };
    const L = mkEl('g'), Nn = mkEl('g'); svg.append(L, Nn);
    tools.forEach((t, i) => N.push({ id: 't:' + t, label: t, x: 190, y: 40 + i * 34 * (P.length / Math.max(tools.length, 1)) * .9, side: 'l' })); P.forEach((p, i) => N.push({ id: 'p:' + p.slug, label: p.name, x: 700, y: 40 + i * 34, side: 'r', slug: p.slug }));
    P.forEach((p) => p.tech.forEach((t) => { if (tools.includes(t)) link.push({ a: 't:' + t, b: 'p:' + p.slug }); }));
    const by = {}; N.forEach((n) => { by[n.id] = n; n.g = mkEl('g', { class: 'cn ' + n.side, tabindex: 0 }); n.g.append(mkEl('circle', { r: 5 }), mkEl('text', { x: n.side === 'l' ? -12 : 12, 'text-anchor': n.side === 'l' ? 'end' : 'start', dy: '.35em' }, n.label)); Nn.append(n.g); });
    link.forEach((l) => { l.e = mkEl('path', { class: 'cl' }); L.append(l.e); });
    const draw = () => { N.forEach((n) => n.g.setAttribute('transform', `translate(${n.x},${n.y})`)); link.forEach((l) => { const a = by[l.a], b = by[l.b], m = (a.x + b.x) / 2; l.e.setAttribute('d', `M${a.x} ${a.y}C${m} ${a.y} ${m} ${b.y} ${b.x} ${b.y}`); }); }; draw();
    const hl = (n) => { const ids = new Set([n.id]); link.forEach((l) => { const on_ = l.a === n.id || l.b === n.id; l.e.classList.toggle('hl', on_); if (on_) { ids.add(l.a); ids.add(l.b); } }); svg.classList.add('has'); N.forEach((m) => m.g.classList.toggle('hl', ids.has(m.id))); }, clr = () => { svg.classList.remove('has'); link.forEach((l) => l.e.classList.remove('hl')); N.forEach((m) => m.g.classList.remove('hl')); };
    let drag = null; const pt = (e) => { const m = svg.getScreenCTM().inverse(), p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(m); };
    N.forEach((n) => { on(n.g, 'pointerenter', () => hl(n)); on(n.g, 'pointerleave', () => { if (!drag) clr(); }); on(n.g, 'focus', () => hl(n)); on(n.g, 'blur', clr);
      on(n.g, 'keydown', (e) => { if (e.key === 'Enter' && n.slug) ctx.open(n.slug); });
      on(n.g, 'pointerdown', (e) => { drag = { n, moved: false }; n.g.setPointerCapture(e.pointerId); }); on(n.g, 'pointermove', (e) => { if (!drag || drag.n !== n) return; const p = pt(e); n.x = Math.max(20, Math.min(W - 20, p.x)); n.y = Math.max(16, Math.min(H - 16, p.y)); drag.moved = true; draw(); });
      on(n.g, 'pointerup', () => { if (drag && !drag.moved && n.slug) ctx.open(n.slug); drag = null; }); });
    undo.push(() => wrap.remove()); } };

  /* XVI The Tower: a lightning flash, then the headline shatters and puts itself back together */
  G.break = { init(ctx) { const g = label(ctx, 'Break it', '<button class="gb" type="button">Break it</button>'), b = g.querySelector('.gb'); let busy = false;
    on(b, 'click', () => { if (busy) return; busy = true; const h = q('#hh1'), html = h.innerHTML, fl = add(mk('<div class="flash" aria-hidden="true"></div>'));
      if (RM) { setTimeout(() => { fl.remove(); busy = false; }, 200); return; }
      h.querySelectorAll('.l > span').forEach((s) => { s.innerHTML = [...s.textContent].map((c) => (c === ' ' ? ' ' : `<i class="ch" style="--dx:${(Math.random() - .5) * 140}px;--dy:${180 + Math.random() * 260}px;--r:${(Math.random() - .5) * 140}deg">${E(c)}</i>`)).join(''); s.style.transform = 'none'; });
      requestAnimationFrame(() => { h.classList.add('fall'); }); setTimeout(() => { h.classList.remove('fall'); }, 1700); setTimeout(() => { h.innerHTML = html; fl.remove(); busy = false; }, 2900); }); } };

  /* XVII The Star: the capability map becomes a constellation */
  G.stars = { init(ctx) { cls('g-stars'); label(ctx, 'Constellation'); const host = q('#map .map > div'); if (!host) return; host.classList.add('stx'); const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'cst'); svg.setAttribute('aria-hidden', 'true'); host.prepend(svg);
    const draw = () => { const hb = host.getBoundingClientRect(); svg.setAttribute('width', hb.width); svg.setAttribute('height', hb.height); svg.innerHTML = qa('.grp', host).map((gp) => { const pts = qa('.node', gp).map((n) => { const b = n.getBoundingClientRect(); return [b.left - hb.left + 11, b.top - hb.top + b.height / 2]; }); return pts.length > 1 ? `<polyline points="${pts.map((p) => p.join(',')).join(' ')}"/>` : ''; }).join(''); };
    draw(); const ro = new ResizeObserver(draw); ro.observe(host); on(window, 'resize', draw); undo.push(() => { ro.disconnect(); svg.remove(); host.classList.remove('stx'); }); } };

  /* XVIII The Moon: tonight's real moon */
  G.phase = { init(ctx) { const syn = 29.530588853, age = (((Date.now() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % syn + syn) % syn, p = age / syn, k = Math.cos(2 * Math.PI * p), f = (1 - k) / 2;
    const name = p < .03 || p > .97 ? 'New moon' : p < .22 ? 'Waxing crescent' : p < .28 ? 'First quarter' : p < .47 ? 'Waxing gibbous' : p < .53 ? 'Full moon' : p < .72 ? 'Waning gibbous' : p < .78 ? 'Last quarter' : 'Waning crescent';
    const moon = (s) => `<svg class="moon" viewBox="-12 -12 24 24" width="${s}" height="${s}" aria-hidden="true"><g ${p >= .5 ? 'transform="scale(-1,1)"' : ''}><circle r="10" class="md"/><path d="M0 -10A10 10 0 0 1 0 10Z" class="ml"/><ellipse rx="${(10 * Math.abs(k)).toFixed(2)}" ry="10" class="${k < 0 ? 'ml' : 'md'}"/></g><circle r="10" class="mo"/></svg>`;
    label(ctx, `Tonight: ${name}, ${Math.round(f * 100)}% lit`); const g = q('.gift .gl b'); if (g) g.insertAdjacentHTML('beforebegin', moon(16));
    const bg = add(mk(`<div class="moonbg" aria-hidden="true">${moon(520)}</div>`), q('#top')); bg.style.opacity = (.05 + f * .16).toFixed(2); } };

  /* XIX The Sun: direct links to everything that is live */
  G.live = { init(ctx) { const L = ctx.D.projects.filter((p) => p.link && p.status !== 'draft'), host = q('#filters'); if (!host) return; label(ctx, 'Live row');
    const el = mk(`<div class="liverow"><span class="lab"><b>Live now</b></span>${L.map((p) => `<a class="u" href="${E(p.link)}" target="_blank" rel="noopener">${E(p.name)} &nearr;</a>`).join('')}</div>`); host.before(el); undo.push(() => el.remove()); } };

  /* XXI The World: a guided scroll through everything */
  G.tour = { init(ctx) { let i = -1, timer = 0, on_ = false; const S = () => qa('#main > section'), g = label(ctx, 'The tour', '<button class="gb" type="button">Start</button><span class="tbar" aria-hidden="true"><i></i></span>'), b = q('.gb', g), lab = q('.gl span', g), bar = q('.tbar i', g);
    const title = (s) => (s.id === 'top' ? 'Introduction' : (q('.lab', s) || {}).textContent || s.id), stop = () => { clearTimeout(timer); on_ = false; i = -1; b.textContent = 'Start'; bar.style.width = '0'; bar.style.transition = 'none'; };
    const step = () => { const sec = S(); i++; if (i >= sec.length) { lab.textContent = 'The tour is done'; stop(); return; } sec[i].scrollIntoView({ behavior: smooth(), block: 'start' }); lab.textContent = `${i + 1} of ${sec.length}: ${title(sec[i])}`; bar.style.transition = 'none'; bar.style.width = ((i) / sec.length * 100) + '%'; requestAnimationFrame(() => { bar.style.transition = RM ? 'none' : 'width 6.4s linear'; bar.style.width = ((i + 1) / sec.length * 100) + '%'; }); if (!RM) timer = setTimeout(step, 6500); };
    on(b, 'click', () => { if (on_ && !RM) { stop(); lab.textContent = 'The tour'; return; } on_ = true; b.textContent = RM ? 'Next' : 'Stop'; step(); });
    ['wheel', 'touchstart', 'keydown'].forEach((ev) => on(window, ev, (e) => { if (on_ && !RM && !(e.target && e.target.closest && e.target.closest('.gift'))) { stop(); lab.textContent = 'The tour'; } }, { passive: true }));
    undo.push(() => clearTimeout(timer)); } };

  /* the golden card: the theme is the gift */
  G.gold = { init(ctx) { label(ctx, 'The golden theme'); } };

  window.GIFTS = { run(id, ctx) { G.__stop(); if (id && G[id]) { ctx.bar.innerHTML = ''; G[id].init(ctx); } else ctx.bar.innerHTML = ''; }, has: (id) => !!G[id] };
  G.__stop = () => { undo.forEach((f) => { try { f(); } catch (e) { } }); undo = []; };
})();
