{
const C = window.CFG, HUBS = C.people.map(p => p.github).filter(Boolean), $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const keep = { get(k) { try { return localStorage.getItem('dk-' + k) } catch { return null } }, set(k, v) { try { localStorage.setItem('dk-' + k, v) } catch {} } };
let busy = false; // открыта игра: свои анимации стоят
const store = { get(k) { try { return sessionStorage.getItem(k) } catch { return null } }, set(k, v) { try { sessionStorage.setItem(k, v) } catch {} } };
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---- тексты. Русские строки разметки берутся из index.html
const EN = {
  skip: 'Skip to projects', nWork: 'Projects', nOrder: 'Build an idea', nContact: 'Contact',
  h1: 'Websites, bots, scrapers and games. Built by two.',
  lead: 'You talk directly to the people who write the code. See what we have made, then build your own idea: the figure made of digits rebuilds itself to match.',
  cta1: 'Build an idea', cta2: 'See projects', hint: 'Tap a digit: two digits, four services',
  work: 'Our projects', list: 'Full list', how: 'How an order works',
  p1: 'Idea', p1t: 'You build it here, or tell us on Telegram in your own words.',
  p2: 'Plan and price', p2t: 'We reply with what is included, what it costs and the delivery day.',
  p3: 'Working link', p3t: 'We show the project in progress, you try it and tell us what to fix.',
  p4: 'Handover', p4t: 'We launch it and hand you the code with instructions.',
  order: 'Build your idea', q1: 'What are we making?', q2: 'Add parts', q3: 'When do you need it?',
  q4: 'A few words about the task',
  sTg: 'Send on Telegram', sCopy: 'Copy text', sLink: 'Link to this idea', like: 'I want something like this', link: 'Copy link', feed: 'In progress now',
  fine: 'Your Telegram opens with the text ready. This site stores nothing and sends nothing by itself.',
  title: 'websites, bots, scrapers and games', contact: 'Write to us', tab: 'New tab ↗', close: 'Close',
};
const RU = { title: 'сайты, боты, парсеры и игры' }; $$('[data-t]').forEach(e => RU[e.dataset.t] = e.textContent);
const T = { ru: RU, en: EN };
const X = {
  ru: { wait: 'Игра загружается, это может занять до минуты…', play: 'Запустить', open: 'Открыть ↗', code: 'Код ↗', run: 'Скопировать запуск', lite: 'Это демо, функции с ИИ в нём выключены.', prev: 'Предыдущий проект', next: 'Следующий проект', runOk: 'Команда скопирована. Вставьте её в терминал, нужны Git и Node.js', wip: 'в разработке', kinds: ['Все', 'Игры', 'Приложения', 'Боты и автоматизация'], stat: (n, p, r, d) => [`проектов: ${n}`, `репозиториев: ${r}`, `последний push: ${p}, ${d}`], push: 'обновлён', soon: 'скоро', noSet: 'Контакт пока не указан: его вписывают в config.js', copied: 'Текст скопирован', noCopy: 'Не получилось скопировать. Выделите текст вручную.', tgCopied: 'Открываем Telegram. Текст также скопирован.', from: 'от',
    load: 'Загружаем список с GitHub…', dead: 'GitHub сейчас не отвечает, показываем сохранённый список',
    kType: 'Задача', kIn: 'Внутри', kWhen: 'Срок', kAbout: 'Описание', kBudget: 'Бюджет', hi: 'Здравствуйте! Собрана идея на сайте dvakoda.', sndOn: 'Звук: вкл', sndOff: 'Звук: выкл', win: 'Доступ открыт. Вы думаете в двоичной системе.', lose: a => `Неверно, было ${a}. Доступ закрыт. Ещё раз: hack`, ask: (n, b) => `[${n}/4] сколько будет ${b} в обычных цифрах?`, hackHi: 'Взлом: переведите 4 двоичных числа. Выход: exit', noPlay: 'Что запустить? Например: play rock', cant: 'Этот проект на сайте не запускается, открываю описание', linkOk: 'Ссылка скопирована', ideaOk: 'Ссылка скопирована. Ваше описание в неё не входит.', link: 'Ссылка', about: 'Подробнее', asLike: t => `Хочу что-то похожее на ${t}.`, ph: 'help или say Анна', hey: n => `Привет, ${n}!`, said: u => `Готово, смотрите на фигуру.\nСсылка с этим словом:\n${u}`, noSay: 'Какое слово собрать? Например: say Анна', none: 'обсудим',
    help: 'ls            все проекты\nplay rock     запустить проект\nopen radar    разбор проекта\nsay Анна      слово из цифр\nidea          собрать идею\ngit           кто что делает\nhack          мини-игра\nmatrix        дождь из цифр\nsound         звук\nlang          языки\n00 01 10 11   услуги\nclear         очистить', unknown: c => `Нет команды «${c}». Попробуйте help`, ok: 'Открываю…' },
  en: { wait: 'The game is loading, it can take up to a minute…', play: 'Launch', open: 'Open ↗', code: 'Code ↗', run: 'Copy run command', lite: 'This is a demo: AI features are off, the interface is in Russian.', prev: 'Previous project', next: 'Next project', runOk: 'Command copied. Paste it into a terminal, needs Git and Node.js', wip: 'in development', kinds: ['All', 'Games', 'Apps', 'Bots and automation'], stat: (n, p, r, d) => [`projects: ${n}`, `repositories: ${r}`, `last push: ${p}, ${d}`], push: 'updated', soon: 'coming soon', noSet: 'This contact is not set yet: add it in config.js', copied: 'Text copied', noCopy: 'Could not copy. Please select the text yourself.', tgCopied: 'Opening Telegram. The text is copied too.', from: 'from',
    load: 'Loading the list from GitHub…', dead: 'GitHub is not responding, showing a saved list',
    kType: 'Task', kIn: 'Includes', kWhen: 'Timing', kAbout: 'Details', kBudget: 'Budget', hi: 'Hello! I built an idea on the dvakoda website.', sndOn: 'Sound: on', sndOff: 'Sound: off', win: 'Access granted. You think in binary.', lose: a => `Wrong, it was ${a}. Access denied. Again: hack`, ask: (n, b) => `[${n}/4] what is ${b} in ordinary digits?`, hackHi: 'Hack: convert 4 binary numbers. To leave: exit', noPlay: 'Launch what? For example: play rock', cant: 'This project does not run here, opening its page', linkOk: 'Link copied', ideaOk: 'Link copied. Your description is not part of it.', link: 'Link', about: 'Details', asLike: t => `I want something like ${t}.`, ph: 'help or say Anna', hey: n => `Hello, ${n}!`, said: u => `Done, look at the figure.\nLink with this word:\n${u}`, noSay: 'Which word? For example: say Anna', none: 'to discuss',
    help: 'ls            all projects\nplay rock     launch a project\nopen radar    about a project\nsay Anna      a word made of digits\nidea          build an idea\ngit           who is doing what\nhack          mini game\nmatrix        digital rain\nsound         sound\nlang          languages\n00 01 10 11   services\nclear         clear', unknown: c => `No command "${c}". Try help`, ok: 'Opening…' },
};
const S = {
  '00': { id: 'site', ru: ['Сайт', 'Визитка, лендинг или магазин, который одинаково удобен на телефоне и компьютере.', ['Дизайн с нуля', 'Форма заявки', 'Каталог', 'Несколько языков', 'Оплата', 'Админка']],
    en: ['Website', 'A business card, landing page or shop that works equally well on phone and desktop.', ['Design from scratch', 'Contact form', 'Catalogue', 'Several languages', 'Payments', 'Admin panel']],
    code: `const site = await build({\n  pages: ['home', 'price', 'contact'],\n  mobile: true,\n});\nsite.launch();` },
  '01': { id: 'bot', ru: ['Telegram-бот', 'Принимает заказы, отвечает клиентам и напоминает о записи, пока вы заняты.', ['Приём заказов', 'Запись на время', 'Ответы с ИИ', 'Рассылка', 'Оплата', 'Связь с таблицей']],
    en: ['Telegram bot', 'Takes orders, answers customers and sends reminders while you are busy.', ['Order taking', 'Booking', 'AI answers', 'Broadcasts', 'Payments', 'Spreadsheet sync']],
    code: `@bot.message(Command("order"))\nasync def order(msg):\n    await save(msg)\n    await msg.answer("OK")\n    await notify(owner, msg)` },
  '10': { id: 'parser', ru: ['Парсер и автоматизация', 'Собирает открытые данные с сайтов и делает за вас то, что повторяется каждый день.', ['Сбор цен', 'Слежение за новым', 'Выгрузка в Excel', 'Уведомления в Telegram', 'Работа по расписанию', 'Отчёты']],
    en: ['Scraping and automation', 'Collects open data from websites and handles whatever you repeat every day.', ['Price collection', 'Change tracking', 'Excel export', 'Telegram alerts', 'Scheduled runs', 'Reports']],
    code: `for page in site.pages():\n    for item in page.items():\n        if item.is_new:\n            table.add(item)\n            telegram.send(item)` },
  '11': { id: 'game', ru: ['Игра в браузере', '2D или 3D. Открывается по ссылке без установки, подходит и для рекламы бренда.', ['2D', '3D', 'Телефон', 'Таблица рекордов', 'Игра вдвоём', 'Брендинг']],
    en: ['Browser game', '2D or 3D. Opens from a link with no install, and works for brand campaigns too.', ['2D', '3D', 'Mobile', 'Leaderboard', 'Two players', 'Branding']],
    code: `function frame(dt) {\n  wave.move(dt);\n  player.ride(wave);\n  renderer.render(scene, camera);\n  requestAnimationFrame(frame);\n}` },
};
const WHEN = { ru: ['Срочно', 'В этом месяце', 'Не горит'], en: ['Urgent', 'This month', 'No rush'] };

let L = 'ru', bits = '01', when = 1, repos = null, ghState = 'load';
// языки: ru и en встроены, остальные приходят отдельным файлом lang/xx.js, когда их выбрали
const NAMES = { ru: 'Русский', en: 'English', de: 'Deutsch', uk: 'Українська', es: 'Español', fr: 'Français', pl: 'Polski', tr: 'Türkçe' };
window.addLang = (l, d) => {
  T[l] = { ...EN, ...d.t }; X[l] = { ...X.en, ...d.x }; WHEN[l] = d.when; for (const k in S) S[k][l] = d.s[k];
  C.projects.forEach(p => { const v = d.p[p.slug]; if (v) { p[l] = [v[0] || p.en[0], v[1]]; p.why[l] = [v[2], v.slice(3)] } });
};
const ensure = l => T[l] ? Promise.resolve(l) : new Promise(ok => {
  const s = document.createElement('script'); s.src = `lang/${l}.js?v=2`; s.onload = () => ok(T[l] ? l : 'en'); s.onerror = () => ok('en'); document.head.append(s);
});
function guess() {
  const q = new URLSearchParams(location.search).get('lang'), k = keep.get('lang');
  if (Object.hasOwn(NAMES, q || '')) return q; if (C.langs.includes(k)) return k;
  for (const n of navigator.languages || []) { const l = n.slice(0, 2).toLowerCase(); if (C.langs.includes(l)) return l; if (l === 'be' || l === 'kk') return 'ru' }
  return 'en';
}
const picks = { '00': new Set(), '01': new Set(), '10': new Set(), '11': new Set() };
const x = () => X[L];

function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 3200) }

// ---- звук: выключен, пока человек сам не включит
const snd = {
  on: keep.get('snd') === '1', ctx: null,
  play(f, d = .06, type = 'square', v = .035, to = f) {
    if (!this.on) return; const c = this.ctx ||= new AudioContext(); if (c.state === 'suspended') c.resume();
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime; o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(c.destination); o.start(t); o.stop(t + d);
  },
  bit(b) { this.play(b ? 660 : 440) }, tick() { this.play(1200, .025, 'triangle', .05) }, go() { this.play(180, .35, 'sawtooth', .03, 900) },
  label() { $('#snd').textContent = this.on ? x().sndOn : x().sndOff; $('#snd').setAttribute('aria-pressed', this.on) },
  toggle() { this.on = !this.on; keep.set('snd', this.on ? '1' : '0'); this.label(); this.go() },
};
$('#snd').onclick = () => snd.toggle();
const accent = () => getComputedStyle(document.body).getPropertyValue('--c').trim();

// ---- общий слой: цифры слетаются в заголовок, дождь по команде matrix
const fx = (() => {
  const cv = $('#fx'), g = cv.getContext('2d'); let jobs = [], raf = 0;
  function size() { cv.width = innerWidth; cv.height = innerHeight }
  function frame(t) {
    g.clearRect(0, 0, cv.width, cv.height); g.font = '14px Mono, Consolas, monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
    jobs = jobs.filter(j => j(t)); g.globalAlpha = 1;
    if (jobs.length) raf = requestAnimationFrame(frame); else { raf = 0; cv.style.display = 'none' }
  }
  const add = j => { if (still || busy) return; jobs.push(j); if (!raf) { size(); cv.style.display = 'block'; raf = requestAnimationFrame(frame) } };
  return {
    fly(el) {
      const node = el.firstChild; if (still || !node || node.nodeType !== 3) return;
      const r0 = el.getBoundingClientRect(), hero = $('#cloud').getBoundingClientRect(), from = hero.bottom > -innerHeight * .4, pts = [], rg = document.createRange();
      for (let i = 0; i < node.length; i++) {
        if (node.data[i] === ' ') continue; rg.setStart(node, i); rg.setEnd(node, i + 1); const r = rg.getBoundingClientRect();
        for (let k = 0; k < 7; k++) pts.push({ x: r.left - r0.left + Math.random() * r.width, y: r.top - r0.top + (.15 + Math.random() * .7) * r.height, sx: from ? hero.left + hero.width * Math.random() : innerWidth * Math.random(), sy: from ? Math.max(-40, hero.top + hero.height * Math.random()) : -30 - Math.random() * 160, d: Math.random() * .35, b: Math.random() < .5 ? '0' : '1' });
      }
      const col = accent(); let t0 = 0;
      add(t => {
        t0 ||= t; const p = (t - t0) / 950, r = el.getBoundingClientRect(); g.fillStyle = col;
        for (const q of pts) { const k = Math.max(0, Math.min(1, (p - q.d) / .65)), e = 1 - (1 - k) ** 3; if (!k) continue; g.globalAlpha = k < 1 ? .9 : Math.max(0, .9 - (p - q.d - .65) * 6); g.fillText(q.b, q.sx + (r.left + q.x - q.sx) * e, q.sy + (r.top + q.y - q.sy) * e + Math.sin(k * 3.14) * 40) }
        return p < 1.15;
      });
    },
    rain(ms = 6000) {
      const n = Math.ceil(innerWidth / 20), drops = Array.from({ length: n }, () => ({ y: -Math.random() * innerHeight, v: 5 + Math.random() * 9 })), col = accent(); let t0 = 0, last = 0;
      add(t => {
        t0 ||= t; const dt = last ? Math.min(20, (t - last) / 16.7) : 1, life = t - t0; last = t; const fade = Math.min(1, (ms - life) / 900, life / 300); g.globalAlpha = Math.max(0, fade * .78); g.fillStyle = '#08090b'; g.fillRect(0, 0, cv.width, cv.height);
        drops.forEach((d, i) => { d.y += d.v * dt; if (d.y > innerHeight + 280) d.y = -40; for (let k = 0; k < 14; k++) { g.globalAlpha = Math.max(0, fade * (1 - k / 14)); g.fillStyle = k ? col : '#fff'; g.fillText((i * 7 + k + (d.y / 20 | 0)) % 3 ? '1' : '0', i * 20 + 10, d.y - k * 20) } });
        return life < ms;
      });
    },
  };
})();

// ---- фигуры из нулей и единиц: силуэт рисуется на холсте 200x200, пиксели становятся точками в 3D
const rnd = Math.random;
const poly = (c, p) => { c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.fill() };
const SHAPE = {
  '00': (c, cut) => { c.fillRect(8, 30, 184, 140); cut(); [22, 36, 50].forEach(a => c.fillRect(a, 40, 8, 8)); c.fillRect(8, 56, 184, 5); c.fillRect(24, 76, 78, 48); [76, 94, 112].forEach(b => c.fillRect(118, b, 56, 9)); c.fillRect(24, 140, 150, 12) },
  '01': (c, cut) => { poly(c, [6, 96, 194, 18, 158, 178, 100, 136, 72, 166, 64, 116]); cut(); poly(c, [66, 116, 166, 46, 84, 126, 76, 152]) },
  '11': (c, cut) => { c.beginPath(); c.roundRect(14, 48, 172, 84, 42); c.fill(); poly(c, [16, 90, 74, 124, 48, 168, 24, 172, 8, 150]); poly(c, [184, 90, 126, 124, 152, 168, 176, 172, 192, 150]); cut(); c.fillRect(38, 80, 38, 12); c.fillRect(51, 67, 12, 38); [[142, 70], [158, 86], [126, 86], [142, 102]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 7, 0, 7); c.fill() }) },
};
// слово: только буквы и цифры, до 10 знаков
const word = t => (t || '').replace(/[^\p{L}\p{N} !?.-]/gu, '').trim().slice(0, 10);
const NP = innerWidth < 820 ? 900 : 1800, memo = {};
function points(k) {
  if (memo[k]) return memo[k]; const out = memo[k] = new Float32Array(NP * 3);
  if (k === '10') { // база данных: три диска
    for (let i = 0; i < NP; i++) { const a = rnd() * 6.283, cap = rnd() < .45, r = cap ? Math.sqrt(rnd()) * .74 : .74; out.set([Math.cos(a) * r, -.62 + i % 3 * .46 + (cap ? 0 : rnd() * .32), Math.sin(a) * r], i * 3) }
    return out;
  }
  const o = document.createElement('canvas'); o.width = o.height = 200; const c = o.getContext('2d', { willReadFrequently: true });
  if (k[0] === '=') { c.font = 'bold 100px system-ui, sans-serif'; const z = Math.min(100, 19400 / c.measureText(k.slice(1)).width); c.font = `bold ${z}px system-ui, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(k.slice(1), 100, 100) }
  else SHAPE[k](c, () => c.globalCompositeOperation = 'destination-out');
  const d = c.getImageData(0, 0, 200, 200).data, on = (a, b) => a >= 0 && b >= 0 && a < 200 && b < 200 && d[(b * 200 + a) * 4 + 3] > 120, fill = [], edge = [];
  for (let b = 0; b < 200; b++) for (let a = 0; a < 200; a++) if (on(a, b)) (on(a - 2, b) && on(a + 2, b) && on(a, b - 2) && on(a, b + 2) ? fill : edge).push(a, b);
  for (let i = 0; i < NP; i++) { const e = i % 2, s = e ? edge : fill, q = (rnd() * s.length / 2 | 0) * 2; out.set([(s[q] + rnd() - 100) / 100, (s[q + 1] + rnd() - 100) / 100, e ? rnd() * .3 - .15 : rnd() < .5 ? -.15 : .15], i * 3) }
  return out;
}
// части идеи: шесть простых тел, по одному на вариант
const PART = [
  () => { const v = [rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1]; v[rnd() * 3 | 0] = rnd() < .5 ? -1 : 1; return v.map(n => n * .8) },
  () => { const a = rnd() * 6.283, z = rnd() * 2 - 1, r = Math.sqrt(1 - z * z); return [Math.cos(a) * r, z, Math.sin(a) * r] },
  () => { const a = rnd() * 6.283, b = rnd() * 6.283, r = .8 + .3 * Math.cos(b); return [Math.cos(a) * r, Math.sin(a) * r, .3 * Math.sin(b)] },
  () => { const h = Math.sqrt(rnd()), a = rnd() * 6.283; return [Math.cos(a) * h, h * 1.8 - 1, Math.sin(a) * h] },
  () => { const t = rnd() * 2 - 1, w = rnd() * .5 - .25, z = rnd() * .5 - .25; return rnd() < .5 ? [t, w, z] : [w, t, z] },
  () => { const t = rnd() * 2 - 1, s = rnd() < .5 ? 0 : 3.14; return [Math.cos(t * 5 + s) * .7, t, Math.sin(t * 5 + s) * .7] },
];
const clouds = [];
function makeCloud(cv, N) {
  const g = cv.getContext('2d'), pos = Float32Array.from({ length: N * 3 }, () => (rnd() - .5) * 5), sp = Float32Array.from({ length: N }, () => .035 + rnd() * .07);
  let to, key, tags = [], w = 0, h = 0, dpr = 1, glyph = [], mx = 0, my = 0, rx = 0, ry = 0, px = -999, py = -999, seen = false, raf = 0, n = N, cost = 0, count = 0, last = 0;
  function sprites() {
    const col = accent();
    glyph = ['0', '1'].flatMap(t => [col, '#ffffff'].map(f => { const s = document.createElement('canvas'); s.width = s.height = 32; const q = s.getContext('2d'); q.fillStyle = f; q.font = '27px Mono, Consolas, monospace'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(t, 16, 17); return s }));
  }
  function size() { dpr = Math.min(devicePixelRatio || 1, 1.5); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; if (still) frame(0) }
  function frame(t) {
    raf = 0; if (!to || !w) return; const t0 = performance.now(), dt = Math.min(40, Math.max(.5, (t - last) / 16.7)), ease = 1 - .94 ** dt; last = t;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
    const txt = key[0] === '=', tilt = key === '10' ? .42 : txt ? 0 : .1;
    if (still) { ry = .35; rx = tilt } else { ry += (Math.sin(t / 2600) * (txt ? .2 : tags.length ? .3 : .45) + mx * .7 - ry) * ease; rx += (tilt + my * .4 - rx) * ease }
    const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx), S = txt ? w * .41 : Math.min(w * .42, h * .46), out = api.spread, far = 1 + out * 2.2, big = (w < 500 ? 9 : 12) * (txt ? .75 : 1);
    const proj = (a0, b0, c0) => { const a = a0 * cy + c0 * sy, z0 = c0 * cy - a0 * sy, z = z0 * cx - b0 * sx, f = 3 / Math.max(.6, 3 - z); return [w / 2 + a * S * f * far, h / 2 + (b0 * cx + z0 * sx) * S * f * far, z, f] };
    if (out < .98) for (let i = 0, j = 0; i < n; i++, j += 3) {
      if (still) for (let k = 0; k < 3; k++) pos[j + k] = to[j + k]; else { const v = Math.min(1, 1 - (1 - sp[i]) ** dt); pos[j] += (to[j] - pos[j]) * v; pos[j + 1] += (to[j + 1] - pos[j + 1]) * v; pos[j + 2] += (to[j + 2] - pos[j + 2]) * v }
      const a = pos[j] * cy + pos[j + 2] * sy, z0 = pos[j + 2] * cy - pos[j] * sy, b = pos[j + 1] * cx + z0 * sx, z = z0 * cx - pos[j + 1] * sx, f = 3 / Math.max(.6, 3 - z);
      let X = w / 2 + a * S * f * far, Y = h / 2 + b * S * f * far;
      const dx = X - px, dy = Y - py, q = dx * dx + dy * dy;
      if (q < 6400) { const r = Math.sqrt(q), m = (80 - r) / 80 * 34 / (r + 1); X += dx * m; Y += dy * m }
      const s = big * f;
      g.globalAlpha = Math.max(.12, Math.min(1, .5 + z * .75)) * (1 - out);
      g.drawImage(glyph[((i + (still ? 0 : t / 900 + i * .37 | 0)) & 1) * 2 + (i % 9 === 0 ? 1 : 0)], X - s / 2, Y - s / 2, s, s);
    }
    if (tags.length) {
      g.globalAlpha = 1; g.font = '13px Mono, Consolas, monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#eceef1';
      for (const m of tags) { const [X, Y] = proj(m.x, m.y, 0), half = g.measureText(m.t).width / 2 + 6; g.fillText(m.t, Math.max(half, Math.min(w - half, X)), Math.min(h - 10, Y + S * .24)) }
    }
    // слабое устройство: рисуем меньше цифр
    if (!still) { cost += performance.now() - t0; if (++count === 40) { if (cost / 40 > 7 && n > 500) n = Math.max(500, n * .75 | 0); api.ms = +(cost / 40).toFixed(2); api.n = n; cost = count = 0 } kick() }
  }
  const kick = () => { if (!raf && seen && !busy && !still) raf = requestAnimationFrame(frame) };
  new ResizeObserver(size).observe(cv);
  new IntersectionObserver(e => { seen = e.at(-1).isIntersecting; kick() }).observe(cv);
  document.fonts?.load('27px Mono').then(() => { if (key) sprites(); if (still) frame(0) }).catch(() => {});
  addEventListener('pointermove', e => { if (!seen) return; const r = cv.getBoundingClientRect(); mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; px = e.clientX - r.left; py = e.clientY - r.top }, { passive: true });
  cv.addEventListener('click', () => { snd.go(); if (!still) for (let i = 0; i < pos.length; i++) pos[i] += (rnd() - .5) * 2.4 });
  const api = {
    spread: 0, ms: 0, n: N, kick,
    go(k, parts = []) { // parts: [{ i, t }] номер тела и подпись
      const L = parts.length, id = k + parts.map(p => p.i); if (api.id === id + L) { tags.forEach((m, i) => m.t = parts[i].t); if (still) frame(0); return }
      const recolor = key !== k; api.id = id + L; key = k; const base = points(k), per = L ? Math.min(110, N * .5 / L | 0) : 0, M = N - per * L, z = L ? .56 : 1;
      to = new Float32Array(N * 3); for (let j = 0; j < M * 3; j++) to[j] = base[j % base.length] * z;
      tags = parts.map((p, q) => ({ t: p.t, x: Math.cos(q / L * 6.283 - 1.571) * .98, y: Math.sin(q / L * 6.283 - 1.571) * .8 - .06 }));
      // точки частей перемешаны по индексу, чтобы на слабом устройстве не пропала целая часть
      for (let i = M; i < N; i++) { const q = (i - M) % L, m = tags[q], wire = (i - M) % 7 === 0, r = .5 + rnd() * .28, v = wire ? [m.x * r, m.y * r, 0] : PART[parts[q].i % 6]().map((c, d) => c * .155 + [m.x, m.y, 0][d]); to.set(v, i * 3) }
      if (L) { const idx = Array.from({ length: N }, (_, i) => i); for (let i = N - 1; i > 0; i--) { const r = rnd() * (i + 1) | 0; [idx[i], idx[r]] = [idx[r], idx[i]] } const c = to.slice(); idx.forEach((a, i) => to.set(c.subarray(a * 3, a * 3 + 3), i * 3)) }
      if (recolor || !glyph.length) sprites(); if (still) frame(0); else kick();
    },
  };
  cv.cloud = api; clouds.push(api); return api;
}
const cloud = makeCloud($('#cloud'), NP), lab = makeCloud($('#lab'), innerWidth < 820 ? 800 : 1300);
addEventListener('scroll', () => { cloud.spread = Math.max(0, Math.min(1, scrollY / ($('.hero').offsetHeight * .75) - .12)) }, { passive: true });
const rest = on => { busy = on; if (!on) clouds.forEach(c => c.kick()) };

// ---- заголовки собираются из летящих цифр и «расшифровываются»
function decode(e, fly) {
  if (still) return; if (fly) fx.fly(e); const end = e.textContent, t0 = performance.now(); clearInterval(e._d); e.setAttribute('aria-label', end);
  e._d = setInterval(() => {
    const k = (performance.now() - t0) / (fly ? 1100 : 700) * end.length;
    if (k >= end.length) { e.textContent = end; return clearInterval(e._d) }
    e.textContent = [...end].map((c, i) => i < k || c === ' ' ? c : rnd() < .5 ? '0' : '1').join('');
  }, 40);
}
const eye = new IntersectionObserver(l => l.forEach(n => { if (n.isIntersecting) { eye.unobserve(n.target); decode(n.target, n.target.tagName === 'H2') } }), { threshold: .6 });

// ---- две цифры
let typing;
function type(text) {
  clearInterval(typing); const e = $('#code');
  if (still) { e.textContent = text; return }
  let i = 0; e.textContent = '';
  typing = setInterval(() => { i += 2; e.textContent = text.slice(0, i); if (i >= text.length) clearInterval(typing) }, 24);
}
function setBits(b, retype = true) {
  bits = b; document.body.dataset.s = b; const s = S[b];
  [0, 1].forEach(i => { const e = $('#b' + i); e.setAttribute('aria-pressed', b[i] === '1'); e.setAttribute('aria-label', `${b[i]}: ${s[L][0]}`) });
  $('#sName').textContent = s[L][0] + (C.prices[s.id] ? `, ${x().from} ${C.prices[s.id]} €` : '');
  $('#sText').textContent = s[L][1];
  cloud.go(b);
  if (retype) type(s.code);
  drawForm();
}
[0, 1].forEach(i => $('#b' + i).onclick = () => { snd.bit(bits[i] === '0'); setBits([...bits].map((v, k) => k === i ? String(1 - v) : v).join('')) });

// ---- заявка
const chip = (kind, name, val, label, on) => `<label><input type="${kind}" name="${name}" value="${val}" ${on ? 'checked' : ''}><span>${esc(label)}</span></label>`;
function drawForm() {
  $('#types').innerHTML = ['00', '01', '10', '11'].map(k => chip('radio', 'type', k, S[k][L][0], k === bits)).join('');
  $('#opts').innerHTML = S[bits][L][2].map((o, i) => chip('checkbox', 'opt', i, o, picks[bits].has(i))).join('');
  $('#when').innerHTML = WHEN[L].map((o, i) => chip('radio', 'when', i, o, i === when)).join('');
  drawBrief();
}
function brief() {
  const s = S[bits][L], t = x(), r = [[t.kType, s[0]]], o = s[2].filter((_, i) => picks[bits].has(i));
  r.push([t.kIn, o.length ? o.join(', ') : t.none], [t.kWhen, WHEN[L][when]]);
  if ($('#about').value.trim()) r.push([t.kAbout, $('#about').value.trim()]);
  return r;
}
const here = (h, own) => location.origin + location.pathname + (!own && /[?&]lang=/.test(location.search) ? '?lang=' + L : '') + h;
const ideaUrl = () => here(`#idea=${bits}.${[...picks[bits]].sort().join('-')}.${when}`, true); // без языка: каждый откроет идею на своём
const plain = () => x().hi + '\n\n' + [...brief(), [x().link, ideaUrl()]].map(r => r.join(': ')).join('\n');
const clip = async (t, ok) => { try { await navigator.clipboard.writeText(t); toast(ok) } catch { toast(x().noCopy) } };
$('#share').onclick = () => clip(ideaUrl(), x().ideaOk);
function drawBrief() { lab.go(bits, [...picks[bits]].sort().map(i => ({ i, t: S[bits][L][2][i] }))); $('#brief').innerHTML = esc(x().hi) + '\n\n' + brief().map(([k, v]) => `<b>${esc(k)}:</b> ${esc(v)}`).join('\n') }
$('#f').addEventListener('change', e => {
  const { name, value, checked } = e.target; if (name) snd.bit(checked);
  if (name === 'type') { setBits(value); $(`#types [value="${value}"]`).focus({ preventScroll: true }) }
  if (name === 'opt') { picks[bits][checked ? 'add' : 'delete'](+value); drawBrief() }
  if (name === 'when') { when = +value; drawBrief() }
});
$('#f').addEventListener('input', drawBrief);
$('#f').addEventListener('submit', e => e.preventDefault());
async function copy() { try { await navigator.clipboard.writeText(plain()); return true } catch { return false } }
$('#copy').onclick = async () => toast(await copy() ? x().copied : x().noCopy);
$('#sendTg').innerHTML = C.people.filter(p => p.telegram).map((p, i) => `<button type="button" class="btn ${i ? '' : 'solid'}" data-tg="${esc(p.telegram)}"></button>`).join('');
$$('[data-tg]').forEach(b => b.onclick = () => {
  copy().then(ok => ok && toast(x().tgCopied));
  window.open(`https://t.me/${encodeURIComponent(b.dataset.tg)}?text=${encodeURIComponent(plain())}`, '_blank', 'noopener');
});
// ---- проекты и GitHub
const KINDS = ['all', 'game', 'app', 'auto'];
let kind = 'all';
const day = d => new Date(d).toLocaleDateString(L === 'en' ? 'en-GB' : L);
function runCmd(p) {
  const c = `git clone https://github.com/${p.repo}.git && cd ${p.repo.split('/')[1]} && ${p.run}`;
  return /Win/i.test(navigator.userAgent) ? `cmd /c "${c}"` : c;
}
const TINT = { game: '#ff7a4d', app: '#5aa9ff', auto: '#d4f53c' };
const meta = p => [p.tech, '@' + p.by, p.wip ? x().wip : p.r && day(p.r.pushed_at)].filter(Boolean).join(' / ');
const acts = (p, i, full) => `<div class="acts">${full ? '' : `<button type="button" data-open="${i}">${x().about}</button>`}${p.play ? `<button type="button" data-play="${i}">${x().play}</button>` : ''}${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">${x().open}</a>` : ''}${p.code ? `<a href="${esc(p.code)}" target="_blank" rel="noopener">${x().code}</a>` : ''}${full && p.run ? `<button type="button" data-run="${i}">${x().run}</button>` : ''}</div>`;
function wire(root, list) {
  root.querySelectorAll('[data-open]').forEach(b => b.onclick = () => openCase(list[b.dataset.open], b.querySelector('img')));
  root.querySelectorAll('[data-play]').forEach(b => b.onclick = () => play(list[b.dataset.play]));
  root.querySelectorAll('[data-run]').forEach(b => b.onclick = async () => { try { await navigator.clipboard.writeText(runCmd(list[b.dataset.run])); toast(x().runOk) } catch { toast(x().noCopy) } });
}

// обложка для новых репозиториев, у которых картинки ещё нет: </> из нулей и единиц
let blank;
function art(col) {
  if (blank) return blank; const m = document.createElement('canvas'); m.width = 80; m.height = 50; const c = m.getContext('2d'); c.lineWidth = 5;
  [[30, 12, 15, 25, 30, 38], [50, 12, 65, 25, 50, 38], [44, 9, 40, 25, 36, 41]].forEach(p => { c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[2], p[3]); c.lineTo(p[4], p[5]); c.stroke() });
  const d = c.getImageData(0, 0, 80, 50).data, o = document.createElement('canvas'); o.width = 640; o.height = 400; const g = o.getContext('2d');
  g.fillStyle = '#0b0d10'; g.fillRect(0, 0, 640, 400); g.font = 'bold 11px Consolas, monospace';
  for (let y = 0; y < 50; y += 1.25) for (let q = 0; q < 80; q++) { g.fillStyle = d[((y | 0) * 80 + q) * 4 + 3] > 110 ? col : '#252a31'; g.fillText((q * 7 + y * 13 | 0) % 3 ? '1' : '0', q * 8, y * 8 + 10) }
  return blank = o.toDataURL('image/webp', .8);
}

// ---- полка с коробками
const shelf = (() => {
  const el = $('#shelf'), root = $('#boxes'); let list = [], els = [], pos = 0, aim = 0, raf = 0, shown = -1, was = 0, moving = false, sig = '', down = null, moved = 0;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), top = () => list.length - 1;
  function place() {
    const w = root.firstChild?.offsetWidth || 248;
    els.forEach((e, i) => {
      const d = i - pos, a = Math.abs(d), s = Math.sign(d), near = Math.min(a, 1);
      e.style.visibility = a > 9 ? 'hidden' : 'visible'; if (a > 9) return;
      const im = e.querySelector('img'); if (!im.src) im.src = im.dataset.src;
      e.style.transform = `translate3d(${s * (near * w * .86 + Math.max(0, a - 1) * w * .4)}px,0,${-near * 130 - Math.max(0, a - 1) * 26}px) rotateY(${-s * near * 58}deg)`;
      e.style.opacity = clamp(9 - a, 0, 1);
    });
  }
  function info() {
    const i = clamp(Math.round(aim), 0, top()); if (i === shown || !list[i]) return; if (shown >= 0) snd.tick(); shown = i; const p = list[i];
    el.style.setProperty('--k', TINT[p.kind]);
    els.forEach((e, k) => e.tabIndex = k === i ? 0 : -1);
    $('#now').innerHTML = `<h3>${esc(p.title)}</h3><p>${esc(p.text)}</p><p class="meta">${esc(meta(p))}</p>${acts(p, i)}`; wire($('#now'), list);
    $('#prev').disabled = i === 0; $('#next').disabled = i === top();
  }
  function tick(t) { raf = 0; const dt = Math.min(20, Math.max(.5, (t - was) / 16.7)); was = t; pos += (aim - pos) * (still ? 1 : 1 - .86 ** dt); if (Math.abs(aim - pos) < .002) pos = aim; place(); moving = pos !== aim; if (moving) kick() }
  const kick = () => { if (!raf) { if (!moving) was = performance.now(); moving = true; raf = requestAnimationFrame(tick) } };
  const go = i => { aim = clamp(i, 0, top()); info(); kick() };
  $('#prev').onclick = () => go(Math.round(aim) - 1); $('#next').onclick = () => go(Math.round(aim) + 1);
  el.addEventListener('keydown', e => { const s = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (s) { e.preventDefault(); go(Math.round(aim) + s) } });
  el.addEventListener('pointerdown', e => { if (e.button) return; down = { x: e.clientX, aim }; moved = 0 });
  addEventListener('pointermove', e => { if (!down) return; const d = e.clientX - down.x; moved = Math.max(moved, Math.abs(d)); if (moved > 6) { el.classList.add('drag'); aim = clamp(down.aim - d / 120, -.3, top() + .3); info(); kick() } });
  const up = () => { if (!down) return; down = null; el.classList.remove('drag'); go(Math.round(aim)) };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
  root.addEventListener('click', e => {
    const b = e.target.closest('.box'); if (!b || moved > 6) return; const i = els.indexOf(b), p = list[i];
    if (i !== Math.round(aim)) return go(i);
    openCase(p, b.querySelector('img'));
  });
  new ResizeObserver(place).observe(el);
  return { load(l) {
    const s = L + l.map(p => p.id + p.title).join(); list = l; if (s === sig) { shown = -1; return info() }
    const keep = sig.slice(0, 2) !== L || sig === '' ? Math.round(aim) : -1; sig = s;
    root.innerHTML = l.map(p => `<button type="button" class="box" style="--k:${TINT[p.kind]}" aria-label="${esc(p.title)}"><span class="side l"><span>${esc(p.title)}</span><span>${p.id}</span></span><span class="side r"><span>${esc(p.title)}</span><span>${p.id}</span></span><span class="front"><img data-src="${esc(p.pic)}" alt="" draggable="false"><b>${esc(p.title)}</b><small>${esc(p.tech)}</small><em><span>@${esc(p.by)}</span><span>${p.id}</span></em></span></button>`).join('');
    els = [...root.children]; shown = -1; aim = pos = clamp(keep > 0 ? keep : 4, 0, top()); info(); place();
  } };
})();

let items = [];
const ago = d => { const m = (new Date(d) - Date.now()) / 6e4, f = new Intl.RelativeTimeFormat(L, { numeric: 'auto' }); return m > -60 ? f.format(Math.round(m), 'minute') : m > -1440 ? f.format(Math.round(m / 60), 'hour') : f.format(Math.round(m / 1440), 'day') };
const latest = u => (repos || []).filter(r => r.full_name.startsWith(u + '/')).slice(0, 4);
function drawFeed() {
  $('#feed').hidden = !repos?.length;
  $('#log').innerHTML = C.people.map(p => `<div><h3>@${esc(p.telegram)}</h3>${latest(p.github).map(r => `<a href="${esc(r.html_url)}/commits" target="_blank" rel="noopener"><span>${esc(r.name)}</span><time datetime="${esc(r.pushed_at)}">${esc(ago(r.pushed_at))}</time></a>`).join('')}</div>`).join('');
}
function drawWork() {
  const live = Object.fromEntries((repos || []).map(r => [r.full_name, r])), known = new Set(C.projects.map(p => p.repo));
  // пока GitHub не ответил, витрина стоит целиком; после ответа удалённые и скрытые репозитории уходят
  const nick = o => C.people.find(p => p.github === o)?.telegram || o, me = C.people.find(p => p.github !== 'nicksttar').telegram;
  const all = C.projects.filter(p => !p.off).filter(p => !p.repo || !C.hide.includes(p.repo.split('/')[1]) && (!repos || live[p.repo])).map(p => ({ ...p, title: (p[L] || p.en)[0], text: (p[L] || p.en)[1], by: p.by || (p.repo ? nick(p.repo.split('/')[0]) : me), r: live[p.repo], code: p.repo && `https://github.com/${p.repo}` }));
  for (const r of repos || []) if (!known.has(r.full_name)) all.push({ title: r.name, text: r.description || '', tech: r.language || '', by: nick(r.full_name.split('/')[0]), r, kind: 'app', code: r.html_url, url: /^https?:/.test(r.homepage || '') ? r.homepage : '' });
  all.forEach((p, i) => { p.slug ||= p.title.toLowerCase(); p.id = (i + 1).toString(2).padStart(5, '0'); p.pic = p.img || art(TINT[p.kind]) });
  const list = all.filter(p => kind === 'all' || p.kind === kind);
  $('#kinds').innerHTML = KINDS.map((k, i) => chip('radio', 'kind', k, x().kinds[i], k === kind)).join('');
  $('#cards').innerHTML = list.map((p, i) => {
    const im = `<img src="${esc(p.pic)}" alt="" width="640" height="400" loading="lazy">`;
    const pic = `<button type="button" class="shot" data-open="${i}" aria-label="${esc(x().about + ': ' + p.title)}">${im}</button>`;
    return `<article class="card" style="--c:${TINT[p.kind]}">${pic}<div class="info"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p><p class="meta">${esc(meta(p))}</p>${acts(p, i)}</div></article>`;
  }).join('');
  wire($('#cards'), list); shelf.load(list); items = all; drawFeed();
  $('#stat').innerHTML = (ghState === 'live' && repos[0] ? x().stat(all.length, repos[0].name, repos.length, day(repos[0].pushed_at)) : [x()[ghState]]).map(t => `<span><b>›</b> ${esc(t)}</span>`).join('');
}
$('#kinds').addEventListener('change', e => { kind = e.target.value; drawWork(); $(`#kinds [value="${kind}"]`).focus({ preventScroll: true }) });
// ---- разбор проекта: картинка перелетает из карточки в окно
let cur = null, from = null;
const morph = (a, b, fn) => {
  if (still || !document.startViewTransition || !a) return fn();
  a.style.viewTransitionName = 'shot';
  const t = document.startViewTransition(() => { a.style.viewTransitionName = ''; fn(); if (b) b.style.viewTransitionName = 'shot' });
  t.finished.finally(() => { if (b) b.style.viewTransitionName = '' });
};
const inView = e => { if (!e?.isConnected) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.bottom > 0 && r.top < innerHeight };
function fillCase(p) {
  cur = p; const w = p.why?.[L] || p.why?.en, c = $('#case'); c.style.setProperty('--c', TINT[p.kind]);
  $('#caseM').textContent = meta(p); $('#caseT').textContent = p.title; $('#caseP').textContent = p.text; $('#caseI').src = p.pic;
  $('#caseW').textContent = w ? w[0] : ''; $('#caseF').innerHTML = w ? w[1].map(t => `<li>${esc(t)}</li>`).join('') : '';
  $('#caseA').innerHTML = acts(p, 0, true); wire($('#caseA'), [p]);
}
function openCase(p, img) {
  if (!p || $('#case').open) return; from = img; snd.tick();
  morph(inView(img) ? img : null, $('#caseI'), () => { fillCase(p); $('#case').showModal(); $('#case').scrollTop = 0; rest(true) });
  history.replaceState(null, '', '#p=' + encodeURIComponent(p.slug));
}
function closeCase() { morph(inView(from) ? $('#caseI') : null, from, () => $('#case').close()) }
$('#case').addEventListener('close', () => { if ($('#case').open) return; rest(false); if (location.hash.startsWith('#p=')) history.replaceState(null, '', location.pathname + location.search) });
$('#case').addEventListener('click', e => { if (e.target === e.currentTarget) closeCase() });
$('#caseX').onclick = closeCase;
$('#caseL').onclick = () => clip(here('#p=' + encodeURIComponent(cur.slug)), x().linkOk);
$('#caseO').onclick = () => {
  const [b, o] = cur.like || ['00', []]; picks[b] = new Set(o); $('#about').value = x().asLike(cur.title);
  $('#case').close(); setBits(b); $('#order').scrollIntoView();
};

function play(p) {
  $('#playT').textContent = p.title; $('#playN').textContent = p.lite ? x().lite : ''; $('#playU').href = p.play;
  const f = document.createElement('iframe'); f.src = p.play; f.title = p.title; f.allow = 'fullscreen; autoplay; gamepad';
  const w = document.createElement('p'); w.textContent = x().wait; f.onload = () => w.remove();
  $('#frame').replaceChildren(w, f); $('#play').showModal(); rest(true); snd.go();
}
$('#play').addEventListener('close', () => { if (!$('#play').open) { $('#frame').replaceChildren(); rest($('#case').open) } });
$$('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close());

async function loadGit() {
  try {
    const c = JSON.parse(keep.get('gh') || 'null');
    if (c && Date.now() - c.t < 18e5 && c.u === HUBS.join()) repos = c.r;
    else {
      const got = await Promise.all(HUBS.map(async u => {
        const r = await fetch(`https://api.github.com/users/${encodeURIComponent(u)}/repos?per_page=100&sort=pushed`, { signal: AbortSignal.timeout(9000) });
        if (!r.ok) throw Error(r.status); return r.json();
      }));
      repos = got.flat().filter(r => !r.fork).map(({ name, full_name, description, language, homepage, html_url, pushed_at }) => ({ name, full_name, description, language, homepage, html_url, pushed_at }));
      keep.set('gh', JSON.stringify({ t: Date.now(), u: HUBS.join(), r: repos }));
    }
    const off = C.projects.filter(p => p.off).map(p => p.repo); repos = repos.filter(r => !C.hide.includes(r.name) && !off.includes(r.full_name)).sort((a, b) => b.pushed_at.localeCompare(a.pushed_at));
    ghState = 'live';
  } catch { repos = null; ghState = 'dead' }
  drawWork();
}

// ---- контакты
function drawLinks() {
  const it = [...C.people.flatMap(p => [['Telegram', 'https://t.me/', p.telegram, '@'], ['Instagram', 'https://www.instagram.com/', p.instagram, '@'], ['GitHub', 'https://github.com/', p.github, '']].map(([n, u, id, at]) => [n, id && u + id, at + id])), ['Email', C.email && 'mailto:' + C.email, C.email]];
  $$('[data-tg]').forEach(b => b.textContent = `@${b.dataset.tg}`);
  $('#links').innerHTML = it.map(([n, u, t]) => u ? `<a href="${esc(u)}" ${u.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}><strong>${n}</strong><span>${esc(t).replace('@', '@<wbr>')}</span></a>` : `<button type="button" class="off"><strong>${n}</strong><span>${x().soon}</span></button>`).join('');
  $$('#links .off').forEach(b => b.onclick = () => toast(x().noSet));
}

// ---- командная строка
let hack = null, past = [], at = 0;
const ask = () => { hack.a = 5 + (rnd() * 58 | 0); return x().ask(hack.n, hack.a.toString(2)) };
const CMD = ['help', 'ls', 'play ', 'open ', 'say ', 'idea', 'git', 'hack', 'matrix', 'sound', 'lang ', 'contact', 'clear'];
function run(c) {
  const [w, ...r] = c.split(/\s+/), arg = r.join(' '), go = id => { $(id).scrollIntoView(); return x().ok };
  if (hack) {
    if (c === 'exit') { hack = null; return x().ok }
    if (+c !== hack.a) { const a = hack.a; hack = null; snd.play(160, .3, 'sawtooth', .04, 60); return x().lose(a) }
    snd.bit(1); if (++hack.n > 4) { hack = null; fx.rain(5000); return x().win } return ask();
  }
  if (S[c]) { setBits(c); return S[c][L][0] }
  switch (w) {
    case 'help': return x().help;
    case 'ls': case 'projects': return items.map(p => p.id + '  ' + p.title + (p.play ? '  ▸' : '')).join('\n');
    case 'play': case 'open': {
      const p = arg && items.find(p => [p.title, p.slug, p.ru?.[0], p.en?.[0], p.repo, p.id].some(s => s?.toLowerCase().includes(arg)));
      if (!p) return x().noPlay; if (w === 'play' && p.play) { play(p); return x().ok } openCase(p); return w === 'open' ? x().ok : x().cant;
    }
    case 'lang': { const l = C.langs.find(l => l === arg || NAMES[l].toLowerCase() === arg); if (l) choose(l); return l ? x().ok : C.langs.map(l => `lang ${l}   ${NAMES[l]}`).join('\n') }
    case 'say': { const t = word(arg); if (!t) return x().noSay; scrollTo({ top: 0 }); cloud.go('=' + t.toLocaleUpperCase(L)); return x().said(here('#hi=' + encodeURIComponent(t))) }
    case 'idea': case 'order': return go('#order');
    case 'contact': return go('#contact');
    case 'git': case 'github': return (repos || []).slice(0, 6).map(r => `${ago(r.pushed_at)}  ${r.full_name}`).join('\n') || x().dead;
    case 'matrix': fx.rain(); return x().ok;
    case 'sound': snd.toggle(); return snd.on ? x().sndOn : x().sndOff;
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

function setLang(l) {
  L = l; document.documentElement.lang = l;
  const d = T[l]; $$('[data-t]').forEach(e => { clearInterval(e._d); e.removeAttribute('aria-label'); e.textContent = d[e.dataset.t] });
  $('#lang').innerHTML = [...new Set([...C.langs, l])].map(k => `<option value="${k}" lang="${k}" ${k === l ? 'selected' : ''}>${NAMES[k]}</option>`).join('');
  document.title = C.name + ': ' + d.title;
  $('#prev').setAttribute('aria-label', x().prev); $('#next').setAttribute('aria-label', x().next);
  $('#cmd').placeholder = x().ph; $('#out').textContent = ''; hack = null; snd.label(); setBits(bits, false); drawWork(); drawLinks();
}
// ссылки: #p=rock разбор, #idea=01.0-2.1 собранная идея, #hi=Анна слово из цифр
function route() {
  let k, v; try { [k, v] = decodeURIComponent(location.hash.slice(1)).split('=') } catch { return }
  if (!v) return;
  if (k === 'p') openCase(items.find(p => p.slug === v));
  if (k === 'hi' && word(v)) { cloud.go('=' + word(v).toLocaleUpperCase(L)); $('#out').textContent = x().hey(word(v)) }
  if (k === 'idea') {
    const [b, o, w] = v.split('.'); if (!S[b]) return;
    picks[b] = new Set((o || '').split('-').filter(n => /^[0-5]$/.test(n)).map(Number)); if (WHEN[L][w]) when = +w;
    setBits(b); requestAnimationFrame(() => $('#order').scrollIntoView());
  }
}
const choose = l => ensure(l).then(k => { keep.set('lang', k); setLang(k); history.replaceState(null, '', location.pathname + '?lang=' + k + location.hash) });
$('#lang').onchange = e => choose(e.target.value);
$$('[data-name]').forEach(e => e.textContent = C.name);
if (C.legal) { $('#legalBtn').hidden = false; $('#legalT').textContent = C.legal; $('#legalBtn').onclick = () => $('#legal').showModal() }
ensure(guess()).then(k => { setLang(k); type(S[bits].code); loadGit(); route(); addEventListener('hashchange', route); $$('main h2,footer h2,h1').forEach(e => eye.observe(e)); });
}
