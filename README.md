# Hospital Management System — Frontend

A single-page React app with role-based dashboards, built with Vite + React 19 +
React Router v7. Scaffolded from the architecture spec: app shell, layouts,
shared components, routing/permissions, and a working (mocked) page for every
module and route in the spec.

## Getting started

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` and sign in with any password — pick a
**demo role** from the dropdown to preview any dashboard (e.g.
`admin@hms.dev`, `doctor@hms.dev`, `patient@hms.dev`, etc.). There's no
backend yet, so `AuthContext` mocks the login and `services/api.js` points at
`/api` — swap the axios calls in `services/*.js` for real endpoints when the
backend is ready (set `VITE_API_BASE_URL` in a `.env` file).

## What's implemented

- **App shell**: `AuthProvider` + `NotificationProvider` + `BrowserRouter`, all wired in [src/app/App.jsx](src/app/App.jsx).
- **Routing**: every route from the spec is registered in [src/app/routes.jsx](src/app/routes.jsx), guarded by [src/app/ProtectedRoute.jsx](src/app/ProtectedRoute.jsx) using the role map in [src/utils/permissions.js](src/utils/permissions.js).
- **Layouts**: `DashboardLayout` (sidebar + topbar), `AuthLayout` (login/forgot-password), `PortalLayout` (simplified patient-facing shell).
- **Shared components**: `DataTable` (sort/search/paginate), `FormModal`, `ConfirmDialog`, `StatusBadge`, `EmptyState`, `LoadingSkeleton`, `FileUploader`, `DashboardCard`, plus Recharts wrappers (`LineChartWrapper`, `BarChartWrapper`, `PieChartWrapper`) and form helpers (`FormField`, `validators.js`).
- **Every page** listed in the spec exists and renders with realistic mock data — patient lists, appointment calendars, bed boards, prescriptions, invoices, payroll, reports, audit logs, etc. — so the whole nav is clickable today.
- **Roles**: `superadmin, admin, doctor, nurse, frontdesk, pharmacist, labtech, billing, hr, patient` — the sidebar filters itself per role, and routes redirect to `/dashboard` if the signed-in role isn't allowed.

## What's mocked / left for you

- All data is hardcoded per-page (arrays at the top of each file) — replace with the corresponding `services/*.js` call + `useFetch`/`useEffect` once the backend exists.
- `AuthContext` login is a local mock (any password works); wire it to a real auth endpoint and store a real JWT.
- `QueueDisplay` simulates a live connection — swap in a real WebSocket.
- `ReportViewer` has a placeholder in place of a real PDF/DICOM viewer.
- No test suite yet.

## Structure

Matches the spec's folder layout exactly — see `src/app`, `src/layouts`,
`src/components/{common,charts,forms}`, `src/pages/<module>`, `src/context`,
`src/hooks`, `src/services`, `src/utils`. One addition beyond the spec:
`src/styles/global.css` holds the shared design tokens and component CSS
(dashboard shell, cards, tables, badges, modals, kanban/calendar/bed-grid
layouts) since the spec didn't name a styling approach.

## Suggested next steps

Sprint order from the spec still applies — Patients/Appointments and
EHR/IPD are already fleshed out with realistic UI; next would be wiring
real API calls, adding auth persistence/refresh, and replacing mock data
with `useFetch` + the `services/*.js` modules.
