# Notes

## Feature 1

### Prompt

Створи сторінку-каталог персонажів Rick and Morty з картками.

Дані бери з Rick and Morty API: https://rickandmortyapi.com/documentation

Стек: Vite + React + JavaScript, стилізація за допомогою CSS Modules.

Готово, коли на сторінці є 20 карток персонажів із фотографією, ім'ям, статусом і видом персонажа. Поки дані завантажуються, видно індикатор завантаження. Якщо запит до API не вдався, з'являється зрозуміле повідомлення про помилку. Перевір, що картки отримують реальні дані з API.

Перевір результат у браузері: покажи, що перевірив, що побачив і чого не перевірив.
Якщо в консолі є помилки, наведи їх.
Перед планом спитай мене про все, що незрозуміло.
Після затвердження плану спершу створи в NOTES.md розділ «Feature 1» з підрозділами Prompt, Plan changes і Plan.
У Prompt встав цей промпт без змін.
У Plan changes перелічи українською, що я просив змінити в плані, або напиши None.
У Plan встав затверджений план без змін, тільки зроби його заголовки на три рівні нижчими.

### Plan changes

1. У ErrorMessage залишити лише зрозуміле повідомлення для користувача. Технічну причину помилки (`error.message`) не показувати в інтерфейсі, а виводити через `console.error`, без дублювання повідомлень у консолі через React StrictMode.
2. Додати до перевірки в браузері перевірку адаптивності каталогу на ширині 375 px: картки мають залишатися читабельними, без горизонтального прокручування сторінки.
3. Залишити обидва сценарії перевірки помилок: HTTP 500 і мережеву помилку.

### Plan

#### Каталог персонажів Rick and Morty

##### Context

У репозиторії поки є лише `NOTES.md` (коміт «Initial commit»). Потрібна перша сторінка застосунку: каталог із 20 картками персонажів (фото, ім'я, статус, вид) з реальними даними з `https://rickandmortyapi.com/api/character`, з індикатором завантаження і зрозумілим повідомленням про помилку.

Рішення після уточнень: тексти інтерфейсу англійською, пакетний менеджер npm, статус показується текстом і кольоровою крапкою (зелена для Alive, червона для Dead, сіра для unknown), без коміту в кінці.

##### Кроки

###### 0. NOTES.md

Додати розділ `## Feature 1` з підрозділами `### Prompt` (промпт без змін), `### Plan changes` (українською, що змінено в плані, або `None`) і `### Plan` (цей план, заголовки на три рівні нижчі: `#` → `####`, `##` → `#####`, `###` → `######`).

###### 1. Створення проєкту Vite + React (JavaScript)

- Згенерувати шаблон `create-vite` (`--template react`, неінтерактивно) у тимчасову теку в scratchpad і скопіювати його в корінь репозиторію, щоб не зачепити `NOTES.md` і `.git`.
- `npm install`.
- Прибрати демо-вміст шаблону: `src/App.css`, `src/assets/react.svg`, `public/vite.svg` і лічильник у `App.jsx`. `index.css` звести до мінімального глобального reset і фону. Заголовок у `index.html` замінити на «Rick and Morty Characters».

###### 2. Структура коду (CSS Modules для всіх стилів компонентів)

- `src/api/characters.js`: `fetchCharacters({ signal })` робить `fetch` на `${API_URL}/character`, де `API_URL = import.meta.env.VITE_API_URL ?? 'https://rickandmortyapi.com/api'` (змінна потрібна лише для перевірки станів завантаження й помилки). Якщо `!res.ok`, кидає `Error` з HTTP-статусом. Повертає `data.results`, тобто 20 персонажів першої сторінки.
- `src/hooks/useCharacters.js`: стан `{ characters, isLoading, error }`, запит у `useEffect` з `AbortController` (скасування при unmount і коректна робота з подвійним запуском у StrictMode). `AbortError` не вважається помилкою.
  - Технічна причина помилки виводиться лише в консоль: `console.error('Failed to load characters:', err)` у `catch` ефекту, тільки якщо `!signal.aborted`. У StrictMode перший запуск ефекту скасовується cleanup-функцією, тому його запит завершується `AbortError` і нічого не логує, а помилку логує лише другий, справжній запит. `console.error` не викликається в тілі рендера, бо в StrictMode рендер виконується двічі.
- `src/components/CharacterCard/CharacterCard.jsx` + `.module.css`: `<article>` з `<img>` (`src=image`, `alt=name`, `loading="lazy"`), ім'ям (`<h2>`), рядком статусу з кольоровою крапкою (клас за `status`: alive, dead або unknown) і видом (`species`).
- `src/components/CharacterList/CharacterList.jsx` + `.module.css`: адаптивна сітка `grid-template-columns: repeat(auto-fill, minmax(220px, 1fr))`, `<ul>`/`<li>` з `key={id}`.
- `src/components/Loader/Loader.jsx` + `.module.css`: CSS-спінер і текст «Loading characters…», `role="status"`.
- `src/components/ErrorMessage/ErrorMessage.jsx` + `.module.css`: `role="alert"` і лише зрозумілий для користувача текст «Couldn't load characters. Please check your internet connection and try again later.». `error.message` в інтерфейсі не показується.
- `src/App.jsx` + `App.module.css`: заголовок сторінки і рендер одного зі станів: Loader, ErrorMessage або CharacterList.

###### 3. Перевірка

1. `npm run lint` і `npm run build` мають пройти без помилок.
2. `npm run dev` у фоні, потім у Chrome (Claude in Chrome) відкрити `http://localhost:5173`:
   - через `javascript_tool` порахувати картки (очікується 20), зробити скриншот;
   - порівняти імена, статуси й види на картках із відповіддю `GET https://rickandmortyapi.com/api/character` (curl), а також переконатися, що `src` зображень вказують на `rickandmortyapi.com/api/character/avatar/...` і що зображення завантажилися (`naturalWidth > 0`);
   - прочитати консоль (`read_console_messages`) і мережеві запити (`read_network_requests`);
   - адаптивність: звузити вікно до 375 px (`resize_window`), зробити скриншот і через `javascript_tool` перевірити, що `document.documentElement.scrollWidth <= window.innerWidth` (немає горизонтального прокручування сторінки), а картки читабельні: текст не обрізаний і не виходить за межі картки, зображення вміщується в ширину.
3. Стан завантаження й помилки, обидва сценарії:
   - **HTTP 500:** у scratchpad запустити крихітний Node-сервер, який чекає приблизно 5 с і відповідає 500. Запустити другий dev-сервер з `VITE_API_URL`, що вказує на цей сервер (інший порт). Зробити скриншот одразу після відкриття (індикатор завантаження) і після відповіді (повідомлення про помилку).
   - **Мережева помилка:** dev-сервер з `VITE_API_URL` на недоступну адресу (наприклад, закритий порт), щоб `fetch` завершився `TypeError`. Перевірити повідомлення в інтерфейсі.
   - В обох сценаріях переконатися, що в інтерфейсі немає технічного тексту, а в консолі рівно один запис `Failed to load characters: …` (без дубля через StrictMode). Мережеву помилку браузера, якщо вона з'явиться, навести окремо.
4. Зупинити запущені мною процеси (dev-сервери, тестовий сервер).
5. Звіт: що перевірив, що побачив, помилки консолі (дослівно) і чого не перевіряв (наприклад, інші браузери чи мобільні розміри, якщо не перевірялися).

##### Файли

`NOTES.md`, `package.json`, `index.html`, `src/main.jsx`, `src/index.css`, `src/App.jsx`, `src/App.module.css`, `src/api/characters.js`, `src/hooks/useCharacters.js`, `src/components/{CharacterCard,CharacterList,Loader,ErrorMessage}/*`.

Коміт не робиться.

### Code review

Перевірка: `/code-review` на рівні high для незакомічених змін Feature 1 (усі нові файли проєкту та `NOTES.md`). Файлів CLAUDE.md у репозиторії немає, тому перевірка конвенцій нічого не дала.

Початкові важливі (important) зауваження:

1. `src/api/characters.js` / `src/hooks/useCharacters.js`: `fetchCharacters` повертав `data.results` без перевірки. Якщо API відповідав 200 без масиву `results`, у `characters` потрапляло `undefined`, `CharacterList` падав на `characters.map`, і замість ErrorMessage показувалася біла сторінка. Помилка виникала під час рендеру, тому `catch` у хуку її не ловив, а error boundary немає.
   - Виправлення: у `fetchCharacters` додано перевірку `Array.isArray(data?.results)`. Якщо там не масив, кидається `Error('Unexpected API response: "results" is not an array')`, і спрацьовує наявний ErrorMessage.
2. `src/components/CharacterCard/CharacterCard.jsx`: `status.toLowerCase()` падав, якщо `status` дорівнював `null` або був відсутній, і весь каталог зникав.
   - Виправлення: для `status`, якого немає або який не є непорожнім рядком, використовується `'unknown'`. Дизайн індикаторів не змінювався.

Зауваження рівня nit (7) і рішення щодо них:

1. `CharacterCard.jsx:10`: статус із пробілами (`" Alive "`) давав сіру крапку при правильному тексті. **Виправлено.**
2. `ErrorMessage.jsx:7`: текст «Please check your internet connection…» вводив в оману при помилках сервера. **Виправлено.**
3. `App.jsx:16`: немає повідомлення для порожнього списку. **Відкладено:** реалізуємо разом із пошуком.
4. `characters.js:1`: порожній `VITE_API_URL` не повертається до адреси за замовчуванням (`??` замість `||`). **Відкладено:** поки не змінюємо.
5. `CharacterList.module.css:3`: горизонтальне прокручування на ширині менше ~252px. **Відкладено:** вимогу 375px виконано.
6. `README.md`: лишився шаблонний README від create-vite. **Відкладено:** окрема задача перед публікацією.
7. `public/favicon.svg`: іконка вкладки — логотип Vite. **Відкладено:** окрема косметична задача.

### After review

- `src/api/characters.js`: додано перевірку, що `data.results` є масивом. Якщо ні, кидається зрозуміла помилка.
- `src/components/CharacterCard/CharacterCard.jsx`: `const status = (typeof character.status === 'string' && character.status.trim()) || 'unknown'`. Пробіли обрізаються, а порожнє або відсутнє значення стає `unknown`. Повторного оголошення змінних немає, це перевірено вручну.
- `src/components/ErrorMessage/ErrorMessage.jsx`: текст замінено на нейтральний «Something went wrong. Please try again later.». Заголовок «Couldn't load characters.» не змінювався.
- `npm run lint` пройшов без зауважень, `npm run build` зібрався без помилок. Це перевірено після кожного етапу виправлень.
- Перевірка без браузера, через рендер компонентів Vite SSR і `renderToStaticMarkup`:
  - `fetchCharacters` кидає помилку для тіл `{"error":"oops"}`, `{}` і `null` та повертає масив для коректної відповіді;
  - `CharacterCard` показує правильні крапку й текст для `Alive`, `Dead`, `unknown`, `" Alive "`, `"  Dead"`, `"   "`, `""`, `null`, відсутнього значення і `42`.
- Повторний автоматичний `/code-review` не запускався, бо він уже виконувався в цьому контексті. Обидва important-зауваження перевірено вручну після виправлень: обидва закриті. Відкриті лише nit №3–7, свідомо відкладені.
- Коміт не робився.

### Browser check

Початкова перевірка Feature 1:

- На сторінці 20 карток персонажів із реальними даними з `https://rickandmortyapi.com/api/character`.
- Імена, статуси й види на картках відповідають відповіді API.
- Зображення завантажуються.
- Індикатор завантаження показується, поки дані завантажуються.
- Помилки HTTP 500 і мережі показують ErrorMessage.
- Адаптивність на ширині 375px: картки читабельні, горизонтального прокручування немає. Перевірка була через iframe, а не через зміну розміру вікна браузера.

Перевірка після review у Chrome (Claude in Chrome):

Тестові відповіді віддавав локальний Node-сервер (порт 5990). Для кожного сценарію запускався окремий dev-сервер Vite зі своїм `VITE_API_URL`.

1. Статус `" Alive "`: зелена крапка (`rgb(85, 204, 68)`), текст `Alive`. **Пройдено.**
2. Статус `"  Dead"`: червона крапка (`rgb(214, 61, 46)`), текст `Dead`. **Пройдено.**
3. `status: null`, відсутній статус і порожній рядок: сіра крапка (`rgb(158, 158, 158)`), текст `unknown`. Помилок у консолі немає. **Пройдено.**
4. HTTP 500:
   - на сторінці ErrorMessage з текстом «Couldn't load characters.» і «Something went wrong. Please try again later.», карток 0, згадки про інтернет немає;
   - у консолі один запис `Failed to load characters: Error: Request failed with HTTP 500`.

   **Пройдено.**
5. Відповідь 200 без масиву `results` (`{"error":"no results here"}`):
   - замість білого екрана ErrorMessage з тим самим нейтральним текстом;
   - у консолі один запис `Failed to load characters: Error: Unexpected API response: "results" is not an array`.

   **Пройдено.**

Тимчасова біла сторінка: перше відкриття сервера для сценарію HTTP 500 дало білу сторінку з порожнім `#root`. Причина: кілька dev-серверів Vite спільно використовують кеш `node_modules/.vite`, і Vite саме перебудовував залежності («Re-optimizing dependencies because vite config has changed»). У консолі не було повідомлень, запиту до API не було. Після перезавантаження сторінка показала правильний результат, тож це не помилка застосунку.

Після перевірки закрито вкладку і зупинено всі запущені dev-сервери та тестовий сервер.

Обмеження, що не перевірялося:

- інші браузери, крім Chrome;
- мобільна ширина в останньому проході;
- недоступність сервера (мережева помилка) в останньому проході.
