# Todo List

A simple todo list app built with **React 19** and **Vite 8**. Tasks persist in `localStorage`, so they survive a page refresh.

## Features

- Add tasks via input + Enter (or the **Add** button)
- Toggle tasks complete / active with the checkbox
- Delete individual tasks with the **×** button
- Filter view: **All** · **Active** · **Completed**
- **Clear completed** to bulk-remove finished tasks
- Active / done counts in the header
- Responsive — works on phone and desktop
- Dark mode via `prefers-color-scheme`

## Getting started

```bash
npm install
npm run dev      # start dev server with HMR
npm run build    # production build to ./dist
npm run preview  # preview the production build
npm run lint     # run ESLint
```

Open the URL Vite prints (usually <http://localhost:5173>) in your browser.

## Project layout

```
src/
├── App.jsx       # All UI + state
├── App.css       # Styles for the todo UI
├── index.css     # Global design tokens, root layout
└── main.jsx      # React entry point
```

State is intentionally kept in a single component for simplicity — no router, no global store, no extra dependencies beyond React itself.

## Data & privacy

Tasks are stored only in your browser's `localStorage` under the key `todo-app:tasks`. Nothing is sent to a server, and clearing your browser's site data will delete your tasks.
