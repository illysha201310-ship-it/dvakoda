/* Рисунки продуктов. Поле 64x64, линии «от руки» делает rough.js.
   p(контур, цвет)  e(x, y, ширина, высота, цвет)  l(тонкая линия) */
(function () {
  const C = { red: '#d8685a', orange: '#e2954c', yellow: '#e0b93c', green: '#7fae69', dark: '#5f9468', purple: '#8d77b3',
    brown: '#ab8159', pink: '#e29a98', blue: '#86aed0', cream: '#d9c08a', grey: '#b4b4ae', plum: '#a8546f' };
  const p = (d, c) => ({ t: 'p', d, c: C[c] });
  const e = (x, y, w, h, c) => ({ t: 'e', x, y, w, h, c: C[c] });
  const l = d => ({ t: 'l', d });
  const dots = (...xy) => xy.map(([x, y]) => l(`M${x} ${y} l1.6 .8`));

  // Упаковки
  const jar = (c, ...extra) => [p('M18 20 Q14 22 14 28 V54 Q14 60 20 60 H44 Q50 60 50 54 V28 Q50 22 46 20 Z', c), p('M18 11 H46 V20 H18 Z'), l('M25 12 V19 M32 12 V19 M39 12 V19'), ...extra];
  const bottle = (c, ...extra) => [p('M27 6 H37 V20 Q46 26 46 34 V60 H18 V34 Q18 26 27 20 Z', c), l('M27 12 H37'), ...extra];
  const carton = (c, ...extra) => [p('M17 24 L24 11 H40 L47 24 V60 H17 Z', c), l('M17 24 H47'), p('M24 6 H40 V11 H24 Z'), ...extra];
  const bag = (c, ...extra) => [p('M16 16 Q14 38 13 58 Q32 63 51 58 Q50 38 48 16 Q32 20 16 16 Z', c), p('M17 9 Q32 13 47 9 L48 16 Q32 20 16 16 Z'), ...extra];
  const tub = (c, ...extra) => [p('M14 28 L18 60 H46 L50 28 Z', c), p('M11 21 H53 V28 H11 Z'), ...extra];
  const can = (c, ...extra) => [p('M12 26 V52 Q12 60 32 60 Q52 60 52 52 V26', c), e(32, 25, 40, 13), ...extra];
  const bowl = (c, ...extra) => [p('M12 38 Q20 18 32 18 Q45 18 52 38 Z', c), p('M7 38 H57 Q54 60 32 60 Q10 60 7 38 Z'), ...extra];
  const box = (c, ...extra) => [p('M14 12 H50 V60 H14 Z', c), l('M14 20 H50'), ...extra];
  const label = 'M20 34 H44 V50 H20 Z';

  const I = {
    potato: [p('M12 42 Q8 24 26 20 Q46 14 54 32 Q58 52 38 58 Q18 62 12 42 Z', 'brown'), ...dots([24, 32], [38, 28], [44, 42], [28, 47], [36, 40])],
    carrot: [p('M22 24 Q32 18 42 25 Q40 44 30 61 Q21 44 22 24 Z', 'orange'), l('M24 33 L31 34 M39 38 L33 39 M26 45 L31 46'), l('M31 22 Q24 12 19 9 M32 21 Q32 10 32 5 M34 21 Q40 13 46 10')],
    onion: [p('M32 18 Q54 26 53 43 Q50 58 32 59 Q14 58 11 43 Q10 26 32 18 Z', 'orange'), l('M32 19 Q20 38 27 58 M32 19 Q44 38 37 58 M32 18 Q30 10 27 6 M32 18 Q34 11 37 7')],
    garlic: [p('M32 20 Q36 27 47 34 Q56 46 44 57 Q32 61 20 57 Q8 46 17 34 Q28 27 32 20 Z', 'cream'), l('M32 22 Q22 40 27 58 M32 22 Q42 40 37 58'), p('M29 21 L30 7 H35 L35 21')],
    tomato: [p('M32 23 Q54 14 57 36 Q57 58 32 59 Q7 58 7 36 Q10 14 32 23 Z', 'red'), p('M32 23 L22 17 L30 18 L32 9 L35 18 L43 16 Z', 'green')],
    cucumber: [p('M10 50 Q4 42 14 36 L42 13 Q53 6 58 14 Q62 22 52 29 L24 53 Q16 58 10 50 Z', 'green'), ...dots([22, 43], [32, 35], [42, 27], [28, 47], [44, 19], [48, 25])],
    bellpepper: [p('M32 22 Q42 14 52 23 Q59 34 49 52 Q44 61 38 56 Q32 61 26 56 Q18 61 14 51 Q5 33 13 23 Q22 14 32 22 Z', 'red'), l('M25 26 Q20 40 26 55 M40 26 Q44 40 38 55'), p('M29 22 Q31 14 27 8 L34 7 Q36 15 35 22 Z', 'green')],
    cabbage: [e(32, 37, 48, 44, 'green'), l('M32 59 Q30 38 32 18 M32 46 Q20 42 14 30 M32 40 Q46 38 50 26 M31 54 Q18 54 10 44 M33 54 Q46 54 54 44')],
    broccoli: [p('M26 40 L24 60 H40 L38 40 Z', 'cream'), p('M10 32 Q8 20 20 20 Q22 8 34 11 Q46 8 47 20 Q59 22 54 33 Q52 44 40 41 Q32 46 24 41 Q12 44 10 32 Z', 'dark'), l('M20 30 Q24 26 28 30 M36 24 Q40 20 44 24 M38 34 Q42 31 46 34 M28 19 Q31 16 34 19')],
    zucchini: [p('M8 52 Q4 44 14 38 L46 16 L54 24 L24 52 Q14 60 8 52 Z', 'dark'), p('M46 16 L51 8 L59 14 L54 24 Z', 'green'), l('M16 46 L46 23 M20 50 L50 26')],
    eggplant: [p('M42 18 Q50 24 48 38 Q44 60 24 59 Q6 56 10 40 Q14 30 26 27 Q33 25 35 18 Z', 'purple'), p('M33 22 L34 14 L42 11 L50 20 L44 23 L40 20 Z', 'green'), l('M41 12 Q44 6 50 5'), l('M17 42 Q19 35 26 33')],
    beet: [p('M32 28 Q53 27 52 42 Q48 55 35 57 L32 63 L29 57 Q14 54 12 42 Q12 27 32 28 Z', 'plum'), l('M29 28 Q26 16 20 7 M32 28 V6 M35 28 Q38 16 45 8'), p('M20 7 Q12 12 20 20 Q27 16 20 7 Z', 'green'), p('M45 8 Q52 13 44 21 Q37 16 45 8 Z', 'green')],
    pumpkin: [p('M32 24 Q58 16 60 40 Q58 60 32 58 Q6 60 4 40 Q6 16 32 24 Z', 'orange'), l('M32 24 Q22 40 32 58 M32 24 Q42 40 32 58 M22 23 Q8 40 22 58 M42 23 Q56 40 42 58'), p('M29 23 Q30 14 25 10 L32 7 Q36 14 35 23 Z', 'green')],
    mushroom: [p('M24 36 Q26 50 22 58 Q32 62 42 58 Q38 50 40 36 Z', 'cream'), p('M7 36 Q8 12 32 11 Q56 12 57 36 Q32 42 7 36 Z', 'brown'), l('M20 24 Q23 19 28 18')],
    corn: [p('M32 6 Q44 14 43 36 Q42 54 32 58 Q22 54 21 36 Q20 14 32 6 Z', 'yellow'), l('M27 12 V52 M32 8 V56 M37 12 V52 M23 20 H41 M22 28 H42 M22 36 H42 M23 44 H41'), p('M32 61 Q12 56 13 30 Q24 38 32 61 Z', 'green'), p('M32 61 Q52 56 51 30 Q40 38 32 61 Z', 'green')],
    peas: [p('M6 26 Q14 56 40 52 Q54 48 59 30 Q48 40 32 38 Q16 36 6 26 Z', 'green'), e(22, 41, 10, 10, 'green'), e(33, 44, 11, 11, 'green'), e(44, 42, 10, 10, 'green'), l('M6 26 Q3 21 5 16')],
    radish: [p('M32 30 Q48 28 48 42 Q46 54 34 56 L31 63 L29 56 Q16 53 16 42 Q17 28 32 30 Z', 'pink'), p('M31 30 Q14 24 16 8 Q30 12 31 30 Z', 'green'), p('M33 30 Q36 12 49 8 Q51 24 33 30 Z', 'green')],
    lettuce: [p('M32 60 Q18 58 12 46 Q4 40 10 30 Q8 18 20 16 Q26 5 36 10 Q50 8 51 22 Q61 30 54 42 Q50 57 32 60 Z', 'green'), l('M32 59 Q30 36 33 17 M31 46 L19 36 M32 46 L45 36 M31 34 L22 25 M32 34 L42 25')],
    greens: [l('M32 62 Q30 40 32 10 M31 54 Q18 44 15 30 M32 54 Q46 44 49 30'), p('M32 4 Q40 11 32 20 Q24 11 32 4 Z', 'green'), p('M15 20 Q24 26 17 36 Q6 31 15 20 Z', 'green'), p('M49 20 Q58 31 47 36 Q40 26 49 20 Z', 'green'), p('M31 30 Q22 30 21 20 Q31 20 31 30 Z', 'dark'), p('M32 38 Q41 38 43 28 Q33 28 32 38 Z', 'dark')],
    greenonion: [p('M27 60 Q22 52 27 44 L18 6 L24 6 L32 40 L38 4 L44 5 L37 44 Q42 52 37 60 Q32 63 27 60 Z', 'green'), l('M32 40 V60 M29 62 L27 64 M35 62 L37 64'), p('M24 48 H40 V52 H24 Z')],

    apple: [p('M32 22 Q50 12 55 32 Q55 54 40 59 Q32 56 24 59 Q9 54 9 32 Q14 12 32 22 Z', 'red'), l('M32 22 Q31 13 35 7'), p('M35 14 Q42 5 50 9 Q45 18 35 14 Z', 'green')],
    banana: [p('M14 12 L20 10 Q22 34 54 42 L56 48 Q38 60 22 48 Q10 36 14 12 Z', 'yellow'), l('M17 22 Q22 44 52 47')],
    lemon: [p('M8 42 Q8 24 26 18 Q42 12 50 20 L57 18 L55 26 Q58 44 42 52 Q26 60 14 51 L8 52 Z', 'yellow'), ...dots([24, 34], [34, 28], [42, 36], [30, 44])],
    orange: [e(32, 36, 48, 47, 'orange'), l('M29 15 L35 18 M35 14 L30 18'), ...dots([22, 32], [32, 28], [42, 36], [28, 46], [38, 49]), p('M34 13 Q42 4 50 8 Q46 17 34 13 Z', 'green')],
    pear: [p('M32 14 Q40 14 41 26 Q54 36 51 48 Q46 60 32 60 Q18 60 13 48 Q10 36 23 26 Q24 14 32 14 Z', 'green'), l('M32 14 Q32 8 36 4')],
    peach: [p('M32 20 Q52 12 56 34 Q54 56 32 60 Q10 56 8 34 Q12 12 32 20 Z', 'orange'), l('M32 20 Q22 36 34 54'), p('M32 18 Q40 5 54 9 Q48 20 32 18 Z', 'green')],
    grape: [...[[22, 25], [34, 24], [45, 26], [27, 36], [39, 36], [33, 47], [21, 45], [30, 57]].slice(0, 6).map(([x, y]) => e(x, y, 13, 13, 'purple')), e(33, 58, 11, 11, 'purple'), l('M34 17 Q33 10 37 5'), p('M35 13 Q46 4 54 11 Q48 20 35 13 Z', 'green')],
    strawberry: [p('M32 22 Q54 16 52 34 Q46 52 32 61 Q18 52 12 34 Q10 16 32 22 Z', 'red'), p('M32 23 L18 20 L25 14 L29 16 L32 8 L36 16 L41 13 L46 20 Z', 'green'), ...dots([22, 32], [32, 32], [42, 32], [26, 42], [37, 42], [31, 51])],
    blueberry: [e(21, 42, 24, 24, 'blue'), e(43, 44, 24, 24, 'blue'), e(33, 25, 24, 24, 'blue'), l('M30 21 L33 24 L37 21 M18 38 L21 41 L25 38 M40 40 L43 43 L47 40')],
    cherry: [e(20, 48, 23, 22, 'red'), e(45, 46, 23, 22, 'red'), l('M20 37 Q24 20 38 8 M45 35 Q44 20 38 8'), p('M38 8 Q50 3 58 12 Q47 19 38 8 Z', 'green')],
    avocado: [p('M32 6 Q42 7 45 24 Q55 36 50 49 Q44 61 32 61 Q20 61 14 49 Q9 36 19 24 Q22 7 32 6 Z', 'green'), e(32, 43, 19, 20, 'brown')],
    kiwi: [e(32, 35, 50, 46, 'green'), e(32, 35, 42, 38), e(32, 35, 11, 9), ...dots([22, 30], [24, 41], [32, 25], [41, 30], [40, 41], [32, 46])],
    pineapple: [p('M32 24 Q49 24 48 43 Q46 61 32 61 Q18 61 16 43 Q15 24 32 24 Z', 'yellow'), l('M19 32 L40 58 M27 25 L47 49 M45 32 L24 58 M37 25 L17 49'), p('M32 25 L18 14 L27 15 L25 4 L32 12 L40 3 L38 15 L47 13 Z', 'green')],
    watermelon: [p('M5 26 Q8 56 32 57 Q56 56 59 26 Z', 'red'), l('M10 27 Q13 51 32 52 Q51 51 54 27'), ...dots([22, 34], [32, 34], [42, 34], [27, 42], [37, 42])],
    raisins: [e(18, 48, 15, 11, 'plum'), e(33, 51, 15, 11, 'plum'), e(48, 47, 14, 11, 'plum'), e(26, 38, 14, 11, 'plum'), e(41, 36, 15, 11, 'plum'), l('M15 48 L21 47 M30 52 L36 50 M24 38 L29 37 M38 37 L44 35')],
    walnut: [e(32, 37, 46, 44, 'brown'), l('M32 15 Q29 36 32 59 M27 22 Q16 28 24 36 Q13 42 25 52 M37 22 Q48 28 40 36 Q51 42 39 52')],

    chicken: [p('M9 40 Q8 22 28 19 Q46 13 55 26 Q60 40 46 48 Q36 60 20 56 Q10 52 9 40 Z', 'pink'), l('M18 40 Q28 30 46 29 M24 48 Q32 40 44 39')],
    drumstick: [p('M36 34 Q24 44 14 32 Q8 18 22 10 Q38 6 44 20 Q46 28 36 34 Z', 'orange'), p('M38 32 L50 46 Q58 44 58 51 Q57 55 53 54 Q54 60 49 60 Q43 59 45 51 L33 36 Z', 'cream'), l('M18 22 Q21 15 28 14')],
    mince: [p('M8 48 Q4 38 14 34 Q14 22 26 23 Q32 14 42 22 Q54 22 52 34 Q61 40 55 49 Z', 'red'), l('M16 42 Q20 36 25 42 Q30 48 34 41 M28 31 Q33 26 37 32 Q42 37 46 30 M40 44 Q45 39 49 44'), p('M4 49 H60 L54 57 H10 Z')],
    pork: [p('M10 30 Q14 14 34 15 Q54 14 56 32 Q56 50 40 51 Q28 60 16 52 Q8 44 10 30 Z', 'pink'), l('M16 32 Q20 21 34 21 Q49 20 50 33 Q49 45 38 45'), e(24, 40, 11, 9)],
    beef: [p('M8 34 Q8 16 28 17 Q44 10 55 22 Q62 38 48 50 Q30 60 16 52 Q8 46 8 34 Z', 'red'), l('M32 24 V44 M24 24 Q32 30 40 24'), l('M14 38 Q15 46 24 50 M48 26 Q54 36 46 45')],
    bacon: [p('M10 16 Q20 8 30 16 Q42 24 54 15 V27 Q42 36 30 28 Q20 20 10 28 Z', 'red'), p('M10 38 Q20 30 30 38 Q42 46 54 37 V49 Q42 58 30 50 Q20 42 10 50 Z', 'red'), l('M10 22 Q20 14 30 22 Q42 30 54 21 M10 44 Q20 36 30 44 Q42 52 54 43')],
    sausages: [p('M10 30 Q6 20 16 19 Q32 28 48 14 Q59 14 55 25 Q36 42 16 34 Q12 33 10 30 Z', 'orange'), p('M10 50 Q6 40 16 39 Q32 48 48 34 Q59 34 55 45 Q36 62 16 54 Q12 53 10 50 Z', 'orange'), l('M57 17 L61 14 M57 37 L61 34 M8 24 L4 22 M8 44 L4 42')],
    salami: [p('M20 16 H46 Q58 20 58 36 Q58 52 46 56 H20 Z', 'red'), e(20, 36, 24, 40, 'pink'), ...dots([16, 28], [22, 34], [16, 42], [23, 46], [21, 24])],
    ham: [p('M8 38 Q8 16 32 16 Q56 16 56 38 Q56 54 32 54 Q8 54 8 38 Z', 'pink'), l('M14 38 Q14 22 32 22 Q50 22 50 38 Q50 48 32 48'), e(26, 36, 9, 8)],
    fish: [p('M5 36 Q20 14 42 32 L58 20 Q54 36 58 52 L42 40 Q20 58 5 36 Z', 'grey'), l('M20 26 Q25 36 20 46 M28 32 Q31 36 28 40 M35 32 Q38 36 35 40'), e(14, 33, 3, 3)],
    salmon: [p('M8 24 Q30 10 56 22 Q60 34 54 46 Q30 38 10 48 Q4 36 8 24 Z', 'orange'), l('M18 21 Q23 32 19 44 M28 18 Q33 30 29 41 M38 18 Q43 30 39 41 M48 20 Q52 32 48 43'), l('M10 48 Q30 43 54 46 L54 50 Q30 47 11 53 Z')],
    shrimp: [p('M46 16 Q18 8 11 30 Q8 54 32 55 L38 60 L42 52 L38 45 Q24 46 25 34 Q30 26 46 29 Q56 24 46 16 Z', 'orange'), l('M34 14 L33 27 M21 19 L28 29 M12 32 L25 34 M18 48 L28 42 M52 18 Q60 14 60 6 M50 16 Q54 10 52 4'), e(46, 21, 2.5, 2.5)],
    tuna: can('blue', p('M20 45 Q28 36 38 44 L45 39 V51 L38 47 Q28 54 20 45 Z'), l('M32 21 Q38 23 34 26')),
    crabsticks: [p('M10 20 L46 12 L50 22 L14 30 Z', 'red'), p('M12 36 L48 28 L52 38 L16 46 Z', 'red'), p('M14 51 L50 44 L54 54 L18 61 Z', 'red'), l('M12 26 L48 18 M14 42 L50 34 M16 57 L52 50')],

    egg: [p('M23 16 Q37 18 39 40 Q38 57 23 57 Q8 57 7 40 Q9 18 23 16 Z', 'cream'), p('M44 27 Q56 30 58 46 Q57 59 45 59 Q36 59 33 53', 'cream'), l('M39 32 Q41 28 44 27')],
    milk: carton('blue', p('M24 38 Q32 28 40 38 Q42 50 32 51 Q22 50 24 38 Z')),
    butter: [p('M8 34 L42 26 L57 34 V48 L22 57 L8 49 Z', 'yellow'), l('M8 34 L22 42 L57 34 M22 42 V57'), l('M33 39 V54')],
    cheese: [p('M6 40 L42 16 Q56 24 58 40 Z', 'yellow'), p('M6 40 H58 V56 H6 Z', 'yellow'), e(20, 48, 8, 7), e(40, 47, 10, 8), e(41, 30, 9, 6)],
    curd: bowl(null, l('M20 34 Q24 28 28 34 M30 28 Q34 22 38 28 M36 35 Q40 29 45 35 M26 25 Q29 21 32 25')),
    sourcream: tub('blue', p('M24 44 Q24 38 32 36 Q33 40 37 41 Q42 46 34 50 Q24 51 24 44 Z')),
    cream: carton('pink', l('M23 48 Q32 28 41 48 Q32 53 23 48 M27 41 Q32 45 37 41')),
    kefir: bottle('green', p('M18 38 H46 V52 H18 Z'), l('M24 45 Q28 41 32 45 Q36 49 40 45')),
    yogurt: tub('pink', e(32, 44, 13, 12, 'red'), l('M32 38 Q33 34 36 33'), l('M42 21 L49 6 L53 8')),
    mozzarella: [e(26, 34, 36, 34, 'cream'), e(46, 47, 24, 22, 'cream'), l('M16 30 Q19 23 26 22 M40 44 Q42 40 46 40'), p('M14 53 Q20 44 32 54 Q22 62 14 53 Z', 'green')],
    feta: [p('M10 30 L36 20 L55 29 V46 L29 57 L10 47 Z', 'cream'), l('M10 30 L29 39 L55 29 M29 39 V57'), ...dots([18, 41], [23, 47], [37, 44], [46, 39], [33, 29], [40, 27])],
    condensed: can('blue', p('M14 36 Q32 44 50 36 V48 Q32 56 14 48 Z'), l('M26 45 Q32 40 38 45')),

    pasta: [p('M8 18 L24 26 L40 18 V40 L24 32 L8 40 Z', 'yellow'), l('M22 26 V32 M26 26 V32'), p('M28 44 L42 50 L57 42 V60 L42 55 L28 61 Z', 'yellow'), l('M40 50 V55 M44 50 V55')],
    spaghetti: [p('M22 6 L29 32 L20 60 H44 L35 32 L42 6 Z', 'yellow'), l('M27 6 L31 32 L26 60 M32 6 V60 M37 6 L33 32 L38 60'), p('M26 29 H38 V36 H26 Z', 'red')],
    noodles: bowl('yellow', l('M16 35 Q20 24 26 32 Q30 40 34 28 Q39 20 42 32 Q45 38 48 33 M23 25 Q28 18 33 25'), l('M36 26 L52 5 M41 27 L58 9')),
    rice: bag('cream', ...dots([26, 32], [35, 30], [30, 38], [40, 39], [23, 41], [33, 46], [25, 50], [41, 49])),
    buckwheat: bag('brown', l('M26 36 L29 30 L32 36 Z M36 42 L39 36 L42 42 Z M24 50 L27 44 L30 50 Z M35 54 L38 48 L41 54 Z')),
    oats: box('cream', e(26, 33, 9, 7), e(38, 36, 9, 7), e(28, 45, 9, 7), e(39, 50, 9, 7)),
    semolina: bag('yellow', p(label), l('M26 45 Q32 36 38 45 M24 45 H40')),
    flour: bag(null, p(label), l('M32 48 V37 M32 41 L28 38 M32 41 L36 38 M32 46 L28 43 M32 46 L36 43')),
    bread: [p('M10 30 Q4 14 22 15 H42 Q60 14 54 30 V56 H10 Z', 'brown'), l('M16 29 Q12 20 23 20 H41 Q52 20 48 29 V51 H16 Z')],
    lavash: [p('M12 14 Q22 8 30 14 L52 48 Q50 58 40 58 L16 26 Q10 22 12 14 Z', 'cream'), l('M17 20 Q21 13 27 18 Q26 23 21 21'), ...dots([28, 30], [36, 36], [34, 44], [42, 48])],
    puff: [p('M8 30 L36 20 L57 28 L28 40 Z', 'cream'), p('M8 30 V46 L28 57 V40 Z', 'cream'), p('M28 57 L57 44 V28 L28 40 Z', 'cream'), l('M8 36 L28 46 L57 34 M8 41 L28 51 L57 39')],
    beans: [p('M12 28 Q14 16 26 20 Q32 24 36 34 Q34 42 26 38 Q12 40 12 28 Z', 'plum'), p('M34 46 Q34 34 46 34 Q58 38 54 50 Q48 60 40 56 Q34 54 34 46 Z', 'plum'), p('M10 50 Q14 42 24 46 Q32 52 26 58 Q12 62 10 50 Z', 'plum')],
    lentils: bowl('orange', e(25, 30, 7, 5), e(36, 27, 7, 5), e(41, 34, 7, 5), e(31, 35, 7, 5), e(20, 35, 6, 4)),
    chickpeas: [e(20, 45, 19, 18, 'cream'), e(43, 46, 20, 19, 'cream'), e(32, 27, 19, 18, 'cream'), l('M32 18 Q30 23 33 26 M20 36 Q18 41 21 44 M43 37 Q41 42 44 45')],

    sugar: [p('M8 40 L22 34 L36 40 V54 L22 60 L8 54 Z'), l('M8 40 L22 46 L36 40 M22 46 V60'), p('M30 22 L43 16 L56 22 V35 L43 41 L30 35 Z', 'blue'), l('M30 22 L43 28 L56 22 M43 28 V41')],
    blackpepper: [p('M22 24 H42 L46 60 H18 Z', 'grey'), p('M20 24 Q20 8 32 8 Q44 8 44 24 Z'), ...dots([27, 15], [32, 13], [36, 16], [31, 18]), ...dots([26, 40], [34, 36], [38, 46], [28, 50], [34, 54])],
    spices: jar('orange', p(label), l('M26 46 Q26 38 38 38 Q38 46 26 46 M26 46 L34 41')),
    soy: bottle('brown', p('M18 38 H46 V52 H18 Z'), e(32, 45, 8, 7)),
    ketchup: [p('M22 20 H42 Q48 28 46 40 V60 H18 V40 Q16 28 22 20 Z', 'red'), p('M29 5 H35 L40 20 H24 Z'), e(32, 42, 14, 13)],
    mayo: [p('M14 22 H50 L46 58 H18 Z', 'yellow'), p('M26 6 H38 V14 H26 Z'), l('M26 14 L14 22 M38 14 L50 22'), e(32, 40, 15, 12)],
    mustard: jar('yellow', p(label), l('M25 42 Q29 38 32 42 Q35 46 39 42')),
    tomatopaste: can('red', e(32, 46, 15, 13, 'red'), l('M32 39 L29 36 M32 39 L35 36')),
    vinegar: bottle(null, p('M18 38 H46 V54 H18 Z'), l('M32 40 Q26 47 32 51 Q38 47 32 40')),
    honey: jar('orange', l('M32 32 L38 35 V42 L32 45 L26 42 V35 Z M32 45 V52 M38 42 L44 45 M26 42 L20 45')),
    jam: jar('red', p('M14 22 Q18 8 32 9 Q46 8 50 22 Q32 26 14 22 Z', 'pink'), e(32, 43, 14, 12)),
    peanutbutter: jar('brown', p(label), l('M24 42 Q24 38 28 38 Q32 40 36 38 Q41 38 41 42 Q41 46 36 46 Q32 44 28 46 Q24 46 24 42')),
    olives: [e(20, 42, 24, 20, 'dark'), e(44, 47, 24, 20, 'dark'), e(37, 27, 23, 19, 'dark'), e(14, 41, 6, 6, 'red'), e(38, 47, 6, 6, 'red'), e(32, 26, 6, 6, 'red')],
    pickles: jar('green', p('M20 32 Q24 28 27 33 V50 Q23 56 20 50 Z'), p('M30 30 Q34 26 37 31 V49 Q33 55 30 49 Z'), l('M41 34 V52 M45 32 V50')),
    chocolate: [p('M12 14 H52 V40 H12 Z', 'brown'), l('M25 14 V40 M38 14 V40 M12 27 H52'), p('M9 40 L16 37 L22 41 L30 37 L37 41 L45 37 L55 40 V59 H9 Z')],
    cocoa: box('brown', p('M22 38 H38 V46 Q38 53 30 53 Q22 53 22 46 Z'), l('M38 40 Q44 41 38 48 M27 34 Q25 31 28 28 M33 34 Q31 31 34 28')),
    bakingpowder: [p('M14 12 H50 V58 H14 Z'), l('M14 18 H50 M14 52 H50'), e(24, 40, 7, 7), e(34, 34, 10, 10), e(40, 45, 6, 6)],
    yeast: [p('M12 14 H52 V56 H12 Z', 'cream'), l('M12 20 H52 M12 50 H52'), p('M22 44 Q18 32 27 32 Q32 24 38 32 Q46 32 42 44 Z')],
    ginger: [p('M8 44 Q6 34 18 34 Q16 20 24 18 Q32 20 29 33 Q38 30 42 32 Q42 20 50 20 Q58 24 51 36 Q58 46 46 48 Q42 58 34 51 Q14 56 8 44 Z', 'cream'), l('M15 40 Q17 44 15 48 M33 38 Q35 42 33 46 M44 36 Q46 40 44 44')],
  };

  I.other = bag('grey', p(label)); // продукт, которого нет в базе

  const NS = 'http://www.w3.org/2000/svg';
  const gen = rough.generator();
  WTC.gen = gen;
  const cache = {};
  const hash = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % 9999 + 1;

  function build(id) {
    let out = '', n = hash(id);
    for (const s of I[id] || I.other) {
      const base = { roughness: .75, bowing: 1.3, strokeWidth: 1.25, seed: n++, stroke: 'ink' };
      // бумага под фигурой, чтобы дальние линии не просвечивали
      if (s.t !== 'l' ) out += s.t === 'e'
        ? `<ellipse class="i-paper" cx="${s.x}" cy="${s.y}" rx="${s.w / 2}" ry="${s.h / 2}"/>`
        : `<path class="i-paper" d="${s.d}"/>`;
      const o = s.t === 'l' ? { ...base, roughness: .5, strokeWidth: 1, disableMultiStroke: true }
        : s.c ? { ...base, fill: s.c, fillStyle: 'hachure', hachureGap: 2.9, fillWeight: 1.15, hachureAngle: -48 } : base;
      const dr = s.t === 'e' ? gen.ellipse(s.x, s.y, s.w, s.h, o) : gen.path(s.d, o);
      for (const q of gen.toPaths(dr)) out += q.stroke === 'ink'
        ? `<path class="i-ink" d="${q.d}" stroke-width="${q.strokeWidth}"/>`
        : `<path class="i-tint" style="--c:${q.stroke}" d="${q.d}" stroke-width="${q.strokeWidth}"/>`;
    }
    return `<svg class="icon" viewBox="0 0 64 66" aria-hidden="true">${out}</svg>`;
  }
  WTC.icon = id => cache[id] || (cache[id] = build(id));
  WTC.hasIcon = id => !!I[id];

  /* Карандашная рамка под любым элементом: <div data-sketch="box"> */
  const ro = new ResizeObserver(list => list.forEach(x => draw(x.target)));
  function draw(el) {
    const w = el.offsetWidth, h = el.offsetHeight;
    if (!w || !h) return;
    let svg = el.querySelector(':scope > svg.sketch');
    if (svg && svg.dataset.s === w + 'x' + h) return;
    if (!svg) { svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'sketch'); svg.setAttribute('aria-hidden', 'true'); el.prepend(svg); }
    svg.dataset.s = w + 'x' + h;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const kind = el.dataset.sketch, seed = +el.dataset.seed || hash(kind + el.className);
    const o = { roughness: 1.1, bowing: .8, strokeWidth: 1.3, stroke: 'ink', seed, preserveVertices: false };
    const rr = (x, y, a, b, r) => `M${x + r} ${y} H${x + a - r} Q${x + a} ${y} ${x + a} ${y + r} V${y + b - r} Q${x + a} ${y + b} ${x + a - r} ${y + b} H${x + r} Q${x} ${y + b} ${x} ${y + b - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z`;
    const shade = { fill: 'shade', fillStyle: 'hachure', hachureGap: 5, fillWeight: .9, hachureAngle: -48 };
    let list = [];
    if (kind === 'box') list = [gen.path(rr(3, 3, w - 6, h - 6, Math.min(14, h / 3)), o)];
    if (kind === 'solid') list = [gen.path(rr(3, 3, w - 6, h - 6, 12), { ...o, strokeWidth: 1.7, ...shade, hachureGap: 4 })];
    if (kind === 'under') list = [gen.line(2, h - 4, w - 2, h - 5, { ...o, strokeWidth: 1.6 })];
    if (kind === 'shelf') list = [gen.line(0, 5, w, 5, o), gen.line(0, 10, w, 10, { ...o, strokeWidth: .8 })];
    if (kind === 'fridge') list = [gen.path(rr(4, 4, w - 8, h - 20, 26), { ...o, strokeWidth: 1.9 }),
      gen.path(`M34 ${h - 15} L38 ${h - 3} H62 L66 ${h - 15}`, { ...o, ...shade }), gen.path(`M${w - 66} ${h - 15} L${w - 62} ${h - 3} H${w - 38} L${w - 34} ${h - 15}`, { ...o, ...shade })];
    if (kind === 'inside') list = [gen.path(rr(3, 3, w - 6, h - 6, 14), o)];
    if (kind === 'door') list = [gen.path(rr(3, 3, w - 6, h - 6, 16), { ...o, strokeWidth: 1.7 }),
      gen.path(rr(w - 38, 34, 13, Math.min(130, h * .32), 6), { ...o, ...shade }),
      gen.path(`M26 ${h - 40} L60 ${h - 92} M36 ${h - 34} L84 ${h - 108} M52 ${h - 32} L92 ${h - 94}`, { ...o, strokeWidth: .8 })];
    if (kind === 'ajar') { // открытая дверца сбоку: полочки внутри, ручка снаружи целиком
      const x = 20, y = 30, r = w - 2, hh = Math.min(120, h * .28), at = k => [y + (h - 2 * y) * k, 12 + (h - 24) * k];
      list = [gen.path(`M${x} ${h * .36} H8 Q4 ${h * .36} 4 ${h * .36 + 6} V${h * .36 + hh - 6} Q4 ${h * .36 + hh} 8 ${h * .36 + hh} H${x} V${h * .36 + hh - 9} H12 V${h * .36 + 9} H${x} Z`, { ...o, ...shade, hachureGap: 3.5 }),
        gen.path(`M${x} 4 L${r} 14 V${h - 14} L${x} ${h - 4} Z`, { ...o, strokeWidth: 1.7 }),
        gen.path(`M${x + 7} 16 L${r - 6} 24 V${h - 24} L${x + 7} ${h - 16} Z`, { ...o, strokeWidth: .9 }),
        ...[.3, .58, .86].map(k => gen.path(`M${x + 7} ${h * k} L${r - 6} ${h * k - (k - .5) * 14} V${h * k - (k - .5) * 14 - 22} L${x + 7} ${h * k - 24} Z`, { ...o, ...shade, strokeWidth: 1 }))];
    }
    if (kind === 'table') { const b = h - 46; list = [
      gen.path(`M42 ${b + 14} L46 ${h - 3} H58 L62 ${b + 14}`, { ...o, ...shade }), gen.path(`M${w - 62} ${b + 14} L${w - 58} ${h - 3} H${w - 46} L${w - 42} ${b + 14}`, { ...o, ...shade }),
      gen.path(`M26 4 H${w - 26} L${w - 4} ${b} H4 Z`, { ...o, strokeWidth: 1.7 }),
      gen.path(`M4 ${b} H${w - 4} V${b + 14} H4 Z`, { ...o, ...shade }),
      gen.path(`M${w * .2} 18 Q${w * .4} 14 ${w * .62} 19 M${w * .55} ${b - 12} Q${w * .7} ${b - 17} ${w * .9} ${b - 11} M${w * .07} ${b * .55} Q${w * .1} ${b * .52} ${w * .16} ${b * .56}`, { ...o, strokeWidth: .6, disableMultiStroke: true })]; }
    if (kind === 'check') list = [gen.path(rr(3, 3, w - 6, h - 6, 4), { ...o, strokeWidth: 1.5 })];
    svg.innerHTML = list.flatMap(d => gen.toPaths(d)).map(q =>
      `<path class="${q.stroke === 'shade' ? 's-shade' : 's-ink'}" d="${q.d}" stroke-width="${q.strokeWidth}"/>`).join('');
  }
  WTC.sketch = root => root.querySelectorAll('[data-sketch]').forEach(el => { draw(el); ro.observe(el); });
})();
