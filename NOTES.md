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
3. `App.jsx:16`: немає повідомлення для порожнього списку. **Виправити: вже виправлено у Feature 2.** Додано `EmptyState` (порядок станів Loader → ErrorMessage → EmptyState → CharacterList), а HTTP 404 від API трактується як порожній результат. Після ревю Feature 2 порожній запит показує «No characters available.». Перевірено в браузері Feature 2 і Feature 4 (запит «zzzzqq»).
4. `characters.js:1`: порожній `VITE_API_URL` не повертається до адреси за замовчуванням (`??` замість `||`). **Відкладено:** поки не змінюємо.
5. `CharacterList.module.css:3`: горизонтальне прокручування на ширині менше ~252px. **Лишити:** вимога — 375 px, і її підтверджено в Browser check Feature 3 (п. 6) і Feature 4 (п. 5) без горизонтального переповнення. Ширина менше ~252 px не є цільовою. Feature 2–4 цей файл не змінювали, сітка досі `minmax(220px, 1fr)`.
6. `README.md`: лишився шаблонний README від create-vite. **Виправити:** окремою задачею документації, перед публікацією. Feature 2–4 README не змінювали (останній коміт файлу — `e5b5836`). Шаблон описує create-vite, а не каталог з пошуком, темами й модальним вікном, і не згадує `VITE_API_URL`.
7. `public/favicon.svg`: іконка вкладки — логотип Vite. **Лишити:** це косметика без вимоги в жодній Feature 1–4, на роботу каталогу вона не впливає. Feature 2–4 файл не змінювали. Заголовок вкладки вже правильний («Rick and Morty Characters»). Для заміни потрібна власна іконка, якої в проєкті немає.

### After review

- `src/api/characters.js`: додано перевірку, що `data.results` є масивом. Якщо ні, кидається зрозуміла помилка.
- `src/components/CharacterCard/CharacterCard.jsx`: `const status = (typeof character.status === 'string' && character.status.trim()) || 'unknown'`. Пробіли обрізаються, а порожнє або відсутнє значення стає `unknown`. Повторного оголошення змінних немає, це перевірено вручну.
- `src/components/ErrorMessage/ErrorMessage.jsx`: текст замінено на нейтральний «Something went wrong. Please try again later.». Заголовок «Couldn't load characters.» не змінювався.
- `npm run lint` пройшов без зауважень, `npm run build` зібрався без помилок. Це перевірено після кожного етапу виправлень.
- Перевірка без браузера, через рендер компонентів Vite SSR і `renderToStaticMarkup`:
  - `fetchCharacters` кидає помилку для тіл `{"error":"oops"}`, `{}` і `null` та повертає масив для коректної відповіді;
  - `CharacterCard` показує правильні крапку й текст для `Alive`, `Dead`, `unknown`, `" Alive "`, `"  Dead"`, `"   "`, `""`, `null`, відсутнього значення і `42`.
- Повторний автоматичний `/code-review` не запускався, бо він уже виконувався в цьому контексті. Обидва important-зауваження перевірено вручну після виправлень: обидва закриті. Стан nit №3–7: №3 виправлено у Feature 2; №5 і №7 залишено; №6 (README) заплановано виправити окремою задачею; №4 досі відкладено.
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

## Feature 2

### Prompt

Додай над каталогом поле пошуку за [чим шукати].
Якщо пошук іде через API, використай наявну функцію запиту з [файл].
Коли нічого не знайдено, сторінка показує повідомлення про це.
Готово, коли [що показує сторінка, коли результати є і коли їх немає, і як це перевірити].
Перевір результат у браузері: покажи, що перевірив, що побачив і чого не перевірив.
Якщо в консолі є помилки, наведи їх.
Перед планом спитай мене про все, що незрозуміло.
Після затвердження плану спершу створи в NOTES.md розділ «Feature 2» з підрозділами Prompt, Plan changes і Plan.
У Prompt встав цей промпт без змін.
У Plan changes перелічи українською, що я просив змінити в плані, або напиши None.
У Plan встав затверджений план без змін, тільки зроби його заголовки на три рівні нижчими.

### Plan changes

None

### Plan

#### Пошук персонажів за ім'ям

##### Context

Каталог (Feature 1) показує перші 20 персонажів з `https://rickandmortyapi.com/api/character`. Потрібне поле пошуку над каталогом. Пошук іде за ім'ям, через API, під час введення.

Рішення після уточнень:
- пошук лише за ім'ям, параметр API `?name=`;
- запит через наявну `fetchCharacters` у `src/api/characters.js`;
- запуск під час введення з debounce ~400 мс;
- критерії «готово» наведено в розділі «Перевірка».

Важлива деталь API: якщо нічого не знайдено, воно відповідає **HTTP 404** з `{"error":"There is nothing here"}`. Це треба трактувати як порожній результат, а не як помилку. Заодно закривається відкладений nit №3 з Feature 1 (немає повідомлення для порожнього списку). Тексти інтерфейсу англійською, як у Feature 1.

##### Кроки

###### 0. NOTES.md

Додати розділ `## Feature 2` з підрозділами `### Prompt` (промпт без змін), `### Plan changes` (українською, що змінено в плані, або `None`) і `### Plan` (цей план, заголовки на три рівні нижчі: `#` → `####`, `##` → `#####`, `###` → `######`).

###### 1. `src/api/characters.js`

- Сигнатура: `fetchCharacters({ name, signal } = {})`.
- Обрізаний (`trim`) непорожній `name` додається до URL через `URLSearchParams` (`/character?name=...`). Без імені URL не змінюється.
- `response.status === 404` при непорожньому `name` → повертає `[]` (нічого не знайдено). Інші `!response.ok` і далі кидають `Error` з HTTP-статусом.
- Перевірка `Array.isArray(data?.results)` лишається.

###### 2. `src/hooks/useCharacters.js`

- `useCharacters(name)`: `name` іде в залежності `useEffect`. На кожен новий запит ставиться `isLoading = true`, `error = null`. Логіка `AbortController` і `console.error` лишається як є: попередній запит скасовується, тож застарілі відповіді не перезаписують нові.

###### 3. Debounce: `src/hooks/useDebouncedValue.js` (новий)

- `useDebouncedValue(value, delay = 400)`: `setTimeout` і `clearTimeout` у cleanup.

###### 4. `src/components/SearchBar/SearchBar.jsx` + `.module.css` (новий)

- Керований `<input type="search">` з `<label>` (візуально прихованим) «Search by name», placeholder «Search characters by name…». `onSubmit` форми з `preventDefault`, щоб Enter не перезавантажував сторінку.
- Стилі в дусі наявних карток, повна ширина на 375 px.

###### 5. `src/components/EmptyState/EmptyState.jsx` + `.module.css` (новий)

- `role="status"`, текст `No characters found for “{query}”.`

###### 6. `src/App.jsx`

- Стан `query`, `debouncedQuery = useDebouncedValue(query.trim())`, `useCharacters(debouncedQuery)`.
- `SearchBar` рендериться над вмістом завжди: поле не зникає під час завантаження чи помилки.
- Порядок станів: Loader → ErrorMessage → EmptyState (якщо `characters.length === 0`) → CharacterList.

##### Перевірка

1. `npm run lint` і `npm run build` без помилок.
2. `npm run dev` у фоні, Chrome (Claude in Chrome), `http://localhost:5173`:
   - без запиту: 20 карток;
   - ввести «rick»: з'являються картки, кожне ім'я містить «rick» (без урахування регістру), кількість і імена збігаються з `curl "https://rickandmortyapi.com/api/character?name=rick"` (перша сторінка, 20);
   - у `read_network_requests` видно, що під час швидкого введення не йде запит на кожну літеру (debounce);
   - ввести «zzzxxx»: текст «No characters found for “zzzxxx”.», 0 карток, ErrorMessage немає;
   - очистити поле: знову 20 карток;
   - під час запиту видно індикатор завантаження (скриншот або перевірка DOM одразу після debounce);
   - на 375 px: поле повної ширини, без горизонтального прокручування (`scrollWidth <= innerWidth`);
   - `read_console_messages`: помилок немає. Якщо 404 від API з'явиться в консолі як мережевий запис браузера, навести його дослівно і пояснити.
3. HTTP 500: локальний Node-сервер у scratchpad відповідає 500 на `/character*`. Окремий dev-сервер з `VITE_API_URL` на нього. Ввести запит → ErrorMessage, у консолі один запис `Failed to load characters: …`.
4. Зупинити всі запущені мною процеси і закрити вкладку.
5. Звіт: що перевірив, що побачив, помилки консолі (дослівно) і чого не перевіряв.

##### Файли

`NOTES.md`, `src/api/characters.js`, `src/hooks/useCharacters.js`, `src/hooks/useDebouncedValue.js`, `src/components/SearchBar/*`, `src/components/EmptyState/*`, `src/App.jsx`, за потреби `src/App.module.css`.

Коміт не робиться.

### Deviations from plan

1. `src/hooks/useCharacters.js`, стан завантаження.
   - **План:** «На кожен новий запит ставиться `isLoading = true`, `error = null`», тобто `setIsLoading(true)` і `setError(null)` на початку ефекту.
   - **Що зроблено:** окремих станів `isLoading` і `error` немає. Хук тримає два стани:
     - `request = { id, name }`: поточний запит. Коли змінюється `name`, під час рендеру створюється новий `request` з `id + 1`. Це патерн React «adjusting state when a prop changes», а не `setState` в ефекті.
     - `result = { requestId, characters, error }`: остання завершена відповідь і `id` запиту, до якого вона належить.

     `isLoading` обчислюється під час рендеру як `result.requestId !== request.id`. Поки він дорівнює `true`, хук повертає `characters: []` і `error: null`. Ефект залежить від `request`, а cleanup скасовує запит через `AbortController`.
   - **Причина:** `oxlint` видав попередження `react(set-state-in-effect)`: синхронний `setState` в ефекті спричиняє зайвий каскадний рендер. Перша версія порівнювала `result.name !== name`. Після code review її замінено на ідентифікатор запиту, бо ім'я може повторюватися (див. Code review, раунд 2).
   - **Наслідки:**
     - Зайвого рендеру немає, і не буває кадру, де новий запит показано зі старими даними: `isLoading` стає `true` в тому самому рендері, де з'явився новий запит.
     - Відповідь зі старим `requestId` ніколи не вважається поточною, навіть якщо ім'я збігається.
     - До результату хука додано `reload` (див. пункт 2).

2. `reload()` і кнопка `Try again`. Цього в плані не було, додано за результатами code review (раунд 3).
   - `useCharacters` повертає `reload()`, обгорнуту в `useCallback`. Вона викликає `setRequest((current) => ({ id: current.id + 1, name: current.name }))`, тобто створює новий запит з тим самим ім'ям і новим `id`. Ефект запускається знову, попередній запит скасовується, і показується Loader.
   - `ErrorMessage` приймає необов'язковий проп `onRetry`. Якщо його передано, під текстом помилки є кнопка `<button type="button">Try again</button>`. `role="alert"` перенесено з усього блоку на внутрішній `<div>` з текстом, щоб кнопку не зачитувало разом із повідомленням. Зовнішній вигляд блоку не змінився, стилі кнопки (`.retry`) додано лише в `ErrorMessage.module.css`.
   - `App.jsx`: `<ErrorMessage onRetry={reload} />`.

### Code review

Було три раунди перевірки незакомічених змін Feature 2.

**Раунд 1: ручне ревю diff відносно коміту `e5b5836`.** Незапланованих змін у коді не знайдено, але відхилення в логіці `isLoading` не було записане в NOTES.md. Зауваження та рішення щодо них:

1. Placeholder поля пошуку `#9e9e9e` на фоні `#3c3e44` мав контраст 3.99:1, а WCAG AA 1.4.3 вимагає 4.5:1. **Виправлено.**
2. Рамка поля `#55575d` на фоні сторінки мала контраст 2.18:1, а WCAG 1.4.11 вимагає 3:1. **Виправлено.**
3. Мітку поля приховували неповним набором властивостей: застарілий `clip`, без `clip-path`, `margin`, `padding`, `border`. **Виправлено:** стандартний `.sr-only`.
4. Кількість знайдених персонажів не оголошувалася для зчитувачів екрана. Крім того, `role="status"` на компонентах, які монтуються заново, оголошується ненадійно. **Виправлено:** додано постійний live-регіон.
5. Якщо запит порожній, а API повертає порожній масив, EmptyState показував «No characters found for “”.». **Виправлено.**
6. Відхилення від плану щодо `isLoading` не задокументоване. **Виправлено:** підрозділ «Deviations from plan».
7. У `.then` хука немає перевірки `signal.aborted`. **Не змінювалося.** Аналіз показав, що реального сценарію гонки немає: `abort()` викликається лише під час commit у React, тобто окремою задачею; `fetch` і `json()` при скасуванні відхиляються з `AbortError`; а між завершенням `fetchCharacters` і `.then` нічого не може вклинитися.
8. Будь-яка 404 під час пошуку вважалася порожнім результатом. Тоді рішення не ухвалено, виправлено в раунді 2.
9. Повторити запит після помилки можна було лише змінивши пошуковий запит. Тоді рішення не ухвалено, виправлено в раунді 3.
10. Під час кожного пошуку список замінюється на Loader, і сторінка «стрибає». **Не змінювалося**, так задумано в плані.
11. Показується лише перша сторінка результатів (до 20), без пагінації і без загальної кількості. **Не змінювалося**, це поза межами задачі.

**Раунд 2: `/code-review`, два зауваження рівня important.**

1. `src/hooks/useCharacters.js`: після помилки стара помилка тимчасово показувалася замість Loader. Сценарій: «rick» дає 500 → новий запит «ricky» → повернення до «rick», поки «ricky» ще не відповів. Запит «ricky» скасовується, у `result.name` лишається `'rick'`, тож `isLoading` дорівнював `false`, і стара помилка була на екрані, поки йшов новий запит. **Виправлено:** ідентифікатор кожного запуску запиту (`request.id`) замість порівняння лише імені.
2. `src/api/characters.js`: будь-яка 404 під час пошуку ставала «No characters found». Через це неправильний `VITE_API_URL` чи помилка проксі приховувалися, і в консолі нічого не було. **Виправлено:** порожнім результатом вважається лише 404 з тілом `{"error":"There is nothing here"}`.

**Раунд 3: `/code-review`, одне зауваження рівня important.**

1. `src/hooks/useCharacters.js`: після помилки неможливо повторити той самий запит, бо новий запит з'являвся лише при зміні імені, а текст помилки радить «Please try again later». Так було і у Feature 1 для першого завантаження. **Виправлено:** `reload()` і кнопка `Try again`.

### After review

Виправлення раунду 1:
- `src/components/SearchBar/SearchBar.module.css`:
  - placeholder `#b4b6bb` з `opacity: 1`, контраст 5.27:1;
  - рамка `#8a8c92`, контраст 4.68:1 з фоном сторінки і 3.18:1 з фоном поля;
  - старий клас `.label` видалено.
- `src/index.css`: глобальний клас `.sr-only` (`position: absolute`, 1×1 px, `margin: -1px`, `padding: 0`, `overflow: hidden`, `clip`, `clip-path: inset(50%)`, `white-space: nowrap`, `border: 0`). Його використовують мітка поля і live-регіон.
- `src/App.jsx`: постійно змонтований `<p className="sr-only" role="status" aria-live="polite" aria-atomic="true">`. Під час завантаження й помилки він порожній, а в інших станах містить «Showing N characters.», «Showing N characters matching “…”.» або текст EmptyState. Формулювання «Showing» навмисне, бо показується лише перша сторінка результатів.
- `src/utils/resultMessages.js` (новий файл): `getEmptyMessage(query)` і `getResultsMessage(count, query)`. Їх винесено з файлу компонента через попередження `oxlint` `react(only-export-components)`.
- `src/components/EmptyState/EmptyState.jsx`: при порожньому запиті показує «No characters available.». Власний `role="status"` прибрано, щоб не дублювати оголошення live-регіону.

Виправлення раунду 2:
- `src/hooks/useCharacters.js`: стани `request = { id, name }` і `result = { requestId, characters, error }`, а `isLoading = result.requestId !== request.id` (див. «Deviations from plan»).
- `src/api/characters.js`: при 404 читається тіло відповіді.
  - Якщо `body?.error === 'There is nothing here'` (константа `NO_MATCHES_ERROR`), повертається `[]`.
  - Інакше кидається `Request failed with HTTP 404`. Тіло, яке не є JSON, теж призводить до помилки.
  - `AbortError` під час читання тіла пропускається далі.

Виправлення раунду 3:
- `src/hooks/useCharacters.js`: `reload()`.
- `src/components/ErrorMessage/ErrorMessage.jsx` і `.module.css`: кнопка `Try again` (див. «Deviations from plan», пункт 2).
- `src/App.jsx`: `<ErrorMessage onRetry={reload} />`.

Наприкінці кожного етапу `npm run lint` і `npm run build` проходили без помилок і попереджень. Проміжне попередження `oxlint` `react(only-export-components)` у раунді 1 виправлено винесенням функцій у `src/utils/resultMessages.js`. Коміт не робився.

### Browser check

Усі перевірки виконувалися в Chrome (Claude in Chrome). Тестові відповіді віддавали локальні Node-сервери у scratchpad, і для кожного запускався окремий dev-сервер Vite зі своїм `VITE_API_URL`.

**Початкова перевірка Feature 2 (справжній API):**
- Без пошукового запиту 20 карток, поле пошуку над списком.
- Після введення «rick» пішов один запит `?name=rick`, а не запит на кожну літеру. Показано 20 карток, усі імена містять «rick» і збігаються з відповіддю `curl` (від «Rick Sanchez» до «Maximums Rickimus»).
- «zzzxxx»: спершу Loader, потім «No characters found for “zzzxxx”.». Карток 0, ErrorMessage немає, запит повернув 404.
- Після очищення поля знову 20 карток.
- Ширина 375 px: поле і картки по 324 px, горизонтального прокручування немає (`scrollWidth` 356 ≤ 375). Перевірка йшла через iframe, бо вікно браузера не звужувалося.
- HTTP 500 (тестовий сервер): ErrorMessage і один запис у консолі `Failed to load characters: Error: Request failed with HTTP 500`.
- Під час першого відкриття сторінка була білою, бо Vite перебудовував залежності («Re-optimizing dependencies»). Після перезавантаження все працювало.
- Vite не дозволяє запустити другий dev-сервер того самого проєкту, тому перед тестовими сценаріями основний сервер зупинявся.

**Після виправлень раунду 1:**
- Обчислені стилі: рамка `rgb(138, 140, 146)`, placeholder `rgb(180, 182, 187)` з `opacity: 1`.
- Мітка поля: `clip-path: inset(50%)`, `margin: -1px`. Доступна назва поля — «Search by name».
- Live-регіон змінював текст так: «Showing 20 characters.» → порожньо → «Showing 20 characters matching “rick”.» → порожньо → «No characters found for “zzzxxx”.».
- EmptyState без `role`, і `role="status"` на сторінці є лише в live-регіоні.
- Порожній запит, тестовий сервер повертає `200 {"results":[]}`: «No characters available.» на сторінці та в live-регіоні.
- Помилок у консолі немає, лише повідомлення Vite `[vite] connecting...` і `[vite] connected.`.
- Кліки за координатами не давали фокус полю, бо масштаб сторінки був 80%. Тому фокус ставився через JS, а текст вводився з клавіатури.

**Після виправлень раунду 2:**
- Стара помилка після скасування й повторного пошуку. Тестовий сервер: перший «rick» → 500, «ricky» і повторний «rick» → 200 через 3 с.
  - До виправлення: `0ms LOADER → 453ms ERROR → 3521ms CARDS(1)`, тобто стара помилка показувалася близько 3 с.
  - Після виправлення: `0ms LOADER → 3443ms CARDS(1)`, без проміжної помилки.
  - Журнал сервера підтвердив послідовність `rick → ricky → rick`.
- 404 з тілом `{"error":"There is nothing here"}`: Loader, потім EmptyState.
- 404 з тілом `{"error":"Not found"}`: Loader, потім ErrorMessage. У консолі `Error: Request failed with HTTP 404`.
- 404 з HTML-тілом: ErrorMessage, у консолі `Error: Request failed with HTTP 404`. Loader між станами не потрапив у журнал, бо відповідь прийшла швидше за інтервал опитування 25 мс.
- Справжній API, «zzzxxx»: `curl` повернув `404 {"error":"There is nothing here"}`, на сторінці Loader, потім «No characters found for “zzzxxx”.». Live-регіон містив той самий текст.
- Після очищення поля один раз з'явився запис `Failed to load characters: TypeError: Failed to fetch`. Відтворити його не вдалося: три запити з браузера і три `curl` до того самого URL повернули 200, а повтор кроку показав 20 карток. Гілка коду без `name` у цій правці не змінювалася, тому це вважається разовим мережевим збоєм.

**Після виправлень раунду 3 (`Try again`):**

Тестовий сервер дозволяв задавати статус і затримку для кожного імені окремо. Щоб бачити кожен запит у сторінці, `window.fetch` обгорнуто для журналу.

1. **HTTP 500 під час першого завантаження без пошукового запиту:** ERROR → клік → LOADER → 500 → ERROR → клік → LOADER → 500 → ERROR → сервер перемкнуто на 200 → клік → LOADER → картки «Rick Sanchez, Morty Smith». Сценарій пройдено ще й справжніми кліками миші, з тим самим результатом.
2. **HTTP 500 під час пошуку «rick»:** ERROR → клік → LOADER → 500 → ERROR → сервер перемкнуто на 200 → клік → LOADER → «Result for rick». Поле лишилося «rick».
3. **Повторна помилка:** кнопка з'являлася знову і натискалася повторно — двічі в сценарії 1 і раз у сценарії 2.
4. **Старий скасований запит не перезаписує новий:** після помилки «race» натиснуто `Try again`, і повторний запит мав відповісти 500 через 3 с. Через 200 мс введено «ok». Запит `race` скасовано (`AbortError`), показано «Result for ok», і за наступні 4 с стан не змінився.

У консолі рівно шість очікуваних записів `Failed to load characters: Error: Request failed with HTTP 500`, по одному на кожну справжню відповідь 500: три в сценарії 1, два в сценарії 2 і один у сценарії 4. Скасований запит нічого не залогував. Інших помилок не було.

Збої тестування (не застосунку):
- Перша версія тестового сервера рахувала виклики. Скасований у StrictMode перший запит теж дійшов до сервера і зсунув лічильник, тому сервер переписано на правила для кожного імені.
- Один прогін зіпсувався, бо попередній тест залишив сервер у режимі 200. Тест виправлено й повторено.

Після кожної перевірки вкладку закрито, а всі запущені dev-сервери й тестові сервери зупинено.

Обмеження, що не перевірялося:
- інші браузери, крім Chrome;
- справжній зчитувач екрана (NVDA, VoiceOver): перевірялася лише зміна тексту в DOM;
- клавіатурний фокус після натискання `Try again`: кнопка зникає разом з ErrorMessage, і окремо фокусом не керували;
- ширина 375 px після виправлень раундів 1–3.

## Feature 3

### Prompt

Додай перемикач світлої і темної теми.
Вибрана тема зберігається після перезавантаження сторінки.
Готово, коли [як виглядає кожна тема, що буде після перезавантаження і як це перевірити].
Перевір результат у браузері: покажи, що перевірив, що побачив і чого не перевірив.
Якщо в консолі є помилки, наведи їх.
Перед планом спитай мене про все, що незрозуміло.
Після затвердження плану спершу створи в NOTES.md розділ «Feature 3» з підрозділами Prompt, Plan changes і Plan.
У Prompt встав цей промпт без змін.
У Plan changes перелічи українською, що я просив змінити в плані, або напиши None.
У Plan встав затверджений план без змін, тільки зроби його заголовки на три рівні нижчими.

### Plan changes

None

### Plan

#### Перемикач світлої і темної теми

##### Context

Зараз застосунок має лише темну тему: кольори жорстко прописані в `src/index.css` (`color-scheme: dark`, фон `#202329`) і в CSS Modules компонентів (`#3c3e44`, `#b4b6bb`, `#8a8c92` тощо). Потрібен перемикач світлої/темної теми, а вибір має зберігатися після перезавантаження.

Рішення після уточнень:
- без збереженого вибору тема береться із системи (`prefers-color-scheme`); після кліку явний вибір зберігається в `localStorage` і має пріоритет над системою;
- перемикач у вигляді switch (`role="switch"`) поруч із заголовком;
- тексти інтерфейсу англійською, як раніше;
- коміт не робиться.

##### Кроки

###### 0. NOTES.md

Додати розділ `## Feature 3` з підрозділами `### Prompt` (промпт без змін), `### Plan changes` (українською, що змінено в плані, або `None`) і `### Plan` (цей план, заголовки на три рівні нижчі: `#` → `####`, `##` → `#####`, `###` → `######`).

###### 1. Кольори через CSS-змінні: `src/index.css`

- Винести всі кольори в custom properties на `:root`:
  `--color-bg`, `--color-text`, `--color-surface` (картки, поле, EmptyState, кнопка), `--color-surface-hover`, `--color-text-muted`, `--color-border` (рамки поля/кнопки), `--color-shadow`, `--color-focus`, `--color-accent` (спінер), `--color-status-alive`, `--color-status-dead`, `--color-status-unknown`, `--color-error-border`, `--color-error-bg`.
- `:root[data-theme='dark']` — поточні значення без змін (темна тема виглядає як зараз), `color-scheme: dark`.
- `:root[data-theme='light']` — світла палітра, `color-scheme: light`: фон сторінки світло-сірий (~`#f4f5f7`), текст темний (~`#1f2328`), поверхні білі, приглушений текст ~`#555a61`, рамки ~`#767a82`, зелений фокус/статус Alive темніший (~`#2e8b1f`), щоб мати контраст ≥3:1 на білому; тінь легша. Цільові контрасти: текст ≥4.5:1, рамки й фокус ≥3:1 (WCAG 1.4.3 / 1.4.11) — перевіряються в браузері, значення підбираються за результатом.
- Без `data-theme` (наприклад, JS вимкнено) діє темна палітра як fallback на `:root`, плюс `@media (prefers-color-scheme: light)` для `:root:not([data-theme])`.

###### 2. Заміна жорстких кольорів у CSS Modules

`CharacterCard`, `EmptyState`, `ErrorMessage`, `Loader`, `SearchBar` (`*.module.css`): кожен hex/rgb замінити на відповідну змінну з кроку 1. Структура й розміри не змінюються. Коментарі з контрастами оновити, щоб вони описували обидві теми.

###### 3. Без «спалаху» неправильної теми: `index.html`

Маленький inline-скрипт у `<head>` до завантаження React:
- читає `localStorage.getItem('theme')`; якщо це `'light'` або `'dark'` — бере його, інакше `matchMedia('(prefers-color-scheme: dark)')`;
- ставить `document.documentElement.dataset.theme`;
- обгорнутий у `try/catch` (заблокований `localStorage` → системна тема).

###### 4. `src/hooks/useTheme.js` (новий)

- Початковий стан — `document.documentElement.dataset.theme` (вже виставлений скриптом), fallback `'dark'`.
- `toggleTheme()`: перемикає стан, ставить `data-theme` на `<html>` і зберігає в `localStorage` (`try/catch`, щоб збій сховища не ламав перемикання).
- Поки явного вибору немає, слухає `matchMedia(...).addEventListener('change')` і йде за системою; після явного вибору — ні. Підписка знімається в cleanup.
- Ключ `'theme'` і перевірку допустимих значень винести в константи, спільні за змістом зі скриптом у `index.html`.

###### 5. `src/components/ThemeToggle/ThemeToggle.jsx` + `.module.css` (новий)

- `<button type="button" role="switch" aria-checked={theme === 'dark'} onClick={onToggle}>` з видимою підписом «Dark mode» і трекем/повзунком (декоративні, `aria-hidden`).
- Стилі: трек `--color-border`, увімкнений стан — `--color-accent`, повзунок рухається `transform`, `:focus-visible` з `--color-focus`. `prefers-reduced-motion` вимикає анімацію.
- Розмір цілі кліку ≥ 24×24 px.

###### 6. `src/App.jsx` + `App.module.css`

- `const { theme, toggleTheme } = useTheme()`.
- Над вмістом — `<header>` з `h1` і `ThemeToggle`: на широких екранах заголовок по центру, перемикач праворуч; на 375 px перемикач над/під заголовком без горизонтального прокручування.

##### Перевірка («готово», коли)

**Як виглядає кожна тема:**
- Темна: так само, як зараз (фон `rgb(32, 35, 41)`, картки `rgb(60, 62, 68)`, світлий текст).
- Світла: світлий фон сторінки, білі картки/поле/EmptyState, темний текст; кольорові крапки статусу, ErrorMessage, Loader і фокус видно; контраст тексту ≥4.5:1, рамок/фокусу ≥3:1.
- Перемикач: `aria-checked="true"` у темній темі, `"false"` у світлій.

**Після перезавантаження:** зберігається остання вибрана тема (`localStorage.theme`), без кадру з іншою темою; без збереженого вибору — системна тема.

**Як перевіряю:**
1. `npm run lint` і `npm run build` без помилок і попереджень.
2. `npm run dev` у фоні, Chrome (Claude in Chrome), `http://localhost:5173`:
   - очистити `localStorage`, перезавантажити: `data-theme` збігається з `matchMedia('(prefers-color-scheme: dark)').matches`;
   - скриншоти обох тем (з картками); через `javascript_tool` — обчислені `background-color`/`color` для `body`, картки, поля, крапок статусу; розрахунок контрастів для ключових пар у світлій темі;
   - клік по перемикачу → змінюються `data-theme`, `aria-checked`, `localStorage.theme`, кольори;
   - перезавантаження після вибору світлої, потім темної теми → тема зберігається; перевірити, що `data-theme` виставлено вже в HTML-скрипті (`document.documentElement.dataset.theme` на момент `DOMContentLoaded`, до рендеру React);
   - клавіатура: фокус на перемикачі видно, Space/Enter перемикає;
   - некоректне значення `localStorage.theme = 'purple'` → після перезавантаження системна тема, без помилок;
   - 375 px (через iframe, як раніше, якщо вікно не звужується): у обох темах `scrollWidth <= innerWidth`, перемикач не перекриває заголовок;
   - ErrorMessage у світлій темі: тестовий Node-сервер у scratchpad з 500 і окремий dev-сервер з `VITE_API_URL`, скриншот;
   - `read_console_messages`: навести помилки дослівно, якщо є.
3. Зупинити всі запущені мною процеси і закрити вкладку.
4. Звіт: що перевірив, що побачив, помилки консолі і чого не перевіряв (наприклад, справжня зміна системної теми під час роботи сторінки, інші браузери, зчитувач екрана).

##### Файли

`NOTES.md`, `index.html`, `src/index.css`, `src/App.jsx`, `src/App.module.css`, `src/hooks/useTheme.js`, `src/components/ThemeToggle/*`, `src/components/{CharacterCard,EmptyState,ErrorMessage,Loader,SearchBar}/*.module.css`.

Коміт не робиться.

### Deviations from plan

1. `src/index.css`, будова палітри.
   - **План:** окремі блоки `:root[data-theme='dark']` і `:root[data-theme='light']` зі значеннями та `@media (prefers-color-scheme: light)` для `:root:not([data-theme])`.
   - **Що зроблено:** кожна змінна задана один раз як `light-dark(<світле>, <темне>)` на `:root` з `color-scheme: light dark`. Блоки `[data-theme='light']` і `[data-theme='dark']` лише перемикають `color-scheme`. Без `data-theme` діє системна тема.
   - **Причина:** немає дублювання палітри (інакше світлі значення довелося б писати двічі: для `data-theme` і для медіазапиту). Lightning CSS у збірці перетворює `light-dark()` на змінні-перемикачі для старіших браузерів. У `dist` перевірено, що перевизначення `data-theme` збереглися.
2. Дві додаткові змінні, яких не було в переліку: `--color-text-soft` (текст EmptyState і ErrorMessage, у темній темі `#d8d9dc`, як раніше) і `--color-spinner-track` (у світлій темі трек спінера не може бути білим, як поверхні).
3. `src/App.module.css`: межа між вузьким і широким макетом заголовка — 900 px. На вужчих екранах перемикач стоїть окремим рядком над заголовком, праворуч.

### Code review

**Ручне ревю** незакомічених змін Feature 3: diff відносно коміту `e02aa7f` і нові файли `src/hooks/useTheme.js`, `src/components/ThemeToggle/*`. Під час ревю файли не змінювалися. Контрасти пар кольорів, які не вимірювалися в браузері, обчислено окремо.

Перевірка за шістьма напрямами:

1. **Змінні теми в CSS Modules — пройдено.** Усі кольори в CharacterCard, EmptyState, ErrorMessage, Loader і SearchBar замінено на змінні. Жорстко заданими лишилися тільки білий повзунок перемикача і його тінь у `ThemeToggle.module.css` (зауваження 1).
2. **Темна тема без змін — пройдено.** Кожен видалений у diff колір збігається з темним значенням змінної, яка його замінила. Це підтверджують і обчислені кольори з початкової перевірки в браузері.
3. **Контраст світлої теми — пройдено.**
   - текст 14.5:1;
   - приглушений текст і placeholder 6.37–6.95:1;
   - текст помилки 9.72:1;
   - рамка поля 3.95:1 до сторінки і 4.31:1 до білого;
   - рамка `Try again` на фоні помилки 3.50:1;
   - фокус 3.99:1 до сторінки, 3.53:1 на фоні помилки, 4.35:1 на білому;
   - крапки статусу 3.61–5.34:1.
4. **Доступність ThemeToggle — переважно пройдено.**
   - справжня `<button>` з `role="switch"` і `aria-checked`, назва «Dark mode», декоративний трек прихований (`aria-hidden`);
   - Space і Enter працюють, бо це нативна кнопка;
   - є `:focus-visible`;
   - `prefers-reduced-motion` вимикає анімацію;
   - висота цілі не менше 36 px.

   Винятки — зауваження 1–3.
5. **useTheme: помилки localStorage і системна тема — пройдено.**
   - читання й запис `localStorage` обгорнуті в `try/catch` (`useTheme.js` і `index.html`), тож якщо сховище недоступне, тема перемикається, але не зберігається;
   - некоректні значення ігноруються;
   - слухач `matchMedia` працює лише без збереженого вибору і знімається в cleanup.

   Винятки — зауваження 4–5.
6. **Сторонніх змін немає — пройдено.**
   - єдина зміна макета — запланована: заголовок перенесено в `<header>`, відступ — на header;
   - інші правки — лише коментарі в `SearchBar.module.css` і `ErrorMessage.module.css`;
   - нативні елементи (смуги прокрутки, кнопка очищення поля пошуку) тепер ідуть за темою, а раніше завжди були темними; так і задумано;
   - логіку пошуку, завантаження, помилок і `Try again` не змінено.

Зауваження та рішення:

1. **Повзунок у темній темі в стані «увімкнено» мав недостатній контраст.** `ThemeToggle.module.css:39` (білий повзунок) і `:44-46` (трек `--color-accent`, у темній темі `#97ce4c`).
   - Підпис «Dark mode» не змінюється, тому стан видно лише з графіки перемикача. Колір треку між станами відрізняється лише на 1.80:1 у темній і 1.24:1 у світлій темі, тож головна ознака стану — положення повзунка.
   - Білий повзунок на треку `#97ce4c` мав 1.87:1, а WCAG 1.4.11 вимагає 3:1. Інші стани: світла тема off 4.31:1, on 3.46:1; темна off 3.36:1.
   - **Чому важливо:** людям зі слабким зором важко зрозуміти, чи увімкнена темна тема, а саме цей стан постійно бачать ті, хто її обрав. Зчитувачі екрана отримують стан з `aria-checked`, їх це не стосується.
   - **Виправлено:** змінна `--color-switch-thumb` (`#ffffff` у світлій темі, `#202329` у темній).
2. **У режимі примусових кольорів (Windows High Contrast) перемикач зникав.** `ThemeToggle.module.css:7` (кнопка без рамки), `:22-30` (трек — лише фон), `:32-42` (повзунок — лише фон і тінь).
   - У режимі forced colors браузер замінює фони системним кольором і прибирає тіні, тож трек, повзунок і сторінка стають одного кольору, а контурів немає. Видно лише текст «Dark mode» і кільце фокусу.
   - Висновок зроблено з того, як працює цей режим. Під час ревю в браузері це не відтворювалося.
   - **Чому важливо:** контрастні теми Windows використовують люди зі слабким зором або світлочутливістю. Без видимої графіки вони не бачать стан перемикача (WCAG 1.4.11).
   - **Виправлено:** блок `@media (forced-colors: active)` із системними кольорами (див. «After review»).
3. **У перемикача не було стилю hover (nit).** `ThemeToggle.module.css:1-15`: при наведенні змінювався лише курсор (`pointer`), тоді як кнопка `Try again` має hover (`ErrorMessage.module.css:35-37`).
   - **Чому важливо:** WCAG цього не вимагає, але йдеться про узгодженість і зворотний зв'язок: інша кнопка застосунку реагує на мишу, а ця — ні.
   - **Виправлено:** `.toggle:hover` з `--color-surface-hover`, як у `Try again`.
4. **Можлива затримка теми на один кадр при зміні системної теми (nit). Відкладено.** `useTheme.js:36-38`: `data-theme` ставиться в `useEffect`.
   - У першому звіті сказано, що затримка буває при кожному перемиканні. Це було неточно: у проєкті React 19.3.1, і після кліку чи натискання клавіші ефекти виконуються до відмальовування.
   - Лишається тільки зміна системної теми через подію `matchMedia` (`:43`). Тоді приблизно на один кадр (~16 мс) `aria-checked` може вже бути новим, а кольори сторінки — ще старими.
   - **Чому відкладено:** це збій на один кадр лише під час зміни теми ОС. Його не відтворено, бо системну тему з браузера змінити не можна. Рішення — не виправляти.
5. **Інші відкриті вкладки не підхоплюють зміну теми (nit). Відкладено.** `useTheme.js:30-34`: тема й ознака збереженого вибору читаються лише при завантаженні; `:40-46`: слухач системної теми залежить лише від цієї ознаки. Слухача події `storage` немає.
   - Якщо змінити тему у вкладці A, вкладка B лишається у своїй темі до перезавантаження. Якщо в B вибору не було, вона й далі йде за системною темою, тож вкладки можуть розходитися.
   - Після перезавантаження B бере тему зі сховища, нічого не ламається. Клік у B зберігає тему, протилежну до показаної в B, і перезаписує вибір A.
   - **Чому відкладено:** вимогу (вибір зберігається після перезавантаження) виконано, вкладки лише тимчасово розходяться. Рішення — не виправляти.

**`/code-review`:** запущено після виправлень 1–3 для незакомічених змін Feature 3. Результат — порожній список зауважень (`[]`), проблем не знайдено.

### After review

Під час виправлень змінено лише два файли:

- `src/index.css`:
  - нова змінна `--color-switch-thumb: light-dark(#ffffff, #202329)`;
  - у коментар з контрастами додано значення для повзунка (вимкнено / увімкнено): світла тема `#ffffff` 4.31:1 / 3.46:1, темна `#202329` 4.68:1 / 8.43:1.
- `src/components/ThemeToggle/ThemeToggle.module.css`:
  - зауваження 1: у повзунка `background: var(--color-switch-thumb)` замість `#ffffff`;
  - зауваження 3: `.toggle:hover { background: var(--color-surface-hover); }`;
  - зауваження 2: блок `@media (forced-colors: active)`:
    - `forced-color-adjust: none` для треку й повзунка;
    - вимкнено: трек `Canvas` з рамкою `1px solid CanvasText`, повзунок `CanvasText`, тінь прибрано;
    - увімкнено: трек і рамка `Highlight`, повзунок `HighlightText`;
    - фокус: `outline: 2px solid CanvasText`;
    - повзунок зсунуто на 1 px (`top: 2px`, `left: 2px`), бо рамка зменшує внутрішній розмір треку; відступ від країв лишився 3 px.

`npm run lint` і `npm run build` пройшли без помилок і попереджень. У зібраному CSS є блок `@media (forced-colors:active)` і змінна `--color-switch-thumb`. Зауваження 4 і 5 не виправлялися. Коміт не робився.

### Browser check

Перевірка йшла у два етапи: після реалізації (початкова) і після виправлень зауважень 1–3 з review.

Середовища:
- **Звичайний Chrome (Claude in Chrome)**, `npm run dev`, справжній API. Системна тема в браузері світла (`prefers-color-scheme: dark` → `false`), масштаб сторінки 80 % (`devicePixelRatio` 0.8). Використовувався на обох етапах.
- **Headless Chrome через протокол DevTools (CDP)** — лише після виправлень. Скрипт у scratchpad, окремий тимчасовий профіль, 1280×800, `deviceScaleFactor` 2. Режим forced colors вмикався через `Emulation.setEmulatedMedia` з `forced-colors: active` (разом із `prefers-color-scheme: light` або `dark`). Це той самий механізм, що й опція емуляції forced-colors у DevTools. Сам інтерфейс DevTools не використовувався, бо розширення Claude in Chrome не може його відкрити.

#### 1. Вигляд світлої і темної теми

- **Світла:** фон сторінки `rgb(244, 245, 247)`, картки `rgb(255, 255, 255)`, текст `rgb(31, 35, 40)`, крапка Alive `rgb(46, 155, 31)`. **Пройдено.**
- **Темна** (після кліку мишею по перемикачу): `data-theme="dark"`, `aria-checked="true"`, `localStorage.theme="dark"`, `color-scheme: dark`. Кольори такі самі, як до Feature 3: сторінка `rgb(32, 35, 41)`, картки й поле `rgb(60, 62, 68)`, текст `rgb(245, 245, 245)`, рамка `rgb(138, 140, 146)`, Alive `rgb(85, 204, 68)`. **Пройдено.**
- **Після виправлень, звичайний Chrome:** 20 карток. Клік перемикає на темну тему (`localStorage.theme="dark"`, трек `rgb(151, 206, 76)`, повзунок `rgb(32, 35, 41)`). Другий клік повертає світлу (`"light"`, трек `rgb(118, 122, 130)`, повзунок `rgb(255, 255, 255)`). **Пройдено.**

#### 2. Збереження після перезавантаження

- Після вибору темної теми й перезавантаження тема лишається темною, хоча системна тема світла. **Пройдено.**
- Після вибору світлої теми й перезавантаження — світла (`rgb(244, 245, 247)`, `aria-checked="false"`). **Пройдено.**

#### 3. Системна тема і некоректне значення в localStorage

- **Без збереженого вибору:** `localStorage.theme` очищено, після перезавантаження `data-theme="light"` (як система), `aria-checked="false"`, 20 карток. **Пройдено.**
- **`localStorage.theme = 'purple'`:** після перезавантаження діє системна (світла) тема, 20 карток, помилок немає. **Пройдено.**

#### 4. Без спалаху до рендеру React

Сторінку завантажено в iframe й опитувано якнайчастіше. У всіх 40 зразках `data-theme="dark"` уже було, зокрема коли `#root` ще порожній, тобто до рендеру React. **Пройдено.**

#### 5. Клавіатура, фокус і hover

- **Початкова перевірка:** Space перемкнув на світлу тему, Enter — на темну. `:focus-visible` спрацював, контур `rgb(46, 139, 31)`. **Пройдено.**
- **Після виправлень (headless Chrome):**
  - Tab фокусує перемикач, `:focus-visible` спрацьовує;
  - контур 2 px: `rgb(46, 139, 31)` у світлій темі (3.99:1 до сторінки) і `rgb(85, 204, 68)` у темній (7.58:1);
  - Space перемикає тему в обох напрямках, фокус лишається на перемикачі.

  **Пройдено.**
- **Hover (після виправлень):** без наведення фон перемикача прозорий. При наведенні він збігається з токеном `--color-surface-hover`, як у `Try again`: `rgb(236, 238, 241)` у світлій темі і `rgb(74, 76, 83)` у темній. **Пройдено.**

#### 6. Мобільна ширина 375 px

Перевірено через iframe. В обох темах `scrollWidth` 356 ≤ 375, перемикач (146×36 px) стоїть над заголовком і не перекриває його. **Пройдено** (лише на початковому етапі).

#### 7. ErrorMessage і Loader у світлій темі

Тестовий Node-сервер у scratchpad (порт 5990, відповідь 500 через 1.5 с) і окремий dev-сервер на порту 5174 з `VITE_API_URL`.
- ErrorMessage: червона рамка, світло-рожевий фон, читабельний текст, кнопка `Try again` на білому.
- Після `Try again` видно Loader: сірий трек і зелена дуга.
- У консолі два очікувані записи `Failed to load characters: Error: Request failed with HTTP 500` (перше завантаження і `Try again`).

**Пройдено.**

#### 8. Контраст

**Світла тема (початкова перевірка, звичайний Chrome):**
- текст на сторінці 14.48:1, на картці 15.8:1;
- вид і placeholder 6.95:1;
- рамка поля 3.95:1 до сторінки і 4.31:1 до поля;
- трек перемикача 3.95:1;
- фокус 3.99:1.

**Пройдено.**

**Повзунок перемикача до треку після виправлень (headless Chrome, вимога 3:1):**

| Тема | Вимкнено | Увімкнено |
|---|---|---|
| Світла (повзунок `rgb(255, 255, 255)`) | 4.31:1, трек `rgb(118, 122, 130)` | 3.46:1, трек `rgb(63, 157, 42)` |
| Темна (повзунок `rgb(32, 35, 41)`) | 4.68:1, трек `rgb(138, 140, 146)` | 8.43:1, трек `rgb(151, 206, 76)` |

- Контраст треку до сторінки (вимкнено / увімкнено): світла тема 3.95:1 / 3.17:1, темна 4.68:1 / 8.43:1.
- У реальному використанні бувають лише два стани: світла тема з вимкненим перемикачем і темна з увімкненим, бо клік змінює і стан перемикача, і тему. Два інші стани вимірювали, змінюючи `aria-checked` у DOM вручну, і чекали 400 мс, поки завершиться анімація 0.2 с.

**Пройдено.**

**Темна тема:** у браузері перевірено лише, що її кольори не змінилися порівняно з версією до Feature 3 (п. 1). Контрасти тексту темної теми окремо не вимірювалися.

#### 9. Forced colors (емуляція)

8 комбінацій: системна схема (світла або темна) × тема сторінки × стан перемикача.
- Системна світла схема:
  - вимкнено: трек `rgb(255, 255, 255)` з рамкою 1px `rgb(0, 0, 0)`, повзунок `rgb(0, 0, 0)`, 21:1;
  - увімкнено: трек `rgb(55, 0, 110)`, повзунок `rgb(255, 255, 255)`, 15.13:1.
- Системна темна схема:
  - вимкнено: трек `rgb(0, 0, 0)` з рамкою 1px `rgb(255, 255, 255)`, повзунок `rgb(255, 255, 255)`, 21:1;
  - увімкнено: трек `rgb(26, 235, 255)`, повзунок `rgb(0, 0, 0)`, 14.37:1.
- Тема сторінки на ці кольори не впливає: в обох темах значення однакові.
- У всіх комбінаціях повзунок усередині треку, 3 px від краю (відступи 3/23 і 23/3 px), тінь `none`.
- Фокус (4 комбінації: системна схема × тема сторінки): контур 2 px `rgb(0, 0, 0)` у світлій схемі і `rgb(255, 255, 255)` у темній, 21:1 до сторінки.
- Переглянуто 4 скриншоти forced colors: світла схема — вимкнено, а також увімкнено в темній темі сторінки; темна схема — увімкнено, а також фокус у світлій темі сторінки. На них вимкнений стан — обведений трек із суцільним повзунком, увімкнений — заповнений трек кольору Highlight з контрастним повзунком; кільце фокусу видно.

**Пройдено.**

Обмеження емуляції:
- справжня контрастна тема Windows (High Contrast) не перевірялася, лише емуляція forced colors у Chrome;
- інтерфейс DevTools не використовувався, емуляція вмикалася через CDP;
- hover у режимі forced colors не вимірювався: фон кнопки там замінюється системним кольором, тож підсвітки при наведенні, ймовірно, не видно; фокус від цього не залежить.

#### 10. Консоль і помилки fetch у headless Chrome

- **Звичайний Chrome, `localhost:5173`:** на обох етапах лише `[vite] connecting...` і `[vite] connected.`, помилок немає.
- **Сценарій HTTP 500 (порт 5174):** лише два очікувані записи (див. п. 7).
- **Headless Chrome:**
  - в останньому прогоні 19 із 24 завантажень сторінки закінчилися ErrorMessage, у консолі 19 записів `Failed to load characters: TypeError: Failed to fetch`;
  - раніше два прогони перервалися, бо картки не з'являлися, а в першому прогоні було два такі записи.
- **Як перевіряли:**
  - `curl` до `https://rickandmortyapi.com/api/character` (тричі, із заголовком `Origin: http://localhost:5173`): `200 OK`, `Access-Control-Allow-Origin: *`;
  - окремий скрипт-проба з новим headless-профілем: 4 запити `fetch` зі сторінки, усі 200, на сторінці 20 карток;
  - звичайний Chrome: 20 карток, помилок немає.
- **Висновок:** перемикач розташований у заголовку, який рендериться і з картками, і з ErrorMessage, тому ці помилки на вимірювання перемикача не впливають. Остаточний скрипт приймав обидва стани сторінки і рахував, скільки разів був кожен. Виправлення стосувалися лише CSS і на запити не впливають. Точну причину збоїв у headless-профілі не встановлено.

#### 11. Проблеми тестування (не застосунку)

- Перший скриншот на порту 5174 був білим: його зроблено до першого рендеру, а DOM уже містив сторінку. Повторний скриншот показав ErrorMessage.
- Після виправлень перший запуск перевірочного JS у вкладці звичайного Chrome не знайшов перемикач: найімовірніше, сторінка ще не відрендерилась (причину точно не встановлено). Повтор з очікуванням рендеру пройшов.
- Перші прогони скрипту в headless Chrome вимірювали кольори під час анімації 0.2 с, тож отримували проміжні значення на кшталт `rgb(95, 136, 94)`, а повзунок ще рухався (відступи 11.2/14.8 px). Скрипт виправлено очікуванням 400 мс, вище наведено лише остаточні значення.
- Скрипти двічі лишили запущені процеси headless Chrome у власних тимчасових профілях. Їх зупинено, старі профілі видалено перед останнім прогоном, після нього процесів не лишилося.

Після кожного етапу вкладку закрито, а dev-сервери, тестовий сервер і headless Chrome зупинено.

Скриншоти:
- початкова перевірка: `C:\Users\Temster\AppData\Local\Temp\claude-chrome-screenshots-poQQnn\` (світла тема, темна тема, 375 px, ErrorMessage у світлій темі);
- після виправлень: `C:\Users\Temster\AppData\Local\Temp\claude\s\127651167263\scratchpad\switch-check\`.

Обидві теки тимчасові, їх можуть очистити.

#### 12. Що не перевірялося

- справжня зміна системної теми під час роботи сторінки: слухач `matchMedia` не перевірено, бо системну тему з браузера змінити не можна;
- система з темною темою за замовчуванням;
- заблокований `localStorage`: гілки `try/catch` не перевірено;
- справжня контрастна тема Windows (High Contrast) — лише емуляція forced colors через CDP, без інтерфейсу DevTools;
- hover у режимі forced colors;
- контрасти тексту в темній темі (перевірено лише, що кольори не змінилися);
- ширина 375 px, ErrorMessage і Loader після виправлень повторно не перевірялися;
- Enter після виправлень повторно не перевірявся (лише Space);
- інші браузери, крім Chrome;
- зчитувач екрана (NVDA, VoiceOver).

## Feature 4

### Prompt

Потрібно реалізувати Feature 4 — деталі картки персонажа в каталозі Rick and Morty.

**Що зробити:**

1. Зробити картки персонажів клікабельними. Клік на картку відкриває модальне вікно з детальною інформацією про вибраного персонажа.
2. У модальному вікні показати:
   - зображення персонажа;
   - ім'я;
   - статус (Alive / Dead / unknown);
   - вид (species);
   - тип (type);
   - стать (gender);
   - походження (origin.name);
   - останню відому локацію (location.name);
   - кількість епізодів, у яких з'являвся персонаж (за довжиною масиву episode).
3. Використовувати вже завантажені дані персонажа. Не робити додатковий API-запит, якщо наявних даних достатньо.
4. Передбачити закриття модального вікна:
   - кнопкою закриття у вікні;
   - клавішею Escape;
   - кліком поза межами модального вікна.
5. Якщо якесь поле відсутнє, має значення `null`, `undefined` або порожній рядок, не показувати для нього порожній рядок чи технічне значення. Для обов'язкових основних даних (наприклад, імені) передбачити безпечне відображення без `undefined` і `null`.
6. Зберегти поточний дизайн проєкту, адаптивність, CSS Modules та наявну поведінку каталогу, пошуку і перемикача теми. Модальне вікно має коректно виглядати в обох темах.
7. Перед реалізацією дослідити наявну структуру проєкту, компоненти та стилі. Як приклад для роботи з даними персонажа і стилізації використати `src/components/CharacterCard/CharacterCard.jsx` та `src/components/CharacterCard/CharacterCard.module.css`. Перевірити, чи є в проєкті вже готові компоненти або залежності для модальних вікон, і не додавати нові залежності без необхідності.
8. Після реалізації перевірити lint і build, а також перевірити функціональність у браузері.

**Готово, коли…**
- клік на картку відкриває модальне вікно саме з даними вибраного персонажа;
- у вікні відображаються всі доступні деталі: зображення, ім'я, статус, вид, тип, стать, походження, остання відома локація та кількість епізодів;
- відсутні поля не відображаються порожніми рядками, а в інтерфейсі немає `undefined` і `null`;
- модальне вікно закривається кнопкою, клавішею Escape і кліком поза ним;
- клік усередині модального вікна не закриває його;
- після закриття можна відкрити деталі іншого персонажа;
- модальне вікно правильно відображається в темній і світлій темах та на вузькому екрані;
- наявні каталог, пошук, стани завантаження й помилок продовжують працювати;
- перевірити всі ці сценарії в браузері, переглянути консоль на помилки, виконати lint і build.

Спочатку досліди проєкт і запропонуй план реалізації. Після затвердження плану не починай реалізацію безпосередньо до того, як внесеш погоджений план у NOTES.md.

Перед планом спитай мене про все, що незрозуміло. Після затвердження плану спершу створи в NOTES.md розділ «Feature 4» з підрозділами Prompt, Plan changes і Plan. У Prompt встав цей промпт без змін. У Plan changes перелічи українською, що я просив змінити в плані, або напиши None. У Plan встав затверджений план без змін, тільки зроби його заголовки на три рівні нижчими.

### Plan changes

None

### Plan

#### Деталі персонажа в модальному вікні

##### Context

Зараз картки в каталозі (`CharacterCard`) показують лише фото, ім'я, статус і вид, і на клік не реагують. API вже повертає для кожного персонажа повні дані: `type`, `gender`, `origin`, `location`, `episode`. Потрібно, щоб клік на картку відкривав модальне вікно з усіма деталями вибраного персонажа, без нового запиту до API, з коректним відображенням відсутніх полів, в обох темах і на вузькому екрані.

Результати дослідження:
- у проєкті немає готового модального компонента, а в залежностях є лише `react`/`react-dom`, тож нових залежностей не додаємо;
- кольори беруться зі змінних теми `src/index.css` (`--color-surface`, `--color-text-muted`, `--color-border`, `--color-focus`, `--color-shadow`, `--color-status-*` тощо);
- зразок стилів кнопки (рамка, поверхня, hover, `:focus-visible`) — `.retry` в `ErrorMessage.module.css`.

Рішення після уточнень:
- рядок `"unknown"` з API показується як є (`Origin: unknown`); приховуються лише `null`, `undefined` і порожні рядки (або рядки з самих пробілів);
- модальне вікно на нативному `<dialog>` з `showModal()`: фокус-пастка, Escape, `::backdrop` і повернення фокусу забезпечує браузер;
- тексти інтерфейсу англійською, як раніше;
- коміт не робиться.

##### Кроки

###### 0. NOTES.md

Додати розділ `## Feature 4` з підрозділами `### Prompt` (промпт без змін), `### Plan changes` (українською, що змінено в плані, або `None`) і `### Plan` (цей план, заголовки на три рівні нижчі: `#` → `####`, `##` → `#####`, `###` → `######`).

###### 1. Безпечні значення: `src/utils/characterFields.js` (новий)

- `getText(value)`: повертає обрізаний рядок, якщо це непорожній рядок, інакше `null`.
- `getDisplayName(character)`: `getText(character.name) ?? 'Unknown character'`.
- `getStatus(character)`: `getText(character.status) ?? 'unknown'` (зараз ця логіка записана прямо в `CharacterCard.jsx`, її буде перенесено сюди).
- `getEpisodeCount(character)`: `character.episode.length`, якщо це масив, інакше `null`; `formatEpisodes(count)`: `1 episode` / `N episodes`.

###### 2. Статус як спільний компонент: `src/components/CharacterStatus/*` (новий)

Перенести з `CharacterCard` крапку статусу й мапу `STATUS_CLASS` (`.status`, `.dot`, `.alive`, `.dead`, `.unknown`) у `CharacterStatus.jsx` + `.module.css` без змін вигляду. Її використовують і картка, і модальне вікно, тож колір крапки не дублюється.

###### 3. Клікабельна картка: `CharacterCard.jsx` + `.module.css`

- Новий проп `onSelect`. Ім'я стає кнопкою: `<h2><button type="button" className={styles.trigger} aria-haspopup="dialog" onClick={() => onSelect(character)}>{name}</button></h2>`. У кнопки `::after` з `position: absolute; inset: 0`, тож клік у будь-якому місці картки (`.card { position: relative }`) відкриває деталі. Так у `<button>` не потрапляє заголовок, а зчитувач екрана озвучує кнопку з ім'ям персонажа.
- Кнопка виглядає як заголовок (без рамки і фону, `font: inherit`, `text-align: left`), курсор `pointer` на всій картці.
- Hover: картка трохи піднімається і тінь стає сильнішою (`transform` + `box-shadow`, без анімації за `prefers-reduced-motion`). Фокус з клавіатури: `.trigger:focus-visible::after` малює рамку `--color-focus` навколо всієї картки.
- `name`/`alt` через `getDisplayName`; `species` показується, тільки якщо `getText` не повертає `null`; статус через `CharacterStatus`. Розміри й вигляд картки не змінюються.

###### 4. `CharacterList.jsx`

Приймає `onSelect` і передає його кожній `CharacterCard`.

###### 5. Модальне вікно: `src/components/CharacterModal/CharacterModal.jsx` + `.module.css` (новий)

- Пропси: `character`, `onClose`. Рендериться, лише коли персонажа вибрано.
- `useRef` на `<dialog>`. У `useEffect` викликається `if (!dialog.open) dialog.showModal()` (перевірка `open` захищає від повторного запуску ефекту в StrictMode). У cleanup `close()` не викликається: з DOM `<dialog>` прибирає React.
- Закриття: усі шляхи ведуть до `dialog.close()`, а React-проп `onClose` на `<dialog>` викликає `onClose()` з `App`:
  - кнопка `×` (`aria-label="Close"`) у правому верхньому куті;
  - Escape: нативна подія `cancel` → `close`;
  - клік поза вікном: `<dialog>` має `padding: 0`, а весь вміст лежить у внутрішньому `div`, тож `event.target === dialog` буває лише при кліку на backdrop. Щоб виділення тексту, яке почалося всередині, не закривало вікно, закриття спрацьовує, тільки якщо і `pointerdown`, і `click` припали на сам `<dialog>`.
  - Клік усередині вікна його не закриває.
- Доступність: `aria-labelledby` вказує на `h2` з ім'ям (`useId`). Початковий фокус браузер ставить на кнопку закриття, а після закриття повертає фокус на картку, з якої вікно відкрили.
- Вміст:
  - зображення (лише якщо `getText(image)`), `alt` — ім'я;
  - `h2` з ім'ям (`getDisplayName`);
  - `<dl>` з рядками: Status (`CharacterStatus`), Species, Type, Gender, Origin (`origin?.name`), Last known location (`location?.name`), Episodes (`formatEpisodes`). Рядок з відсутнім значенням не рендериться (масив `[label, value]` фільтрується за `value != null`).
- Стилі (лише змінні теми, тож обидві теми працюють автоматично):
  - `dialog`: `width: min(720px, calc(100% - 32px))`, `max-height: calc(100dvh - 32px)`, `overflow: auto`, `border-radius: 12px`, `background: var(--color-surface)`, `color: var(--color-text)`, тінь `--color-shadow`, `border: 1px solid transparent` (рамка видима в forced colors);
  - `::backdrop`: `rgb(0 0 0 / 0.6)`;
  - від 600 px — дві колонки: фото 280 px ліворуч, деталі праворуч; на вужчих екранах фото зверху на всю ширину (`aspect-ratio: 1`, але не вище ~45vh), деталі під ним;
  - `dt` — `--color-text-muted`, `dd` — основний текст, `overflow-wrap: anywhere` для довгих назв;
  - кнопка закриття: коло 40×40, стиль як у `.retry` (рамка `--color-border`, фон `--color-surface`, hover `--color-surface-hover`, `:focus-visible` `--color-focus`), розташована над фото.

###### 6. `src/App.jsx` і `src/index.css`

- `const [selectedCharacter, setSelectedCharacter] = useState(null)`; `CharacterList` отримує `onSelect={setSelectedCharacter}`; `{selectedCharacter && <CharacterModal character={selectedCharacter} onClose={() => setSelectedCharacter(null)} />}`. Зберігається сам об'єкт персонажа з уже завантаженого списку, тож нового запиту немає.
- `src/index.css`: `body:has(dialog[open]) { overflow: hidden; }`, щоб під відкритим вікном не прокручувалася сторінка.
- Каталог, пошук, Loader, ErrorMessage, EmptyState і перемикач теми не змінюються.

##### Перевірка («готово», коли)

1. `npm run lint` і `npm run build` без помилок і попереджень.
2. `npm run dev` у фоні, Chrome (Claude in Chrome), `http://localhost:5173`:
   - клік на кілька різних карток → у вікні дані саме цього персонажа (ім'я, фото, статус, вид, тип, стать, походження, локація, кількість епізодів збігаються з відповіддю API в `read_network_requests` / `javascript_tool`); під час відкриття нових запитів до `/character` немає;
   - персонаж з порожнім `type` (наприклад, Rick Sanchez) → рядка Type немає; через `javascript_tool` у тексті вікна немає `undefined`/`null`. Відсутні поля (`null`, `undefined`, порожній `name`/`image`/`origin`) перевіряються через підмінений JSON: тестовий Node-сервер у scratchpad і окремий dev-сервер з `VITE_API_URL`, як у попередніх фічах;
   - закриття кнопкою, Escape і кліком по backdrop; клік по фото, тексту і порожньому місцю всередині вікна його не закриває; виділення тексту мишею з виходом за межі вікна його теж не закриває;
   - після закриття відкривається інший персонаж; фокус повертається на картку; Tab всередині вікна не виходить за його межі; з клавіатури картка відкривається Enter/Space;
   - скриншоти вікна у світлій і темній темах, обчислені кольори фону вікна, тексту й `dt` (контраст ≥4.5:1);
   - 375 px (через iframe, якщо вікно браузера не звужується): вікно вміщується, прокручується всередині, без горизонтального прокручування сторінки, кнопку закриття видно;
   - регресія: пошук (результати, порожній результат), стан завантаження, ErrorMessage (500 з тестового сервера) + «Try again», перемикач теми працюють як раніше;
   - `read_console_messages`: навести помилки дослівно, якщо є.
3. Зупинити всі запущені мною процеси і закрити вкладку.
4. Звіт: що перевірив, що побачив, помилки консолі і чого не перевіряв (інші браузери, зчитувач екрана, реальний сенсорний пристрій).

##### Файли

`NOTES.md`, `src/App.jsx`, `src/index.css`, `src/utils/characterFields.js`, `src/components/CharacterStatus/*`, `src/components/CharacterModal/*`, `src/components/CharacterCard/*`, `src/components/CharacterList/CharacterList.jsx`.

Коміт не робиться.

### Deviations from plan

1. Блокування прокручування сторінки під відкритим вікном.
   - **План:** `body:has(dialog[open]) { overflow: hidden; }` у `src/index.css`.
   - **Що зроблено:** `:root:has(dialog[open]) { overflow: hidden; padding-right: var(--scrollbar-width, 0px); }`. `CharacterModal` перед `showModal()` вимірює ширину смуги прокручування (`window.innerWidth - document.documentElement.clientWidth`) і записує її в змінну `--scrollbar-width` на `<html>`.
   - **Причина:** з `overflow: hidden` на `body` під час перевірки в браузері сторінка зсувалася вбік, коли зникала смуга прокручування. Проміжний варіант `scrollbar-gutter: stable` прибрав зсув, але зарезервована під смугу ділянка праворуч не затемнювалася backdrop-ом (світла смуга, помітна на скриншотах). Компенсація через `padding-right` прибирає і зсув, і цю смугу (див. Browser check, п. 3).
2. `CharacterCard`: зображення рендериться, лише якщо `getText(character.image)` непорожній. У плані для картки це не згадувалося, лише для модального вікна. Причина: без цього порожнє `image` дало б `<img src="">` без фото.
3. `CharacterModal`: елемент `<CharacterStatus>` у масиві рядків отримав `key="status"`. Причина: `npm run lint` попереджав `react(jsx-key): Missing "key" prop for element in array`.
4. `CharacterModal.module.css`: до `.dialog` додано `max-width: none`, якого не було в переліку стилів плану. Причина: стандартний стиль браузера для `<dialog>` має власний `max-width`, який інакше обмежував би задану ширину `min(720px, calc(100% - 32px))`.

### Browser check

Середовище: Chrome (Claude in Chrome), `npm run dev` на `localhost:5173`, справжній API. Масштаб сторінки в браузері менший за 100 % (iframe шириною 375 CSS px на скриншоті займав ~300 px). Під час перевірки тема спершу була світлою.

#### 1. Відкриття вікна і дані персонажа

- 20 карток. Клік мишею по фото Rick Sanchez відкрив вікно: `× | Rick Sanchez | Status | Alive | Species | Human | Gender | Male | Origin | Earth (C-137) | Last known location | Citadel of Ricks | Episodes | 51 episodes`. Рядка Type немає (у API `type` порожній). **Пройдено.**
- Фокус після відкриття на кнопці `Close`, `aria-labelledby` вказує на заголовок «Rick Sanchez». **Пройдено.**
- Нових запитів до `rickandmortyapi.com/api` після відкриття вікна немає (`read_network_requests`; відстеження мережі почалося після завантаження сторінки, до кліку). **Пройдено.**
- Скрипт через `javascript_tool` відкрив по черзі всі 20 карток (клік по кнопці в картці) і порівняв вікно з відповіддю `https://rickandmortyapi.com/api/character`. Цей запит до API зробив сам скрипт, щоб отримати еталонні дані. Порівнювалися ім'я, `src` зображення, усі рядки `<dl>` (Type очікувався лише за непорожнього `type`) і відсутність `undefined`/`null` у тексті. Кожне вікно скрипт закривав кліком по кнопці `Close` і перевіряв, що `<dialog>` зник. Розбіжностей: 0. Непорожній `type` мають 6 персонажів (Abradolf Lincler, Alan Rails, Amish Cyborg, Antenna Morty, Antenna Rick, Ants in my Eyes Johnson). **Пройдено.**

#### 2. Закриття вікна і фокус

- Кліки мишею всередині вікна (фото; порожнє місце праворуч від деталей; порожнє місце під фото) вікно не закрили. **Пройдено.**
- Виділення тексту мишею зсередини вікна з відпусканням кнопки поза ним вікно не закрило (у виділенні текст вікна). **Пройдено.**
- Escape закрив вікно, фокус повернувся на кнопку картки «Rick Sanchez». **Пройдено.**
- З клавіатури: Tab з картки Rick на картку Morty, Enter відкрив вікно Morty Smith (`Origin | unknown` — рядок `unknown` показано як є). **Пройдено.**
- Tab усередині вікна: після трьох натискань `document.activeElement` — `BODY` (фокус у панелі браузера), четверте повернуло фокус на `Close`. Кнопка перемикача теми на сторінці фокус не отримала. Так нативний модальний `<dialog>` поводиться в Chrome: фокус ходить між вмістом вікна і панеллю браузера, а не на сторінку. **Пройдено.**
- Клік мишею по backdrop (поза вікном) закрив його, фокус повернувся на картку «Morty Smith». **Пройдено.**
- Клік мишею по кнопці `Close` у вікні Abradolf Lincler закрив його, після цього відкрилося вікно іншого персонажа (Morty Smith). **Пройдено.**

#### 3. Блокування прокручування і зсув сторінки

- **Перша версія (`overflow: hidden` на `body`):** на скриншоті з відкритим вікном заголовок і картки зсунулися вбік приблизно на ширину смуги прокручування. Це стало причиною відхилення 1.
- **Проміжна версія (`scrollbar-gutter: stable`):** позиція `h1` до і після відкриття однакова (570.72 px). Прокручування коліщатком (5 поділок) над backdrop не зрушило сторінку, на скриншоті вона лишилася вгорі. Але на скриншотах (зокрема в iframe 375 px) ділянка смуги праворуч не затемнювалася backdrop-ом.
- **Остаточна версія (`padding-right`):** `--scrollbar-width` і `padding-right` на `<html>` — 19px. Позиція `h1` до і після відкриття: 570.72 → 570.61 px (зсув 0.12 px через дробову ширину смуги). Збільшений скриншот правого краю: затемнено всю ширину. **Пройдено.**
- Прокручування коліщатком з остаточною версією повторно не перевірялося (правило `overflow: hidden` таке саме, як у проміжній).

#### 4. Світла і темна теми

- Скриншот світлої теми (Abradolf Lincler): біле вікно, сіра крапка статусу `unknown`, рядок `Type | Genetic experiment`, затемнений фон. **Пройдено.**
- Перемикач теми клікнуто мишею, тема стала темною. Скриншот вікна Morty Smith у темній темі: темно-сіре вікно, світлий текст, зелена крапка Alive. **Пройдено.**
- Контраст (обчислено через `javascript_tool` при відкритому вікні, тема перемикалася атрибутом `data-theme`):

| Тема | Фон вікна | Ім'я | `dt` | `dd` | Рамка `Close` |
|---|---|---|---|---|---|
| Темна | `rgb(60, 62, 68)` | 9.8:1 | 5.27:1 | 9.8:1 | 3.18:1 |
| Світла | `rgb(255, 255, 255)` | 15.8:1 | 6.95:1 | 15.8:1 | 4.31:1 |

  Backdrop в обох темах `rgba(0, 0, 0, 0.6)`. **Пройдено.**

#### 5. Ширина 375 px

Перевірено через iframe 375 px на сторінці `localhost:5173`.
- **Проміжна версія, темна тема** (iframe з рамкою 2 px): `innerWidth` 372, `scrollWidth` 353, вікно 322×525 px на відступі 16 px, вміст 738 px прокручується всередині вікна, кнопка `Close` (40 px, top 29) у межах вікна, горизонтального переповнення вікна немає. На скриншоті — незатемнена смуга праворуч (див. п. 3).
- **Остаточна версія, світла тема** (iframe без рамки): `innerWidth` 375, `scrollWidth` 375, вікно 343×528 px на відступі 16 px, горизонтального переповнення немає. На скриншоті: фото зверху, кнопка `Close` над фото, смуга прокручування всередині вікна, backdrop на всю ширину. **Пройдено.**
- Остаточна версія в темній темі на 375 px окремо не перевірялася.

#### 6. Відсутні поля (підмінені дані)

Тестовий Node-сервер у scratchpad (`mock-api.mjs`, порт 4010) і окремий dev-сервер на порту 5174 з `VITE_API_URL=http://localhost:4010`. Дані: `name` `null` і з самих пробілів, `image` `''`/`null`/`undefined`, `status` `null`/`''`, без `species` або `species: ''`, `type` `'   '`/`null`, `gender` `''`/`null`, `origin` `null` або `{ name: '' }`, `location` `null` або `{ name: null }`, без `episode`, `episode: null`, `episode: []` і масив з 1 епізоду.
- Картки: `Unknown character | unknown` (без фото) ×2, `One Episode Guy | Dead | Alien` (з фото), `No Episodes | Alive | Human` (без фото).
- Вікна:
  - `× | Unknown character | Status | unknown` (без фото) ×2;
  - `× | One Episode Guy | Status | Dead | Species | Alien | Type | Parasite | Gender | unknown | Origin | unknown | Last known location | Earth (Replacement Dimension) | Episodes | 1 episode` (з фото);
  - `× | No Episodes | Status | Alive | Species | Human | Episodes | 0 episodes` (без фото).
- Ні в картках, ні у вікнах немає порожніх рядків, `undefined` чи `null`. Кожне вікно закривалося кнопкою `Close`. **Пройдено.**
- Скриншот вікна «Unknown character»: компактне вікно без фото, ім'я не заходить під кнопку `Close`. **Пройдено.**

#### 7. Стан помилки (HTTP 500)

На тому ж тестовому сервері запит з `name=fail` відповідає 500. Введення «fail» у пошук: ErrorMessage («Couldn't load characters.», кнопка `Try again`), скриншот у світлій темі. Після кліку по `Try again` — повторний запит, знову 500. Мережа: `/character` (перший запит скасовано StrictMode), `/character` 200, `/character?name=fail` 500 ×2. **Пройдено.**

#### 8. Регресія каталогу і пошуку на справжньому API

- Пошук «summer» (значення задавалося скриптом через `input`): через 450 мс у DOM був елемент Loader, потім 12 карток (Summer Smith, Evil Summer Clone, Mechanical Summer, …). Клік по першій картці відкрив вікно «Summer Smith». **Пройдено.**
- Перша спроба пошуку «zzzzqq» і подальше очищення поля закінчилися ErrorMessage через тимчасовий збій API (див. п. 9).
- Повтор: «zzzzqq» — EmptyState і live region з текстом `No characters found for “zzzzqq”.`; очищення поля — знову 20 карток; клік по четвертій картці відкрив вікно «Beth Smith». **Пройдено.**
- Перемикач теми працює: клік мишею перемкнув на темну тему, клік скриптом — назад на світлу.
- Фокус з клавіатури: Tab з поля пошуку перевів фокус на першу картку. На збільшеному скриншоті зелена рамка видна по лівому, верхньому і правому краях картки Rick Sanchez. Нижній край на скриншоті окремо не розглядався.

#### 9. Консоль, мережа і тимчасові збої API

- Під час перевірок вікна на `localhost:5173` (п. 1–5) консоль не читалася: відстеження консолі почалося пізніше, на `localhost:5174`.
- **Порт 5174 (тестовий сервер):** лише два очікувані записи `Failed to load characters: Error: Request failed with HTTP 500` (пошук «fail» і `Try again`).
- **Порт 5173, регресія пошуку:** два записи `Failed to load characters: TypeError: Failed to fetch`. У мережі запити `https://rickandmortyapi.com/api/character?name=zzzzqq` і `https://rickandmortyapi.com/api/character` завершилися `net::ERR_FAILED, CORS (MissingAllowOriginHeader)`: API відповів без заголовка `Access-Control-Allow-Origin`. Застосунок показав ErrorMessage, як і має. Одразу після цього `curl`: `?name=zzzzqq` — `404` з `Access-Control-Allow-Origin: *`, `/api/character` — `200`. Повтор у браузері пройшов (п. 8). Висновок: тимчасовий збій на боці API/CDN, не застосунку.
- Там само в результатах «summer» два зображення не завантажилися: `avatar/120.jpeg` і `avatar/700.jpeg` — `net::ERR_BLOCKED_BY_ORB`. Ці запити робить браузер для фото з API; до модального вікна вони не стосуються. Причину не з'ясовано.
- Інших помилок у консолі не було.

#### 10. Проблеми тестування (не застосунку)

- Перша навігація на `localhost:5173` закінчилася без завантаження сторінки, бо dev-сервер ще не встиг стартувати. Після повторної навігації перший скриншот був білим, але DOM уже містив 20 карток.
- Перший клік мишею (x=200) потрапив поза картку: картка починається з x=208. Вікно не відкрилося, і це правильна поведінка. Повторний клік по фото відкрив вікно.
- Другий dev-сервер Vite 8 не запустився: `Found another Vite dev process for this project at http://localhost:5173/`. Запущено з `--bypass-lock`, як підказувало повідомлення. Через це дві навігації на `localhost:5174` закінчилися без завантаження сторінки.
- Перший запуск скрипту перевірки підмінених даних упав (`Cannot read properties of null (reading 'innerText')`): після кліку не знайшлося відкритого `<dialog>`. Помилок у консолі не було. Два повтори скрипту (з паузою 150 мс і з тими самими 80 мс) пройшли для всіх 4 карток. Точну причину не встановлено; найімовірніше, скрипт запустився до повного завантаження сторінки.
- Після перевірки в `localStorage` лишилося `theme = light`: тему перемикали під час тестів. Чи було значення збережене до перевірки, невідомо.
- Скриншоти на диск не зберігалися.

Після перевірки вкладку закрито, обидва dev-сервери і тестовий сервер зупинено. Фінальні `npm run lint` і `npm run build` — без помилок і попереджень.

#### 11. Що не перевірялося

- інші браузери, крім Chrome;
- зчитувач екрана (NVDA, VoiceOver);
- реальний сенсорний пристрій (дотик по backdrop і картці);
- hover-ефект картки (підйом і тінь) — не вимірювався і окремо не розглядався;
- `prefers-reduced-motion` і режим forced colors для картки і вікна;
- прокручування коліщатком під вікном з остаточною версією блокування (лише з проміжною);
- остаточна версія на 375 px у темній темі; вікно з підміненими даними в темній темі;
- рамка фокусу картки в темній темі;
- консоль під час перевірок вікна на `localhost:5173` (п. 1–5);
- `Try again`, після якого запит успішний (перевірено лише повторну помилку 500).

### Code review

#### Перше ревю (`/code-review`)

Ревю незакомічених змін Feature 4. Знайдено 2 зауваження, обидва з позначкою `important`.

1. **Клік по смузі прокручування або рамці вікна може його закрити** (`src/components/CharacterModal/CharacterModal.jsx`).
   - **Суть:** закриття кліком поза вікном спрацьовує на будь-яке натискання, ціль якого — сам `<dialog>`. Але прокручувався сам `<dialog>` (`overflow: auto`), тож натискання на його смугу прокручування і на прозору рамку 1 px теж мають ціль `DIALOG`.
   - **Відтворення в Chrome до виправлення** (iframe 375 px, вміст 681 px при висоті вікна 525 px):
     - клік мишею по смузі прокручування: `pointerdown` з ціллю `DIALOG`, але `click` Chrome не надіслав, вікно лишилося відкритим;
     - перетягування повзунка: вікно прокрутилося (`scrollTop` 155), `pointerdown`/`pointerup` з ціллю `DIALOG`, `click` немає, вікно відкрите;
     - рамка: `elementFromPoint` на відстані 0.2 px від лівого краю повертає `DIALOG`. Події `pointerdown` і `click`, надіслані цьому елементу з такими координатами, закрили вікно. Мишею влучити в рамку 1 px за масштабу сторінки 0.8 не вдалося, тому події надсилалися скриптом.
   - **Висновок:** у Chrome смуга прокручування вікно не закривала, рамка закривала. В інших браузерах поведінку смуги не перевіряли.
2. **Фокус губиться після закриття, якщо картка, що відкрила вікно, зникла** (`src/App.jsx`).
   - **Суть:** якщо картку відкрити протягом 400 мс після введення в пошук, новий пошук почнеться вже при відкритому вікні, і список під ним заміниться. Кнопки картки більше немає в DOM, тож повернути фокус нікуди.
   - **Відтворення в Chrome до виправлення:** скрипт ввів «beth» і одразу сфокусував і клікнув третю картку (Summer Smith). Через 2.5 с вікно «Summer Smith» відкрите, кнопка картки від'єднана від DOM, на сторінці 18 карток Beth. Escape (справжня клавіша) закрив вікно, фокус — `BODY`.

#### Друге ревю (`/code-review`, після виправлень з After review, крок 1–2)

Знайдено 3 зауваження, усі з позначкою `important`.

1. **Fallback фокусу ламає звичайне повернення в Safari і Firefox на macOS** (`src/App.jsx`).
   - **Суть:** ці браузери не фокусують кнопку при кліку мишею, тож після відкриття вікна мишею фокус повертається на `<body>`. Тоді перевірка «фокус на `body`» щоразу переводила б фокус у поле пошуку, сторінка прокручувалася б угору, а на iOS відкривалася б клавіатура.
   - **Рекомендація:** запам'ятовувати картку, що відкрила вікно, і вирішувати за `isConnected`, а не за `activeElement`.
   - **Перевірка:** у Safari і Firefox не відтворювалося (недоступні). Зауваження прийнято з опису: воно стосується щойно зробленого виправлення і порушувало б вимогу не ламати звичайне повернення фокусу на картку.
2. **Мерехтіння картки біля нижнього краю при наведенні** (`src/components/CharacterCard/CharacterCard.module.css`): `.card:hover` піднімає картку на 3 px, нижній край виходить з-під курсора, hover зникає, картка опускається, і так по колу. В браузері не перевірялося.
3. **На вузькому екрані кнопка `×` прокручується разом із вмістом** (`src/components/CharacterModal/CharacterModal.module.css`): кнопка має `position: absolute` всередині `.content`, а `.content` тепер сам прокручується. До виправлення 1 кнопка так само прокручувалася разом із `<dialog>`, тобто проблема була й раніше. В браузері не перевірялося.

#### Третє ревю (`/code-review`, після виправлень з After review, кроки 7–8)

Знайдено 2 зауваження, обидва з позначкою `important`.

1. **У Safari і Firefox на macOS фокус після закриття не повертається на картку** (`src/App.jsx`).
   - **Суть:** ці браузери не фокусують кнопку при кліку мишею, тож до відкриття вікна фокус був на `<body>`, і браузер повертає його туди ж. `handleModalClose` переводить фокус сам лише тоді, коли картки вже немає.
   - **Рекомендація:** якщо картка є в DOM, викликати `opener.focus()`.
   - **Розгляд:** у Safari і Firefox не перевірялося (недоступні). Це не регресія виправлень: до них фокус у цих браузерах так само повертався на `<body>`, бо картку клікнули мишею, і фокусу на ній не було. Якщо картку відкрити з клавіатури (Enter/Space), фокус до відкриття був на ній, тож браузер його поверне. Зауваження стосується лише відкриття мишею. Не виправлено: це поза двома погодженими виправленнями, потрібне рішення.
2. **Подвійний клік по картці відкриває вікно і одразу його закриває** (`src/components/CharacterModal/CharacterModal.jsx`).
   - **Суть:** після першого кліку React встигає відкрити вікно, і другий клік потрапляє на backdrop.
   - **Відтворення в Chrome** (дія `double_click` інструмента, широкий екран):
     - картка Rick Sanchez (x=300, поза межами вікна): `pointerdown`/`click` по `BUTTON` картки, потім `pointerdown`/`click` по `DIALOG`; вікно відкрилося один раз і одразу закрилося. **Відтворено.**
     - картка Morty Smith (x=700, під вікном): другий клік влучив у `IMG` всередині вікна, вікно лишилося відкритим.
   - **Розгляд:** проблема існує з першої реалізації закриття по backdrop у Feature 4, не з останніх виправлень. Не виправлено: потрібне рішення.

#### Четверте ревю (`/code-review`, після виправлень з After review, кроки 12–13)

Зауважень немає (порожній список).

### After review

#### 1. Прокручування всередині вікна і рамка (зауваження 1 першого ревю)

- `CharacterModal.module.css`: у `.dialog` замість `overflow: auto` — `overflow: hidden`; `.dialog[open]` — `display: flex; flex-direction: column`; `.content` — `min-height: 0; overflow: auto`. Тепер прокручується `.content`, а `<dialog>` — ні. `display: flex` задано лише для `[open]`, бо інакше закритий `<dialog>` став би видимим.
- `CharacterModal.jsx`: нова функція `isOnBackdrop(event)`. Натискання вважається backdrop-ом, лише якщо його ціль — сам `<dialog>` і точка лежить поза `getBoundingClientRect()` вікна. Так рамка 1 px, яка належить вікну, його не закриває. Перевірка застосовується і до `pointerdown`, і до `click`, тож виділення тексту з виходом за межі вікна, як і раніше, вікно не закриває.
- **Перевірка в Chrome** (iframe 375 px):
  - `<dialog>`: `overflow: hidden`, `display: flex`, `scrollHeight` = `clientHeight` = 525; `.content`: 681 / 525, смуга прокручування 18 px, `overflow: auto`;
  - клік мишею по смузі прокручування і перетягування повзунка: ціль `pointerdown`/`pointerup` — `DIV` (`.content`), а не `DIALOG`; вікно відкрите. **Пройдено.**
  - рамка: точки на відстані 0.2–0.5 px від лівого, правого, верхнього і нижнього країв (`elementFromPoint` → `DIALOG`), події надіслано скриптом: вікно лишилося відкритим у всіх 4 випадках. **Пройдено.**
  - справжній клік мишею по backdrop праворуч від вікна (x=366 у iframe, вікно закінчується на 359): `pointerdown`, `pointerup`, `click` з ціллю `DIALOG`, вікно закрилося. **Пройдено.**
  - на широкому екрані після зміни `display: flex` вікно Morty Smith виглядає так само, як раніше (фото ліворуч, деталі праворуч, скриншот). **Пройдено.**

#### 2. Повернення фокусу (зауваження 2 першого ревю)

- `SearchBar.jsx` приймає проп `ref` і передає його на `<input>` (у React 19 `ref` — звичайний проп).
- **Перша спроба** (`App.jsx`): в обробнику `onClose` фокус переводився в поле пошуку, якщо `document.activeElement` — `body`. У Chrome це **не спрацювало**: після Escape фокус лишився на `BODY`. Журнал подій `focusin`/`focusout` і `close` показав, що коли кнопки картки вже немає, Chrome фокус не повертає: у момент події `close` він ще на кнопці `×` всередині вікна, а на `body` переходить, лише коли React прибирає `<dialog>`.
- **Друга спроба:** умову доповнено — `active.closest('dialog')`. У Chrome спрацювало для Escape, кнопки `×` і backdrop.
- **Остаточний варіант (після зауваження 1 другого ревю):** `CharacterCard` передає в `onSelect` другим аргументом кнопку, що відкрила вікно (`event.currentTarget`). `App` зберігає її в `openerRef`, а при закритті переводить фокус у поле пошуку, лише якщо цієї кнопки вже немає в DOM (`!opener?.isConnected`). Положення фокусу більше не враховується.
- **Перевірка остаточного варіанту в Chrome:**
  - **звичайне повернення** (справжні кліки мишею по картці Summer Smith і справжні клавіші): Escape, кнопка `×`, клік по backdrop — у всіх трьох випадках фокус на кнопці «Summer Smith». **Пройдено.**
  - **картка зникла:** скрипт вводив запит і одразу фокусував і клікав картку, через 2.5 с кнопка картки від'єднана від DOM:
    - «beth» → вікно Summer Smith → Escape: фокус `INPUT#character-search`;
    - «summer» → вікно Beth Sanchez → кнопка `×` мишею: фокус `INPUT#character-search`;
    - «morty» → вікно Evil Summer Clone → backdrop мишею: фокус `INPUT#character-search`, значення поля «morty».

    **Пройдено.**
- Другу спробу (з `closest('dialog')`) теж перевірено на звичайному поверненні (картка Morty Smith: кнопка `×`, backdrop, Escape — фокус на картці) і скриптом на 5 картках (Rick, Morty, Summer, Beth, Jerry: фокус повертався на свою картку). Остаточний варіант на цих 5 картках скриптом повторно не проганявся.

#### 3. Lint, build, консоль

- `npm run lint` і `npm run build` після остаточних змін — без помилок і попереджень.
- Консоль Chrome на `localhost:5173`: лише `[vite] connecting...`, `[vite] connected.` і інформаційне повідомлення React DevTools; помилок немає (і після перезавантаження з відкриттям/закриттям 5 вікон, і після остаточних перевірок).

#### 4. Не виправлено (потрібне рішення)

Зауваження 2 і 3 другого ревю (мерехтіння картки біля нижнього краю при hover, кнопка `×` прокручується разом із вмістом на вузькому екрані) не виправлялися: вони не належать до двох погоджених виправлень. Обидва існували й до цих виправлень. Повторне `/code-review` після остаточного варіанту фокусу не запускалося.

#### 5. Що не перевірялося

- Safari, Firefox і iOS, тобто саме ті браузери, через які змінено логіку фокусу (зауваження 1 другого ревю): остаточний варіант перевірено лише в Chrome;
- реальне натискання мишею на рамку 1 px (лише події, надіслані скриптом у точку рамки);
- поведінка смуги прокручування в інших браузерах;
- сценарій «картка зникла» для справжнього кліку мишею: між введенням і кліком минає більше 400 мс через затримки інструментів, тому відкриття робилося скриптом (`focus()` + `click()`), а закриття — справжніми клавішами і мишею.

#### 6. Виправлення до Browser check

У Browser check написано, що після перевірки «обидва dev-сервери і тестовий сервер зупинено». Насправді `TaskStop` зупинив лише обгортки `npm`/`npx`, а самі процеси Vite (PID 12116 на порту 5173 і PID 2172 на порту 5174) лишилися працювати. Це виявилося, коли новий dev-сервер не запустився через `Found another Vite dev process for this project`. Обидва процеси зупинено (`Stop-Process`), після цього процесів `vite` і `mock-api` не лишилося. Під час цих перевірок використовувався залишений процес 12116: він віддавав поточний код з диска.

Коміт не робився.

#### 7. Мерехтіння картки при наведенні (зауваження 2 другого ревю)

- `CharacterCard.jsx`: `<article>` обгорнуто в `<div className={styles.root}>`. `CharacterCard.module.css`: `.root { height: 100%; }`, правило hover змінено з `.card:hover` на `.root:hover .card` (і в блоці `prefers-reduced-motion`). Обгортка не рухається, тож курсор біля нижнього краю картки лишається над нею, коли картка піднімається. Вигляд hover той самий: підйом на 3 px і сильніша тінь, анімація 0.15 с.
- Побічний ефект: смуга 3 px під піднятою карткою — це обгортка, а не картка, тому клік у ній картку не відкриває, а курсор там звичайний.
- **Перевірка в Chrome** (справжній курсор, позиція підтверджена подією `pointermove`: x=400, y=596; нижній край картки Rick Sanchez без підйому — 598, з підйомом — 595):
  - **новий код:** 30 замірів за 1.5 с — `root:hover` 30/30, `transform: matrix(1, 0, 0, 1, 0, -3)` 30/30, `card:hover` 0/30 (курсор уже під піднятою карткою). Картка стабільно піднята. **Пройдено.**
  - **емуляція старого правила** (стилем, вставленим у сторінку; файли не змінювалися): 40 замірів за 2 с — 1 зміна стану `:hover`, 6 різних значень `transform`, тобто картка смикалася. Безперервного коливання без руху миші не було: Chrome, найімовірніше, не перераховує hover після зсуву елемента, поки миша не рухається.

#### 8. Нерухома кнопка закриття (зауваження 3 другого ревю)

- `CharacterModal.jsx`: кнопку `×` винесено з `.content` і зроблено прямою дочірньою кнопкою `<dialog>`, першою в DOM (тому фокус після відкриття, як і раніше, на ній).
- `CharacterModal.module.css`: у `.content` прибрано `position: relative`; кнопка `position: absolute` позиціонується відносно `<dialog>` (модальний `<dialog>` має `position: fixed`). `right` змінено з 12 на 24 px, щоб кнопка не перекривала смугу прокручування `.content`; у `.name` `padding-right` змінено з 48 на 60 px.
- **Перевірка в Chrome, iframe 375 px** (вікно Rick Sanchez, `.content` 681 / 525 px, смуга 18 px):
  - до і після прокручування `.content` на 156 px кнопка на тому самому місці: left 294, top 29, right 334; `.content` закінчується на 358, тож смуга (340–358) не перекрита. На скриншоті: фото прокручене під кнопкою, кнопку видно. **Пройдено.**
  - `<dialog>` не прокручується (`scrollTop` 0); `elementFromPoint` у центрі кнопки — кнопка `Close`; фокус після відкриття — `Close`. **Пройдено.**
- **Закриття на 375 px** (вміст прокручено):
  - справжній клік мишею по `×`: `pointerdown`/`click` по `Close`, вікно закрилося;
  - Escape (справжня клавіша, вікно Morty Smith, вміст прокручено на 200 px): закрилося, фокус повернувся на картку;
  - справжній клік по backdrop (x=366): закрилося, фокус на картці (Summer Smith).

  **Пройдено.**
- **Регресія 375 px:** рамка (4 точки, події надіслано скриптом) — вікно не закривається; перетягування повзунка смуги мишею — ціль `DIV`, `.content` прокрутився на 155 px, вікно відкрите. **Пройдено.**
- **Широкий екран:** скриншот вікна Morty Smith: кнопка в правому верхньому куті, ім'я її не перекриває, макет такий самий. Справжні `×`, Escape і backdrop закривають вікно, фокус щоразу на картці «Morty Smith». Скрипт на 5 картках (Rick, Morty, Summer, Beth, Jerry) — правильне вікно і повернення фокусу на свою картку. **Пройдено.**

#### 9. Lint, build, консоль

- `npm run lint` (exit 0, без попереджень) і `npm run build` (exit 0).
- Консоль Chrome: лише `[vite] connecting...` / `[vite] connected.`, помилок немає.

#### 10. Третє ревю: рішення

Обидва зауваження третього ревю (див. Code review) не виправлено, потрібне рішення:
1. фокус у Safari/Firefox на macOS після відкриття мишею: виправлення — `opener.focus()`, якщо картка є в DOM; перевірити його в цих браузерах немає змоги;
2. подвійний клік: відтворено в Chrome; виправлення — ігнорувати backdrop, доки не почнеться нове натискання після `showModal()`.

#### 11. Проблеми тестування і що не перевірялося

- Інструмент браузера в цій вкладці використовував для `hover` CSS-пікселі (подія `pointermove` прийшла з тими самими координатами), а для кліку — координати скриншота з масштабом 0.8 (клік у 251, 41 прийшов як 314, 51). Через це перший `hover` потрапив посередину картки; позицію курсора далі перевіряли подією `pointermove`.
- Dev-сервер цього разу запускався напряму (`node node_modules/vite/bin/vite.js`, без обгортки `npm`), тож `TaskStop` зупиняв саме Vite. Після перевірок процесів `vite` не лишилося.
- Не перевірялося: Safari, Firefox, iOS; мерехтіння hover з безперервним рухом миші; hover у темній темі; кнопка `×` і hover у режимі forced colors; клік усередині вікна в останній серії на широкому екрані (наступний клік по backdrop однаково закрив би вікно, тож результат не показовий).

Коміт не робився.

#### 12. Явне повернення фокусу (зауваження 1 третього ревю)

- `App.jsx`, `handleModalClose`: якщо кнопка картки, що відкрила вікно, досі є в DOM (`opener?.isConnected`), фокус явно ставиться на неї (`opener.focus()`); інакше — у поле пошуку, як і раніше.
- У Chrome браузер і так повертає фокус на картку, тож там явний виклик нічого не змінює. Мета — Safari і Firefox на macOS, які після кліку мишею повертали б фокус на `<body>`.

#### 13. Подвійний клік по картці (зауваження 2 третього ревю)

- **Дослідження послідовності подій у Chrome** (до виправлення, дія `double_click` по картці Rick Sanchez; лог `pointerdown`, `mousedown`, `pointerup`, `mouseup`, `click`, `dblclick` у фазі перехоплення):
  - перший клік: усі п'ять подій по `BUTTON` картки; `mousedown`/`mouseup`/`click` мають `detail=1`, `pointerdown`/`pointerup` — `detail=0`;
  - вікно відкривається після першого `click`;
  - другий клік: ті самі події по `DIALOG` (backdrop), `mousedown`/`mouseup`/`click` мають `detail=2`; `dblclick` не надіслано (цілі першого і другого кліку різні); далі — подія `close`.
- **Рішення:** у `CharacterModal.jsx` (`handleClick`) вікно закривається по backdrop, лише якщо `event.detail <= 1`. `detail` — кількість кліків поспіль у тому самому місці, яку рахує сам браузер, тож ігнорується лише продовження послідовності, що почалася до відкриття. Окремий клік по backdrop має `detail=1` і закриває вікно, як раніше, без жодного таймера. Перевірки `pressStartedOnBackdrop` і `isOnBackdrop` не змінювалися.
- Відомий компроміс: якщо одразу після відкриття мишею клікнути ще раз у те саме місце в межах інтервалу подвійного кліку, щоб закрити вікно, цей клік буде проігноровано; наступний клік закриє вікно.

#### 14. Перевірка в Chrome

Широкий екран, справжня миша і клавіатура. Координати брались з `getBoundingClientRect`, кожен клік перевірявся логом `pointerdown`.
- **Подвійний клік:**
  - Rick Sanchez (397, 341): `pointerdown`/`click` по `BUTTON` (`detail=1`), потім по `DIALOG` (`click` з `detail=2`); через 1 с вікно «Rick Sanchez» відкрите, події `close` немає. **Пройдено.**
  - Morty Smith (695, 341): другий клік по `IMG` у вікні (`detail=2`), вікно «Morty Smith» відкрите. **Пройдено.**
- **Окремий клік по backdrop:** клік у ту саму точку (397, 341) після подвійного кліку: `DIALOG`, `detail=1`, вікно закрилося. Ще один окремий клік (150, 700) після відкриття з клавіатури теж закрив вікно. **Пройдено.**
- **Повернення фокусу після відкриття мишею** (Morty Smith): кнопка `×` (клік мишею) — фокус на картці, `:focus-visible` false; Escape — фокус на картці, `:focus-visible` true; backdrop (Rick Sanchez, після подвійного кліку) — фокус на картці, `:focus-visible` false. **Пройдено.**
- **Повернення фокусу після відкриття з клавіатури** (Tab на Summer Smith): Enter і Enter на `×` — фокус на картці, `:focus-visible` true; Enter і Escape — фокус на картці, `:focus-visible` true; Space і клік мишею по backdrop — фокус на картці, `:focus-visible` false. **Пройдено.**
- **Fallback, картка зникла** (скрипт вводив запит і одразу фокусував і клікав картку; картка від'єднана від DOM, коли вікно вже відкрите):
  - «beth» → вікно Summer Smith → Escape: фокус `INPUT#character-search`;
  - «summer» → вікно Beth Sanchez → кнопка `×` мишею: фокус `INPUT#character-search`;
  - «morty» → вікно Evil Summer Clone → backdrop мишею: фокус `INPUT#character-search`, значення поля «morty».

  **Пройдено.**
- Для порівняння до зміни фокусу записано поведінку Chrome без явного `opener.focus()`: відкриття мишею і Escape — фокус на картці, `:focus-visible` true. Тобто в Chrome результат той самий.

#### 15. Lint, build, консоль, ревю

- `npm run lint` (exit 0, без попереджень) і `npm run build` (exit 0).
- Консоль Chrome: лише `[vite] connecting...` / `[vite] connected.`, помилок немає.
- Четверте `/code-review`: зауважень немає.

#### 16. Обмеження і що не перевірялося

- Safari, Firefox і iOS не перевірялися, тож явне повернення фокусу перевірено лише в Chrome, де браузер і так повертає фокус сам.
- Подвійний дотик на сенсорному екрані не перевірявся: чи рахують мобільні браузери `detail` для дотиків так само, не перевірено.
- На вузькому екрані подвійний клік і нові перевірки фокусу не повторювалися.
- Інструмент браузера в новій вкладці приймав координати кліку в CSS-пікселях (в одній з попередніх вкладок — з масштабом 0.8), тож перший клік по (556, 280) потрапив у проміжок між картками і вікно не відкрилося. Далі координати брались з `getBoundingClientRect`.
- У першому досліді подвійного кліку перевірка через 200 мс показала відкрите вікно, хоча подія `close` уже прийшла (за часом подій — приблизно через 2 с після кліку). Причину затримки не встановлено; наступний виклик скрипту показав, що вікна вже немає.
- Dev-сервер запускався напряму через `node`, після перевірок процесів `vite` не лишилося.

Коміт не робився.
