# dvakoda
Сайт команды из двух разработчиков: https://illysha201310-ship-it.github.io/dvakoda/

- Настройки: только `config.js` (название, контакты, проекты, `form: true` включает форму заявки).
- Русские тексты в `index.html`, английские и логика в `app.js`, вид в `style.css`. Сборки нет.
- Список репозиториев берётся вживую с GitHub, новый публичный репозиторий появится сам. Скрыть: `hide`.
- `live/`: собранные копии приложений, которые запускаются прямо на сайте. Собраны 29.12.2026 из репозиториев Ника (`vite build --base=./`; Mini-Games: Next.js, `output: export`, `basePath: /dvakoda/live/mini`; у Rock путь движка заменён на `./engine/`) и из Wardrobe AI. После правок в приложении копию нужно собрать заново.
- Полка с коробками: `shelf` в `app.js`, обложки из 0 и 1: `ICON`, номер коробки двоичный.
- Посмотреть у себя: `python -m http.server 8830`, затем http://localhost:8830
- Шрифт JetBrains Mono, SIL Open Font License 1.1.
