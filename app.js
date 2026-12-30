{
const C = window.CFG, { EN, X, S, WHEN, SITE } = window.TXT, $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const keep = { get(k) { try { return localStorage.getItem('dk-' + k) } catch { return null } }, set(k, v) { try { localStorage.setItem('dk-' + k, v) } catch {} } };
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---- вид коробок: slug → картинка, фон, цвет текста. Проекта здесь нет = картинка из config.js на сером
const LOOK = {
  rock: ['m/rock.webp', '#bdd6ae', '#0f1f1a'], wardrobe: ['m/wardrobe.webp', '#e8dfd1', '#221a12'], elemental: ['m/elemental.webp', '#0a3b2b', '#eafff6'],
  cook: ['m/cook.webp', '#ffd23f', '#241c05'], klar: ['m/klar.webp', '#ff7a59', '#2b0c04'], sudoku: ['m/sudoku.webp', '#aab4ff', '#0c1033'],
  signal: ['m/signal.webp', '#123047', '#e9f7ff'], 'back-row': ['m/backrow.webp', '#a5d8f3', '#0a2230'],
};
const PHONE = ['wardrobe', 'klar', 'sudoku'];
// программы без экрана: схема того, что они делают
const ART = {
  radar: ['#d8f25c', '#1a2103', `<g fill="none" stroke="#1a2103" stroke-width="2"><circle cx="200" cy="150" r="118"/><circle cx="200" cy="150" r="78"/><circle cx="200" cy="150" r="38"/></g><path class="sweep" d="M200 150V32a118 118 0 0 1 84 35z" fill="#1a2103" opacity=".85"/>${[[120, 110], [150, 200], [250, 235], [282, 150], [228, 92], [170, 62], [96, 168], [205, 205], [262, 190], [140, 150]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === 3 ? 12 : 6}" fill="${i === 3 ? '#ff4d2e' : '#1a2103'}"/>`).join('')}`],
  factory: ['#ff5b45', '#2a0703', `<g class="cut">${Array.from({ length: 10 }, (_, i) => `<g transform="translate(${i * 80 + 6} 78)"><rect width="68" height="${i % 5 === 2 ? 150 : 96}" y="${i % 5 === 2 ? -4 : 24}" rx="12" fill="${i % 5 === 2 ? '#fff' : '#d63c28'}"/>${i % 5 === 2 ? '<path d="M25 52v38l30-19z" fill="#ff5b45"/>' : ''}</g>`).join('')}</g>`],
  pdf: ['#c9b8ff', '#1c1140', `<g stroke="#1c1140" stroke-width="2.5"><rect x="150" y="40" width="150" height="205" rx="8" fill="#8f78e8" transform="rotate(9 225 142)"/><rect x="125" y="42" width="150" height="205" rx="8" fill="#b9a4ff" transform="rotate(2 200 142)"/><g transform="rotate(-6 175 150)"><rect x="100" y="46" width="150" height="205" rx="8" fill="#fff"/><path d="M118 76h72M118 96h114" fill="none"/>${[0, 1, 2, 3].map(y => [0, 1, 2, 3].map(x => `<rect x="${118 + x * 29}" y="${116 + y * 29}" width="29" height="29" fill="${(x * 3 + y * 5) % 4 ? '#fff' : '#c9b8ff'}"/>`).join('')).join('')}</g></g>`],
};
const svg = a => `<svg viewBox="0 0 400 290" aria-hidden="true">${a[2]}</svg>`;

// ---- языки
const RU = { title: 'сайты, боты, парсеры и игры', like: 'Хочу похожее' }; $$('[data-t]').forEach(e => RU[e.dataset.t] ??= e.textContent);
const T = { ru: Object.assign(RU, SITE.ru), en: Object.assign(EN, SITE.en) }, NAMES = { ru: 'Русский', en: 'English', de: 'Deutsch', uk: 'Українська', es: 'Español', fr: 'Français', pl: 'Polski', tr: 'Türkçe' };
let L = 'ru', bits = '00', when = 1, items = [], said = '', brand = '', scene = 'hero', hue = keep.get('hue');
const picks = { '00': new Set(), '01': new Set(), '10': new Set(), '11': new Set() }, x = () => X[L];
window.addLang = (l, d) => {
  T[l] = { ...EN, ...d.t, ...SITE[l] }; X[l] = { ...X.en, ...d.x }; WHEN[l] = d.when; for (const k in S) S[k][l] = d.s[k];
  C.projects.forEach(p => { const v = d.p[p.slug]; if (v) { p[l] = [v[0] || p.en[0], v[1]]; p.why[l] = [v[2], v.slice(3)] } });
};
const ensure = l => T[l] ? Promise.resolve(l) : new Promise(ok => { const s = document.createElement('script'); s.src = `lang/${l}.js?v=3`; s.onload = () => ok(T[l] ? l : 'en'); s.onerror = () => ok('en'); document.head.append(s) });
function guess() {
  const q = new URLSearchParams(location.search).get('lang'), k = keep.get('lang');
  if (C.langs.includes(q)) return q; if (C.langs.includes(k)) return k;
  for (const n of navigator.languages || []) { const l = n.slice(0, 2).toLowerCase(); if (C.langs.includes(l)) return l; if (l === 'be' || l === 'kk') return 'ru' }
  return 'en';
}
function setLang(l) {
  L = l; const d = T[l]; document.documentElement.lang = l; $$('[data-t]').forEach(e => e.textContent = d[e.dataset.t]);
  $('#lang').innerHTML = C.langs.map(k => `<option value="${k}" ${k === l ? 'selected' : ''}>${NAMES[k]}</option>`).join('');
  document.title = C.name + ': ' + d.title; $('#cmd').placeholder = x().ph; $('#out').textContent = x().help; hack = null; $('#word').placeholder = d.ex;
  $('#prev').setAttribute('aria-label', x().prev); $('#next').setAttribute('aria-label', x().next); drawWork(); setBits(bits); drawLinks();
}

function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 3200) }
const clip = async (t, ok) => { try { await navigator.clipboard.writeText(t); toast(ok) } catch { toast(x().noCopy) } };

// ---- проекты
const btns = (p, more) => [p.play && `<button type="button" class="btn" data-play="${p.slug}">${x().play}</button>`, p.url && `<a class="btn" href="${esc(p.url)}" target="_blank" rel="noopener">${x().open}</a>`,
  more ? `<button type="button" class="btn ${p.play || p.url ? 'o' : ''}" data-like="${p.slug}">${T[L].like}</button><button type="button" class="btn o" data-open="${p.slug}">${x().about}</button>` : `<button type="button" class="btn ${p.play || p.url ? 'o' : ''}" data-like="${p.slug}">${T[L].like}</button>${p.code ? `<a class="btn o" href="${esc(p.code)}" target="_blank" rel="noopener">${x().code}</a>` : ''}`].filter(Boolean).join('');
const picture = p => p.art ? svg(p.art) : `<img src="${esc(p.look[0])}" alt="" loading="lazy" draggable="false">`;
const KINDS = ['all', 'game', 'app', 'auto']; let kind = 'all';
function drawWork() {
  items = C.projects.filter(p => !p.off).map(p => { const t = p[L] || p.en, art = ART[p.slug]; return { ...p, title: t[0], text: t[1], pain: T[L].pr[p.slug]?.[0], same: T[L].pr[p.slug]?.[1], why: p.why?.[L] || p.why?.en, art, look: art ? ['', art[0], art[1]] : LOOK[p.slug] || [p.img, '#d9dade', '#0b0f1f'], code: p.repo && `https://github.com/${p.repo}` } });
  $('#kinds').innerHTML = KINDS.map((k, i) => chip('radio', 'kind', k, esc(x().kinds[i]), k === kind)).join('');
  shelf.load(items.filter(p => kind === 'all' || p.kind === kind));
}
$('#kinds').addEventListener('change', e => { kind = e.target.value; drawWork(); $(`#kinds [value="${kind}"]`).focus({ preventScroll: true }) });
const shelf = (() => { // 3D-полка: коробки листаются мышью, пальцем, стрелками
  const el = $('#shelf'), root = $('#boxes'), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), top = () => list.length - 1; let list = [], els = [], pos = 0, aim = 0, raf = 0, shown = -1, down = null, moved = 0, sig = '';
  function place() {
    const w = root.firstChild?.offsetWidth || 300;
    els.forEach((e, i) => { const d = i - pos, a = Math.abs(d), s = Math.sign(d), n = Math.min(a, 1); e.style.visibility = a > 7 ? 'hidden' : 'visible'; e.style.transform = `translate3d(${s * (n * w * .92 + Math.max(0, a - 1) * w * .46)}px,0,${-n * 150 - Math.max(0, a - 1) * 34}px) rotateY(${-s * n * 56}deg)` });
  }
  function info() {
    const i = clamp(Math.round(aim), 0, top()), p = list[i]; if (i === shown || !p) return; if (shown >= 0) snd.tick(); shown = i; els.forEach((e, k) => e.tabIndex = k === i ? 0 : -1);
    $('#now').innerHTML = `<h3>${esc(p.pain || p.title)}</h3><p><b>${esc(p.title)}.</b> ${esc(p.text)}</p>${p.same ? `<p class="same">${T[L].same}: ${esc(p.same)}.</p>` : ''}<div class="acts">${btns(p, 1)}</div>`; $('#prev').disabled = i === 0; $('#next').disabled = i === top();
  }
  function tick() { raf = 0; pos += (aim - pos) * (still ? 1 : .14); if (Math.abs(aim - pos) < .002) pos = aim; place(); if (pos !== aim) kick() }
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick) }, go = i => { aim = clamp(i, 0, top()); info(); kick() };
  $('#prev').onclick = () => go(Math.round(aim) - 1); $('#next').onclick = () => go(Math.round(aim) + 1);
  el.addEventListener('keydown', e => { const s = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (s) { e.preventDefault(); go(Math.round(aim) + s) } });
  el.addEventListener('pointerdown', e => { if (!e.button) { down = { x: e.clientX, aim }; moved = 0 } });
  addEventListener('pointermove', e => { if (!down) return; const d = e.clientX - down.x; moved = Math.max(moved, Math.abs(d)); if (moved > 6) { aim = clamp(down.aim - d / 150, -.3, top() + .3); info(); kick() } });
  const up = () => { if (down) { down = null; go(Math.round(aim)) } }; addEventListener('pointerup', up); addEventListener('pointercancel', up);
  root.addEventListener('click', e => { const i = els.indexOf(e.target.closest('.box')); if (i < 0 || moved > 6) return; if (i === Math.round(aim)) openCase(list[i]); else go(i) });
  new ResizeObserver(place).observe(el);
  return { load(l) {
    const keepAt = sig === kind ? Math.round(aim) : Math.min(2, l.length - 1); sig = kind; list = l;
    root.innerHTML = l.map(p => `<button type="button" class="box${PHONE.includes(p.slug) ? ' ph' : ''}" style="--b:${p.look[1]};--k:${p.look[2]}" aria-label="${esc(p.title)}"><span class="side l"></span><span class="side r"></span><span class="front"><b>${esc(p.title)}</b>${picture(p)}</span></button>`).join('');
    els = [...root.children]; shown = -1; aim = pos = keepAt; info(); place();
  } };
})();
document.addEventListener('click', e => {
  const b = e.target.closest('[data-play],[data-open],[data-like]'); if (!b) return; const d = b.dataset, p = items.find(p => p.slug === (d.play || d.open || d.like)); if (!p) return;
  if (d.play) play(p); else if (d.open) openCase(p); else like(p);
});
function openCase(p) {
  if (!p || $('#case').open) return; const c = $('#case'); c.style.setProperty('--b', p.look[1]);
  c.dataset.slug = p.slug; $('#caseM').textContent = p.tech; $('#caseT').textContent = p.title; $('#caseW').textContent = p.why?.[0] || p.text;
  $('#caseF').innerHTML = (p.why?.[1] || []).map(t => `<li>${esc(t)}</li>`).join(''); $('#caseA').innerHTML = btns(p);
  $('#caseI').className = 'pic' + (PHONE.includes(p.slug) ? ' ph' : ''); $('#caseI').innerHTML = picture(p); c.showModal(); rest(); c.scrollTop = 0;
  history.replaceState(null, '', '#p=' + p.slug);
}
$('#case').addEventListener('close', () => { if (location.hash.startsWith('#p=')) history.replaceState(null, '', location.pathname + location.search) });
$('#caseL').onclick = () => clip(here('#p=' + $('#case').dataset.slug), x().linkOk);
function like(p) { const [b, o] = p.like || ['00', []]; picks[b] = new Set(o); bits = b; $('#about').value = x().asLike(p.title); $('#case').close(); setBits(b); $('#order').scrollIntoView() }
function play(p) {
  $('#playT').textContent = p.title; $('#playN').textContent = p.lite ? x().lite : ''; $('#playU').href = p.play;
  const f = document.createElement('iframe'), w = document.createElement('p'); f.src = p.play; f.title = p.title; f.allow = 'fullscreen; autoplay; gamepad'; w.textContent = x().wait; f.onload = () => w.remove();
  $('#frame').replaceChildren(w, f); $('#play').showModal(); rest(); snd.go();
}
$('#play').addEventListener('close', () => $('#frame').replaceChildren());
$$('dialog').forEach(d => d.addEventListener('close', () => rest()));
$$('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close());
$$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close() }));

// ---- фигура из цифр: на каждом экране своя
const fig = makeFigure($('#gl'), $$('[data-fig]'), $('#tags'), still); if (!fig.ok) document.body.classList.add('nogl');
const rest = () => fig.sleep?.(!!$('dialog[open]'));
const word = t => (t || '').replace(/[^\p{L}\p{N} !?.&’'№<>/-]/gu, '').trim().slice(0, 16);
function show() {
  if (scene === 'site') fig.go('=' + (said || T[L].ex).toLocaleUpperCase(L)); else if (scene === 'end') fig.go('=' + C.name);
  else if (S[scene]) fig.go(scene); else fig.go(bits, scene === 'order' ? [...picks[bits]].sort().map(i => ({ i, t: S[bits][L][2][i] })) : []);
}
fig.onscene = a => { scene = a.dataset.fig; show(); paint() };
fig.onhit = () => { if (scene === 'hero') { snd.bit(1); setBits({ '00': '01', '01': '10', '10': '11', '11': '00' }[bits]) } else { snd.go(); fig.turn() } };
document.addEventListener('click', e => { const b = e.target.closest('[data-need]'); if (b) { snd.go(); setBits(b.dataset.need); $('#order').scrollIntoView() } });
function sayWord(t) { said = t.toLocaleUpperCase(L); if (scene === 'site') show(); $('#site .fig').scrollIntoView({ block: 'nearest' }) }
$('#say').addEventListener('submit', e => { e.preventDefault(); const t = word($('#word').value); if (!t) return $('#word').focus(); snd.go(); brand = t; sayWord(t); drawBrief() });

// ---- цвет: у каждой услуги свой, посетитель может выбрать любой
const HUE = { '00': 215, '01': 170, '10': 68, '11': 16 };
function paint() {
  const h = +(hue ?? HUE[scene] ?? HUE[bits]), c = `hsl(${h} 95% 68%)`, k = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); document.documentElement.style.setProperty('--c', c); $('#hue').value = h;
  k.fillStyle = `hsl(${h}, 95%, 68%)`; k.fillRect(0, 0, 1, 1); fig.color([...k.getImageData(0, 0, 1, 1).data].slice(0, 3).map(v => v / 255));
}
$('#hue').addEventListener('input', e => { hue = e.target.value; keep.set('hue', hue); paint() });
function setBits(b) {
  bits = b; const s = S[b][L], pr = C.prices[S[b].id];
  [0, 1].forEach(i => { const e = $('#b' + i); e.setAttribute('aria-pressed', b[i] === '1'); e.setAttribute('aria-label', `${b[i]}: ${s[0]}`) });
  $('#sName').textContent = s[0] + (pr ? `, ${x().from} ${pr} €` : ''); $('#sText').textContent = s[1]; paint(); drawForm(); show();
}
[0, 1].forEach(i => $('#b' + i).onclick = () => { snd.bit(bits[i] === '0'); setBits([...bits].map((v, k) => k === i ? String(1 - v) : v).join('')) });

// ---- звук: молчит, пока посетитель не напишет sound
const snd = {
  on: false, ctx: null,
  play(f, d = .06, type = 'square', v = .035, to = f) {
    if (!this.on) return; const c = this.ctx ||= new AudioContext(); if (c.state === 'suspended') c.resume(); const o = c.createOscillator(), g = c.createGain(), t = c.currentTime;
    o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(c.destination); o.start(t); o.stop(t + d);
  },
  bit(b) { this.play(b ? 660 : 440) }, tick() { this.play(1200, .025, 'triangle', .05) }, go() { this.play(180, .35, 'sawtooth', .03, 900) },
};

// ---- командная строка
let hack = null, past = [], at = 0;
const ask = () => { hack.a = 5 + (Math.random() * 58 | 0); return x().ask(hack.n, hack.a.toString(2)) };
const CMD = ['help', 'ls', 'play ', 'open ', 'say ', 'idea', 'hack', 'matrix', 'sound', 'lang ', 'contact', 'clear'];
function run(c) {
  const [w, ...r] = c.split(/\s+/), arg = r.join(' '), go = id => { $(id).scrollIntoView(); return x().ok };
  if (hack) {
    if (c === 'exit') { hack = null; return x().ok }
    if (+c !== hack.a) { const a = hack.a; hack = null; return x().lose(a) }
    snd.bit(1); if (++hack.n > 4) { hack = null; fig.rain(); return x().win } return ask();
  }
  if (Object.hasOwn(S, c)) { setBits(c); return S[c][L][0] }
  switch (w) {
    case 'help': return x().help;
    case 'ls': return items.map(p => `${p.slug.padEnd(11)}${p.title}${p.play ? '  ▸' : ''}`).join('\n');
    case 'play': case 'open': {
      const p = arg && items.find(p => [p.title, p.slug, p.ru?.[0], p.en?.[0]].some(s => s?.toLowerCase().includes(arg)));
      if (!p) return x().noPlay; if (w === 'play' && p.play) { play(p); return x().ok } openCase(p); return w === 'open' ? x().ok : x().cant;
    }
    case 'lang': { const l = C.langs.find(l => l === arg || NAMES[l].toLowerCase() === arg); if (l) choose(l); return l ? x().ok : C.langs.map(l => `lang ${l}   ${NAMES[l]}`).join('\n') }
    case 'say': { const t = word(arg); if (!t) return x().noSay; sayWord(t); return x().said(here('#hi=' + encodeURIComponent(t))) }
    case 'idea': return go('#order');
    case 'contact': return go('#contact');
    case 'matrix': fig.rain(); return x().ok;
    case 'sound': snd.on = !snd.on; snd.go(); return snd.on ? x().sndOn : x().sndOff;
    case 'hack': hack = { n: 1 }; return x().hackHi + '\n' + ask();
    case 'clear': return '';
  }
  return x().unknown(c);
}
$('#cli').addEventListener('submit', e => { e.preventDefault(); const i = $('#cmd'), v = i.value.trim(), c = /^say /i.test(v) ? 'say ' + v.slice(4) : v.toLowerCase(); i.value = ''; if (!c) return; past.push(c); at = past.length; snd.tick(); $('#out').textContent = run(c) });
$('#cmd').addEventListener('keydown', e => {
  if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); at = Math.max(0, Math.min(past.length, at + (e.key === 'ArrowUp' ? -1 : 1))); e.target.value = past[at] || '' }
  if (e.key === 'Tab' && e.target.value && !e.shiftKey) { const m = CMD.find(c => c.startsWith(e.target.value) && c !== e.target.value); if (m) { e.preventDefault(); e.target.value = m } }
});
const bar = () => $('#nav').classList.toggle('on', scrollY > 40); addEventListener('scroll', bar, { passive: true }); bar();

// ---- заявка
const chip = (kind, name, val, label, on) => `<label><input type="${kind}" name="${name}" value="${val}" ${on ? 'checked' : ''}><span>${label}</span></label>`;
function drawForm() {
  $('#types').innerHTML = Object.keys(S).sort().map(k => chip('radio', 'type', k, esc(S[k][L][0]), k === bits)).join('');
  $('#opts').innerHTML = S[bits][L][2].map((o, i) => chip('checkbox', 'opt', i, esc(o), picks[bits].has(i))).join('');
  $('#when').innerHTML = WHEN[L].map((o, i) => chip('radio', 'when', i, esc(o), i === when)).join(''); drawBrief();
}
function brief() {
  const s = S[bits][L], t = x(), o = s[2].filter((_, i) => picks[bits].has(i)), a = $('#about').value.trim();
  return [...(brand ? [[T[L].kName, brand]] : []), [t.kType, s[0]], [t.kIn, o.length ? o.join(', ') : t.none], [t.kWhen, WHEN[L][when]], ...(a ? [[t.kAbout, a]] : [])];
}
const here = (h, own) => location.origin + location.pathname + (!own && /[?&]lang=/.test(location.search) ? '?lang=' + L : '') + h;
const ideaUrl = () => here(`#idea=${bits}.${[...picks[bits]].sort().join('-')}.${when}`, true);
const plain = () => x().hi + '\n\n' + [...brief(), [x().link, ideaUrl()]].map(r => r.join(': ')).join('\n');
function drawBrief() { $('#brief').innerHTML = `<p>${esc(x().hi)}</p>` + brief().map(([k, t]) => `<p><b>${esc(k)}:</b> ${esc(t)}</p>`).join('') }
$('#f').addEventListener('change', e => {
  const { name, value, checked } = e.target;
  if (name === 'type') { setBits(value); $(`#types [value="${value}"]`).focus({ preventScroll: true }) }
  if (name === 'opt') { picks[bits][checked ? 'add' : 'delete'](+value); snd.bit(checked); drawBrief(); show() }
  if (name === 'when') { when = +value; drawBrief() }
});
$('#about').addEventListener('input', drawBrief); $('#f').addEventListener('submit', e => e.preventDefault());
$('#copy').onclick = () => clip(plain(), x().copied); $('#share').onclick = () => clip(ideaUrl(), x().ideaOk);
$('#sendTg').innerHTML = C.people.filter(p => p.telegram).map(p => `<button type="button" class="btn" data-tg="${esc(p.telegram)}">@${esc(p.telegram)}</button>`).join('');
$$('[data-tg]').forEach(b => b.onclick = () => {
  navigator.clipboard?.writeText(plain()).then(() => toast(x().tgCopied), () => {});
  window.open(`https://t.me/${encodeURIComponent(b.dataset.tg)}?text=${encodeURIComponent(plain())}`, '_blank', 'noopener');
});

// ---- последние обновления с GitHub, кэш на полчаса
function drawLinks() {
  const a = (u, t, c = '') => `<a class="${c}" href="${esc(u)}" ${/^http/.test(u) ? 'target="_blank" rel="noopener"' : ''}>${t}</a>`;
  $('#links').innerHTML = C.people.map(p => a('https://t.me/' + p.telegram, '@' + esc(p.telegram), 'tg') + a('https://www.instagram.com/' + p.instagram, 'Instagram') + a('https://github.com/' + p.github, 'GitHub')).join('') + (C.email ? a('mailto:' + C.email, esc(C.email), 'mail') : '');
}

// ---- ссылки: #p=rock разбор, #idea=01.0-2.1 собранная идея
function route() {
  let k, t; try { [k, t] = decodeURIComponent(location.hash.slice(1)).split('=') } catch { return }
  if (!t) return; if (k === 'p') openCase(items.find(p => p.slug === t));
  if (k === 'hi' && word(t)) { sayWord(word(t)); $('#out').textContent = x().hey(word(t)) }
  if (k === 'idea') {
    const [b, o, w] = t.split('.'); if (!Object.hasOwn(S, b)) return;
    picks[b] = new Set((o || '').split('-').filter(n => /^[0-5]$/.test(n)).map(Number)); if (WHEN[L][w]) when = +w;
    setBits(b); requestAnimationFrame(() => $('#order').scrollIntoView());
  }
}
const choose = l => ensure(l).then(k => { keep.set('lang', k); setLang(k); history.replaceState(null, '', location.pathname + '?lang=' + k + location.hash) });
$('#lang').onchange = e => choose(e.target.value);
$$('[data-name]').forEach(e => e.textContent = C.name);
if (C.legal) { $('#legalBtn').hidden = false; $('#legalT').textContent = C.legal; $('#legalBtn').onclick = () => $('#legal').showModal() }
ensure(guess()).then(k => { setLang(k); route(); addEventListener('hashchange', route) });
}
