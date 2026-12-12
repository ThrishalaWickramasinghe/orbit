# ORBIT

ORBIT is a space news discovery app built with React Native (Expo) and TypeScript for **IN3210 Mobile Applications Development, Assignment 2**.
Users sign in, scroll through the latest spaceflight news, open an article's details and save favourites.

| | |
|---|---|
| **Domain** | Space & Science (index last digit 7) |
| **Twist** | Infinite scroll (index second-last digit 2) |
| **News API** | [Spaceflight News API v4](https://api.spaceflightnewsapi.net/v4/docs/) |
| **Auth API** | [DummyJSON](https://dummyjson.com/docs/auth) |

## Features

- [ ] Register and log in, with form validation (react-hook-form + Zod)
- [ ] Auth token stored securely with `expo-secure-store` (Keychain / Keystore); logout clears it
- [ ] Separate auth flow, bottom tabs (Home, Favourites, Profile) and a Home → Details stack, with typed route params
- [ ] Article list as cards, with loading, error (with retry) and empty states
- [ ] Details screen that loads the article by id and has a favourite toggle
- [ ] Favourites saved across app restarts
- [ ] **Infinite scroll:** pages load as you scroll, with a "loading more" indicator, pull-to-refresh and no duplicate articles
- [ ] Theme tokens and Feather icons throughout
- [ ] Jest tests

## Screenshots

| Login | Home | Details | Favourites | Infinite scroll |
|---|---|---|---|---|
| _todo_ | _todo_ | _todo_ | _todo_ | _todo_ |

Put the images in `docs/screenshots/` and link them here, e.g. `![Login](docs/screenshots/login.png)`.

## Getting started

**You need:** Node.js 20 or newer, and the **Expo Go** app on an Android or iOS phone.

```bash
git clone https://github.com/<your-username>/orbit.git
cd orbit
npm install
npx expo start
```

Scan the QR code with Expo Go. The phone and the computer must be on the same Wi-Fi network.

**Demo login:** use any user from `https://dummyjson.com/users` (each user has a `username` and `password`).

### Scripts

| Command | What it does |
|---|---|
| `npm start` | Start the Expo dev server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type-check with TypeScript |
| `npm test` | Run the Jest tests |

## Project structure

The code is grouped by feature, so everything for one feature (screens, state, API calls, tests) sits together.

```
orbit/
├── App.tsx                 # app entry: providers + navigation
├── src/
│   ├── config/             # API base URLs and constants
│   ├── navigation/         # navigators and typed route params
│   ├── store/              # Redux store setup
│   ├── theme/              # colours, spacing, typography (theme tokens)
│   ├── features/
│   │   ├── auth/           # login, register, auth slice, validation schemas
│   │   ├── articles/       # list + details screens, news API (RTK Query)
│   │   ├── favourites/     # favourites slice, persistence, favourites screen
│   │   └── profile/        # profile screen, logout
│   ├── components/         # shared UI (cards, buttons, loading/error/empty views)
│   ├── hooks/              # shared hooks
│   ├── services/           # secure token storage, AsyncStorage helpers
│   └── utils/              # pure helpers (e.g. merging pages without duplicates)
└── docs/screenshots/
```

## Architecture

_todo: describe how the layers connect._ For example: UI screens → hooks / RTK Query → API layer → network; Redux holds auth and favourites; SecureStore holds the token; AsyncStorage holds favourites.

## State management

_todo: in your own words, say why you chose Redux Toolkit + RTK Query (or thunks), and what lives in Redux vs. what lives in the RTK Query cache._

## Infinite scroll (the twist)

_todo: explain how it works:_ how pages are requested (`limit` / `offset`), when the next page loads (`onEndReached`), how pull-to-refresh resets the list, and how duplicates are removed (merging by article `id`).

## Testing

_todo: list the tests and what each one checks._

```bash
npm test
```

## Key decisions

_todo: write at least three decisions **in your own words**._ Ideas:

1. Why RTK Query instead of thunks
2. Why a feature-based folder structure
3. How infinite scroll avoids duplicate articles
4. Why the token goes in SecureStore but favourites go in AsyncStorage
5. Why Expo instead of the React Native CLI

## AI usage

See [AI_USAGE.md](AI_USAGE.md).
