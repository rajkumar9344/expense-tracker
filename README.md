# Expense Tracker (Vite + React)

Responsive Expense Tracker demonstrating React hooks: `useState`, `useEffect`, `useRef`, `useMemo`, and `useCallback`.

Features
- Add expenses with title, amount, category, and date
- List and delete expenses
- Totals and category breakdown (computed with `useMemo`)
- Fetches initial data from a mock API (`json-server`) using `useEffect` with a fallback to sample data
- Form focus is managed with `useRef`

Quick start (Windows PowerShell)

1) Install dependencies

```powershell
npm install
```

2) Start the mock API (in a separate terminal)

```powershell
npm run serve:api
```

This runs `json-server` on `http://localhost:4001` (expenses endpoint at `/expenses`).

3) Run the dev server

```powershell
npm run dev
```

Open `http://localhost:5173` in your browser. If the mock API is not running, the app will load with sample data and still function locally.

Notes
- To persist changes to the mock API, keep `json-server` running.
- This project is minimal and meant for learning React hooks and performance optimizations.

![Expense Tracker screenshot](./assets/image.png)