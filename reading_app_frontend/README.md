# Rainbow Burst Reader (Frontend only)

A simple React app to discover books by genre using public Open Library APIs. No backend required.

## Quick start

In the `reading_app_frontend` folder:

1. Install dependencies
   - `npm install`
2. Start the dev server
   - `npm start`
3. Open http://localhost:3000

The preview system is configured for port 3000.

## What you can do

- Select a genre (Fiction, Mystery, Fantasy, Science, History, Romance, Thriller, Young Adult, Nonfiction)
- Auto-fetches books for the selected genre from Open Library Subjects
- View a responsive grid of book cards with cover, title, author(s), and first publish year
- Click a card to open a modal with more details (subjects and description loaded from the Works API)
- Load more results if available

## APIs used

- Subjects endpoint:
  - `https://openlibrary.org/subjects/{subject}.json?limit=20&offset=...`
- Works endpoint (for details):
  - `https://openlibrary.org/works/{work_key}.json`
- Covers:
  - `https://covers.openlibrary.org/b/id/{coverId}-M.jpg`

No API keys are required.

## Environment variables (optional)

- `REACT_APP_API_BASE` — If provided, used as base for Open Library API (defaults to `https://openlibrary.org`)

Create a `.env` file in this directory if needed:
```
REACT_APP_API_BASE=https://openlibrary.org
```

## Accessibility

- Images have alt text
- Modal traps focus on the Close button and can be dismissed by clicking the backdrop or pressing Escape
- Buttons and controls have ARIA labels and status regions update with `aria-live`

## Tech

- React 18 + create-react-app tooling
- No UI framework; custom CSS (see `src/styles.css`) with Rainbow Burst theme
