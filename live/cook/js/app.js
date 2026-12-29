(function () {
  const $ = id => document.getElementById(id);
  const { PRODUCTS, CATEGORIES, COMMON, byId, icon, sketch } = WTC;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const phone = matchMedia('(max-width: 899px)');

  // названия продуктов, которых нет в базе (их может добавить ИИ), хранятся прямо в id: 'x:Паста гочуджан'
  const nameOf = id => byId[id]?.name || id.replace(/^x:/, '');
  const esc = WTC.esc = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

  // --- состояние ---
  const KEY = 'what-to-cook';
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { /* хранилище недоступно */ }
  const S = { picked: (saved.picked || []).filter(id => byId[id]), strict: !!saved.strict, cat: 'common', q: '', open: false, shown: false, how: 'all', page: 0, ai: Array.isArray(saved.ai) ? saved.ai : [], kept: Array.isArray(saved.kept) ? saved.kept : [] };
  const own = () => S.how === 'ai' || S.how === 'saved'; // списки, которые не зависят от стола
  const recipe = id => WTC.RECIPES.find(r => r.id === id) || S.ai.find(r => r.id === id);
  const COLS = 5, ROWS = 4;
  const HOW = [['all', 'все'], ['stove', 'плита'], ['oven', 'духовка'], ['cold', 'без плиты']];
  const WHERE = { stove: 'на плите', oven: 'в духовке', cold: 'почти без готовки' };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ picked: S.picked, strict: S.strict, ai: S.ai, kept: S.kept })); } catch { /* не страшно */ } };

  // --- холодильник ---
  const norm = s => s.toLowerCase().replace(/ё/g, 'е').trim();
  function visible() {
    const q = norm(S.q);
    if (q) return PRODUCTS.filter(p => norm(p.name + ' ' + p.also).split(' ').some(w => w.startsWith(q)) || norm(p.name).includes(q));
    if (S.cat === 'common') return COMMON.map(id => byId[id]);
    return PRODUCTS.filter(p => p.cat === S.cat);
  }
  function renderCats() {
    $('cats').innerHTML = CATEGORIES.map(c => `<button data-cat="${c.id}" aria-pressed="${!S.q && S.cat === c.id}">${c.name}</button>`).join('');
  }
  function renderShelves() {
    const cols = COLS, list = visible().slice(0, COLS * ROWS);
    let html = '';
    for (let r = 0; r < ROWS; r++) {
      html += `<div class="shelf"><i data-sketch="shelf" data-seed="${r + 3}"></i>` + list.slice(r * cols, r * cols + cols).map(p =>
        `<button class="item" data-id="${p.id}" aria-pressed="${S.picked.includes(p.id)}">${icon(p.id)}<span>${p.name}</span></button>`).join('') + '</div>';
    }
    if (!list.length) html += '<p class="none">Такого продукта пока нет. Попробуй другое слово.</p>';
    $('inside').innerHTML = html;
    $('inside').querySelectorAll(':scope .shelf').forEach(x => x.toggleAttribute('inert', !S.open));
    sketch($('inside').parentElement);
  }
  function setDoor(open) {
    S.open = open;
    $('page').classList.toggle('opened', open);
    $('door').inert = open;
    $('ajar').inert = !open;
    $('shut').hidden = !open;
    $('inside').querySelectorAll('.shelf').forEach(x => x.toggleAttribute('inert', !open));
  }
  function closeDoor() {
    setDoor(false);
    if (S.q) { S.q = $('search').value = ''; renderCats(); renderShelves(); }
    renderTable();
    $('door').focus({ preventScroll: true });
  }
  function openDoor() {
    if (S.open) return;
    setDoor(true);
  }

  // --- стол ---
  const tilt = id => ((id.charCodeAt(0) * 7 + id.length * 13) % 15) - 7;
  function renderTable() {
    $('table').innerHTML = S.picked.length
      ? S.picked.map(id => `<button class="item" data-id="${id}" style="--r:${tilt(id)}deg" aria-label="Убрать со стола: ${byId[id].name}">${icon(id)}<span>${byId[id].name}</span></button>`).join('')
      : `<p class="empty">Стол пока пустой.<br>${S.open ? 'Выбирай продукты в холодильнике.' : 'Открой холодильник и выбери продукты.'}</p>`;
    $('hint').textContent = S.strict ? 'плюс соль, масло и вода' : 'сейчас они основа, остальное можно докупить';
    $('clear').hidden = !S.picked.length;
    $('cook').disabled = !S.picked.length && !S.shown;
    fitTable();
  }

  // чем больше продуктов на столе, тем они мельче: стол никогда не прокручивается
  function fitTable() {
    const top = $('table');
    for (let size = phone.matches ? 52 : 78; size >= 14; size -= 4) {
      top.style.setProperty('--ti', size + 'px');
      top.classList.toggle('tiny', size < 36);
      if (top.scrollHeight <= top.clientHeight + 1) break;
    }
  }

  function fly(id, from, to) {
    if (calm.matches || !from || !to || !to.width) return;
    const g = document.createElement('div');
    g.className = 'ghost';
    g.innerHTML = icon(id);
    Object.assign(g.style, { left: from.left + 'px', top: from.top + 'px', width: from.width + 'px' });
    document.body.append(g);
    const dx = to.left - from.left, dy = to.top - from.top;
    return g.animate([
      { transform: 'none' },
      { transform: `translate(${dx * .5}px, ${dy * .5 - 70}px) rotate(12deg) scale(1.15)`, offset: .5 },
      { transform: `translate(${dx}px, ${dy}px) scale(${to.width / from.width})` },
    ], { duration: 460, easing: 'cubic-bezier(.4,.1,.3,1)' }).finished.finally(() => g.remove());
  }
  const iconRect = (root, id) => root.querySelector(`.item[data-id="${id}"] .icon`)?.getBoundingClientRect();

  function toggle(id) {
    const adding = !S.picked.includes(id);
    const from = iconRect(adding ? $('inside') : $('table'), id);
    S.picked = adding ? [...S.picked, id] : S.picked.filter(x => x !== id);
    save();
    renderTable();
    const spot = $('inside').querySelector(`.item[data-id="${id}"]`);
    spot?.setAttribute('aria-pressed', adding);
    S.page = 0;
    if (S.shown) renderResults();
    const flight = fly(id, from, iconRect(adding ? $('table') : $('inside'), id));
    if (flight && adding) {
      const el = $('table').querySelector(`.item[data-id="${id}"]`);
      el.classList.add('landing');
      flight.finally(() => el.classList.remove('landing'));
    }
  }

  // --- рецепты ---
  const names = list => list.map(i => nameOf(i.id).toLowerCase()).join(', ');
  function card(x, i) {
    const need = x.missing.length;
    return `<button class="card" data-sketch="box" data-seed="${i + 11}" data-recipe="${x.recipe.id}">
      <span class="pics">${x.used.slice(0, 4).map(icon).join('')}</span><span class="time">${x.recipe.time} мин</span>
      <b>${esc(x.recipe.name)}</b>
      <span class="${need ? 'buy' : 'ok'}">${need ? 'Ещё нужно: ' + esc(names(x.missing)) : 'Всё есть'}</span></button>`;
  }
  function renderResults() {
    const box = $('results');
    if (!S.picked.length && !own()) S.shown = false;
    $('page').classList.toggle('shown', S.shown);
    $('cook').querySelector('span').textContent = phone.matches ? (S.shown ? 'Назад' : 'Рецепты') : 'Что приготовить?';
    $('cook').disabled = !S.picked.length && !S.shown;
    fitTable();
    if (!S.shown) { box.innerHTML = ''; return; }

    const { exact, almost } = WTC.findRecipes(S.picked, S.strict);
    const fits = x => S.how === 'all' || x.recipe.how === S.how;
    let list = exact.filter(fits), head = S.strict ? 'Можно готовить' : 'Рецепты';
    if (!exact.length && almost.some(fits)) { list = almost.filter(fits); head = 'Почти хватает'; }
    if (S.how === 'saved') { list = [...S.kept].reverse().map(recipe).filter(Boolean).map(x => WTC.check(x, S.picked)); head = 'Сохранённые'; }
    if (S.how === 'ai') { list = [...S.ai].reverse().map(x => WTC.check(x, S.picked)); head = 'Нашёл ИИ'; }
    box.innerHTML = `<div class="head"><h2>${head}</h2>
      <div class="how" role="group" aria-label="Где готовить">${[...HOW, ...(S.ai.length ? [['ai', 'TikTok']] : [])].map(([id, n]) => `<button data-how="${id}" aria-pressed="${S.how === id}">${n}</button>`).join('')}</div>
      <div class="pager" id="pager"></div></div><div class="cards" id="cards"></div>`;
    if (!list.length) {
      $('cards').innerHTML = `<p class="empty">${S.how === 'saved' ? 'Здесь пока пусто. Открой рецепт и нажми «сохранить».' : S.how === 'all' ? 'Из этого рецептов пока нет. Добавь на стол ещё что-нибудь.' : 'Здесь ничего не нашлось. Попробуй другой способ или добавь продуктов.'}</p>`;
      return;
    }
    // сколько карточек влезает на экран, столько и показываем, остальное листаем
    const el = $('cards'), gap = 10;
    const cols = Math.max(1, Math.floor((el.clientWidth + gap) / (200 + gap)));
    const rows = Math.max(1, Math.floor((el.clientHeight + gap) / ((phone.matches ? 100 : 112) + gap)));
    const per = cols * rows, pages = Math.ceil(list.length / per);
    S.page = Math.min(S.page, pages - 1);
    el.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
    el.innerHTML = list.slice(S.page * per, S.page * per + per).map(card).join('');
    if (pages > 1) $('pager').innerHTML = `<button data-go="-1" aria-label="Назад" ${S.page ? '' : 'disabled'}>←</button><span>${S.page + 1} из ${pages}</span><button data-go="1" aria-label="Дальше" ${S.page < pages - 1 ? '' : 'disabled'}>→</button>`;
    sketch(box);
  }
  function cook() {
    if (!S.picked.length && !S.shown) return;
    S.shown = !(S.shown && phone.matches);
    if (own()) S.how = 'all';
    S.page = 0;
    renderResults();
  }
  function aiNote(r) {
    const who = { claude: 'Claude', codex: 'Codex', gemini: 'Gemini' }[r.by] || 'ИИ';
    let host = ''; try { host = r.sourceTitle || new URL(r.source).hostname.replace(/^www\./, ''); } catch { /* ссылки нет */ }
    return `<div class="ainote"><p class="meta">Рецепт составил ${who}, проверяй на вкус и здравый смысл.${host ? ` Нашёл здесь: <a href="${esc(r.source)}" target="_blank" rel="noopener noreferrer">${esc(host)}</a>` : r.trend ? '' : ' Тренда под эти продукты не нашлось, блюдо придумано.'}</p>
      ${r.suggestions ? '<iframe class="google" title="Поиск Google" sandbox="allow-popups allow-popups-to-escape-sandbox"></iframe>' : ''}
      <p class="links"><button id="more">другое блюдо</button><button id="drop">удалить</button></p></div>`;
  }
  // мостик для js/ai.js
  WTC.app = {
    ask: () => ({ picked: S.picked, strict: S.strict, avoid: S.ai.slice(-12).map(r => r.name) }),
    addDish(r) {
      const id = 'ai' + Date.now();
      S.ai = [...S.ai, { ...r, id }];
      // храним двадцать последних и всё сохранённое
      S.ai = S.ai.filter((x, i) => i >= S.ai.length - 20 || S.kept.includes(x.id));
      S.how = 'ai'; S.shown = true; S.page = 0;
      save(); renderResults(); openRecipe(id);
    },
  };
  let toastTimer;
  function toast(text) {
    if (!text) return;
    const t = $('toast'); ($('sheet').open ? $('sheet').firstElementChild : document.body).append(t);
    t.textContent = text; t.classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 3500);
  }
  function openRecipe(id) {
    document.body.append($('toast')); // лист сейчас перерисуется, сообщение живёт отдельно
    const x = WTC.check(recipe(id), S.picked), r = x.recipe;
    // в строгом режиме необязательное, чего нет на столе, не показываем
    const items = x.items.filter(i => i.has || !i.opt || !S.strict);
    $('sheet').innerHTML = `<div class="paper" data-sketch="box">
      <button class="close" aria-label="Закрыть">✕</button>
      <h2 id="sheetTitle">${esc(r.name)}</h2>
      ${r.trend ? `<p class="trend">${esc(r.trend)}</p>` : ''}
      <p class="meta">${r.time} мин, ${WHERE[r.how]}, порций: ${r.serves}</p>
      <p class="acts"><button id="keep" data-sketch="box" aria-pressed="false"><span></span></button><button id="share" data-sketch="box"><span>поделиться картинкой</span></button></p>
      <div class="cols"><div><ul>${items.map(i => `<li class="${i.has ? 'has' : i.opt ? 'opt' : 'miss'}">${icon(i.use)}<span>${esc(nameOf(i.use))}<em>${esc(i.qty)}${i.use !== i.id ? ', в рецепте: ' + byId[i.id].name.toLowerCase() : ''}${i.has ? '' : i.opt ? ', по желанию' : ', нужно ещё'}</em></span></li>`).join('')}</ul>
      ${r.basics.length ? `<p class="meta">И как всегда: ${r.basics.join(', ')}.</p>` : ''}
      </div><ol>${r.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>${r.by ? aiNote(r) : ''}</div>`;
    const showKept = () => { const on = S.kept.includes(id); $('keep').setAttribute('aria-pressed', on); $('keep').querySelector('span').textContent = on ? '✓ сохранено' : 'сохранить'; };
    showKept();
    $('keep').onclick = () => { S.kept = S.kept.includes(id) ? S.kept.filter(k => k !== id) : [...S.kept, id]; save(); showKept(); renderResults(); };
    $('share').onclick = async () => {
      $('share').disabled = true;
      try { toast(await WTC.share(r, items.map(i => ({ id: i.use, name: nameOf(i.use), qty: i.qty + (i.opt ? ', по желанию' : '') })))); } catch { toast('Не получилось сделать картинку'); }
      if ($('share')) $('share').disabled = false;
    };
    if (r.by) {
      if (r.suggestions) $('sheet').querySelector('.google').srcdoc = r.suggestions;
      $('more').onclick = () => WTC.dish();
      $('drop').onclick = () => { S.ai = S.ai.filter(a => a.id !== r.id); S.kept = S.kept.filter(k => k !== r.id); if (!S.ai.length && S.how === 'ai') S.how = 'all'; save(); $('sheet').close(); renderResults(); };
    }
    if (!$('sheet').open) $('sheet').showModal();
    $('sheet').scrollTop = 0;
    sketch($('sheet'));
  }

  // --- события ---
  $('ajar').onclick = $('shut').onclick = closeDoor;
  $('door').onclick = () => { openDoor(); renderTable(); };
  $('cats').onclick = e => {
    const b = e.target.closest('[data-cat]'); if (!b) return;
    S.cat = b.dataset.cat; S.q = $('search').value = '';
    renderCats(); openDoor(); renderShelves(); renderTable();
    $('cats').querySelector(`[data-cat="${S.cat}"]`).focus();
  };
  $('search').oninput = e => { S.q = e.target.value; if (S.q) openDoor(); renderCats(); renderShelves(); };
  $('search').onkeydown = e => {
    if (e.key !== 'Enter' || !S.q.trim()) return;
    const first = visible().find(p => !S.picked.includes(p.id));
    if (first) { toggle(first.id); e.target.select(); }
  };
  $('inside').onclick = e => { const b = e.target.closest('.item'); if (b) toggle(b.dataset.id); };
  $('table').onclick = e => {
    const b = e.target.closest('.item'); if (b) toggle(b.dataset.id);
  };
  $('clear').onclick = () => { S.picked = []; S.shown = false; S.how = 'all'; save(); renderTable(); renderShelves(); renderResults(); };
  $('strict').checked = S.strict;
  $('strict').onchange = e => { S.strict = e.target.checked; S.page = 0; save(); renderTable(); renderResults(); };
  $('cook').onclick = cook;
  $('kept').onclick = () => { S.how = 'saved'; S.shown = true; S.page = 0; renderResults(); };
  $('results').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.recipe) return openRecipe(b.dataset.recipe);
    const sel = b.dataset.how ? `[data-how="${b.dataset.how}"]` : `[data-go="${b.dataset.go}"]`;
    if (b.dataset.how) { S.how = b.dataset.how; S.page = 0; } else S.page += +b.dataset.go;
    renderResults();
    $('results').querySelector(sel)?.focus();
  };
  $('sheet').onclick = e => { if (e.target === $('sheet') || e.target.closest('.close')) $('sheet').close(); };
  let timer;
  addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(renderResults, 120); });
  document.fonts?.ready.then(renderResults);

  setDoor(false); renderCats(); renderShelves(); renderTable(); sketch(document);
})();
