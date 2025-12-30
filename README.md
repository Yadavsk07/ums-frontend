# User Management System - Frontend

Frontend for the User Management System built with React, Vite, and Tailwind CSS.

## 🔧 Features

- Authentication (login/signup) with JWT stored in localStorage
- Role-based routes (admin vs user)
- Profile management and password change
- Admin dashboard to list and manage users

## Requirements

- Node.js (v16+ recommended)

## Environment Variables

Create an `.env` file in `frontend/` (or `.env.local`) with:

- `VITE_API_URL` - The backend API base URL (e.g., `http://localhost:5000/api`)

Example:

```
VITE_API_URL=http://localhost:5000/api
```

## Installation

```bash
cd frontend
npm install
```

## Run (development)

```bash
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

## Build & Preview (production)

```bash
npm run build
npm run preview
```

## Scripts

- `npm run dev` — start dev server with hot reload
- `npm run build` — build production assets
- `npm run preview` — preview the production build locally

## Auth & API Integration

- API client is configured in `src/api/axios.js` using `VITE_API_URL`.
- JWT token is stored in `localStorage` (`token`) and attached to requests automatically.
- `src/context/AuthContext.jsx` handles login, signup, logout, and fetch-current-user (`/auth/me`).

## Routes & Pages

- `/` — Home
- `/login` — Login page
- `/signup` — Signup page
- `/profile` — Protected profile page (user)
- `/admin` — Admin-only dashboard (protected and role-guarded)

## Notes & Tips

- Ensure the backend is running and `VITE_API_URL` points to it (e.g., `http://localhost:5000/api`).
- Tailwind classes and dark theme are configured; toggle persistence is handled in `src/context/ThemeContext.jsx`.
- For deployments, set `VITE_API_URL` to your production API URL.

---

If you'd like, I can add example requests, or a screenshot/gif showing common flows (signup → login → profile → admin). ✨
