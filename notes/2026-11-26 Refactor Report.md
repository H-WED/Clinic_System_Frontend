---
title: Frontend Refactor Report
date: 2026-11-26
tags:
  - refactor
  - frontend
  - react
status: not committed
---

# Frontend Refactor Report

> [!summary] Summary
> This refactor did four things:
> 1. Reorganised the project into a standard React folder structure.
> 2. Fixed 4 existing bugs.
> 3. Cleaned up the global styles.
> 4. Changed the layout to **Option B: a sidebar with separate cards**.
>
> Authentication (`useAuth`) and custom hooks (`useFetch`) are **left out for now**. They will be added when a feature needs them.

- **Stack**: React 19 + Vite + React Router v7 + Sass
- **Build**: `npm run build` succeeds
- **Lint**: `npm run lint` reports 1 error, see [[#Known issues]]
- **Not verified**: not yet tested end to end in the browser with the backend at `localhost:5000`
- **Git**: changes are not committed yet

---

## Folder structure

**Before**
```
src/
  component/
    api/apiURL.js
    auth/authentication.jsx
    Entity/MainPageCard.jsx + .scss
    layout/Header, Navbar, Footer, Layout
    UI/Card.jsx + .scss
    view/MainPage.jsx + .scss (empty file)
```

**After**
```
src/
  api/          API.js, apiUrl.js, useload.js
  context/      authentication.jsx
  components/
    layout/     Layout, Header, Navbar, Footer
    ui/         Card
    clinic/     ClinicList (was MainPageCard)
  pages/        MainPage.jsx
```

> [!tip] What goes in each folder
> - `api/`: code that talks to the backend
> - `context/`: global shared state (the logged-in user, later)
> - `components/`: reusable UI components, grouped by feature
> - `pages/`: one page per route

---

## Main changes

### 1. Files moved and renamed
| Before | After | Content changed? |
| --- | --- | --- |
| `component/layout/*` | `components/layout/*` | Yes, see section 4 |
| `component/UI/Card.*` | `components/ui/Card.*` | No |
| `component/Entity/MainPageCard.*` | `components/clinic/ClinicList.*` | Yes, bug fixes |
| `component/view/MainPage.jsx` | `pages/MainPage.jsx` | Yes |
| `component/view/MainPage.scss` | Deleted | It was empty |
| `component/auth/authentication.jsx` | `context/authentication.jsx` | **No, not wired in yet** |
| `component/api/apiURL.js` | `api/apiUrl.js` | Replaced by a hand-written API layer |

### 2. API layer (hand-written)
- `apiUrl.js`: backend base URL `http://localhost:5000/api`
- `API.js`: wraps `get / post / put / delete` and returns `{ isSuccess, result }` or `{ isSuccess: false, message }`
- `useload.js`: `useLoad(url)` returns `[records, loadingMessage, loadRecords]`
- `MainPage.jsx` loads the clinic list with `useLoad`

### 3. Navbar driven by data
Menu items live in a `NAV_ITEMS` array. Adding a page means adding one line:
```jsx
const NAV_ITEMS = [{ to: "/", label: "Dashboard" }];
```

### 4. Layout: Option B, separate cards
Mockup: https://claude.ai/artifact/7Tvec3GUqhgZ3PVaertDjg

```
┌─────────┬──────────────┐
│         │     main     │  ← 1fr, scrolls on its own
│ sidebar ├──────────────┤
│         │    footer    │  ← auto
└─────────┴──────────────┘
```

| File | Change |
| --- | --- |
| `Layout.jsx` | Removed the `.content` wrapper, so `aside`, `main` and `Footer` sit directly in the grid |
| `Layout.scss` | Uses `grid-template-areas`; `height: 100vh` + `overflow: hidden`; `main` has `overflow-y: auto` so it scrolls on its own; rounded corners and shadows |
| `Navbar.scss` | The blue background moved to the sidebar; `flex: 1` fills the height; menu left-aligned with text centred vertically |
| `Header.scss` | Shadow removed, bottom divider added, title reduced to `1.2rem` |
| `Footer.scss` | Background and border removed, now a single line of small text, `24px` tall |

> [!info] Why the footer doesn't span the whole bottom
> The second row of `grid-template-areas` is `"sidebar footer"`. The sidebar takes the bottom-left cell, so the footer only sits bottom-right.
> To make the footer span the full width, change that row to `"footer footer"`.

### 5. Global styles (`index.css`)
- The global `*` reset (`margin`, `padding`, `box-sizing`, font) moved from `Layout.scss` to `index.css`
- Removed unused leftovers from the Vite template: `#social`, `.counter`, `--social-bg`
- Removed `text-align: center` from `#root`, so the sidebar and content are left-aligned
- The browser tab title in `index.html` is now `Clinic Rehabitant`

---

## Bugs fixed

| Bug | Cause | Fix |
| --- | --- | --- |
| React list key warning | `key` was on the inner `<Card>`, but `map` returned an outer empty Fragment `<>` | Removed the Fragment and put `key` on the outermost element |
| Each clinic had its own `CardContainer` | `CardContainer` was inside the `map` | One container now wraps all the cards |
| Every `h1` became 32px black | The `h1` rule in `MainPageCard.scss` was unscoped and applied globally | Scoped it to `div.clinicInformation h1` |
| Sidebar and content stacked vertically | An extra `.content` wrapper; grid only lays out direct children | Removed `.content` |
| Shadow not showing | `box-shadow: 0 4 12px` was missing units | Changed to `0 4px 12px` |

---

## Known issues

> [!warning] Not fixed yet
> **1. A failed load shows "Loading clinics..." forever**
> `MainPage.jsx` checks `loadmessages === null` to detect failure. But `loadingMessage` starts as `"Loading records..."` and becomes the error message on failure, so it is never `null`.
>
> **2. Errors when the backend is down or returns non-JSON**
> `response.json()` in `API.js` throws when the response isn't JSON. `useLoad` has no `try/catch`, so the page also stays on "Loading..." forever.
>
> **3. Lint error: `react-hooks/set-state-in-effect`**
> Line 17 of `useload.js` calls `loadRecords` directly inside `useEffect`, and that function calls `setState`. React 19's ESLint rule flags this because it can cause cascading re-renders.

---

## To do

- [ ] Fix the 3 known issues above
- [ ] Start the backend and check the clinic list and sidebar layout in the browser
- [ ] Decide whether the footer stays bottom-right or spans the full width
- [ ] Add `.obsidian/` to `.gitignore` (`workspace.json` changes every time Obsidian opens)
- [ ] Decide whether `notes/` goes into Git
- [ ] Commit these changes

> [!note] Lesson learned: `src/component/view` couldn't be deleted
> The folder showed "Access denied", but it had already been deleted and was in Windows' **delete pending** state.
> Obsidian, the Vite dev server or VS Code still had it open. It disappeared on its own once those programs let go of it.
> Drive G is formatted as exFAT, which has no file permissions, so "Access denied" was not really a permissions problem.

---

## Next steps

### Not now (add when needed)
- **Authentication**: wire `AuthProvider` into `main.jsx`, show the current user in the Header, and restrict pages to logged-in users
- **Mobile sidebar**: collapse it on narrow screens and open it as a drawer with a ☰ button

### Appointment feature
1. Use the existing `API.post / API.put / API.delete` to create, update and cancel appointments
2. Create `pages/AppointmentsPage.jsx` and load the appointment list with `useLoad`
3. Add a route in `App.jsx` and a menu item to `NAV_ITEMS` in `Navbar.jsx`
4. The backend must prevent **double booking of the same time slot**

Suggested data shape:
```js
{ id, patientId, therapistId, date, startTime, endTime,
  status: "pending" | "confirmed" | "cancelled", notes }
```
