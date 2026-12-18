# Udaan – Viva Upgrade Implementation Report

This report explains what was checked, changed and tested in the existing **Udaan** React project
to meet the final viva rubrics. **No visual design was changed**: colours, fonts, spacing, layout,
navbar, cards, forms and animations are exactly as before. The one new screen (the
"Something went wrong" message) only appears if a page crashes, and it reuses the existing 404 page styles.

---

## 1. Features that were already present (verified in the code)

| Area | What exists | Where |
|---|---|---|
| Pages | Home, What We Do, Program detail, Our Stories, Story detail, Impact, Get Involved, Contact, Partners, Activity Calendar, Learning Hub, Help, Privacy, Terms, Volunteer Login, Volunteer Portal, 404 | `src/pages/` |
| Routing | Dynamic routes (`/what-we-do/:programId`, `/our-stories/:storyId`), nested routes with `<Outlet />` (`/volunteer-portal`, `passport`, `saved` — `passport` later removed on request), protected route, redirects, 404 | `src/App.jsx`, `src/components/ProtectedRoute.jsx` |
| State management | Context API (saved books, RSVPs, activity CRUD) and a Zustand store (volunteer passport, login session) with localStorage persistence — **now replaced by Redux Toolkit, see below** | `src/context/AppContext.jsx`, `src/store/` |
| Hooks | `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback`, `React.memo`, custom hooks | `src/hooks/`, pages |
| Forms | Controlled forms with touched tracking, required/email/phone validation and error messages | `GetInvolved`, `Contact`, `Partners`, `ActivityFormModal`, `VolunteerLogin`, `src/components/common/` |
| CRUD | Create / Read / Update / Delete custom activities in the Activity Calendar | `ActivityCalendar.jsx`, `ActivityFormModal.jsx` |
| REST API | Open Library search with debounce, loading, error + retry, empty state and infinite scroll; Axios "spotlight" quote | `LearningHub.jsx`, `apiService.js` |
| Optimisation | `React.lazy` + `Suspense` code splitting for every page | `src/App.jsx` |
| Tests | 17 Vitest + React Testing Library tests (store, hooks, API, forms, routing, CRUD) | `src/__tests__/` |
| Deployment | `vercel.json`, `public/_redirects` | root, `public/` |

---

## 2. New features added for the rubrics

0. **Redux Toolkit replaces Zustand** (your request). Redux Toolkit was not in the project before, so it was added
   and Zustand was removed completely (package, store file, tests and all text mentions).
   - `src/store/volunteerSlice.js` – `createSlice` with the actions `signInVolunteer`, `signOutVolunteer`,
     and the selectors `selectIsSignedIn`, `selectVolunteerAccount` (Volunteer Portal login session).
   - `src/store/store.js` – `configureStore`, plus `loadVolunteerState` / `saveVolunteerState` so the
     login still survives a refresh. It uses the same localStorage key as before, so existing saved data is kept.
   - `src/main.jsx` – `<Provider store={store}>` around the app.
   - `Navbar`, `ProtectedRoute`, `VolunteerLogin`, `VolunteerPortal` now use
     `useSelector` and `useDispatch`. Behaviour is the same. The only visible text changes are the small labels that
     said "Zustand", which now say "Redux".
0b. **Volunteer Passport feature removed** (your request): the Navbar "Passport" badge, the mobile "My Volunteer Passport"
   button, the Passport pop-up (`VolunteerPledgeModal`), the `/volunteer-portal/passport` tab and the pledge
   actions in Redux. The Home "Contribute Your Time & Skills" cards stay, and their button is now a
   "Volunteer for This Role" link to the Get Involved form. The portal Overview card now shows the signed-in
   volunteer's name, role and email from Redux.
1. **Error Boundary** (`src/components/ErrorBoundary.jsx`) – wraps every routed page. If a page throws an error
   (or a lazy-loaded chunk fails to download) the user sees a friendly "Something went wrong / Try Again" message
   instead of a blank white screen. It resets automatically when the user goes to another page.
2. **ESLint code-quality setup** (`eslint.config.js`, `npm run lint`) with React and React-Hooks rules.
   The project now lints with **0 errors and 0 warnings**.
3. **Git repository with history** – the folder is now a Git repo with one commit per improvement
   (`git log --oneline`), ready to push to GitHub. A proper `.gitignore` was added.
4. **New automated tests** (47 in total, all passing):
   - `AppRoutes.smoke.test.jsx` – renders the whole `<App />` on all 15 public routes + 404 + redirect and checks nothing crashes; plus a check that the Home role cards link to Get Involved.
   - `volunteerSlice.test.js` – Redux sign-in/sign-out, selectors, defaults, localStorage save/restore (replaces the old Zustand test).
   - `AppContextAndHelpers.test.jsx` – Context API CRUD, bookmarks, RSVPs, `useLocalStorage`, email/phone validation, ErrorBoundary.
   - `hooksAndApi.test.js` – rewritten API tests that **mock** the network (success, error/fallback, bad HTTP status) instead of calling the real internet.

## 3. Existing features that were improved

1. **Bug fix – "What We Do" page crashed.** It used the `Heart` icon without importing it, so opening
   `/what-we-do` threw `ReferenceError: Heart is not defined` and showed a blank page. Found by the new smoke test; fixed.
2. **Spotlight REST API fixed.** It called `api.quotable.io`, which is no longer reliably reachable, so it practically
   always showed offline fallback text. It now calls the free **DummyJSON Quotes API**
   (`https://dummyjson.com/quotes/random`) with Axios, validates the response, retries once, and still falls back to the
   curated child-rights facts if the network is down.
3. **Service layer.** The Open Library `fetch()` call moved from `LearningHub.jsx` into `searchBooks()` in
   `src/services/apiService.js`, so all REST calls live in one place. The page behaviour is the same.
4. **Retry button** on the book search error card now retries the same (debounced) query that failed.
5. **Context API performance.** `AppContext` actions are wrapped in `useCallback` and the provider value in `useMemo`,
   so consumers only re-render when data really changes.
6. **Clean console.** React Router v7 "future flag" warnings were removed by opting in on `BrowserRouter` (and in tests).
7. **Node compatibility.** `jsdom` pinned to v25 so `npm test` works on Node 18, 20 and 22 (v31 needed Node 22.22+).
   `"engines": { "node": ">=18" }` added to `package.json`.

## 4. Code simplifications and refactoring

- Removed ~50 unused imports (mostly unused icons) and one unused state variable (`page` in `LearningHub.jsx`).
- Removed dead code that could never be reached (both URLs already redirect elsewhere in `App.jsx`):
  `DonationCentre.jsx/.css`, `Transparency.jsx/.css`, `DonateModal.jsx/.css`, `donationCentreData.js`, `transparencyData.js`.
  `/donation-centre` still redirects to Get Involved and `/transparency` still redirects to Impact, so no link breaks.
- Added short comments explaining the new logic (ErrorBoundary, service functions, Context memoisation).

## 5. Files created, modified, removed

**Created:** `src/store/volunteerSlice.js`, `src/store/store.js`, `src/__tests__/volunteerSlice.test.js`, `src/components/ErrorBoundary.jsx`, `src/__tests__/AppRoutes.smoke.test.jsx`,
`src/__tests__/AppContextAndHelpers.test.jsx`, `eslint.config.js`, `.gitignore`, `.vscode/extensions.json`,
`IMPLEMENTATION_REPORT.md`.

**Modified:** `package.json`, `package-lock.json`, `README.md`, `src/App.jsx`, `src/main.jsx`,
`src/context/AppContext.jsx`, `src/services/apiService.js`, `src/components/Navbar.jsx`, `src/components/Navbar.css`, `src/pages/VolunteerPortal.css`, `src/pages/Contact.jsx`, `src/components/ProtectedRoute.jsx`, `src/pages/VolunteerLogin.jsx`, `src/pages/VolunteerPortal.jsx`, `src/pages/LearningHub.jsx`, `src/pages/WhatWeDo.jsx`,
`src/__tests__/hooksAndApi.test.js`, `src/__tests__/FormsAndLearningHub.test.jsx`,
`src/__tests__/RoutingAndCrud.integration.test.jsx`, and unused-import cleanup in `BookDetailModal`, `Footer`,
`JobDetailModal`, `SelectField`, `ActivityCalendar`, `Contact`, `GetInvolved`, `Help`, `Home`, `Impact`,
`NotFound`, `OurStories`, `Partners`, `Privacy`, `Terms`.

**Removed:** `src/components/VolunteerPledgeModal.jsx` and `.css` (Passport pop-up), `src/store/useVolunteerStore.js` and `src/__tests__/useVolunteerStore.test.js` (Zustand), `src/pages/DonationCentre.jsx`, `src/pages/DonationCentre.css`, `src/pages/Transparency.jsx`,
`src/pages/Transparency.css`, `src/components/DonateModal.jsx`, `src/components/DonateModal.css`,
`src/data/donationCentreData.js`, `src/data/transparencyData.js`.

`dist/` was rebuilt from the new code.

## 6. Dependencies added or changed

| Package | Change | Why |
|---|---|---|
| `zustand` | removed | replaced by Redux Toolkit |
| `@reduxjs/toolkit`, `react-redux` | added | global volunteer state (`createSlice`, `configureStore`, `useSelector`, `useDispatch`) |
| `pdfkit` | removed | never imported anywhere |
| `eslint`, `@eslint/js`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `globals` | added (dev) | `npm run lint` |
| `jsdom` | 31 → 25 (dev) | tests run on Node 18+ |

## 7. Exact commands to run in VS Code

Open the extracted `Udaan` folder in VS Code → **Terminal → New Terminal**:

```bash
npm install        # install dependencies (first time only)
npm run dev        # start the app at http://localhost:3000
npm test           # run all 47 tests
npm run lint       # ESLint check
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

## 8. Setup requirements / environment variables

- Node.js **18 or newer** (20 or 22 LTS recommended).
- **No environment variables, API keys, database or backend** are needed. Form submissions are stored in the browser's
  `localStorage`. Internet access is needed only for the live Open Library search, the DummyJSON quote and Google Fonts.

---

## Rubric-wise checklist

### Component 2.1 – UI Design, Responsive Styling & Core JavaScript (8)
| Criterion | Status | Evidence |
|---|---|---|
| Semantic HTML5 | ✅ | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, ARIA roles/labels in modals and forms |
| CSS3 Box Model, Flexbox, Grid | ✅ | CSS variables in `src/index.css`; Flexbox navbar/cards; Grid card layouts in 17 CSS files |
| Responsive layout | ✅ | 76 media queries, mobile drawer navbar (`Navbar.jsx`). *Viva note: most queries are `max-width` (desktop-first); explain that the base layouts use fluid Flexbox/Grid that collapses on small screens.* |
| ES6 modules, arrow functions, destructuring, spread/rest | ✅ | Every file uses `import/export`; spread in `AppContext.jsx` / `store.js` |
| Promises, async/await | ✅ | `apiService.js` (`fetchWithRetry`, `searchBooks`), `LearningHub.jsx`, `Contact.jsx` submit |
| DOM / event handling | ✅ | `useRef` in `Navbar.jsx`, `VideoModal.jsx`, `LearningHub.jsx` (IntersectionObserver); `useEscapeKey` keyboard listener; `useDocumentTitle` |

### Component 2.2 – React Architecture, Routing & State (10)
| Criterion | Status | Evidence |
|---|---|---|
| JSX, functional components, props, composition | ✅ | All pages/components; `children` composition in `AppProvider`, `ProtectedRoute`, `ErrorBoundary` |
| useState / useEffect | ✅ | Everywhere |
| useRef | ✅ | `Navbar.jsx`, `VideoModal.jsx`, `LearningHub.jsx` |
| useMemo | ✅ | `OurStories.jsx`, `ActivityCalendar.jsx`, `LearningHub.jsx`, `Help.jsx`, `AppContext.jsx` |
| useCallback | ✅ | `App.jsx`, `ActivityCalendar.jsx`, `LearningHub.jsx`, `AppContext.jsx` |
| Custom hooks | ✅ | `useDebounce`, `useLocalStorage`, `useEscapeKey`, `useDocumentTitle` |
| Dynamic routing | ✅ | `/what-we-do/:programId`, `/our-stories/:storyId` with `useParams` |
| Nested routing | ✅ | `/volunteer-portal` → index (Overview) / `saved` with `<Outlet />` |
| Protected route | ✅ | `ProtectedRoute.jsx` redirects to `/volunteer-login` and returns after sign-in |
| State management | ✅ | Context API (`AppContext.jsx`) + **Redux Toolkit** (`store/volunteerSlice.js`, `store/store.js`, `useSelector` / `useDispatch`) |
| Controlled forms with validation | ✅ | `FormField` / `SelectField` / `TextareaField` + `formHelpers.js` in Get Involved, Contact, Partners, Activity form, Volunteer Login |

### Component 2.3 – REST API Integration & Async (5)
| Criterion | Status | Evidence |
|---|---|---|
| fetch | ✅ | `searchBooks()` → Open Library Search API |
| axios | ✅ | `getChildRightsSpotlight()` → DummyJSON Quotes API via configured Axios instance |
| Loading state | ✅ | Spinner cards in `LearningHub.jsx` |
| Success / dynamic rendering | ✅ | Book grid, result count, infinite scroll, book detail modal |
| Empty state | ✅ | "No Books Found" card |
| Error state + retry | ✅ | "API Connection Error" + Retry; Axios retry + offline fallback |

### Component 2.4 – Testing, Code Quality, GitHub & Deployment (7)
| Criterion | Status | Evidence |
|---|---|---|
| Unit tests | ✅ | Redux slice, hooks, API service, Context, validation helpers |
| Integration / UI tests | ✅ | Forms, LearningHub API lifecycle, protected + nested routes, CRUD, full-app route smoke test |
| Input validation | ✅ | Form validation + tests in `FormsAndLearningHub.test.jsx`, `AppContextAndHelpers.test.jsx` |
| Error handling | ✅ | `ErrorBoundary`, API try/catch, `useLocalStorage` try/catch |
| Folder structure & naming | ✅ | `components/`, `pages/`, `context/`, `store/`, `hooks/`, `services/`, `utils/`, `data/`, `__tests__/` |
| Linting | ✅ | `npm run lint` – 0 errors, 0 warnings |
| Git commits | ✅ (local) | 13 commits; **you need to push to your GitHub repo** (see README) |
| Builds & deploys | ✅ | `npm run build` passes; `vercel.json` + `_redirects` for SPA routing |
| Lazy loading / code splitting | ✅ | `React.lazy` + `Suspense` for every page – separate chunk per page in `dist/assets` |
| Memoisation | ✅ | `React.memo` (`Toast`, `QuizCard`, `Pagination`), `useMemo`, `useCallback` |

### Component 2.5 & Component 1 – Viva and Presentation
Use the "Suggested Live Demo Flow" in `README.md`. Good things to explain:
- why Context API holds shared page data and Redux Toolkit holds the volunteer login session (slice → actions → reducer → store → `useSelector` / `useDispatch`);
- how the `ProtectedRoute` + nested `<Outlet />` portal works;
- the loading / success / empty / error flow in the Learning Hub;
- how the ErrorBoundary and the smoke test found and prevented the "What We Do" crash.

---

## What was verified (and how)

- `npm test` → **7 test files, 47 tests passed** (on Node 22 and Node 20).
- `npm run lint` → 0 errors, 0 warnings.
- `npm run build` → successful production build with one chunk per page.
- `npm run dev` → dev server starts on port 3000 and serves the app.
- Every route was rendered in the full-app smoke test (jsdom) without errors.

**Not verified here:** the live Open Library and DummyJSON calls from a real browser (the build machine has no
access to those sites; both are covered with mocked tests), and a visual check in a real browser. Please open
`npm run dev` once before the viva and click through the pages.
