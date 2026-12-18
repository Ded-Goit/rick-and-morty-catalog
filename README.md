# Rick and Morty Character Catalog

A single-page React application for browsing characters from the [Rick and Morty API](https://rickandmortyapi.com/).

## Features

- **Character catalog.** Shows the first page of characters from the API (20 cards). Each card has the character's image, name, status (with a coloured indicator) and species. A loading indicator is shown while data loads. If the request fails, an error message with a **Try again** button is shown.
- **Search by name.** The search field filters characters by name through the API. Requests are sent 400 ms after the user stops typing. If no character matches, the page shows a "No characters found" message. Only the first page of results is shown.
- **Light and dark theme.** The **Dark mode** switch toggles the theme. Until the user makes a choice, the app follows the system setting (`prefers-color-scheme`). A choice is saved in `localStorage` and applied before the first render, so a reload does not flash the other theme.
- **Character details.** Clicking a card opens a modal dialog with the character's image, name, status, species, type, gender, origin, last known location and number of episodes. Fields without a value are not shown. The details come from the already loaded list, so no extra request is made. The dialog closes with the **Close** button, the Escape key or a click on the backdrop, and focus returns to the card.

## Tech stack

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/) with `@vitejs/plugin-react`
- CSS Modules for component styles, CSS custom properties for theme colours
- [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) for linting

## Requirements

- Node.js `^20.19.0 || >=22.12.0` (required by Vite 8 and Oxlint)
- npm

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open the local URL that Vite prints in the terminal.

## Environment variables

| Variable | Default | Description |
| --- | --- | --- |
| `VITE_API_URL` | `https://rickandmortyapi.com/api` | Base URL of the API. The app requests `${VITE_API_URL}/character`. |

The value must include the `/api` path and must not end with `/`.

To use another API address, create a `.env.local` file in the project root (it is ignored by Git):

```text
VITE_API_URL=https://rickandmortyapi.com/api
```

**Note:** the default is used only when the variable is not set. An empty value (`VITE_API_URL=`) does not activate the default: the app then requests the relative path `/character`, and the characters do not load. To use the standard API, do not set the variable at all.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Builds the production bundle into `dist/`. |
| `npm run preview` | Serves the production build from `dist/` locally. Run `npm run build` first. |
| `npm run lint` | Runs Oxlint with the rules from `.oxlintrc.json`. |

## Project structure

```text
src/
├── api/          # Requests to the Rick and Morty API
├── components/   # UI components, each with its own CSS Module
├── hooks/        # Data loading, debounced search value, theme state
├── utils/        # Safe readers for character fields, result messages
├── App.jsx       # Page layout and state handling
├── index.css     # Global styles and theme colour variables
└── main.jsx      # Entry point
```

## Data source

All character data comes from the [Rick and Morty API](https://rickandmortyapi.com/) ([documentation](https://rickandmortyapi.com/documentation)). The app only sends `GET` requests to the `/character` endpoint, with an optional `name` parameter for search.
