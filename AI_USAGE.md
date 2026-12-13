# AI Usage

This file records how AI tools were used while building ORBIT, as required by the assignment.

## Tools used

- Claude (Claude Code)

## What AI was used for

| Area | How AI helped |
|---|---|
| Planning | Reading the assignment brief, picking the domain/twist from the index number, and planning the build order |
| Project setup | Suggesting the Expo setup commands and libraries, and creating the folder structure, theme tokens, typed navigation params and README/AI_USAGE templates |
| Navigation | Writing the auth stack, bottom tabs, Home → Details stack and typed screen props |
| Authentication | Writing the DummyJSON auth API, login/logout/restore thunks, Zod schemas, form components and SecureStore token storage |
| Articles & twist | Writing the RTK Query infinite query, article cards, loading/error/empty states, infinite scroll footer, pull-to-refresh and duplicate removal |
| Details & favourites | Writing the details screen, favourites slice, AsyncStorage persistence (listener middleware) and favourite button |
| Testing | Writing the Jest tests, and fixing the Jest/TypeScript setup |
| Dark mode & UI | Adding light/dark palettes, the saved theme setting and Profile switch, the ORBIT logo, and moving every screen to theme colours |
| Documentation | Drafting the factual README sections (structure, architecture, twist, testing) |
| Screenshots | Running the app in a browser preview at phone size and capturing the README screenshots |

## Problems found while building

These came up while the AI was writing and checking the code (it ran lint, type checks and the tests after each feature):

- **TypeScript 6 didn't load Jest's types**, so tests failed the type check. Fixed by adding `"types": ["jest"]` to `tsconfig.json`.
- **Jest couldn't read `immer`, Redux Toolkit and `react-redux`** (they ship modern ES modules). Fixed by adding them to `transformIgnorePatterns`.
- **A test left a timer running after it finished.** Redux Toolkit batches updates with `requestAnimationFrame`, which React Native's Jest setup fakes with a timer. Fixed by using `autoBatch: { type: 'tick' }` in the test stores.
- **The favourite heart was first placed inside the card's tap area**, which would merge the two buttons for screen readers. It was moved next to the card's Pressable instead.
- **On the Details screen, a saved article's button looked the same as "Read full article"** and said "Saved to favourites", which didn't say what tapping it does. It now says "Remove from favourites", and the pink heart from the cards also shows on the Details image.

## Cases where I corrected or changed the AI's output

### 1. Two different app icons

**What the AI produced:** When it added dark mode, the AI drew a new ORBIT planet logo for the Login and Register screens. But it left Expo's template placeholders as the real app icon, Android icon and favicon (a blue "A" and a grey grid).

**What I changed:** I noticed that the logo on the login page and the app's icon were two different icons, and asked for one icon everywhere. Now the app icon, Android adaptive icon, favicon and the in-app logo all use the same ORBIT planet artwork (`assets/logo.png`).

**Why:** An app with two different logos looks unfinished. The icon on the phone should match what the user sees when the app opens.

### 2. README screenshots and summary table

**What the AI produced:** The first README screenshots were in light mode. After dark mode became the default, they no longer matched how the app looks when it opens. The summary table at the top also had an empty first row and didn't show my index number.

**What I changed:** I asked for all screenshots to be retaken in dark mode, a Profile screenshot showing the Dark mode switch, dark mode in its own "Bonus" section with light-mode screenshots to compare, and my index number (234227N) in the table.

**Why:** The README should show the app as it really looks, and the marker should be able to see the bonus feature and my index straight away.

### 3. App name

**What the AI produced:** The project was set up with the name "Orbit".

**What I changed:** I asked for it to be renamed to "ORBIT": the app name, the Login and Register titles, the Home header, the start-up message and the README.

**Why:** I wanted the app's name written in capitals everywhere it appears.

## How I checked the work

- **Login:** I tested the login myself with the DummyJSON demo account before moving on to the next feature.
- **On my phone:** I tried the app on my phone with Expo Go. At first the phone couldn't connect to the computer, which is a network problem; `npx expo start --tunnel` is the fix for it.
- **README on GitHub:** I read the README on GitHub after pushing. That is how I found the two different icons and the missing index number.
- **Automatic checks:** ESLint, the TypeScript type check and the Jest tests were run after every feature. All 37 tests pass.
- **Key decisions:** the reasons in the README's Key decisions section are my own. I gave them, and the AI only polished the wording.
