# Udaan Child Welfare Foundation — Front End Engineering-II Project

A responsive, accessible, child-welfare NGO web application built with **React 18**, **React Router v6**, **Vite**, **Zustand**, **Context API**, **Axios**, and **Vitest + React Testing Library**.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server (http://localhost:3000)
npm run dev

# 3. Run unit, UI, and integration test suite
npm test

# 4. Build optimized production bundle (dist/)
npm run build

# 5. Preview production build locally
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
  * **Nested Routes (`<Outlet />`):** `/volunteer-portal` (`src/pages/VolunteerPortal.jsx`) nests Overview (`index`), `passport`, and `saved`.
  * **404 & Legacy Redirects:** Wildcard `*` (`src/pages/NotFound.jsx`) and `<Navigate replace />` redirects.
* **State Architecture:**
  * **Context API (`src/context/AppContext.jsx`):** Saved Open Library books, Calendar RSVPs, and full **CRUD** (`addCustomActivity`, `updateCustomActivity`, `deleteCustomActivity`).
  * **Zustand Global Store (`src/store/useVolunteerStore.js`):** Volunteer Passport pledges, monthly hours calculation, volunteer login session, live Navbar badge (`src/components/Navbar.jsx`), and `VolunteerPledgeModal.jsx`.
* **Controlled Forms & Validation:** Reusable `FormField.jsx`, `SelectField.jsx`, and `TextareaField.jsx` (`src/components/common/`) with touched tracking, email/phone regex checks, and error states across `GetInvolved.jsx`, `Contact.jsx`, `Partners.jsx`, `ActivityFormModal.jsx`, and `VolunteerLogin.jsx`.

### 3. REST API Integration & Asynchronous Workflows
* **Fetch API (`src/pages/LearningHub.jsx`):** Open Library Search API with debounced input (`useDebounce`), loading spinner, error banner with **Retry Connection**, empty state, and `IntersectionObserver` infinite scroll.
* **Axios Client (`src/services/apiService.js`):** Configured Axios instance with timeout, `fetchWithRetry` helper, explicit loading/live/offline-fallback status, and manual refresh in `LearningHub.jsx`.

### 4. Testing, Code Quality & Deployment Optimization
* **Automated Test Suite (`src/__tests__/`):**
  * `useVolunteerStore.test.js` — Zustand unit tests (hours calculation, duplicate prevention, toggle, auth state).
  * `hooksAndApi.test.js` — `useDebounce` timer unit test & `apiService` retry/fallback tests.
  * `FormAndPagination.test.jsx` — UI component tests for `FormField`, `Pagination`, and `QuizCard`.
  * `RoutingAndCrud.integration.test.jsx` — Integration tests for `ProtectedRoute` + nested portal, `useParams` dynamic routes, and `ActivityCalendar` full Create/Read/Update/Delete flow.
  * `FormsAndLearningHub.test.jsx` — `GetInvolved` validation/submission + `LearningHub` REST API loading, error/retry, and success integration tests.
* **Production Optimizations:**
  * Route-level **code splitting** with `React.lazy()` and `<Suspense>` in `src/App.jsx`.
  * **Memoization** with `React.memo` (`QuizCard.jsx`, `Pagination.jsx`, `Toast.jsx`) plus `useMemo` & `useCallback`.
* **Deployment Readiness:** `vite.config.js` (`base: '/'`), `vercel.json`, `public/_redirects` for SPA nested-route refresh support, and `.gitignore`.

---

## Suggested Live Demo Flow (Presentation)
1. **Home (`/`):** Responsive hero, impact counters, pledge volunteer roles directly to the **Zustand Passport** (show Navbar counter updating).
2. **What We Do (`/what-we-do` -> `/what-we-do/education`):** Program switcher & dynamic `useParams` detail route.
3. **Our Stories (`/our-stories` -> `/our-stories/aisha-tech`):** Filter, search, pagination, video modal (`useRef`), and dynamic story URL.
4. **Activity Calendar (`/activity-calendar`):** Host a new activity (**Create**), edit it (**Update**), search/sort/month-grid (**Read**), RSVP, and delete (**Delete**).
5. **Learning Hub (`/learning-hub`):** Axios spotlight, debounced Open Library `fetch()` search + infinite scroll + bookmarking, and interactive quiz.
6. **Volunteer Portal (`/volunteer-portal`):** Show `ProtectedRoute` redirecting to `/volunteer-login`, sign in with Demo Pass, and navigate nested `<Outlet />` tabs.
7. **Terminal:** Run `npm test` and `npm run build` to demonstrate passing unit/UI/integration tests and code-split build chunks.
