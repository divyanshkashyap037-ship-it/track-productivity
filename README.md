# ProdDash — Productivity Dashboard

A feature-rich productivity dashboard built with **React 19**, **Vite 8**, **Redux Toolkit**, and **OGL (WebGL)**.

## Tech Stack

- **React 19** + **Vite 8** — fast dev server and builds
- **Redux Toolkit** — centralized state with `localStorage` persistence middleware
- **React Router DOM** — client-side navigation
- **OGL** — WebGL-powered Aurora background effect
- **oxlint** — linting
- **Remixicon** — icon set
- **Inter** — typeface

## Features

| Feature | Description |
|---|---|
| **Dashboard** | Stats cards (pending/completed tasks, goals, planner slots), goals progress bar, recent tasks list, live Pomodoro status, daily inspiration quote, weather widget |
| **Todo List** | Add / edit / delete / toggle tasks, mark important, filter by all / active / done, inline edit via double-click, clear completed |
| **Daily Planner** | 15 hourly slots (6 AM – 8 PM) with inline text input, auto-save, highlight current/past hours |
| **Daily Goals** | Add / edit / delete goals, check off with progress bar, inline edit |
| **Pomodoro Timer** | 10 / 15 / 25 min presets + custom duration, SVG ring animation, start / pause / resume / reset / next, auto-toast on completion |
| **Motivation** | Fetch random quotes from [DummyJSON](https://dummyjson.com/), with fallback offline quotes |
| **Weather** | Search by city (Open-Meteo Geocoding), auto-detect location (Geolocation API), 5-day forecast, humidity / wind / feels-like details |
| **Dark / Light Theme** | Toggle via sidebar footer, persisted to `localStorage` |
| **Aurora Background** | WebGL animated aurora effect from [React Bits](https://reactbits.dev/) |
| **Collapsible Sidebar** | Toggle sidebar collapse with a hamburger button |
| **Toast Notifications** | Bottom-right toast for session completions, errors, etc. |
| **Habit Tracker** | Track daily habits with a 21-day grid, auto streak counter, add / rename / delete habits |

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run oxlint |

## Project Structure

```
src/
├── api/              # API helpers (weather, quotes)
├── components/       # Shared components (Sidebar, Topbar, Toast, Aurora)
├── hooks/            # Custom hooks (useClock)
├── pages/            # Feature pages (Dashboard, TodoList, Planner, etc.)
├── store/            # Redux store + slices
│   └── slices/       # todosSlice, goalsSlice, plannerSlice, timerSlice,
│                     # themeSlice, weatherSlice, toastSlice, habitsSlice
├── App.jsx           # Root layout — sidebar, topbar, main area, background
├── App.css           # All styles (CSS custom properties, responsive)
├── index.css         # Scrollbar hide
└── main.jsx          # Entry point with Redux Provider
```

## State Persistence

All user data is automatically saved to `localStorage` via a Redux middleware:

- `todos` — task list
- `goals` — daily goals
- `plans` — planner entries
- `theme` — dark/light mode
- `weatherLoc` — last searched weather location
- `habits` — habit tracker data

## APIs Used

- [Open-Meteo](https://open-meteo.com/) — free weather forecast API (no key required)
- [Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api) — city search
- [Nominatim](https://nominatim.openstreetmap.org/) — reverse geolocation
- [DummyJSON](https://dummyjson.com/) — random quotes

Aurora gradient effect adapted from [React Bits](https://reactbits.dev/).
