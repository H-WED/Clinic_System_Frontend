---
title: Frontend Refactor Report (2)
date: 2026-12-05
tags:
  - refactor
  - frontend
  - react
status: partly committed
---

# Frontend Refactor Report (2)

> [!summary] Summary
> Covers everything after the [[2026-11-26 Refactor Report|11-26 report]] (that report went into Git with commit `dda6d2b`).
> This round did four things:
> 1. Split components by feature: `clinic/` → `clinicpart/`, plus new `appointmentpart/` and `picture/`.
> 2. Added click-through navigation: clinic list → the clinic's doctors → one doctor's description.
> 3. Added a doctor card UI and a doctor photo.
> 4. Started the appointment feature: a monthly calendar on the doctor page (display only for now).

- **Commits covered**: `d423cf8` (11-28), `93664fc` (11-29), plus uncommitted changes in the working tree
- **Build**: `npm run build` succeeds
- **Lint**: `npm run lint` reports 2 errors, see [[#Known issues]]
- **Not verified**: not tested end to end in the browser with the backend at `localhost:5000`
- **Git**: the calendar work and the deletion of empty files are not committed yet

---

## Folder structure

**Before (11-26)**
```
src/
  components/
    layout/     Layout, Header, Navbar, Footer
    ui/         Card
    clinic/     ClinicList
  pages/        MainPage.jsx
```

**After (now)**
```
src/
  components/
    layout/          Layout, Header, Navbar, Footer
    ui/              Card, DoctorCard
    clinicpart/      ClinicList, Doctor_block, DoctorDiscriptions
    appointmentpart/ AppointmentCanlender, AppointmentList,
                     AppointmentSlot (empty), AppointmentCombination (empty)
    picture/         DoctorPicture, SecondVersionDoctorPicture
  pages/             MainPage, ClinicDoctor, DoctorDiscription
public/photo.jpg     placeholder doctor photo
```

---

## Main changes

### 1. Routes and page flow
| Path | Page | Loads from API |
| --- | --- | --- |
| `/` | `MainPage` | `GET /clinic` |
| `/Clinic/:id` | `ClinicDoctor` | `GET /clinic/:id/doctor_information` |
| `/Doctor/:id` | `DoctorDiscription` | `GET /doctor_information/:id` |

```
MainPage ──click clinic──▶ ClinicDoctor ──click doctor──▶ DoctorDiscription
   ▲                          │ "back" → "/"                 │ "back" → navigate(-1)
   └──────────────────────────┘                              │
```
- `ClinicList` and `Doctor_block` take an `onClick` prop; the page decides where to navigate. The components don't know about the router.
- `DoctorDiscription` shows `doctor[0]`: the backend returns an array even for one doctor.

### 2. Files moved, renamed and deleted
| Before | After | Note |
| --- | --- | --- |
| `components/clinic/ClinicList.*` | `components/clinicpart/ClinicList.*` | Added `onClick` and a `Status` line |
| `pages/BookAppointment.jsx` | `pages/ClinicDoctor.jsx` | Renamed in `93664fc` |
| `pages/Doctor.jsx` | Deleted | Replaced by `DoctorDiscription.jsx` |
| `pages/Appointment.jsx` | Deleted (uncommitted) | Was empty |
| `appointmentpart/AppointmentForm` | Deleted (uncommitted) | Empty file without extension |

### 3. New components
| Component | What it does |
| --- | --- |
| `clinicpart/Doctor_block` | Doctor cards: photo + name + specialisation, laid out with flex |
| `clinicpart/DoctorDiscriptions` | One doctor: large photo, name, description |
| `ui/DoctorCard` | `CardContainers` / `Cards`, a copy of `Card` for doctors |
| `picture/DoctorPicture` | Round 150×150 photo from `/photo.jpg` |
| `picture/SecondVersionDoctorPicture` | Same photo, meant to have extra padding |
| `appointmentpart/AppointmentList` | Appointment cards, still uses clinic fields (placeholder) |

### 4. Appointment calendar (uncommitted)
- `DoctorDiscription.jsx` stores `month`, `year`, `day` in `useState`, and `generateCanlender()` builds the days of the month:
  - blank cells first, one per weekday before the 1st (`new Date(year, month, 1).getDay()`)
  - then `{ date, isToday }` for each day (`new Date(year, month + 1, 0).getDate()` = number of days)
- `AppointmentCanlender.jsx` shows the month name, the year with `<` `>` arrows, a Sun–Sat header and a 7-column grid of days. Today is highlighted in light blue, hover in light green.
- Not done yet: switching month/year, picking a day, showing time slots (`AppointmentSlot` is empty).

### 5. Small changes
- `Card.scss`: `cursor: pointer` on every card, since cards are now clickable
- `Navbar.jsx`: new menu item `appointment` → `/appointment`
- `Navbar.scss`: removed the Chinese inline comments
- `MainPage.jsx`, `ClinicDoctor.jsx`, `DoctorDiscription.jsx`: `// State` and `// Handlers` comment sections
- `package.json`: added `mongoose`

---

## Known issues

> [!warning] Left over from the 11-26 report (still not fixed)
> **1. A failed load shows "Loading..." forever.** `loadmessages === null` is never true. This check has now been **copied into `ClinicDoctor` and `DoctorDiscription`**, so all three pages have it.
>
> **2. Errors when the backend is down or returns non-JSON.** `API.js` / `useLoad` still have no `try/catch`.
>
> **3. Lint error `react-hooks/set-state-in-effect`** at line 17 of `useload.js`.

> [!warning] New in this round
> **4. Lint error: `'day' is assigned a value but never used`** in `DoctorDiscription.jsx` line 15.
>
> **5. CSS class names don't match, so some styles never apply**
> | File | SCSS selector | Class actually used in JSX |
> | --- | --- | --- |
> | `DoctorDiscriptions.scss` | `div.DoctorDiscriptions` | `DoctorInformation` |
> | `SecondVersionDoctorPicture.scss` | `div.picturSecondVersionDoctorPicture` | `picture` |
> | `DoctorCard.scss` | `cardContainers`, `cards` | `cardContainer`, `card` |
> | `AppointmentList.scss` | `div.clinicInformation` | `appointmentInformation` |
> | `ClinicList.scss` | `p.Available` / `p.Unavailable` | `<p>` has no className |
>
> Because of the `DoctorCard` mismatch, doctor cards are actually styled by `Card.scss`, and `DoctorCard.scss` does nothing.
>
> **6. `<spam>` instead of `<span>`** in `AppointmentCanlender.jsx` (the `>` next-year arrow). React warns about an unknown tag.
>
> **7. The `/appointment` menu link has no route**, so clicking it shows an empty page.
>
> **8. `mongoose` is in the frontend's `package.json`.** It's a Node.js MongoDB library and belongs in the backend, not the browser bundle.
>
> **9. Leftover `console.log`** in `AppointmentCanlender.jsx` and in `generateCanlender()`.
>
> **10. Duplicate code**: `DoctorCard` duplicates `Card`; `SecondVersionDoctorPicture` duplicates `DoctorPicture`. One component with a `className` or `size` prop would do.

---

## To do

- [ ] Fix known issues 1–3 (carried over)
- [ ] Fix the class-name mismatches (issue 5); for clinic status use `<p className={clinic.Status}>`
- [ ] `<spam>` → `<span>`; remove `console.log`
- [ ] Add the `/appointment` route, or remove the menu item for now
- [ ] `npm uninstall mongoose`
- [ ] Merge `DoctorCard` into `Card`, and the two picture components into one
- [ ] Calendar: make `<` `>` change month/year (use the setters from `useState`), click a day to select it
- [ ] Fill in `AppointmentSlot` (time slots for the selected day) and `AppointmentCombination`
- [ ] Consider moving the calendar logic (`monthNames`, `generateCanlender`) out of the page into the calendar component or a `utils/` file
- [ ] Naming: "Discription" → "Description", "Canlender" → "Calendar", lower-case route paths (`/clinic/:id`)
- [ ] Commit the calendar work
- [ ] Still open from last time: `.obsidian/` in `.gitignore`

---

## Next steps

Appointment flow, continuing from the calendar:
1. Pick a day in the calendar → store `selectedDate` in state
2. `AppointmentSlot` loads the doctor's free slots for that day, e.g. `GET /doctor_information/:id/slots?date=YYYY-MM-DD`
3. Pick a slot → `API.post` to create the appointment
4. The backend must still prevent **double booking of the same slot**
