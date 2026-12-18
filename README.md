# Udaan Child Welfare Foundation — Front End Engineering-II Project

A responsive, accessible, child-welfare NGO web application built with **React 18**, **React Router v6**, **Vite**, **Redux Toolkit**, **Context API**, **Axios**, and **Vitest + React Testing Library**.

---

## Prerequisites

* **Node.js 18 or newer** (Node 20 / 22 LTS recommended) — check with `node -v`
* **npm** (comes with Node.js)
* No environment variables, API keys or backend server are needed. The two REST APIs used
  (Open Library and DummyJSON Quotes) are free, public and need no key.

## Quick Start (VS Code terminal)

Open the extracted `Udaan` folder in VS Code, then open **Terminal → New Terminal** and run:

```bash
# 1. Install dependencies
npm install

# 2. Start development server (http://localhost:3000)
npm run dev

# 3. Run unit, UI, and integration test suite
npm test

# 4. Check code quality with ESLint
npm run lint

# 5. Build optimized production bundle (dist/)
npm run build

# 6. Preview production build locally
npm run preview
```

---

## Evaluation Rubric Coverage Map

### 1. UI Design, Responsive Styling & Core JavaScript
* **Semantic HTML5 & Accessibility:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, ARIA labels/roles (`aria-modal`, `aria-invalid`, `role="alert"`), and shared `useEscapeKey` hook (`src/hooks/useEscapeKey.js`) across all modals.
* **CSS3 & Mobile-First Responsiveness:** CSS custom properties (`src/index.css`), Box Model, Flexbox, CSS Grid, and responsive media queries across desktop, tablet, and mobile drawer navigation.
* **ES6+ & DOM/Event Handling:** Modules, arrow functions, destructuring, spread/rest, `async/await` & `Promise` handling, `.map`/`.filter`/`.reduce`/`.sort`, `useRef` DOM control (`VideoModal.jsx`, `Navbar.jsx`, `LearningHub.jsx`), and `localStorage` persistence.

### 2. React Architecture, Components, Routing & State Management
* **Hooks & Composition:** `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback`, plus custom hooks (`useDebounce.js`, `useDocumentTitle.js`, `useLocalStorage.js`, `useEscapeKey.js`).
* **Dynamic, Nested & Protected Routing (`src/App.jsx`):**
  * **Dynamic Routes (`useParams`):** `/what-we-do/:programId` (`src/pages/ProgramDetail.jsx`) and `/our-stories/:storyId` (`src/pages/StoryDetail.jsx`).
  * **Protected Routes:** `src/components/ProtectedRoute.jsx` guards `/volunteer-portal/*`, redirecting unauthenticated visitors to `/volunteer-login` (`src/pages/VolunteerLogin.jsx`) while preserving `location.state.from`.
  * **Nested Routes (`<Outlet />`):** `/volunteer-portal` (`src/pages/VolunteerPortal.jsx`) nests Overview (`index`) and `saved`.
  * **404 & Legacy Redirects:** Wildcard `*` (`src/pages/NotFound.jsx`) and `<Navigate replace />` redirects.
* **State Architecture:**
  * **Context API (`src/context/AppContext.jsx`):** Saved Open Library books, Calendar RSVPs, and full **CRUD** (`addCustomActivity`, `updateCustomActivity`, `deleteCustomActivity`).
  * **Redux Toolkit Store (`src/store/volunteerSlice.js` + `src/store/store.js`):** `createSlice` actions (`signInVolunteer`, `signOutVolunteer`) and selectors (`selectIsSignedIn`, `selectVolunteerAccount`) for the Volunteer Portal login session used by `ProtectedRoute`, `VolunteerLogin`, `VolunteerPortal` and the Navbar. Components read with `useSelector` and update with `useDispatch`; `<Provider store={store}>` is in `src/main.jsx`. The store saves itself to `localStorage` after every action.
* **Controlled Forms & Validation:** Reusable `FormField.jsx`, `SelectField.jsx`, and `TextareaField.jsx` (`src/components/common/`) with touched tracking, email/phone regex checks, and error states across `GetInvolved.jsx`, `Contact.jsx`, `Partners.jsx`, `ActivityFormModal.jsx`, and `VolunteerLogin.jsx`.

### 3. REST API Integration & Asynchronous Workflows
* **Fetch API (`src/pages/LearningHub.jsx`):** Open Library Search API with debounced input (`useDebounce`), loading spinner, error banner with **Retry Connection**, empty state, and `IntersectionObserver` infinite scroll.
* **Service layer (`src/services/apiService.js`):** all REST calls live here.
  * `searchBooks()` — native `fetch()` call to the Open Library Search API (checks `res.ok`, throws on HTTP errors).
  * `getChildRightsSpotlight()` — configured Axios instance calling the **DummyJSON Quotes API** (`https://dummyjson.com/quotes/random`) with `fetchWithRetry` and an offline curated-fact fallback, plus manual refresh in `LearningHub.jsx`.

### 4. Testing, Code Quality & Deployment Optimization
* **Automated Test Suite (`src/__tests__/`):**
  * `volunteerSlice.test.js` — Redux Toolkit unit tests (actions, selectors, hours calculation, duplicate prevention, toggle, auth state, localStorage save/restore).
  * `hooksAndApi.test.js` — `useDebounce` timer unit test & `apiService` retry/fallback tests.
  * `FormAndPagination.test.jsx` — UI component tests for `FormField`, `Pagination`, and `QuizCard`.
  * `RoutingAndCrud.integration.test.jsx` — Integration tests for `ProtectedRoute` + nested portal, `useParams` dynamic routes, and `ActivityCalendar` full Create/Read/Update/Delete flow.
  * `FormsAndLearningHub.test.jsx` — `GetInvolved` validation/submission + `LearningHub` REST API loading, error/retry, and success integration tests.
  * `AppContextAndHelpers.test.jsx` — Context API CRUD/bookmark/RSVP unit tests, `useLocalStorage`, email/phone validation helpers, and `ErrorBoundary` fallback.
  * `AppRoutes.smoke.test.jsx` — renders the full `<App />` on **every route** (static, dynamic, redirect and 404) and checks that no page crashes, plus a check that the Home volunteer-role cards link to the Get Involved form.
* **Code Quality:** ESLint v9 (`eslint.config.js`, `npm run lint`) with React + React Hooks rules — 0 errors, 0 warnings.
* **Error Handling:** `src/components/ErrorBoundary.jsx` wraps all routed pages so a runtime error (or a failed lazy chunk download) shows a friendly message instead of a blank screen.
* **Production Optimizations:**
  * Route-level **code splitting** with `React.lazy()` and `<Suspense>` in `src/App.jsx`.
  * **Memoization** with `React.memo` (`QuizCard.jsx`, `Pagination.jsx`, `Toast.jsx`) plus `useMemo` & `useCallback`.
* **Deployment Readiness:** `vite.config.js` (`base: '/'`), `vercel.json` (Vercel), `public/_redirects` (Netlify) for SPA nested-route refresh support, and `.gitignore`.
* **Git history:** the project is a Git repository (`git log --oneline`) with one commit per improvement. Push it to your GitHub repo with:
  ```bash
  git remote add origin https://github.com/<your-username>/udaan.git
  git push -u origin main
  ```

---

## Folder Structure

```
Udaan/
├── public/_redirects        # Netlify SPA fallback
├── src/
│   ├── __tests__/           # Vitest + React Testing Library tests
│   ├── components/          # Reusable UI (Navbar, Footer, modals, ErrorBoundary, ProtectedRoute)
│   │   └── common/          # Reusable controlled form fields + Pagination
│   ├── context/AppContext.jsx   # Context API (saved books, RSVPs, activity CRUD)
│   ├── data/                # Static content (programs, stories, calendar, FAQs...)
│   ├── hooks/               # Custom hooks (useDebounce, useLocalStorage, useEscapeKey, useDocumentTitle)
│   ├── pages/               # One file per route (lazy loaded in App.jsx)
│   ├── services/apiService.js   # REST API calls (fetch + Axios)
│   ├── store/               # Redux Toolkit: volunteerSlice.js (actions/reducer/selectors) + store.js
│   ├── utils/formHelpers.js # Validation helpers
│   ├── App.jsx              # Routes, layout, Suspense + ErrorBoundary
│   └── main.jsx             # Entry point (BrowserRouter)
├── eslint.config.js
├── vite.config.js           # Vite + Vitest config
├── vercel.json              # Vercel SPA rewrites
└── IMPLEMENTATION_REPORT.md # What was changed for the viva + rubric checklist
```

---

## Suggested Live Demo Flow (Presentation)
1. **Home (`/`):** Responsive hero, impact counters, volunteer role cards linking to the Get Involved application form.
2. **What We Do (`/what-we-do` -> `/what-we-do/education`):** Program switcher & dynamic `useParams` detail route.
3. **Our Stories (`/our-stories` -> `/our-stories/aisha-tech`):** Filter, search, pagination, video modal (`useRef`), and dynamic story URL.
4. **Activity Calendar (`/activity-calendar`):** Host a new activity (**Create**), edit it (**Update**), search/sort/month-grid (**Read**), RSVP, and delete (**Delete**).
5. **Learning Hub (`/learning-hub`):** Axios spotlight, debounced Open Library `fetch()` search + infinite scroll + bookmarking, and interactive quiz.
6. **Volunteer Portal (`/volunteer-portal`):** Show `ProtectedRoute` redirecting to `/volunteer-login`, sign in with Demo Pass, and navigate nested `<Outlet />` tabs.
7. **Terminal:** Run `npm test`, `npm run lint` and `npm run build` to demonstrate passing unit/UI/integration tests, clean lint and code-split build chunks.
