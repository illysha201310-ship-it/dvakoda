/* Первая страница: что это и как работает. Показывается при первом заходе, потом открывается по названию сверху. */
(function () {
  const $ = id => document.getElementById(id), KEY = 'what-to-cook-seen';
  const { gen, icon, RECIPES, PRODUCTS } = WTC;

  // ---------- рисунки к трём шагам, поле 220x170 ----------
  const o = { roughness: 1, bowing: 1, strokeWidth: 1.6, stroke: 'ink' };
  const shade = { fill: 'shade', fillStyle: 'hachure', hachureGap: 4, fillWeight: .9, hachureAngle: -48 };
  let seed = 5;
  const p = (d, extra) => (extra?.bare ? '' : `<path class="i-paper" d="${d}"/>`) + gen.toPaths(gen.path(d, { ...o, seed: seed++, ...extra }))
    .map(q => `<path class="${q.stroke === 'shade' ? 's-shade' : 's-ink'}" d="${q.d}" stroke-width="${q.strokeWidth}"/>`).join('');
  const line = (d, w = 1.2) => p(d, { bare: true, strokeWidth: w, roughness: .7 });
  const food = (id, x, y, s) => icon(id).replace('class="icon"', `class="food" x="${x}" y="${y}" width="${s}" height="${s * 1.03}"`);
  const scene = body => `<svg class="scene" viewBox="0 0 220 170" aria-hidden="true">${body}</svg>`;
  const SCENES = [
    // холодильник с открытой дверцей
    scene(p('M74 158 L76 167 H86 L88 158 Z', shade) + p('M152 158 L154 167 H164 L166 158 Z', shade)
      + p('M80 6 H160 Q172 6 172 18 V146 Q172 158 160 158 H80 Q68 158 68 146 V18 Q68 6 80 6 Z') + p('M76 44 H164 V150 H76 Z', { strokeWidth: 1.1 })
      + line('M69 36 H171') + line('M80 16 V26', 2.4)
      + p('M74 46 L40 34 V160 L74 148 Z') + p('M39 78 H31 V112 H39', { bare: true, strokeWidth: 2.2 }) + line('M46 84 L70 88 M46 126 L70 122')
      + food('milk', 81, 48, 34) + food('cheese', 121, 50, 34) + line('M77 85 H163', 1.8)
      + food('tomato', 81, 89, 32) + food('egg', 121, 89, 32) + line('M77 124 H163', 1.8) + food('carrot', 86, 124, 24) + food('broccoli', 126, 124, 24)),
    // стол с продуктами и галочкой
    scene(p('M34 112 L38 164 H48 L51 112 Z', shade) + p('M169 112 L172 164 H182 L186 112 Z', shade)
      + p('M38 26 H182 L212 100 H8 Z') + p('M8 100 H212 V113 H8 Z', shade)
      + food('pasta', 44, 42, 42) + food('tomato', 90, 38, 42) + food('cheese', 136, 42, 42)
      + p('M88 128 H110 V150 H88 Z', { strokeWidth: 1.8 }) + p('M92 138 L99 147 L116 122', { bare: true, strokeWidth: 3 }) + line('M122 140 Q132 137 146 140')),
    // листок с рецептом и сковорода
    scene(p('M62 6 H158 V150 H62 Z') + line('M76 24 Q104 20 134 24', 2.6) + line('M76 42 H144 M76 54 H138 M76 66 H146 M76 78 H128')
      + p('M150 116 L212 104 Q217 106 214 112 L152 126 Z', shade)
      + p('M44 104 H156 Q156 150 132 152 H68 Q44 150 44 104 Z', shade) + gen.toPaths(gen.ellipse(100, 104, 114, 32, { ...o, seed: 40 })).map(q => `<ellipse class="i-paper" cx="100" cy="104" rx="57" ry="16"/><path class="s-ink" d="${q.d}" stroke-width="${q.strokeWidth}"/>`).join('')
      + food('pasta', 58, 86, 28) + food('tomato', 88, 86, 26) + food('shrimp', 114, 86, 26)),
  ];
  const STEPS = ['Открой холодильник и выложи на стол, что есть дома', 'Отметь, готовить только из этого или часть продуктов докупить', 'Выбирай рецепт: сначала те, где больше всего твоих продуктов'];
  $('steps').innerHTML = SCENES.map((s, i) => `<li>${s}<p>${STEPS[i]}</p></li>`).join('');

  const forms = n => { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? 0 : a > 1 && a < 5 && (b < 12 || b > 14) ? 1 : 2; };
  $('count').textContent = `${RECIPES.length} ${['рецепт', 'рецепта', 'рецептов'][forms(RECIPES.length)]}`;
  $('goods').textContent = `${PRODUCTS.length} ${['продукт', 'продукта', 'продуктов'][forms(PRODUCTS.length)]}`;

  // ---------- показать и спрятать ----------
  function show(on) {
    document.body.classList.toggle('welcome', on);
    $('landing').inert = !on;
    $('page').inert = on;
    if (on) $('landing').scrollTop = 0;
  }
  let seen = false;
  try { seen = localStorage.getItem(KEY) === '1'; } catch { /* покажем ещё раз */ }
  show(!seen);
  WTC.sketch($('landing'));
  $('start').onclick = () => {
    try { localStorage.setItem(KEY, '1'); } catch { /* не страшно */ }
    show(false); $('search').focus({ preventScroll: true }); $('search').blur();
  };
  $('home').onclick = () => { show(true); $('start').focus({ preventScroll: true }); };
})();
