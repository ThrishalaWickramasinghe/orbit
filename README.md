# ORBIT

ORBIT is a space news discovery app built with React Native (Expo) and TypeScript for **IN3210 Mobile Applications Development, Assignment 2**.
Users sign in, scroll through the latest spaceflight news, open an article's details and save favourites.

| **Index number** | **234227N** |
|---|---|
| **Domain** | Space & Science (index last digit 7) |
| **Twist** | Infinite scroll (index second-last digit 2) |
| **News API** | [Spaceflight News API v4](https://api.spaceflightnewsapi.net/v4/docs/) |
| **Auth API** | [DummyJSON](https://dummyjson.com/docs/auth) |

## Features

- [x] Register and log in, with form validation (react-hook-form + Zod)
- [x] Auth token stored securely with `expo-secure-store` (Keychain / Keystore); you stay signed in after a restart, and logout clears it
- [x] The user's name in the Home header and on the Profile tab
- [x] Separate auth flow, bottom tabs (Home, Favourites, Profile) and a Home → Details stack, with typed route params
- [x] Article list as cards (image, source, date, title, summary), with loading, error (with retry) and empty states
- [x] Details screen that loads the article by id and has a favourite toggle
- [x] Favourites: add/remove from the list and from Details, saved across app restarts
- [x] **Infinite scroll:** pages load as you scroll, with a "loading more" indicator, pull-to-refresh and no duplicate articles
- [x] Theme tokens, Feather icons, touch targets of at least 48 dp, readable width on tablets
- [x] **Dark mode (bonus):** dark by default, with a switch on the Profile tab; the choice is saved and kept after a restart
- [x] One ORBIT planet icon everywhere: app icon, Android adaptive icon, favicon, and the logo on Login/Register
- [x] 37 Jest tests

## Screenshots

The app opens in dark mode (the default). The ORBIT planet logo on Login and Register is the same artwork as the app icon.

| Login | Create account | Home |
|:---:|:---:|:---:|
| <img src="docs/screenshots/login.jpg" alt="Login screen with the ORBIT logo" width="230"> | <img src="docs/screenshots/register.jpg" alt="Create account screen with the ORBIT logo" width="230"> | <img src="docs/screenshots/home.jpg" alt="Home screen with article cards" width="230"> |
| Validated login form (DummyJSON) | Register form with the same ORBIT logo | Article cards; "Hi, Emily" in the header; pink heart = saved |

| Details | Favourites | Infinite scroll (twist) |
|:---:|:---:|:---:|
| <img src="docs/screenshots/details.jpg" alt="Article details screen" width="230"> | <img src="docs/screenshots/favourites.jpg" alt="Favourites tab" width="230"> | <img src="docs/screenshots/infinite-scroll.jpg" alt="Loading more articles footer" width="230"> |
| Loaded by id; the heart shows it's a favourite | Saved articles, kept after restart | "Loading more articles…" while the next page loads |

| Profile |
|:---:|
| <img src="docs/screenshots/profile.jpg" alt="Profile screen with the dark mode switch" width="230"> |
| User details, saved-article count, **Dark mode switch** and logout |

_Screenshots were taken from the app running at phone size (375 × 812) in a browser preview._

## Bonus: Dark mode

Dark mode is the default. Turning the **Dark mode** switch off on the Profile tab changes the whole app to light mode (headers and tab bar included), and the choice is remembered after a restart.

| Login (light) | Home (light) | Profile (light, switch off) |
|:---:|:---:|:---:|
| <img src="docs/screenshots/light-login.jpg" alt="Login screen in light mode" width="230"> | <img src="docs/screenshots/light-home.jpg" alt="Home screen in light mode" width="230"> | <img src="docs/screenshots/light-profile.jpg" alt="Profile screen in light mode with the switch off" width="230"> |

Compare these with the dark screenshots above.

## Getting started

**You need:** Node.js 20 or newer, and the **Expo Go** app on an Android or iOS phone.

```bash
git clone https://github.com/<your-username>/orbit.git
cd orbit
npm install
npx expo start
```

Scan the QR code with Expo Go. The phone and the computer must be on the same Wi-Fi network.

**Demo login:** username `emilys`, password `emilyspass` (DummyJSON's public test user). Any user from `https://dummyjson.com/users` also works.

**Registration** calls DummyJSON's `POST /users/add`, which returns the new user but doesn't really save it. So after registering, the app goes back to Login with a success message, and you sign in with a DummyJSON test user.

**Can't connect from your phone?** The phone and PC must be on the same Wi-Fi, and some networks (e.g. university Wi-Fi) block this. Use `npx expo start --tunnel` instead.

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
├── App.tsx                     # app entry: Redux Provider, safe area, navigation
├── jest.setup.ts               # test setup (AsyncStorage mock)
├── src/
│   ├── config/api.ts           # API base URLs and page size
│   ├── navigation/             # RootNavigator, AuthNavigator, MainTabs, HomeNavigator, typed params
│   ├── store/                  # Redux store and typed hooks
│   ├── theme/                  # light/dark palettes, spacing, radius, typography, useTheme/makeStyles
│   ├── features/
│   │   ├── auth/               # authApi, authSlice (login/logout/restore), Zod schemas, Login/Register
│   │   ├── articles/           # articlesApi (RTK Query), ArticleCard, list + details screens
│   │   ├── favourites/         # favouritesSlice, AsyncStorage save/load, FavouriteButton, Favourites screen
│   │   ├── settings/           # settingsSlice (light/dark), saved to AsyncStorage by a listener
│   │   └── profile/            # Profile screen: user details, dark mode switch, logout
│   ├── components/             # shared UI: Button, TextField, Banner, LoadingView, StateView, OrbitLogo
│   ├── services/tokenStorage.ts  # SecureStore wrapper for the auth token
│   └── utils/                  # pure helpers: getErrorMessage, formatDate, uniqueById
└── docs/screenshots/
```

Tests sit next to the code they test (`*.test.ts`).

## Architecture

The app is split into layers, so API calls, state and UI stay separate:

```
Screens (React components)
   │  read state with useAppSelector, call RTK Query hooks, dispatch actions
   ▼
Redux store
   ├── auth slice          → status, token, user      (token also saved in SecureStore)
   ├── favourites slice    → saved articles           (saved to AsyncStorage by a listener)
   ├── settings slice      → theme mode, light/dark   (saved to AsyncStorage by a listener)
   ├── authApi  (RTK Query) → DummyJSON: login, register, current user
   └── articlesApi (RTK Query) → Spaceflight News: article pages, one article by id
   ▼
Network / device storage
```

- **Start-up:** `RootNavigator` dispatches `restoreSession` (reads the token from SecureStore and checks it with `/auth/me`) and `loadFavourites` and `loadSettings` (read AsyncStorage). A loading screen shows until all three finish.
- **Theme:** colours come from two palettes (light and dark) in `src/theme/colors.ts`. Components get them with `useTheme()` or `makeStyles()`, so nothing uses hard-coded colours and the whole app (headers and tab bar included) switches together. Dark is the default.
- **Navigation:** signed out shows only the auth stack (Login, Register); signed in shows the tabs (Home, Favourites, Profile). Home is a stack: Articles → ArticleDetails, which receives only `{ id: number }`.
- **Storage:** the token goes in SecureStore (encrypted Keychain/Keystore). Favourites aren't secret, so they go in AsyncStorage.

## State management

**Choice:** Redux Toolkit, with RTK Query for API calls and `createAsyncThunk` for the auth flow.

| Where | What it holds |
|---|---|
| RTK Query cache | Article pages and article details: loading/error flags, caching and paging come built in |
| `auth` slice | Sign-in status, token and user. Login/logout/restore are thunks because they also read and write SecureStore |
| `favourites` slice | Saved articles. A listener middleware writes them to AsyncStorage after every change, so the reducer stays pure |
| `settings` slice | Theme mode (`dark` by default, or `light`). Saved to AsyncStorage the same way as favourites |

**Why:** RTK Query reduces the code I need to write and handles loading and caching automatically. See [Key decisions](#key-decisions), decision 1.

## Infinite scroll (the twist)

1. **Pages by offset.** `getArticles` is an RTK Query *infinite query*. Page 1 asks for `?limit=10&offset=0`, page 2 for `offset=10`, and so on. `getNextPageParam` returns the next offset, or `undefined` when the API's `next` link is `null`, so loading stops on the last page.
2. **Loading more.** FlatList's `onEndReached` (with `onEndReachedThreshold={0.5}`, half a screen before the bottom) calls `fetchNextPage()`. It only does this when there is a next page, nothing is already loading, and the last page didn't fail, so a page is never requested twice.
3. **Footer.** Shows "Loading more articles…" with a spinner, a "Try again" button if a page failed, or "You've reached the end".
4. **Pull-to-refresh.** A `RefreshControl` calls `refetch()`. With `refetchCachedPages: false`, only the first page is reloaded, so the list starts again from the newest articles.
5. **No duplicates.** Offset paging can repeat an article: if one is published while you scroll, everything shifts down a place and the next page starts with an article you've already seen. `uniqueById` drops any article whose `id` has already appeared, keeping the first copy and the order.

## Testing

```bash
npm test
```

| Test file | What it checks |
|---|---|
| `auth/schemas.test.ts` | Login and register validation rules and their error messages |
| `auth/authSlice.test.ts` | Auth reducer: restoring, login, "no saved session" and logout |
| `articles/articlesApi.test.ts` | Infinite scroll against a fake API: offsets 0/10/20, stops after the last page, refresh restarts from page 1 |
| `favourites/favouritesSlice.test.ts` | Adding/removing favourites, newest first, only needed fields stored, loading saved favourites |
| `favourites/favouritesPersistence.test.ts` | Favourites survive a "restart" (new store), removals are saved, broken saved data is ignored |
| `settings/settingsSlice.test.ts` | Dark by default, switching theme, the choice survives a "restart", invalid saved values are ignored |
| `utils/uniqueById.test.ts` | Duplicate removal at a page boundary, order kept |
| `utils/getErrorMessage.test.ts` | API, network, string and Error messages turned into user-friendly text |
| `utils/formatDate.test.ts` | Date format, time zone safety, invalid dates |

## Key decisions

### 1. Redux Toolkit with RTK Query for API calls

I chose RTK Query because it reduces the amount of code I need to write. It handles loading states and caching automatically, so I didn't have to write my own loading flags or store API results myself. For example, the article list and the details screen get their loading and error states directly from RTK Query.

### 2. SecureStore for the token, AsyncStorage for favourites

The auth token is secret, so I store it in SecureStore, which uses the phone's encrypted Keychain (iOS) or Keystore (Android). Favourites aren't sensitive, so plain AsyncStorage is enough for them.

### 3. Removing duplicate articles in infinite scroll

The list loads pages by offset (0, 10, 20, ...). When a new article is published while I'm scrolling, every article shifts down one place, so the next page can start with an article I've already seen. To fix this, `uniqueById` removes any article whose `id` is already in the list.

## Other design choices

These explain how the code is set up. They aren't part of the Key decisions above.

### Code grouped by feature

Each feature (`auth`, `articles`, `favourites`, `settings`, `profile`) has its own folder under `src/features/`, holding its screens, Redux slice or API, components and tests. To change how favourites work, everything is in `src/features/favourites/`. Code shared by several features (buttons, text fields, theme, helpers) sits in `src/components/`, `src/theme/` and `src/utils/`.

### Expo instead of the React Native CLI

The React Native CLI needs the Android SDK and a supported Java version to build the app. The development PC has neither (Java 25 is too new for React Native's build tools). With Expo, the app runs on a real phone through **Expo Go** by scanning a QR code, with no native build. All the libraries used (SecureStore, AsyncStorage, vector icons) work in Expo Go.

### The Details screen gets only the article `id`

The route is typed as `ArticleDetails: { id: number }`, and the screen loads the article itself with `useGetArticleByIdQuery(id)`. This means:

- the screen gets the article from the API (through RTK Query's cache), instead of relying on a copy passed along from the list;
- the navigation params stay small and simple to type;
- the same screen works when opened from Home or from Favourites, because both only need the `id`;
- loading, error ("Article not found" / Retry) and success states are handled in one place.

## AI usage

See [AI_USAGE.md](AI_USAGE.md).
