# User Registry — Admin Dashboard

A small admin panel for viewing, adding, editing, and deleting user records, built against
the [JSONPlaceholder](https://jsonplaceholder.typicode.com/) mock API.

## Live Demo

_Add your deployment link here after deploying (see below)._

## Features

- **View** — fetches all users from `GET /users` and displays them in a table (desktop)
  or stacked cards (mobile).
- **Add** — a modal form posts to `POST /users`. JSONPlaceholder doesn't persist the
  record, so the app appends it to local state immediately using the id it returns.
- **Edit** — prefills the same form and sends `PUT /users/:id`, then updates local state.
- **Delete** — confirmation modal ("Yes, remove" / "No, keep") before calling
  `DELETE /users/:id` and removing the row locally.
- **Search** — debounced (300ms) search across first name, last name, and email.
- **Sort** — by name, email, or department, ascending or descending.
- **Filter** — a popover for filtering by first name, last name, email, and department,
  with Apply/Reset.
- **Pagination** — page sizes of 10 / 25 / 50 / 100 with Previous/Next and numbered pages.
- **Validation** — required first/last name, and email format, checked before submit.
- **Error handling** — a retry state if the initial load fails, and toast notifications
  if add/edit/delete calls fail.
- **Responsive** — table on desktop/tablet, card layout on mobile.
- **Bonus** — skeleton loading state, toast notifications, debounced search, confirmation
  modal, custom hook (`useUsers`) + Context for state, local state sync after CRUD since
  JSONPlaceholder doesn't persist writes.

## Tech Stack

- React 19 (Vite)
- Axios
- Tailwind CSS
- Context API + custom hooks (no external state library)

## Project Structure

```
src/
  components/   Navbar, SearchBar, FilterModal, UserTable, UserRow,
                UserForm, DeleteModal, Pagination, Loader, Error, Toast
  pages/        Dashboard.jsx
  services/     api.js (Axios client + CRUD calls)
  hooks/        useUsers.js (fetch, CRUD, search/sort/filter/pagination state)
  context/      UserContext.jsx
  utils/        validation.js, helpers.js
```

## Setup & Run Locally

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

To build for production:

```bash
npm run build
npm run preview
```

## Deployment

This is a static Vite build, so it deploys directly to Vercel or Netlify:

**Vercel**
```bash
npm install -g vercel
vercel
```
Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.

**Netlify**
```bash
npm install -g netlify-cli
netlify deploy --build
```
Build command: `npm run build`. Publish directory: `dist`.

## Assumptions

- JSONPlaceholder's `/users` endpoint returns a single `name` field and no department.
  The name is split into first/last name on the space; department is assigned
  deterministically from `[IT, HR, Finance, Marketing, Sales]` based on the user's id
  (`(id - 1) % 5`), so it stays stable across reloads instead of being random.
- Since JSONPlaceholder simulates writes but doesn't persist them, all CRUD operations
  update local React state immediately after a successful API response, so the UI behaves
  as if changes were saved for the rest of the session.
- New users created via `POST /users` always get id `101` back from JSONPlaceholder
  regardless of how many are added; the app falls back to `max(existing ids) + 1` if that
  id is already taken locally, to avoid duplicate keys.
- Sorting and filtering happen against the full in-memory dataset (all 10 users from the
  API) rather than being re-fetched from the server per page, since JSONPlaceholder has no
  server-side query support for these fields.

## Challenges Faced

- JSONPlaceholder only ever returns 10 users, which makes pagination controls (25/50/100)
  hard to demo meaningfully — the app still implements full pagination logic against
  whatever dataset size is present, so it would scale correctly against a real backend.
- JSONPlaceholder doesn't actually persist POST/PUT/DELETE calls, so "success" from the
  API doesn't reflect real durability. Local state is treated as the source of truth for
  the session to make the CRUD flows feel real end-to-end.

## Possible Future Improvements

- Optimistic UI updates with rollback on failure, instead of waiting for the API response.
- Server-side pagination/search/sort against a real backend.
- Persist local changes to `localStorage` so a refresh doesn't reset them.
- Bulk actions (multi-select delete) and CSV export.
- Unit tests for the form validation and the `useUsers` hook.
