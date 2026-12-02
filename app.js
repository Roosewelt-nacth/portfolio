/* Portfolio engine. Content: data.js. The 22 cards and their paths: cards.js. Card art: deck.js. Gifts: gifts.js.
   Flow: intro (pick a card) -> applyCard(n, reversed) re-themes the page, rewrites the hero, reorders the sections, puts the card's lead projects first and starts its gift. */
(() => {
  const D = window.PORTFOLIO, C = window.CARDS, R22 = window.CARDS.slice(0, 22), K = window.DECK, CO = window.CARD_OF, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.documentElement;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const P = (slug) => D.projects.find((p) => p.slug === slug), artOf = (p) => (CO[p.card] != null ? CO[p.card] : 0);
  const STATUS = { live: 'Live', done: 'Completed', wip: 'In progress', plan: 'Planned', exp: 'Experiment', draft: 'To review' };
  const link = (p) => `#/work/${p.slug}`, catL = (id) => (D.cats.find((c) => c.id === id) || {}).label || id;
  const ROM = K.ROM, qs = new URLSearchParams(location.search);
  const base = 'The 53rd Card';

  /* ---- collection, saved on this device only ---- */
  const KEY = 'c53'; let col = { seen: [], last: null };
  try { const j = JSON.parse(localStorage.getItem(KEY) || 'null'); if (j && Array.isArray(j.seen)) col = j; } catch (e) { }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(col)); } catch (e) { } };
  const daily = () => { const d = new Date(), s = d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate(); return Math.abs((s * 2654435761) >>> 0) % 22; };
  const themeFor = (n, rev) => (C[n].gold ? 'gold' : rev ? (C[n].theme === 'dark' ? 'light' : 'dark') : C[n].theme);
  const regular = () => col.seen.filter((n) => n !== 53).length;
  const draw = (exclude = []) => { if (!exclude.length) { if (regular() >= 22 && !col.gold) return 53; if (Math.random() < 1 / 53) return 53; } const pool = R22.filter((c) => c.n !== col.last && !exclude.includes(c.n)), w = pool.map((c) => (c.rare ? .55 : 1)); let r = Math.random() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < pool.length; i++) { r -= w[i]; if (r <= 0) return pool[i].n; } return pool[0].n; };
  const drawRev = (n) => n !== 53 && Math.random() < .2;

  /* ---- static content ---- */
  const rl = $('#rlist'), room = $('#room');
  rl.innerHTML = D.rooms.map((r, i) => `<li role="presentation"><button role="tab" type="button" data-i="${i}" aria-selected="${i === 0}"><span>${r.n}</span>${esc(r.title)}</button></li>`).join('');
  const showRoom = (i) => { const r = D.rooms[i]; $$('button', rl).forEach((b, k) => b.setAttribute('aria-selected', k === i));
    room.innerHTML = `<div>${K.card(CO[r.card])}</div><div><h3>${esc(r.title)}</h3><p>${esc(r.desc)}</p><dl><div><dt class="lab">Tools</dt><div class="chips">${r.tech.slice(0, 5).map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div></div>
      <div><dt class="lab">Selected projects</dt>${r.projects.map(P).filter(Boolean).map((p) => `<a class="pl" href="${link(p)}">${esc(p.name)}<small>${esc(STATUS[p.status] || '')}</small></a>`).join('')}</div></dl></div>`; };
  rl.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) showRoom(+b.dataset.i); });
  rl.addEventListener('keydown', (e) => { if (!/Arrow(Up|Down)/.test(e.key)) return; const bs = $$('button', rl), i = bs.indexOf(document.activeElement); if (i < 0) return; e.preventDefault(); const n = (i + (e.key === 'ArrowDown' ? 1 : -1) + bs.length) % bs.length; bs[n].focus(); showRoom(n); });
  showRoom(0);

  const fl = $('#filters'), idx = $('#idx'), pv = $('#pv'); let curF = 'all', leads = [], showDraft = false;
  fl.innerHTML = [['all', 'All']].concat(D.cats.map((c) => [c.id, c.label])).map(([k, l]) => `<button type="button" data-f="${k}" aria-pressed="${k === 'all'}">${esc(l)}</button>`).join('');
  const nDraft = D.projects.filter((p) => p.status === 'draft').length;
  const drawIdx = () => { let list = D.projects.filter((p) => (curF === 'all' || p.cat === curF) && (showDraft || p.status !== 'draft'));
    list = list.slice().sort((a, b) => (leads.indexOf(a.slug) < 0 ? 99 : leads.indexOf(a.slug)) - (leads.indexOf(b.slug) < 0 ? 99 : leads.indexOf(b.slug)));
    idx.innerHTML = list.map((p, i) => { const open = p.review && p.review.length; return `<li class="${leads.includes(p.slug) ? 'lead' : ''}" data-ok="${open ? 0 : 1}" data-slug="${p.slug}"><a href="${link(p)}" data-art="${artOf(p)}"><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${esc(p.name)}<small>${esc(p.short)}</small><span class="tech">${esc((p.tech || []).slice(0, 6).join(' / ') || 'Tools to be added')}</span><span class="bug">${esc(Array.isArray(p.challenge) ? p.challenge[0] : (p.challenge || p.role || ''))}</span><span class="revnote">${open ? esc(open + ' to confirm: ' + p.review[0]) : 'Confirmed from the project files'}</span></h3><span class="k">${esc(catL(p.cat))}</span><span class="st">${esc(STATUS[p.status] || p.status)}</span></a></li>`; }).join('') || '<li style="padding:24px 0;color:var(--mute)">Nothing in this group yet.</li>'; };
  fl.insertAdjacentHTML('beforeend', `<button type="button" id="drf" aria-pressed="false" style="margin-left:auto">Unfinished (${nDraft})</button>`);
  fl.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.id === 'drf') { showDraft = !showDraft; b.setAttribute('aria-pressed', showDraft); drawIdx(); return; } curF = b.dataset.f; $$('button[data-f]', fl).forEach((x) => x.setAttribute('aria-pressed', x === b)); drawIdx(); });
  if (!RM) { idx.addEventListener('mousemove', (e) => { const a = e.target.closest('a[data-art]'); if (!a || document.body.classList.contains('g-reel')) { pv.classList.remove('on'); return; } if (pv.dataset.a !== a.dataset.art) { pv.dataset.a = a.dataset.art; pv.innerHTML = K.card(+a.dataset.art); } pv.style.left = e.clientX + 130 + 'px'; pv.style.top = e.clientY + 'px'; pv.classList.add('on'); }); idx.addEventListener('mouseleave', () => pv.classList.remove('on')); }

  const sg = $('#stages'), sb = $('#stage');
  sg.innerHTML = D.stages.map((s, i) => `<button role="tab" type="button" data-i="${i}" aria-selected="${i === 0}"><span>0${i + 1}</span>${esc(s.title)}</button>`).join('');
  const showStage = (i) => { const s = D.stages[i]; $$('button', sg).forEach((b, k) => b.setAttribute('aria-selected', k === i));
    sb.innerHTML = `<h3>${esc(s.title)}<em>${esc(s.line)}</em></h3><div class="ex">${s.examples.map((x) => { const p = x.slug && P(x.slug), inner = `<b>${x.fail ? '<em>Dead end</em>' : ''}${esc(x.head)}</b><span>${esc(x.text)}</span>`; return p ? `<a href="${link(p)}">${inner}</a>` : `<div>${inner}</div>`; }).join('')}</div>`; };
  sg.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) showStage(+b.dataset.i); }); showStage(0);

  const gp = $('#groups'), cap = $('#cap'), LV = { pro: 'Used professionally', proj: 'Shipped in a project', exp: 'Learning' };
  gp.innerHTML = D.caps.map((g) => `<div class="grp"><h4 class="lab">${esc(g.group)}</h4><div class="nodes">${g.items.map((n) => `<button class="node" type="button" data-g="${esc(g.group)}" data-n="${esc(n.name)}" data-l="${n.level}" aria-pressed="false">${esc(n.name)}</button>`).join('')}</div></div>`).join('');
  gp.addEventListener('click', (e) => { const b = e.target.closest('.node'); if (!b) return; $$('.node', gp).forEach((x) => x.setAttribute('aria-pressed', x === b)); const n = D.caps.find((x) => x.group === b.dataset.g).items.find((x) => x.name === b.dataset.n);
    cap.innerHTML = `<span class="lab"><b>${LV[n.level]}</b></span><h3>${esc(n.name)}</h3><p>${esc(n.note)}</p>${n.projects && n.projects.length ? `<ul>${n.projects.map(P).filter(Boolean).map((p) => `<li><a href="${link(p)}">${esc(p.name)}</a></li>`).join('')}</ul>` : ''}`; });
  cap.innerHTML = '<span class="lab">Select a dot</span><h3>Pick a capability</h3><p>See where it has been used, and in which project.</p>';

  $('#logl').innerHTML = D.log.map((l) => `<li class="${l.fail ? 'fail' : ''}"><time>${esc(l.date)}</time><div><h3>${esc(l.title)}</h3><p>${esc(l.text)}</p><p class="res">${l.fail ? 'Did not work: ' : 'Outcome: '}${esc(l.outcome)}</p><div class="chips">${l.tools.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div></div></li>`).join('');
  $('#expl').innerHTML = D.exploring.map((x) => `<div><span class="lab"><b>${esc(x.kind)}</b></span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p><div class="bars" aria-label="Progress ${x.step} of 5">${[1, 2, 3, 4, 5].map((k) => `<i class="${k <= x.step ? 'on' : ''}"></i>`).join('')}</div></div>`).join('');
  $('#abt').innerHTML = D.about.paras.map((t) => `<p>${esc(t)}</p>`).join('');
  $('#abd').innerHTML = D.about.facts.map(([k, v]) => `<div><dt class="lab">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
  const CT = D.contact;
  $('#clinks').innerHTML = [['Email', CT.email ? 'mailto:' + CT.email : null, CT.email || 'to be added'], ['LinkedIn', CT.linkedin, CT.linkedin ? 'open' : 'to be added'], ['GitHub', CT.github, 'Roosewelt-nacth'], ['Freelance and collaboration', '#cf', 'use the form']]
    .map(([k, h, s]) => h ? `<li><a href="${esc(h)}"${/^http/.test(h) ? ' target="_blank" rel="noopener"' : ''}>${k}<small>${esc(s)}</small></a></li>` : `<li><span style="color:var(--mute)">${k}<small>${esc(s)}</small></span></li>`).join('');
  const cf = $('#cf'), fok = $('#fok');
  cf.addEventListener('submit', async (e) => { e.preventDefault(); const f = new FormData(cf); let bad = false; const set = (k, m) => { $(`[data-e=${k}]`).textContent = m || ''; cf.elements[k].setAttribute('aria-invalid', !!m); if (m) bad = true; };
    set('name', f.get('name').trim().length < 2 ? 'Please add your name.' : ''); set('email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.get('email').trim()) ? '' : 'Please add a valid email.'); set('msg', f.get('msg').trim().length < 12 ? 'A sentence or two helps me reply well.' : '');
    if (bad || f.get('website')) return; const body = `${f.get('kind')}\n\n${f.get('msg')}\n\nFrom: ${f.get('name')} <${f.get('email')}>`;
    if (CT.endpoint) { try { const r = await fetch(CT.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name: f.get('name'), email: f.get('email'), _subject: 'Portfolio: ' + f.get('kind'), message: f.get('msg') }) }); if (!r.ok) throw 0; cf.reset(); fok.textContent = 'Sent. I will reply soon.'; } catch (x) { fok.textContent = 'That did not send. Please try again, or email me directly.'; } }
    else if (CT.email) { location.href = `mailto:${CT.email}?subject=${encodeURIComponent('Portfolio: ' + f.get('kind'))}&body=${encodeURIComponent(body)}`; fok.textContent = 'Your email app should open with the message ready.'; }
    else fok.textContent = 'Preview mode: the form is checked and ready, but no inbox is connected yet.'; });

  /* ---- the card: apply a draw to the whole page ---- */
  const main = $('#main'), hh1 = $('#hh1'); let cur = null;
  const ctx = { D, $, bar: $('#giftbar'), open: (slug) => { location.hash = '#/work/' + slug; }, RM };
  const applyCard = (n, rev) => { cur = { n, rev: !!rev }; const c = C[n], th = themeFor(n, rev);
    root.setAttribute('data-theme', th); $('meta[name=theme-color]').setAttribute('content', th === 'light' ? '#f6f2ea' : '#0a0909'); root.dataset.card = n;
    $('#hlab').innerHTML = `<b>${ROM[n]}</b> &nbsp; ${esc(c.name)} &middot; ${rev ? 'Reversed' : 'Upright'}${n === daily() ? ' &middot; Card of the day' : ''}`;
    hh1.innerHTML = c.head.map((l) => `<span class="l"><span>${esc(l)}</span></span>`).join(''); $('#hread').textContent = rev ? c.rev : c.read;
    $('#mine').innerHTML = K.card(n, { rev }) + `<small class="lab">${esc(c.key)}</small>`;
    c.order.forEach((id) => { const s = document.getElementById(id); if (s) main.append(s); });
    leads = rev ? [] : c.lead; drawIdx();
    if (window.GIFTS) { window.GIFTS.run(c.live ? c.gift : null, ctx); if (!c.live) $('#giftbar').innerHTML = `<div class="gift"><span class="gl"><b>Gift</b><span>${esc(c.giftName)}: arrives in the next update</span></span></div>`; }
    if (!col.seen.includes(n)) col.seen.push(n); if (n === 53) col.gold = true; col.last = n; save(); $('#bcount').textContent = regular() + '/22';
    document.title = `${c.name} | ${base}`; root.classList.remove('entered'); void root.offsetWidth; requestAnimationFrame(() => root.classList.add('entered')); };
  $('#theme').onclick = () => { const t = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light'; root.setAttribute('data-theme', t); $('meta[name=theme-color]').setAttribute('content', t === 'dark' ? '#0a0909' : '#f6f2ea'); };

  /* ---- the intro: the deck shuffles, fans out as 22 cards, you pick one; it flies to you, flips, then flies into the page ---- */
  const intro = $('#intro'); let lastFocus = null, tm = [];
  const later = (fn, ms) => { const t = setTimeout(fn, ms); tm.push(t); return t; }, clearT = () => { tm.forEach(clearTimeout); tm = []; };
  const STEP = 3.4, EASE = 'cubic-bezier(.2,.8,.1,1)';
  const fan = () => { clearT(); intro.classList.remove('out'); document.body.style.overflow = 'hidden';
    intro.innerHTML = `<div class="in" id="inn"><p class="lab" id="ilab">Shuffling</p><h2 id="ih">The deck is<br><em>shuffling.</em></h2><div class="deckstage" id="dst">${Array.from({ length: 22 }, (_, i) => `<button class="dc" type="button" tabindex="-1" disabled data-i="${i}" aria-label="Card ${i + 1} of 22, face down">${K.back(true)}</button>`).join('')}</div>
      <div class="foot"><button type="button" id="today">Take today\u2019s card</button><button type="button" id="iskip">Skip</button></div></div>`;
    const st = $('#dst'), cs = $$('.dc', st), r = (a) => (Math.random() - .5) * a;
    const put = (c, tf, o = {}) => { c.style.setProperty('--tf', tf); c.style.setProperty('--d', (o.d == null ? .55 : o.d) + 's'); c.style.setProperty('--dl', (o.dl || 0) + 's'); if (o.z != null) c.style.zIndex = o.z; };
    const stack = () => cs.forEach((c, i) => put(c, `translate(${(i - 10.5) * .25}px,${(i - 10.5) * -.45}px)`, { d: 0, z: i }));
    const split = () => cs.forEach((c, i) => { const A = i < 11, j = A ? i : i - 11, s = A ? -1 : 1; put(c, `translate(${s * (64 + r(10))}px,${j * -.8 + r(8)}px) rotate(${s * (5 + r(4))}deg)`, { d: .5, dl: j * .012, z: j }); });
    const merge = () => cs.forEach((c, i) => { const A = i < 11, j = A ? i : i - 11; put(c, `translate(${(i - 10.5) * .25}px,${(i - 10.5) * -.45}px)`, { d: .45, dl: j * .02, z: j * 2 + (A ? 0 : 1) }); });
    const spread = () => cs.forEach((c, i) => put(c, `rotate(${(i - 10.5) * STEP}deg)`, { d: .95, dl: i * .02, z: i }));
    stack();
    const ready = () => { const h = $('#ih'); if (!h) return; h.style.opacity = 0; later(() => { h.innerHTML = 'Choose<br><em>one.</em>'; h.style.opacity = 1; $('#ilab').textContent = 'Twenty-two cards, face down'; }, 280);
      cs.forEach((c) => { c.disabled = false; c.tabIndex = 0; }); st.classList.add('ready'); cs[10].focus({ preventScroll: true }); };
    if (RM) { spread(); later(ready, 200); }
    else { later(split, 350); later(merge, 950); later(split, 1500); later(merge, 2100); later(spread, 2650); later(ready, 2650 + 950 + 22 * 20); }
    st.addEventListener('click', (e) => { const b = e.target.closest('.dc'); if (!b || b.disabled) return; const n = draw(); pick(n, drawRev(n), b); });
    $('#today').onclick = () => { const n = daily(); reveal(n, false, null); }; $('#iskip').onclick = () => { applyCard(draw(), false); closeIntro(); }; };
  const pick = (n, rev, btn) => { $$('.dc', intro).forEach((c) => { c.disabled = true; if (c !== btn) c.style.opacity = 0; }); reveal(n, rev, btn); };
  const reveal = (n, rev, from) => { const c = C[n], th = themeFor(n, rev), layer = document.createElement('div'); layer.className = 'rv2';
    layer.innerHTML = `<div class="reveal ${c.rare ? 'rare' : ''}${c.gold ? ' gold' : ''}" id="rev"><div class="flip" id="flp"><div><div class="face bk">${K.back()}</div><div class="face">${K.card(n, { theme: th, rev })}</div></div></div>
      <div class="txt"><p class="lab"><b>${ROM[n]}</b> &nbsp; ${rev ? 'Reversed' : 'Upright'}${c.gold ? ' &middot; The golden card' : c.rare ? ' &middot; A rare card' : ''}${n === daily() ? ' &middot; Card of the day' : ''}</p><h3>${esc(c.name)}</h3><p class="r">${esc(rev ? c.rev : c.read)}</p>
      <p class="gf"><b>Gift</b> &nbsp; ${esc(c.giftName)}${c.live ? '' : ' (soon)'}</p>
      <div class="acts"><button class="btn" type="button" id="enter">Enter the site</button><div class="foot"><button type="button" id="again">Draw again</button></div></div></div></div>`;
    clearT(); intro.append(layer); const inn = $('#inn'); if (inn) inn.classList.add('gone');
    const flp = $('#flp'), box = $('#rev');
    if (from && !RM) { const fr = from.getBoundingClientRect(), tr = flp.getBoundingClientRect(), idx = +from.dataset.i, ang = (idx - 10.5) * STEP, s = from.offsetHeight / flp.offsetHeight;
      from.style.visibility = 'hidden';
      flp.animate([{ transform: `translate(${fr.left + fr.width / 2 - tr.left - tr.width / 2}px,${fr.top + fr.height / 2 - tr.top - tr.height / 2}px) rotate(${ang}deg) scale(${s})` }, { transform: 'none' }], { duration: 1050, easing: EASE }); }
    else if (!RM) flp.animate([{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 800, easing: EASE });
    later(() => box.classList.add('show'), RM ? 40 : 760);
    $('#enter').onclick = () => enter(n, rev); $('#again').onclick = () => { col.last = n; fan(); };
    later(() => $('#enter') && $('#enter').focus({ preventScroll: true }), RM ? 100 : 2300); };
  const enter = (n, rev) => { clearT(); const src = $('#flp');
    if (RM || !src) { applyCard(n, rev); closeIntro(); return; }
    const sr = src.getBoundingClientRect(); root.classList.add('flying'); applyCard(n, rev); scrollTo({ top: 0, behavior: 'instant' });
    const tr = $('#mine .card').getBoundingClientRect(), fly = document.createElement('div'); fly.className = 'fly'; fly.innerHTML = K.card(n, { rev });
    Object.assign(fly.style, { left: sr.left + 'px', top: sr.top + 'px', width: sr.width + 'px', height: sr.height + 'px' }); document.body.append(fly);
    src.style.visibility = 'hidden'; intro.classList.add('out'); document.body.style.overflow = '';
    const a = fly.animate([{ transform: 'none' }, { transform: `translate(${tr.left - sr.left}px,${tr.top - sr.top}px) scale(${tr.width / sr.width})` }], { duration: 1150, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'forwards' });
    a.onfinish = () => { root.classList.remove('flying'); fly.remove(); intro.innerHTML = ''; }; };
  const closeIntro = () => { clearT(); intro.classList.add('out'); document.body.style.overflow = ''; scrollTo({ top: 0, behavior: 'instant' }); later(() => { if (intro.classList.contains('out')) intro.innerHTML = ''; }, 1000); if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true }); };
  const openIntro = () => { lastFocus = document.activeElement; fan(); };
  $('#hdraw').onclick = openIntro;

  /* ---- the deck (card book) ---- */
  const book = $('#book');
  const openBook = () => { const seen = col.seen, all = regular() === 22;
    book.innerHTML = `<button class="tbtn bx" id="bx" type="button">Close</button><div class="inn"><p class="lab">Your deck</p><h2>${regular()} of 22 <em>drawn.</em></h2><p class="sb">Each visit deals one card. Rare ones are about one draw in ten. The deck is kept on this device only.${all ? '' : ' Draw all 22 and a golden card will find you.'}</p>
      <div class="bgrid">${R22.map((c) => { const has = seen.includes(c.n); return `<button type="button" data-n="${c.n}" class="${has ? 'have' : 'off'}" ${has ? '' : 'aria-disabled="true"'}>${has ? K.card(c.n, { theme: 'dark' }) : K.back()}<small>${has ? `${ROM[c.n]} ${esc(c.name)}` : 'Not drawn yet'}${c.rare ? ' <b>Rare</b>' : ''}${c.n === daily() ? ' <b>Today</b>' : ''}</small></button>`; }).join('')}<button type="button" data-n="53" class="${col.gold ? 'have' : 'off'}" ${col.gold ? '' : 'aria-disabled="true"'}>${col.gold ? K.card(53, { theme: 'gold' }) : K.back()}<small>${col.gold ? '53 The Wildcard <b>Golden</b>' : 'A 53rd card exists'}</small></button></div>
      ${all ? `<div class="wild"><p class="lab"><b>The 53rd Card</b></p><h2 style="font-size:clamp(28px,3.6vw,48px)">You drew the whole deck.</h2><p class="sb">The wildcard is yours: choose any card and skip the draw.</p><div>${R22.map((c) => `<button class="pick" type="button" data-p="${c.n}">${esc(c.name)}</button>`).join('')}</div><p class="sb" style="margin-top:26px">Card art: the Sola Busca tarot (Italy, c. 1491), public domain, from Wikimedia Commons.</p></div>` : ''}</div>`;
    book.classList.add('on'); document.body.style.overflow = 'hidden'; $('#bx').focus(); };
  const closeBook = () => { book.classList.remove('on'); document.body.style.overflow = ''; };
  book.addEventListener('click', (e) => { if (e.target.closest('#bx')) return closeBook(); const p = e.target.closest('[data-p]'); if (p) { applyCard(+p.dataset.p, false); closeBook(); scrollTo(0, 0); return; } const b = e.target.closest('button[data-n]'); if (b && b.classList.contains('have')) { applyCard(+b.dataset.n, false); closeBook(); scrollTo(0, 0); } });
  $('#bbtn').onclick = openBook;

  /* ---- menu, bar, reveal ---- */
  const NAV = [['play', 'Playground'], ['work', 'Work'], ['way', 'Method'], ['map', 'Skills'], ['log', 'Log'], ['about', 'About'], ['contact', 'Contact']];
  const menu = $('#menu'); menu.insertAdjacentHTML('afterbegin', NAV.map(([h, l], i) => `<a href="#${h}"><small>0${i + 1}</small>${l}</a>`).join(''));
  const mb = $('#mbtn'), setMenu = (o) => { menu.classList.toggle('on', o); mb.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; };
  mb.onclick = () => setMenu(true); $('#mx').onclick = () => setMenu(false); menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  const bar = $('#bar'); let ly = 0; addEventListener('scroll', () => { const y = scrollY; bar.classList.toggle('hide', y > ly && y > 240); ly = y; }, { passive: true });
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 }) : null;
  $$('.head,.rooms,.filters,.idx,.stages,.stage,.map,.log,.expl,.ab,.cgrid').forEach((el) => { el.classList.add('rv'); io ? io.observe(el) : el.classList.add('in'); });

  /* ---- case studies ---- */
  const cs = $('#cs'); let lastY = 0;
  const sect = (h, body) => body ? `<div class="csec"><h2>${h}</h2><div class="bd">${body}</div></div>` : '';
  const paras = (a) => (Array.isArray(a) ? a : [a]).filter(Boolean).map((t, i) => `<p${i ? ' class="sm"' : ''}>${esc(t)}</p>`).join('');
  const list = (a) => a && a.length ? `<ul>${a.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : '';
  const openCS = (slug) => { const i = D.projects.findIndex((p) => p.slug === slug); if (i < 0) return closeCS(); const p = D.projects[i], pr = D.projects[(i + D.projects.length - 1) % D.projects.length], nx = D.projects[(i + 1) % D.projects.length];
    if (!cs.classList.contains('on')) lastY = scrollY;
    cs.innerHTML = `<div class="csbar"><a class="tbtn" href="#work">&larr; All work</a><span class="lab" style="align-self:center">${esc(catL(p.cat))} &middot; ${esc(STATUS[p.status] || '')}</span></div>
    <div class="wrap"><div class="csh"><div><p class="lab"><b>Case study ${String(i + 1).padStart(2, '0')}</b> of ${D.projects.length}</p><h1>${esc(p.name)}</h1><p class="lead">${esc(p.short)}</p></div>${K.card(artOf(p))}</div>
      <dl class="facts"><div><dt class="lab">Category</dt><dd>${esc(catL(p.cat))}</dd></div><div><dt class="lab">Timeline</dt><dd>${esc(p.timeline || 'To be confirmed')}</dd></div><div><dt class="lab">My part</dt><dd>${esc(p.partLabel || 'See role')}</dd></div><div><dt class="lab">Status</dt><dd>${esc(STATUS[p.status] || p.status)}</dd></div></dl>
      ${sect('What it is', paras(p.detail))}${sect('The challenge', paras(p.challenge))}${sect('My role', paras(p.role))}${sect('The exploration', list(p.exploration))}${sect('The process', list(p.process))}${sect('The solution', paras(p.solution))}${sect('The outcome', paras(p.outcome))}${sect('What I learned', paras(p.learned))}
      ${sect('Technologies', `<div class="chips">${(p.tech || []).map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>`)}
      ${p.link ? sect('See it', `<p><a class="u" href="${esc(p.link)}" target="_blank" rel="noopener">Open ${esc(p.linkLabel || 'project')} &nearr;</a></p>`) : ''}
      ${p.review && p.review.length ? sect('To confirm', `<div class="note">For the owner, not final copy:<br>${p.review.map((r) => '&mdash; ' + esc(r)).join('<br>')}</div>`) : ''}
      ${p.conf ? sect('Confidentiality', `<p class="sm">${esc(p.conf)}</p>`) : ''}
      <nav class="pn" aria-label="More projects"><a href="${link(pr)}"><small class="lab">&larr; Previous</small>${esc(pr.name)}</a><a href="${link(nx)}"><small class="lab">Next &rarr;</small>${esc(nx.name)}</a></nav></div>`;
    cs.classList.add('on'); cs.scrollTop = 0; document.body.style.overflow = 'hidden'; document.title = `${p.name} | ${base}`; };
  const closeCS = () => { if (!cs.classList.contains('on')) return; cs.classList.remove('on'); document.body.style.overflow = ''; document.title = cur ? `${C[cur.n].name} | ${base}` : base; scrollTo(0, lastY); };
  const route = () => { const m = location.hash.match(/^#\/work\/([\w-]+)/); m ? openCS(m[1]) : closeCS(); };
  addEventListener('hashchange', route);

  /* ---- command palette (Ctrl or Cmd + K) ---- */
  const cm = $('#cmd'), cq = $('#cq'), cl = $('#cl'); let items = [], ai = 0;
  const all = () => NAV.map(([h, l]) => ({ l, k: 'Section', h: '#' + h })).concat([{ l: 'Open my deck', k: 'Deck', h: '#deck' }, { l: 'Draw again', k: 'Side quest', h: '#draw' }], D.projects.map((p) => ({ l: p.name, k: 'Project', h: link(p) })));
  const paint = () => { const q = cq.value.trim().toLowerCase(); items = all().filter((x) => !q || (x.l + ' ' + x.k).toLowerCase().includes(q)).slice(0, 12); ai = Math.min(ai, Math.max(0, items.length - 1)); cl.innerHTML = items.map((x, i) => `<li><button type="button" data-i="${i}" class="${i === ai ? 'on' : ''}">${esc(x.l)}<small>${x.k}</small></button></li>`).join('') || '<li style="padding:14px 20px;color:var(--mute)">No match</li>'; };
  const closeCmd = () => cm.classList.remove('on'), openCmd = () => { cm.classList.add('on'); cq.value = ''; ai = 0; paint(); cq.focus(); };
  const go = (x) => { closeCmd(); if (x.h === '#draw') openIntro(); else if (x.h === '#deck') openBook(); else location.hash = x.h; };
  cq.addEventListener('input', () => { ai = 0; paint(); }); cl.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) go(items[+b.dataset.i]); }); cm.addEventListener('click', (e) => { if (e.target === cm) closeCmd(); });
  cq.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown') { ai = Math.min(ai + 1, items.length - 1); paint(); e.preventDefault(); } else if (e.key === 'ArrowUp') { ai = Math.max(ai - 1, 0); paint(); e.preventDefault(); } else if (e.key === 'Enter' && items[ai]) go(items[ai]); });
  if ($('#kbtn')) $('#kbtn').onclick = openCmd;
  addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); cm.classList.contains('on') ? closeCmd() : openCmd(); } else if (e.key === 'Escape') { if (cm.classList.contains('on')) closeCmd(); else if (book.classList.contains('on')) closeBook(); else if (menu.classList.contains('on')) setMenu(false); else if (cs.classList.contains('on')) location.hash = '#work'; } });

  if (qs.get('debug')) window.__c53 = { applyCard, themeFor, daily, draw, regular, col: () => col, openBook, openIntro };

  /* ---- start ---- */
  history.scrollRestoration = 'manual';
  const forced = qs.get('card'), direct = location.hash.startsWith('#/work');
  if (forced != null && C[+forced]) { applyCard(+forced, qs.get('rev') === '1'); intro.classList.add('out'); }
  else if (qs.get('draw') === '0' || direct) { applyCard(draw(), false); intro.classList.add('out'); }
  else openIntro();
  route();
})();
