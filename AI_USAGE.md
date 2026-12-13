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

_todo (required, at least one): describe what the AI suggested, what was wrong or didn't fit, what you changed, and why._

### Example format

**What the AI produced:** ...
**What I changed:** ...
**Why:** ...

## How I checked the work

_todo: e.g. ran the app on my phone, ran lint/typecheck/tests, read through every file and can explain it in the demo video._
