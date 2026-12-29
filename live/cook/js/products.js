/* Продукты. Чтобы добавить новый: строка здесь + рисунок с тем же id в icons.js
   [id, название, другие слова для поиска] */
window.WTC = window.WTC || {};

WTC.CATEGORIES = [
  { id: 'common', name: 'Частое' },
  { id: 'veg', name: 'Овощи' },
  { id: 'fruit', name: 'Фрукты' },
  { id: 'meat', name: 'Мясо и рыба' },
  { id: 'dairy', name: 'Молочное' },
  { id: 'grain', name: 'Крупы и мучное' },
  { id: 'other', name: 'Остальное' },
];

WTC.COMMON = ['egg', 'pasta', 'potato', 'rice', 'chicken', 'cheese', 'milk', 'onion', 'carrot', 'tomato',
  'bread', 'flour', 'butter', 'sourcream', 'mince', 'garlic', 'cucumber', 'buckwheat', 'sausages', 'sugar'];

(function () {
  const raw = {
    veg: [
      ['potato', 'Картошка', 'картофель'], ['carrot', 'Морковь', 'морковка'], ['onion', 'Лук', 'репчатый'],
      ['garlic', 'Чеснок'], ['tomato', 'Помидоры', 'томаты'], ['cucumber', 'Огурцы'],
      ['bellpepper', 'Сладкий перец', 'болгарский паприка'], ['cabbage', 'Капуста'], ['broccoli', 'Брокколи'],
      ['zucchini', 'Кабачок', 'цукини'], ['eggplant', 'Баклажан'], ['beet', 'Свёкла', 'буряк'],
      ['pumpkin', 'Тыква'], ['mushroom', 'Грибы', 'шампиньоны'], ['corn', 'Кукуруза'], ['peas', 'Горошек', 'горох'],
      ['radish', 'Редис', 'редиска'], ['lettuce', 'Салат', 'листья'], ['greens', 'Зелень', 'укроп петрушка'],
      ['greenonion', 'Зелёный лук'],
    ],
    fruit: [
      ['apple', 'Яблоки'], ['banana', 'Бананы'], ['lemon', 'Лимон'], ['orange', 'Апельсины', 'мандарины'],
      ['pear', 'Груши'], ['peach', 'Персики'], ['grape', 'Виноград'], ['strawberry', 'Клубника'],
      ['blueberry', 'Черника', 'ягоды голубика'], ['cherry', 'Вишня', 'черешня'], ['avocado', 'Авокадо'],
      ['kiwi', 'Киви'], ['pineapple', 'Ананас'], ['watermelon', 'Арбуз'], ['raisins', 'Изюм'],
      ['walnut', 'Орехи', 'грецкие'],
    ],
    meat: [
      ['chicken', 'Куриное филе', 'курица грудка'], ['drumstick', 'Куриные ножки', 'курица голень'],
      ['mince', 'Фарш'], ['pork', 'Свинина', 'мясо'], ['beef', 'Говядина', 'мясо стейк'], ['bacon', 'Бекон', 'сало'],
      ['sausages', 'Сосиски'], ['salami', 'Колбаса', 'салями'], ['ham', 'Ветчина'], ['fish', 'Белая рыба', 'треска хек минтай'],
      ['salmon', 'Красная рыба', 'лосось сёмга форель'], ['shrimp', 'Креветки'], ['tuna', 'Тунец', 'консервы'],
      ['crabsticks', 'Крабовые палочки'],
    ],
    dairy: [
      ['egg', 'Яйца', 'яйцо'], ['milk', 'Молоко'], ['butter', 'Сливочное масло'], ['cheese', 'Сыр', 'твёрдый гауда'],
      ['curd', 'Творог', 'кварк'], ['sourcream', 'Сметана', 'шманд'], ['cream', 'Сливки'], ['kefir', 'Кефир'],
      ['yogurt', 'Йогурт'], ['mozzarella', 'Моцарелла', 'сыр'], ['feta', 'Фета', 'сыр брынза'],
      ['condensed', 'Сгущёнка', 'сгущенное молоко'],
    ],
    grain: [
      ['pasta', 'Макароны', 'паста'], ['spaghetti', 'Спагетти', 'паста макароны'], ['noodles', 'Лапша'], ['rice', 'Рис'],
      ['buckwheat', 'Гречка'], ['oats', 'Овсянка', 'овсяные хлопья'], ['semolina', 'Манка'], ['flour', 'Мука'],
      ['bread', 'Хлеб', 'тост батон'], ['lavash', 'Лаваш', 'тортилья'], ['puff', 'Слоёное тесто'],
      ['beans', 'Фасоль'], ['lentils', 'Чечевица'], ['chickpeas', 'Нут'],
    ],
    other: [
      ['sugar', 'Сахар'], ['blackpepper', 'Чёрный перец', 'молотый'], ['spices', 'Специи', 'приправа'], ['soy', 'Соевый соус'],
      ['ketchup', 'Кетчуп'], ['mayo', 'Майонез'], ['mustard', 'Горчица'], ['tomatopaste', 'Томатная паста'],
      ['vinegar', 'Уксус'], ['honey', 'Мёд'], ['jam', 'Варенье', 'джем'], ['peanutbutter', 'Арахисовая паста'],
      ['olives', 'Оливки', 'маслины'], ['pickles', 'Солёные огурцы', 'маринованные'], ['chocolate', 'Шоколад'], ['cocoa', 'Какао'],
      ['bakingpowder', 'Разрыхлитель', 'сода'], ['yeast', 'Дрожжи'], ['ginger', 'Имбирь'],
    ],
  };
  WTC.PRODUCTS = [];
  for (const cat in raw) for (const [id, name, also = ''] of raw[cat]) WTC.PRODUCTS.push({ id, name, also, cat });
  WTC.byId = Object.fromEntries(WTC.PRODUCTS.map(p => [p.id, p]));
})();
