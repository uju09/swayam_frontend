# Refactor Application Routing and Implement Key Frontend Features

This plan outlines the restructuring of the single-page application into modular routes using the Next.js App Router, while achieving the specific frontend features requested.

## User Review Required

> [!WARNING]
> This refactor will switch the application from Query Parameters (`/?tab=...`) to proper Next.js App Routes (`/dashboard`, `/ingestion`, etc.).
> 
> As part of this refactoring, the root path (`/`) will become the **Landing Page (Swayam)**, and the main application will be accessible via these subpaths. Please confirm if this change in navigation and route structure matches your expectations.

## Proposed Changes

---

### Core Routing and Layout

These files establish the new URL paths, the authenticated layout wrapper, and the navigation logic.

#### [NEW] `src/app/(app)/layout.tsx`
- Implementation of a shared layout that includes the `Sidebar` and `Header` for all routes within `(app)`.
- Updates the main `<body>` wrapper to correctly place navigation components beside page content.

#### [MODIFY] `src/components/Layout/Sidebar.tsx`
- Replace state (`onTabChange`, `activeTab`) with Next.js `usePathname()` and `next/link`.
- Map buttons to their respective routes: Dashboard (`/dashboard`), Map (`/map-view`), Ingestion (`/ingestion`), NGO Network (`/ngo`), and Settings (`/settings`).

#### [MODIFY] `src/components/Layout/Header.tsx`
- Update "Pill Nav Tabs" to use Next.js routing instead of query params.

---

### Landing Page (`/`)

#### [MODIFY] `src/app/page.tsx`
- Remove all dashboard code.
- Implement the "Swayam" Landing Page with modern hero text, app branding, and buttons to navigate to "Sign up" or "Sign in".

---

### Auth Pages (`/login`, `/signup`)

#### [NEW] `src/app/(auth)/login/page.tsx`
- Implement robust Sign In form UI.

#### [NEW] `src/app/(auth)/signup/page.tsx`
- Implement robust Sign Up form UI.

---

### Dashboard (`/dashboard`)

#### [NEW] `src/app/(app)/dashboard/page.tsx`
- Incorporate `AidDistribution` (Aid needed vs provided bar graph).
- Incorporate `PriorityRegions` (Priority aid regions list or visualizer).
- Incorporate the generic `NGODispatches` component renamed or repurposed for "Recent mails to NGO".
- Place the `ChatbotWidget` within the dashboard grid or floating overlay.

---

### Ingestion (`/ingestion`)

#### [NEW] `src/app/(app)/ingestion/page.tsx`
- Implement a dedicated page utilizing and expanding `IngestionPanel`.
- Features to add:
  1. **Reddit scrap button**: Form/Action triggering pipeline.
  2. **Keyword to be added**: Input form and tag view.
  3. **Subreddit handles**: List/Input to track subreddits.
  4. **Cards**: Summary cards displaying scraping jobs status and parsed data.

---

### NGO Network (`/ngo`)

#### [NEW] `src/app/(app)/ngo/page.tsx`
- Implement a comprehensive page utilizing the `NGONetwork` component.
- Features to add:
  1. **Section to add/remove NGO**: Form and table list.
  2. **Show NGO network**: Network node visualization or interactive listing.
  3. **All mails sent to NGO**: Detailed email history table/feed.
  4. **Response of NGO**: State column or specific response cards.

---

### Map View (`/map-view`)

#### [NEW] `src/app/(app)/map-view/page.tsx`
- Move the `GlobalSituationMap` here to run full-screen as the interactive global layer.
- Visualize all the countries with mapped aid requirements.

---

### Settings (`/settings`)

#### [NEW] `src/app/(app)/settings/page.tsx`
- Form interface with categorized settings:
  1. **Delete account** (Danger zone with warnings).
  2. **Remove data** (Option to wipe personal/dashboard data).
  3. **Change password** (Form validations).
  4. **Log out** (Button to trigger session logout).

## Open Questions

> [!IMPORTANT]
> 1. For the **Map View**: Do you have a preferred API/Layer source from Mapbox/Maplibre to show the highlighted countries, or should we use the default Deck.gl mock data currently set in `GlobalSituationMap`?
> 2. For the **Landing & Auth Pages**: Should they use a standard centered card aesthetic, or do you have specific brand guidelines (colors, typography) aside from the current purple/black `#F8F9FB` aesthetic?

## Verification Plan

### Automated Tests
- Build application `npm run build` and ensure all routes compile without React server component errors.
- Ensure ESLint checks pass for client-vs-server components inside the new App router directories.

### Manual Verification
- Review the `Swayam` landing page rendering on an incognito browser.
- Verify that standard route link clicking maintains the Next.js single-page transition feel across Sidebar navigation.
- Validate that the Map View handles deck.gl hooks safely on load.
- Ensure all Settings actions visually trigger their specific modal/alert warnings.
