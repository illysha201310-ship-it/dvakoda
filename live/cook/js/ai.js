/* Экран ИИ: подключение и «Из TikTok». Сами запросы делает server/ai.js */
(function () {
  const $ = id => document.getElementById(id);
  const { esc, sketch, icon } = WTC;
  const NAMES = { claude: 'Claude', codex: 'Codex', gemini: 'Gemini' };
  const local = ['localhost', '127.0.0.1'].includes(location.hostname);
  const online = location.protocol.startsWith('http') && local; // на GitHub Pages сервера с ИИ нет
  let info = null, job = null;

  async function call(url, data, signal) {
    let r;
    try {
      r = await fetch(url, { method: data ? 'POST' : 'GET', signal, body: data && JSON.stringify(data),
        headers: { 'X-What-To-Cook': '1', ...(data ? { 'Content-Type': 'application/json' } : {}) } });
    } catch (e) { if (e.name === 'AbortError') throw e; throw new Error('Нет связи с программой. Проверь, что окно start.bat открыто.'); }
    const d = await r.json().catch(() => null);
    if (!d) throw new Error('ИИ работает, только когда приложение запущено через start.bat.');
    if (!r.ok) throw new Error(d.error);
    return d;
  }
  function label() {
    $('aiOpen').innerHTML = info?.chosen ? `<span>ИИ<i>: ${NAMES[info.chosen]}</i></span>` : '<span><i>Подключить </i>ИИ</span>';
    sketch($('page'));
  }
  const paper = html => {
    document.body.append($('toast'));
    $('sheet').innerHTML = `<div class="paper" data-sketch="box"><button class="close" aria-label="Закрыть">✕</button>${html}</div>`;
    if (!$('sheet').open) $('sheet').showModal();
    sketch($('sheet'));
  };

  // --- подключение ---
  function settings(error = '', then = null) {
    if (!local && location.protocol.startsWith('http')) return paper(`<h2 id="sheetTitle">ИИ работает на компьютере</h2><p class="big">На сайте его нет, потому что он отвечает через твою подписку или ключ. Скачай проект с GitHub, запусти <b>start.bat</b>, и кнопка заработает.</p>
      <p class="meta">Обычные рецепты работают и здесь.</p>`);
    if (!online) return paper(`<h2 id="sheetTitle">Подключить ИИ</h2><p class="big">Закрой эту вкладку и запусти файл <b>start.bat</b> в папке проекта. Страница откроется сама, и ИИ можно будет выбрать здесь.</p>
      <p class="meta">Обычные рецепты работают и без него.</p>`);
    const row = p => `<li><button class="pick" data-sketch="box" data-ai="${p.id}" aria-pressed="${info.chosen === p.id}" ${p.state === 'missing' || p.state === 'login' ? 'disabled' : ''}>
        <b>${p.name}</b><span>${info.chosen === p.id ? 'Подключён' : esc(p.text)}</span></button>
        ${p.id === 'gemini' ? `<form class="key" id="keyForm" ${p.state === 'ready' ? 'hidden' : ''}><label data-sketch="box"><span class="sr">Ключ Gemini</span><input type="password" id="key" placeholder="Ключ Gemini" autocomplete="off"></label><button>подключить</button></form>` : ''}</li>`;
    const draw = err => {
      paper(`<h2 id="sheetTitle">Какой ИИ подключить?</h2><p class="meta">Он будет искать модные блюда под твои продукты.</p>
        <ul class="ais">${info.list.map(row).join('')}</ul><p class="err" role="alert">${esc(err)}</p>
        <p class="links"><button id="recheck">проверить снова</button>${info.chosen ? '<button id="forget">отключить ИИ и удалить ключ</button>' : ''}</p>`);
      const choose = async data => {
        $('sheet').querySelector('.err').textContent = 'Проверяю…';
        try { info = await call('/api/ai', data); label(); if (then) then(); else draw(''); } catch (e) { draw(e.message); }
      };
      $('sheet').querySelectorAll('[data-ai]').forEach(b => b.onclick = () => {
        if (b.dataset.ai === 'gemini' && !$('keyForm').hidden) return $('key').focus();
        choose({ provider: b.dataset.ai });
      });
      $('keyForm').onsubmit = e => { e.preventDefault(); choose({ provider: 'gemini', key: $('key').value }); };
      $('recheck').onclick = () => load().then(() => draw(''), e => draw(e.message));
      if ($('forget')) $('forget').onclick = () => choose({ provider: null });
    };
    if (info) return draw(error);
    paper('<h2 id="sheetTitle">Подключить ИИ</h2><p class="big">Смотрю, что есть на компьютере…</p>');
    load().then(() => $('sheet').open && draw(error), e => paper(`<h2 id="sheetTitle">Подключить ИИ</h2><p class="big">${esc(e.message)}</p>`));
  }
  async function load() { info = await call('/api/ai'); label(); }

  // --- блюдо из TikTok ---
  const potato = ['tomato', 'cheese', 'shrimp', 'avocado', 'pasta', 'egg', 'pepper', 'lemon'].filter(WTC.hasIcon);
  async function dish() {
    if (!online || !info?.chosen) return settings('', online ? dish : null);
    if (job) job.abort();
    const mine = job = new AbortController();
    const t0 = Date.now();
    paper(`<h2 id="sheetTitle">Ищу, что сейчас готовят в TikTok</h2>
      <div class="hunt" aria-hidden="true">${potato.slice(0, 5).map(icon).join('')}</div>
      <p class="big"><span id="sec">0 секунд</span>. Обычно это занимает до пары минут.</p><p class="links"><button id="cancel">отменить</button></p>`);
    const timer = setInterval(() => { if ($('sec')) $('sec').textContent = Math.round((Date.now() - t0) / 1000) + ' сек.'; }, 1000);
    $('cancel').onclick = () => $('sheet').close();
    const onClose = () => mine.abort();
    $('sheet').addEventListener('close', onClose, { once: true });
    try {
      const { picked, strict, avoid } = WTC.app.ask();
      const r = await call('/api/dish', { picked, strict, avoid }, mine.signal);
      WTC.app.addDish(r);
    } catch (e) {
      if (mine.signal.aborted) return;
      paper(`<h2 id="sheetTitle">Не получилось</h2><p class="big">${esc(e.message)}</p><p class="links"><button id="again">попробовать ещё раз</button><button id="other">выбрать другой ИИ</button></p>`);
      $('again').onclick = dish; $('other').onclick = () => settings();
    } finally {
      clearInterval(timer); $('sheet').removeEventListener('close', onClose); if (job === mine) job = null;
    }
  }
  WTC.dish = dish;
  $('aiOpen').onclick = () => settings();
  $('tiktok').onclick = dish;
  label();
  if (online) load().catch(() => { /* страница открыта без start.bat, скажем об этом при нажатии */ });
})();
