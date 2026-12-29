/* Подбор рецептов. Ничего не знает про экран, поэтому пригодится и для проверки ответов ИИ. */
WTC.check = function (recipe, picked) {
  const have = new Set(picked), items = [], used = new Set();
  for (const n of recipe.need) {
    const got = [n.id, ...n.or].find(id => have.has(id));
    if (got) used.add(got);
    items.push({ ...n, use: got || n.id, has: !!got });
  }
  return { recipe, items, used: [...used], missing: items.filter(i => !i.has && !i.opt) };
};

/* strict = true: только эти продукты. Иначе: они основа, остальное можно докупить. */
WTC.findRecipes = function (picked, strict) {
  const all = WTC.RECIPES.map(r => WTC.check(r, picked)).filter(x => x.used.length);
  const byFit = (a, b) => b.used.length - a.used.length || a.missing.length - b.missing.length || a.recipe.time - b.recipe.time;
  if (!strict) {
    // основа: в блюдо должна идти хотя бы половина выбранного (но не больше трёх), иначе показываем что есть
    const half = Math.min(3, Math.ceil(picked.length / 2));
    const base = all.filter(x => x.used.length >= half && x.missing.length <= 4);
    return { exact: (base.length ? base : all).sort(byFit), almost: [] };
  }
  const exact = all.filter(x => !x.missing.length).sort(byFit);
  // чего-то не хватает: сначала блюда, где больше всего твоих продуктов, потом где меньше докупать
  const almost = exact.length ? [] : all.filter(x => x.missing.length <= 3).sort(byFit).slice(0, 24);
  return { exact, almost };
};
