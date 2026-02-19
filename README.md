# Netflixs – Netflix-style Web App

A frontend-only Netflix-style movie app built with **React (Vite)**, **Tailwind CSS**, **React Router**, and **Context API** for auth. Movie data comes from the [OMDb API](https://www.omdbapi.com/).

## Features

- **Auth (frontend only):** Sign Up, Login, Logout with localStorage and Context API
- **Protected route:** `/home` only when logged in; redirect to `/login` otherwise
- **Login / Sign Up:** Netflix-style full-screen background and centered card
- **Home:** Movie rows (Trending, Action, Drama) and **Search** that updates results as you type
- **Navbar:** Logo, search bar, profile dropdown with logout
- **UI:** Dark theme, hover effects, loading spinner, basic error handling

## Project structure

```
src/
  components/   Navbar, MovieCard, MovieRow, LoadingSpinner, ProtectedRoute
  pages/        Login, SignUp, Home
  context/      AuthContext
  services/     api.js (OMDb)
  assets/
```

## Run locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start dev server:
   ```bash
   npm run dev
   ```
3. Open the URL shown (e.g. `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview   # preview production build
```

## Auth (no backend)

- Users are stored in `localStorage` under `netfixs_users`
- Current session is in `netfixs_current_user`
- Sign up with name, email, password (min 6 chars), confirm password
- Login with email + password; “Remember me” is UI-only

## API

- **OMDb base:** `https://www.omdbapi.com/`
- API key is set in `src/services/api.js` (replace in production with env var if needed)
