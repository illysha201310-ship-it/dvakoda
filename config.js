// ВСЁ, ЧТО НУЖНО МЕНЯТЬ, ЛЕЖИТ ЗДЕСЬ. Пустая строка = кнопка ждёт данных.
window.CFG = {
  name: 'dvakoda',

  // Команда. Ники без @ и без ссылки. Кнопка заявки в Telegram есть у каждого, первый в списке главный.
  // Новые публичные репозитории обоих сами появятся на сайте
  people: [
    { telegram: 'nicksttar', instagram: 'nick.ugl', github: 'nicksttar' },
    { telegram: 'WinSorry888', instagram: 'o.pravda.l', github: 'illysha201310-ship-it' },
  ],
  email: 'illysha201310@gmail.com',

  // Форма заявки. true = показать форму и кнопки «Заказать»
  form: false,

  // Репозитории, которые не показывать
  hide: ['dvakoda', 'nicksttar', 'nicksttar.github.io',
    'next-js-casino'],

  // «От» в евро. null = цена на сайте не показывается
  prices: { site: null, bot: null, parser: null, game: null },

  // Текст Impressum и политики данных. Пусто = ссылки в подвале нет
  legal: '',

  // Витрина. repo = владелец/репозиторий. kind: game, app, auto (боты и автоматизация)
  // play = открыть прямо на сайте, url = в новой вкладке, run = команда запуска после git clone, wip = ещё не выпущен
  projects: [
    { repo: 'illysha201310-ship-it/ninth-wave-surf', kind: 'game', img: 'img/wave.jpg', play: 'https://illysha201310-ship-it.github.io/ninth-wave-surf/',
      ru: ['Девятый вал', '3D-сёрфинг в браузере: остров, большие волны, трюки. Ничего не нужно устанавливать.'],
      en: ['Ninth Wave', '3D surfing in the browser: an island, big waves, tricks. Nothing to install.'], tech: 'Three.js, Blender' },
    { repo: 'nicksttar/back-row', kind: 'game', img: 'img/backrow.jpg', run: 'npm install && npm start',
      ru: ['Back Row', 'Двенадцать нарисованных карандашом игр для компании до 8 человек. Друзья заходят по ссылке, можно с телефона.'],
      en: ['Back Row', 'Twelve pencil-drawn party games for up to 8 people. Friends join by link, phones included.'], tech: 'Node.js, WebSocket' },
    { repo: 'nicksttar/rock', kind: 'app', img: 'img/rock.jpg', run: 'npm install && npm start',
      ru: ['Rock', 'Шахматный тренер: разбирает партии с Chess.com и Lichess, находит зевки и даёт задачи под ваш рейтинг.'],
      en: ['Rock', 'A chess coach: reviews your Chess.com and Lichess games, finds blunders and sets puzzles for your rating.'], tech: 'React, Stockfish' },
    { repo: 'nicksttar/klar-deutsch', kind: 'app', img: 'img/klar.jpg', run: 'npm install && npm run dev -- --open',
      ru: ['KlarDeutsch', 'Тренажёр немецкого A1–B1: карточки, артикли, письмо и тесты. ИИ может придумывать новые задания.'],
      en: ['KlarDeutsch', 'German practice for A1–B1: cards, articles, writing and tests. AI can create new exercises.'], tech: 'React, TypeScript' },
    { repo: 'illysha201310-ship-it/ElementalRush', kind: 'game', img: 'img/elemental.jpg', play: 'https://illysha201310-ship-it.github.io/ElementalRush/',
      ru: ['Elemental Rush', 'Аркада про эволюцию стихий. Работает на компьютере и на телефоне.'],
      en: ['Elemental Rush', 'An arcade game about evolving elements. Runs on desktop and phone.'], tech: 'JavaScript, Canvas' },
    { repo: 'nicksttar/crypto-signal-dashboard', kind: 'app', img: 'img/signal.jpg', run: 'npm install && npm start',
      ru: ['Crypto Signal', 'График криптовалют, который сам чертит уровни и тренды, собирает новости и оценивает риск. Это не финансовый совет.'],
      en: ['Crypto Signal', 'A crypto chart that draws levels and trends by itself, gathers news and rates the risk. Not financial advice.'], tech: 'React, Vite' },
    { repo: 'nicksttar/what-to-cook', kind: 'app', img: 'img/cook.jpg', run: 'npm start',
      ru: ['What to cook?', 'Покажите, что лежит в холодильнике, и приложение подберёт блюда из 386 рецептов.'],
      en: ['What to cook?', 'Show what is in your fridge and the app picks dishes from 386 recipes.'], tech: 'JavaScript, Node.js' },
    { kind: 'game', img: 'img/sudoku.jpg', url: 'https://winsorry.itch.io/ultimate-sudoku',
      ru: ['Ultimate Sudoku', 'Судоку с подсказками, заметками и разбором сложности каждого уровня.'],
      en: ['Ultimate Sudoku', 'Sudoku with hints, notes and a difficulty breakdown for every puzzle.'], tech: 'JavaScript, PWA' },
    { repo: 'nicksttar/nona', kind: 'app', img: 'img/nona.jpg', run: 'npm install && npm start',
      ru: ['Nona', 'Нумерология по имени и дате: портрет, графики, календарь и картинка для сторис.'],
      en: ['Nona', 'Numerology from a name and a date: portrait, charts, calendar and an image for stories.'], tech: 'React, Vite' },
    { kind: 'app', img: 'img/ocean.jpg', wip: true,
      ru: ['Ocean Factory', 'Живой 3D-штаб, где герои игры работают по настоящим событиям проекта.'],
      en: ['Ocean Factory', 'A living 3D headquarters where game characters react to real project events.'], tech: 'Three.js' },
    { repo: 'nicksttar/sora-trade', kind: 'auto',
      ru: ['SORA Trade', 'Стенд для проверки торговых стратегий на виртуальном счёте, без реальных денег.'],
      en: ['SORA Trade', 'A test bench for trading strategies on a virtual account, no real money.'], tech: 'Node.js' },
    { repo: 'illysha201310-ship-it/gta-evolution-factory', kind: 'auto',
      ru: ['Фабрика коротких видео', 'Находит моменты в стримах, режет, придумывает названия и выкладывает на YouTube.'],
      en: ['Short video factory', 'Finds moments in streams, cuts them, writes titles and uploads to YouTube.'], tech: 'Python, ffmpeg' },
    { kind: 'auto',
      ru: ['Радар заказов', 'Следит за 10 сайтами сразу и присылает подходящее в Telegram.'],
      en: ['Order radar', 'Watches 10 sites at once and sends the relevant listings to Telegram.'], tech: 'Python, Telegram API' },
    { kind: 'auto', wip: true,
      ru: ['Ясно.Brief', 'Telegram-бот, который объясняет немецкие письма простым русским и украинским.'],
      en: ['Yasno.Brief', 'A Telegram bot that explains German letters in plain Russian and Ukrainian.'], tech: 'Python, Telegram API' },
    { repo: 'nicksttar/MatchMeTgBot', kind: 'auto',
      ru: ['MatchMe', 'Telegram-бот для знакомств и поиска компании на трёх языках.'],
      en: ['MatchMe', 'A Telegram bot for meeting people and finding company, in three languages.'], tech: 'Python, aiogram, MongoDB' },
    { repo: 'nicksttar/Easy-TgBot-Generator', kind: 'auto',
      ru: ['Easy TgBot Generator', 'Создаёт готовый каркас Telegram-бота одной командой.'],
      en: ['Easy TgBot Generator', 'Creates a ready Telegram bot skeleton with one command.'], tech: 'Python' },
    { repo: 'nicksttar/PasswordGenerator', kind: 'auto',
      ru: ['Password Generator', 'Скрипт, который создаёт случайные пароли заданной длины.'],
      en: ['Password Generator', 'A script that creates random passwords of a chosen length.'], tech: 'Python' },
  ],
};
