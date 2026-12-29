{
const C = window.CFG, HUBS = C.people.map(p => p.github).filter(Boolean), $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const store = { get(k) { try { return sessionStorage.getItem(k) } catch { return null } }, set(k, v) { try { sessionStorage.setItem(k, v) } catch {} } };
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---- тексты. Русские строки разметки берутся из index.html
const EN = {
  skip: 'Skip to projects', nWork: 'Projects', nOrder: 'Order', nContact: 'Contact',
  h1: 'Websites, bots, scrapers and games. Built by two.',
  lead: 'You talk directly to the people who write the code. See what we have made, then message us on Telegram.',
  cta1: 'Write to us', cta2: 'See projects', hint: 'Tap a digit: two digits, four services',
  work: 'Our projects', list: 'Full list', how: 'How an order works',
  p1: 'Message', p1t: 'You tell us on Telegram what you need, in your own words.',
  p2: 'Plan and price', p2t: 'We reply with what is included, what it costs and the delivery day.',
  p3: 'Working link', p3t: 'We show the project in progress, you try it and tell us what to fix.',
  p4: 'Handover', p4t: 'We launch it and hand you the code with instructions.',
  order: 'Build your request', q1: 'What are we making?', q2: 'What should it include?', q3: 'When do you need it?',
  q4: 'Describe the task in your own words', q5: 'Budget, if you have one',
  sTg: 'Send on Telegram', sMail: 'Send by email', sCopy: 'Copy',
  fine: 'A request is free and commits you to nothing. This site does not store it: it only leaves from your own messenger or email.',
  contact: 'Write to us', tab: 'New tab ↗', close: 'Close',
};
const RU = {}; $$('[data-t]').forEach(e => RU[e.dataset.t] = e.textContent);
if (C.form) { // тексты и кнопки на случай, когда форма включена
  Object.assign(RU, { lead: 'Вы говорите напрямую с теми, кто пишет код. Посмотрите, что мы уже сделали, и соберите заявку за минуту.', cta1: 'Собрать заявку', p1: 'Заявка', p1t: 'Вы отмечаете, что нужно. Заявка собирается сама, остаётся отправить.' });
  Object.assign(EN, { lead: 'You talk directly to the people who write the code. See what we have made, then put a request together in a minute.', cta1: 'Build a request', p1: 'Request', p1t: 'You tick what you need. The request writes itself, you just send it.' });
  $('#order').hidden = false; $('nav [href="#order"]').hidden = false; $('#cta').href = '#order';
}
const X = {
  ru: { wait: 'Игра загружается, это может занять до минуты…', play: 'Запустить', open: 'Открыть ↗', code: 'Код ↗', run: 'Скопировать запуск', lite: 'Это демо, функции с ИИ в нём выключены.', prev: 'Предыдущий проект', next: 'Следующий проект', runOk: 'Команда скопирована. Вставьте её в терминал, нужны Git и Node.js', wip: 'в разработке', kinds: ['Все', 'Игры', 'Приложения', 'Боты и автоматизация'], stat: (n, p, r, d) => [`проектов: ${n}`, `репозиториев: ${r}`, `последний push: ${p}, ${d}`], push: 'обновлён', soon: 'скоро', noSet: 'Контакт пока не указан: его вписывают в config.js', copied: 'Заявка скопирована', noCopy: 'Не получилось скопировать. Выделите текст вручную.', tgCopied: 'Открываем Telegram. Текст также скопирован.', from: 'от',
    load: 'Загружаем список с GitHub…', dead: 'GitHub сейчас не отвечает, показываем сохранённый список',
    kType: 'Задача', kIn: 'Внутри', kWhen: 'Срок', kAbout: 'Описание', kBudget: 'Бюджет', hi: 'Здравствуйте! Хочу заказать проект.', none: 'обсудим',
    help: 'projects   проекты\norder      заявка\ncontact    контакты\ngithub     наш код\n00 01 10 11  услуги\nclear      очистить', unknown: c => `Нет команды «${c}». Попробуйте help`, ok: 'Открываю…' },
  en: { wait: 'The game is loading, it can take up to a minute…', play: 'Launch', open: 'Open ↗', code: 'Code ↗', run: 'Copy run command', lite: 'This is a demo, AI features are off here.', prev: 'Previous project', next: 'Next project', runOk: 'Command copied. Paste it into a terminal, needs Git and Node.js', wip: 'in development', kinds: ['All', 'Games', 'Apps', 'Bots and automation'], stat: (n, p, r, d) => [`projects: ${n}`, `repositories: ${r}`, `last push: ${p}, ${d}`], push: 'updated', soon: 'coming soon', noSet: 'This contact is not set yet: add it in config.js', copied: 'Request copied', noCopy: 'Could not copy. Please select the text yourself.', tgCopied: 'Opening Telegram. The text is copied too.', from: 'from',
    load: 'Loading the list from GitHub…', dead: 'GitHub is not responding, showing a saved list',
    kType: 'Task', kIn: 'Includes', kWhen: 'Timing', kAbout: 'Details', kBudget: 'Budget', hi: 'Hello! I would like to order a project.', none: 'to discuss',
    help: 'projects   our work\norder      build a request\ncontact    contacts\ngithub     our code\n00 01 10 11  services\nclear      clear', unknown: c => `No command "${c}". Try help`, ok: 'Opening…' },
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

let L = (navigator.language || 'ru').match(/^(ru|uk|be|kk)/i) ? 'ru' : 'en', bits = '01', when = 1, repos = null, ghState = 'load';
const saved = store.get('lang'); if (saved === 'ru' || saved === 'en') L = saved;
const picks = { '00': new Set(), '01': new Set(), '10': new Set(), '11': new Set() };
const x = () => X[L];

function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 3200) }

// ---- фигура из нулей и единиц: силуэт рисуется на холсте 200x200, пиксели становятся точками в 3D
const cloud = (() => {
  const cv = $('#cloud'), g = cv.getContext('2d'), N = innerWidth < 820 ? 1000 : 2000, rnd = Math.random;
  const draw = {
    '00': (c, cut) => { c.fillRect(8, 30, 184, 140); cut(); [22, 36, 50].forEach(a => c.fillRect(a, 40, 8, 8)); c.fillRect(8, 56, 184, 5); c.fillRect(24, 76, 78, 48); [76, 94, 112].forEach(b => c.fillRect(118, b, 56, 9)); c.fillRect(24, 140, 150, 12) },
    '01': (c, cut) => { poly(c, [6, 96, 194, 18, 158, 178, 100, 136, 72, 166, 64, 116]); cut(); poly(c, [66, 116, 166, 46, 84, 126, 76, 152]) },
    '11': (c, cut) => { c.beginPath(); c.roundRect(14, 48, 172, 84, 42); c.fill(); poly(c, [16, 90, 74, 124, 48, 168, 24, 172, 8, 150]); poly(c, [184, 90, 126, 124, 152, 168, 176, 172, 192, 150]); cut(); c.fillRect(38, 80, 38, 12); c.fillRect(51, 67, 12, 38); [[142, 70], [158, 86], [126, 86], [142, 102]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 7, 0, 7); c.fill() }) },
  };
  function poly(c, p) { c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.fill() }
  function points(k) {
    const out = new Float32Array(N * 3);
    if (k === '10') { // база данных: три диска
      for (let i = 0; i < N; i++) { const d = i % 3, a = rnd() * 6.283, cap = rnd() < .45, r = cap ? Math.sqrt(rnd()) * .74 : .74; out.set([Math.cos(a) * r, -.62 + d * .46 + (cap ? 0 : rnd() * .32), Math.sin(a) * r], i * 3) }
      return out;
    }
    const o = document.createElement('canvas'); o.width = o.height = 200; const c = o.getContext('2d', { willReadFrequently: true });
    draw[k](c, () => c.globalCompositeOperation = 'destination-out');
    const d = c.getImageData(0, 0, 200, 200).data, on = (a, b) => a >= 0 && b >= 0 && a < 200 && b < 200 && d[(b * 200 + a) * 4 + 3] > 120, fill = [], edge = [];
    for (let b = 0; b < 200; b++) for (let a = 0; a < 200; a++) if (on(a, b)) (on(a - 2, b) && on(a + 2, b) && on(a, b - 2) && on(a, b + 2) ? fill : edge).push([a, b]);
    for (let i = 0; i < N; i++) { const e = i % 2, s = e ? edge : fill, [a, b] = s[rnd() * s.length | 0]; out.set([(a + rnd() - 100) / 100, (b + rnd() - 100) / 100, e ? rnd() * .3 - .15 : rnd() < .5 ? -.15 : .15], i * 3) }
    return out;
  }
  const memo = {}, pos = Float32Array.from({ length: N * 3 }, () => (rnd() - .5) * 5), sp = Float32Array.from({ length: N }, () => .035 + rnd() * .07);
  let to, key, w = 0, h = 0, dpr = 1, glyph = [], mx = 0, my = 0, rx = 0, ry = 0, px = -999, py = -999, seen = true, raf = 0;
  function sprites() {
    const col = getComputedStyle(document.body).getPropertyValue('--c').trim();
    glyph = ['0', '1'].flatMap(t => [col, '#ffffff'].map(f => { const s = document.createElement('canvas'); s.width = s.height = 40; const q = s.getContext('2d'); q.fillStyle = f; q.font = '34px Mono, Consolas, monospace'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(t, 20, 21); return s }));
  }
  function size() { dpr = Math.min(devicePixelRatio || 1, 1.5); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; if (still) frame(0) }
  function frame(t) {
    raf = 0; if (!to || !w) return;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
    ry += ((still ? .35 : Math.sin(t / 2600) * .45) + mx * .7 - ry) * .06; rx += ((key === '10' ? .42 : .1) + my * .4 - rx) * .06;
    if (still) { ry = .35; rx = key === '10' ? .42 : .1 }
    const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx), S = Math.min(w * .42, h * .46);
    for (let i = 0, j = 0; i < N; i++, j += 3) {
      for (let k = 0; k < 3; k++) pos[j + k] = still ? to[j + k] : pos[j + k] + (to[j + k] - pos[j + k]) * sp[i];
      const a = pos[j] * cy + pos[j + 2] * sy, z0 = pos[j + 2] * cy - pos[j] * sy, b = pos[j + 1] * cx + z0 * sx, z = z0 * cx - pos[j + 1] * sx, f = 3 / Math.max(.6, 3 - z);
      let X = w / 2 + a * S * f, Y = h / 2 + b * S * f;
      const dx = X - px, dy = Y - py, q = dx * dx + dy * dy;
      if (q < 6400) { const m = (80 - Math.sqrt(q)) / 80 * 34 / (Math.sqrt(q) + 1); X += dx * m; Y += dy * m }
      const s = (w < 500 ? 9 : 12) * f;
      g.globalAlpha = Math.max(.12, Math.min(1, .5 + z * .75));
      const bit = (i + (still ? 0 : t / 900 + i * .37 | 0)) & 1;
      g.drawImage(glyph[bit * 2 + (i % 9 === 0 ? 1 : 0)], X - s / 2, Y - s / 2, s, s);
    }
    if (!still) kick();
  }
  const kick = () => { if (!raf && seen) raf = requestAnimationFrame(frame) };
  new ResizeObserver(size).observe(cv);
  new IntersectionObserver(e => { seen = e.at(-1).isIntersecting; kick() }).observe(cv);
  document.fonts?.load('34px Mono').then(() => { sprites(); if (still) frame(0) }).catch(() => {});
  addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; px = e.clientX - r.left; py = e.clientY - r.top }, { passive: true });
  cv.addEventListener('click', () => { if (!still) for (let i = 0; i < pos.length; i++) pos[i] += (rnd() - .5) * 2.4 });
  return { go(k) { if (key !== k) { key = k; to = memo[k] ||= points(k); sprites() } if (still) frame(0); else kick() } };
})();

// ---- заголовки «расшифровываются», когда попадают на экран
function decode(e) {
  if (still) return; const end = e.textContent, t0 = performance.now(); clearInterval(e._d); e.setAttribute('aria-label', end);
  e._d = setInterval(() => {
    const k = (performance.now() - t0) / 700 * end.length;
    if (k >= end.length) { e.textContent = end; return clearInterval(e._d) }
    e.textContent = [...end].map((c, i) => i < k || c === ' ' ? c : Math.random() < .5 ? '0' : '1').join('');
  }, 40);
}
const eye = new IntersectionObserver(l => l.forEach(n => { if (n.isIntersecting) { eye.unobserve(n.target); decode(n.target) } }), { threshold: .6 });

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
[0, 1].forEach(i => $('#b' + i).onclick = () => setBits([...bits].map((v, k) => k === i ? String(1 - v) : v).join('')));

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
  if ($('#budget').value.trim()) r.push([t.kBudget, $('#budget').value.trim()]);
  if ($('#about').value.trim()) r.push([t.kAbout, $('#about').value.trim()]);
  return r;
}
const plain = () => x().hi + '\n\n' + brief().map(r => r.join(': ')).join('\n');
function drawBrief() { $('#brief').innerHTML = esc(x().hi) + '\n\n' + brief().map(([k, v]) => `<b>${esc(k)}:</b> ${esc(v)}`).join('\n') }
$('#f').addEventListener('change', e => {
  const { name, value, checked } = e.target;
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
$('#sendMail').onclick = () => {
  if (!C.email) return toast(x().noSet);
  location.href = `mailto:${C.email}?subject=${encodeURIComponent(S[bits][L][0])}&body=${encodeURIComponent(plain())}`;
};

// ---- проекты и GitHub
const KINDS = ['all', 'game', 'app', 'auto'];
let kind = 'all';
const day = d => new Date(d).toLocaleDateString(L === 'ru' ? 'ru-RU' : 'en-GB');
function runCmd(p) {
  const c = `git clone https://github.com/${p.repo}.git && cd ${p.repo.split('/')[1]} && ${p.run}`;
  return /Win/i.test(navigator.userAgent) ? `cmd /c "${c}"` : c;
}
const TINT = { game: '#ff7a4d', app: '#5aa9ff', auto: '#d4f53c' };
const meta = p => [p.tech, '@' + p.by, p.wip ? x().wip : p.r && day(p.r.pushed_at)].filter(Boolean).join(' / ');
const acts = (p, i) => `<div class="acts">${p.play ? `<button type="button" data-play="${i}">${x().play}</button>` : ''}${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">${x().open}</a>` : ''}${p.code ? `<a href="${esc(p.code)}" target="_blank" rel="noopener">${x().code}</a>` : ''}${p.run ? `<button type="button" data-run="${i}">${x().run}</button>` : ''}</div>`;
function wire(root, list) {
  root.querySelectorAll('[data-play]').forEach(b => b.onclick = () => play(list[b.dataset.play]));
  root.querySelectorAll('[data-run]').forEach(b => b.onclick = async () => { try { await navigator.clipboard.writeText(runCmd(list[b.dataset.run])); toast(x().runOk) } catch { toast(x().noCopy) } });
}

// обложка из нулей и единиц для программ без экрана: рисунок 80x50 становится сеткой знаков
const ICON = {
  radar(c) { [21, 14, 7].forEach(r => { c.beginPath(); c.arc(40, 25, r, 0, 7); c.stroke() }); c.beginPath(); c.moveTo(40, 25); c.arc(40, 25, 21, -1.3, -.5); c.fill(); c.fillRect(27, 30, 4, 4); c.fillRect(46, 34, 4, 4) },
  film(c, cut) { c.fillRect(16, 7, 48, 36); cut(); c.beginPath(); c.moveTo(34, 15); c.lineTo(34, 35); c.lineTo(51, 25); c.fill(); for (let i = 0; i < 5; i++) { c.fillRect(19, 10 + i * 7, 4, 3); c.fillRect(57, 10 + i * 7, 4, 3) } },
  mail(c, cut) { c.fillRect(15, 9, 50, 33); cut(); c.lineWidth = 3; c.beginPath(); c.moveTo(15, 10); c.lineTo(40, 29); c.lineTo(65, 10); c.stroke() },
  heart(c) { c.beginPath(); c.moveTo(40, 44); c.bezierCurveTo(4, 22, 18, 0, 40, 14); c.bezierCurveTo(62, 0, 76, 22, 40, 44); c.fill() },
  robot(c, cut) { c.fillRect(20, 14, 40, 29); c.fillRect(38, 5, 4, 9); c.fillRect(35, 3, 10, 5); c.fillRect(14, 22, 4, 12); c.fillRect(62, 22, 4, 12); cut(); c.fillRect(28, 21, 7, 7); c.fillRect(45, 21, 7, 7); c.fillRect(30, 34, 20, 3) },
  key(c) { c.lineWidth = 6; c.beginPath(); c.arc(24, 25, 10, 0, 7); c.stroke(); c.fillRect(34, 22, 34, 6); c.fillRect(53, 28, 5, 8); c.fillRect(62, 28, 5, 10) },
  lens(c) { c.lineWidth = 5; c.beginPath(); c.arc(36, 21, 15, 0, 7); c.stroke(); c.lineWidth = 7; c.beginPath(); c.moveTo(47, 32); c.lineTo(59, 45); c.stroke(); c.lineWidth = 4; c.beginPath(); c.moveTo(29, 21); c.lineTo(34, 27); c.lineTo(43, 15); c.stroke() },
  eye(c) { c.lineWidth = 4; c.beginPath(); c.moveTo(12, 25); c.quadraticCurveTo(40, -5, 68, 25); c.quadraticCurveTo(40, 55, 12, 25); c.stroke(); c.beginPath(); c.arc(40, 25, 8, 0, 7); c.fill() },
  code(c) { c.lineWidth = 5; [[30, 12, 15, 25, 30, 38], [50, 12, 65, 25, 50, 38]].forEach(p => { c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[2], p[3]); c.lineTo(p[4], p[5]); c.stroke() }); c.beginPath(); c.moveTo(44, 9); c.lineTo(36, 41); c.stroke() },
};
const arts = {};
function art(name, col) {
  const key = (ICON[name] ? name : name = 'code') + col; if (arts[key]) return arts[key];
  const m = document.createElement('canvas'); m.width = 80; m.height = 50; const c = m.getContext('2d'); c.lineWidth = 2.5; c.lineJoin = 'round';
  ICON[name](c, () => c.globalCompositeOperation = 'destination-out');
  const d = c.getImageData(0, 0, 80, 50).data, o = document.createElement('canvas'); o.width = 800; o.height = 500; const g = o.getContext('2d');
  g.fillStyle = '#0b0d10'; g.fillRect(0, 0, 800, 500); g.font = 'bold 13px Consolas, monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let y = 0; y < 50; y += 1.25) for (let q = 0; q < 80; q++) { const on = d[((y | 0) * 80 + q) * 4 + 3] > 110; g.fillStyle = on ? col : '#252a31'; g.fillText((q * 7 + y * 13 | 0) % 3 ? '1' : '0', q * 10 + 5, y * 10 + 6) }
  return arts[key] = o.toDataURL('image/webp', .8);
}

// ---- полка с коробками
const shelf = (() => {
  const el = $('#shelf'), root = $('#boxes'); let list = [], els = [], pos = 0, aim = 0, raf = 0, shown = -1, sig = '', down = null, moved = 0;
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
    const i = clamp(Math.round(aim), 0, top()); if (i === shown || !list[i]) return; shown = i; const p = list[i];
    el.style.setProperty('--k', TINT[p.kind]);
    els.forEach((e, k) => e.tabIndex = k === i ? 0 : -1);
    $('#now').innerHTML = `<h3>${esc(p.title)}</h3><p>${esc(p.text)}</p><p class="meta">${esc(meta(p))}</p>${acts(p, i)}`; wire($('#now'), list);
    $('#prev').disabled = i === 0; $('#next').disabled = i === top();
  }
  function tick() { raf = 0; pos += (aim - pos) * (still ? 1 : .14); if (Math.abs(aim - pos) < .002) pos = aim; place(); if (pos !== aim) kick() }
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick) };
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
    if (p.play) play(p); else if (p.url || p.code) window.open(p.url || p.code, '_blank', 'noopener');
  });
  new ResizeObserver(place).observe(el);
  return { load(l) {
    const s = L + l.map(p => p.id + p.title).join(); list = l; if (s === sig) { shown = -1; return info() }
    const keep = sig.slice(0, 2) !== L || sig === '' ? Math.round(aim) : -1; sig = s;
    root.innerHTML = l.map(p => `<button type="button" class="box" style="--k:${TINT[p.kind]}" aria-label="${esc(p.title)}"><span class="side l"><span>${esc(p.title)}</span><span>${p.id}</span></span><span class="side r"><span>${esc(p.title)}</span><span>${p.id}</span></span><span class="front"><img data-src="${esc(p.pic)}" alt="" draggable="false"><b>${esc(p.title)}</b><small>${esc(p.tech)}</small><em><span>@${esc(p.by)}</span><span>${p.id}</span></em></span></button>`).join('');
    els = [...root.children]; shown = -1; aim = pos = clamp(keep > 0 ? keep : 4, 0, top()); info(); place();
  } };
})();

function drawWork() {
  const live = Object.fromEntries((repos || []).map(r => [r.full_name, r])), known = new Set(C.projects.map(p => p.repo));
  // пока GitHub не ответил, витрина стоит целиком; после ответа удалённые и скрытые репозитории уходят
  const nick = o => C.people.find(p => p.github === o)?.telegram || o, me = C.people.find(p => p.github !== 'nicksttar').telegram;
  const all = C.projects.filter(p => !p.repo || !C.hide.includes(p.repo.split('/')[1]) && (!repos || live[p.repo])).map(p => ({ ...p, title: p[L][0], text: p[L][1], by: p.by || (p.repo ? nick(p.repo.split('/')[0]) : me), r: live[p.repo], code: p.repo && `https://github.com/${p.repo}` }));
  for (const r of repos || []) if (!known.has(r.full_name)) all.push({ title: r.name, text: r.description || '', tech: r.language || '', by: nick(r.full_name.split('/')[0]), r, kind: 'app', code: r.html_url, url: /^https?:/.test(r.homepage || '') ? r.homepage : '' });
  all.forEach((p, i) => { p.id = (i + 1).toString(2).padStart(5, '0'); p.pic = p.img || art(p.art, TINT[p.kind]) });
  const list = all.filter(p => kind === 'all' || p.kind === kind);
  $('#kinds').innerHTML = KINDS.map((k, i) => chip('radio', 'kind', k, x().kinds[i], k === kind)).join('');
  $('#cards').innerHTML = list.map((p, i) => {
    const im = `<img src="${esc(p.pic)}" alt="" width="800" height="500" loading="lazy">`, to = p.url || p.code;
    const pic = p.play ? `<button type="button" class="shot" data-play="${i}" aria-label="${esc(x().play + ': ' + p.title)}">${im}</button>` : to ? `<a class="shot" href="${esc(to)}" target="_blank" rel="noopener" aria-label="${esc(p.title)}">${im}</a>` : `<div class="shot">${im}</div>`;
    return `<article class="card" style="--c:${TINT[p.kind]}">${pic}<div class="info"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p><p class="meta">${esc(meta(p))}</p>${acts(p, i)}</div></article>`;
  }).join('');
  wire($('#cards'), list); shelf.load(list);
  $('#stat').innerHTML = (ghState === 'live' && repos[0] ? x().stat(all.length, repos[0].name, repos.length, day(repos[0].pushed_at)) : [x()[ghState]]).map(t => `<span><b>›</b> ${esc(t)}</span>`).join('');
}
$('#kinds').addEventListener('change', e => { kind = e.target.value; drawWork(); $(`#kinds [value="${kind}"]`).focus({ preventScroll: true }) });
function play(p) {
  $('#playT').textContent = p.title; $('#playN').textContent = p.lite ? x().lite : ''; $('#playU').href = p.play;
  const f = document.createElement('iframe'); f.src = p.play; f.title = p.title; f.allow = 'fullscreen; autoplay; gamepad';
  const w = document.createElement('p'); w.textContent = x().wait; f.onload = () => w.remove();
  $('#frame').replaceChildren(w, f); $('#play').showModal();
}
$('#play').addEventListener('close', () => { if (!$('#play').open) $('#frame').replaceChildren() });
$$('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close());

async function loadGit() {
  try {
    const c = JSON.parse(store.get('gh2') || 'null');
    if (c && Date.now() - c.t < 6e5 && c.u === HUBS.join()) repos = c.r;
    else {
      const got = await Promise.all(HUBS.map(async u => {
        const r = await fetch(`https://api.github.com/users/${encodeURIComponent(u)}/repos?per_page=100&sort=pushed`, { signal: AbortSignal.timeout(9000) });
        if (!r.ok) throw Error(r.status); return r.json();
      }));
      repos = got.flat().filter(r => !r.fork).map(({ name, full_name, description, language, homepage, html_url, pushed_at }) => ({ name, full_name, description, language, homepage, html_url, pushed_at }));
      store.set('gh2', JSON.stringify({ t: Date.now(), u: HUBS.join(), r: repos }));
    }
    repos = repos.filter(r => !C.hide.includes(r.name)).sort((a, b) => b.pushed_at.localeCompare(a.pushed_at));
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
$('#cli').addEventListener('submit', e => {
  e.preventDefault(); const i = $('#cmd'), c = i.value.trim().toLowerCase(), out = $('#out'); i.value = '';
  if (!c) return;
  const go = { projects: '#work', ...(C.form && { order: '#order' }), contact: '#contact' };
  if (c === 'clear') out.textContent = '';
  else if (c === 'help') out.textContent = C.form ? x().help : x().help.replace(/order.*\n/, '');
  else if (S[c]) { setBits(c); out.textContent = S[c][L][0] }
  else if (go[c]) { out.textContent = x().ok; $(go[c]).scrollIntoView() }
  else if (c === 'github') { out.textContent = x().ok; window.open('https://github.com/' + HUBS[0], '_blank', 'noopener') }
  else out.textContent = x().unknown(c);
});

function setLang(l) {
  L = l; store.set('lang', l); document.documentElement.lang = l;
  const d = l === 'ru' ? RU : EN; $$('[data-t]').forEach(e => { clearInterval(e._d); e.removeAttribute('aria-label'); e.textContent = d[e.dataset.t] });
  $('#lang').textContent = l === 'ru' ? 'EN' : 'RU'; $('#lang').setAttribute('aria-label', l === 'ru' ? 'Switch to English' : 'Переключить на русский');
  document.title = C.name + (l === 'ru' ? ': сайты, боты, парсеры и игры' : ': websites, bots, scrapers and games');
  $('#prev').setAttribute('aria-label', x().prev); $('#next').setAttribute('aria-label', x().next);
  setBits(bits, false); drawWork(); drawLinks();
}
$('#lang').onclick = () => setLang(L === 'ru' ? 'en' : 'ru');
$$('[data-name]').forEach(e => e.textContent = C.name);
if (C.legal) { $('#legalBtn').hidden = false; $('#legalT').textContent = C.legal; $('#legalBtn').onclick = () => $('#legal').showModal() }
setLang(L); type(S[bits].code); loadGit(); $$('h1,h2').forEach(e => eye.observe(e));
}
