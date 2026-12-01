# AllStars Hub — Design System & Engineering Reference (design.md)
*Official UI/UX Design Guidelines, Architecture Specifications, and Tailwind/React Component Standards*
*Version 2.4 — Updated for Attendance Roster, Fee Management & Role-Based Navigation*

---

## 1. Executive Summary & Product Scope
**AllStars Hub** is a mobile-first, multi-tenant Progressive Web App (PWA) designed for sports academies, coaches, administrators, and parents/players. 
This reference document establishes the shared design language, token conventions, header layouts, fee management workflows, and accessible component architectures implemented across the production wireframes.

---

## 2. Visual Foundation & White-Label Theming Strategy

To ensure multi-tenant academies can seamlessly inject brand marks without visual clashing or custom theme rewrites, the design system utilizes a strictly calibrated neutral palette with semantic color accents:

### Color Palette & Token Reference
* **Application Canvas Background:** `bg-slate-50` (`#F8FAFC`) — Soft off-white backdrop reducing eye strain.
* **Surface Containers & Cards:** Pure white `bg-white` (`#FFFFFF`) — High-elevation contrast against the canvas.
* **Muted / Inset Elements:** `bg-slate-100` (`#F1F5F9`) / `bg-slate-50` — Used for secondary chips, search inputs, and inactive tabs.
* **Primary Structural Borders:** `border border-slate-200` (`#E2E8F0`) — 1px clean separators.
* **Primary Interactive Actions:** High-contrast neutral `bg-slate-900 text-white hover:bg-slate-800 active:scale-[0.98]` (`#0F172A`).
* **Secondary / Outline Buttons:** `bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 active:bg-slate-100`.

### Strict Semantic Status Tokens
| State | Usage / Screens | Tailwind Classes | Material Icon |
| :--- | :--- | :--- | :--- |
| **Success / Present / Paid** | Marked Present, Fee Paid, Verified Transaction | `bg-emerald-50 text-emerald-700 border-emerald-200` | `check_circle` |
| **Danger / Absent / Overdue** | Marked Absent, Overdue Invoices, Destructive | `bg-rose-50 text-rose-700 border-rose-200` | `cancel` / `error` |
| **Warning / Late / In Review** | Tardy Attendance, Cash Verification Pending | `bg-amber-50 text-amber-700 border-amber-200` | `schedule` / `pending_actions` |
| **Neutral / Filter Chips** | Active filters, batch badges, inactive status | `bg-slate-100 text-slate-700 border-slate-200` | `filter_list` / `label` |

### Typography Scale (System Font Stack: Inter, system-ui)
* **Page & Modal Headlines:** `text-xl font-bold tracking-tight text-slate-900`
* **Section Headers & Card Titles:** `text-base font-semibold text-slate-900`
* **Metric & Currency Displays:** `text-3xl font-extrabold text-slate-900 tracking-tight`
* **Body Copy & Form Labels:** `text-sm font-medium text-slate-700`
* **Captions, Microcopy & Timestamps:** `text-xs font-normal text-slate-500`

---

## 3. Standardized Top Header Architecture

Across all primary viewports (Admin, Coach, Parent), the top navigation bar adheres to the **Standardized Header Pattern (Sessions 34–37)**:

```
+-----------------------------------------------------------------------+
|  [Page Title / Academy Name]                      [Role Avatar Monogram] |
|  (text-xl font-bold text-slate-900)               (36x36px slate-900 pill)|
+-----------------------------------------------------------------------+
|  [Sub-Controls: Athlete Selector / Date Picker / Search] (Below bar)  |
+-----------------------------------------------------------------------+
```

### Layout Specifications
* **Fixed/Sticky Positioning:** `sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 h-16 px-4 flex items-center justify-between`
* **Left-Aligned Title:** Concise, bold page identifier (`"Fee Management"`, `"Coach Dashboard"`, `"Parent Dashboard"`, `"User Management"`). No decorative flags, redundant hamburger menus, or inline search bars inside the header.
* **Right-Aligned Monogram Avatar:** High-contrast 36×36px pill (`h-9 w-9 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center`):
  * `AD` — Academy Administrator
  * `JD` / `LD` — Parent / Athlete
  * `CS` — Head Coach
* **Exterior Sub-Controls Rule:** 
  * Selectors (e.g. child switchers like `Liam Doe ▾`, date scrollers, location pickers) **must never be crammed inside the top header**.
  * Place them directly **below** the header inside the top page container with generous touch spacing (`mt-4 mb-3`).

---

## 4. Fee Management & Ledger Workflows

### Currency & Metric Standards
* Standard currency representation: Indian Rupee (`₹`).
* Always display due date urgency indicators (e.g., *"Due in 4 days"*, *"Overdue by 12 days"*).

### Parent Payment Flow
1. **Pending Due Card:**
   * Prominent white card container with large numerical due amount (`text-3xl font-extrabold text-slate-900`).
   * Breakdown items: Monthly Coaching Tuition, Kit/Equipment Fee, Tournament Levy.
   * Primary action: High-contrast `Pay Now` / `Mark as Paid` CTA.
2. **Interactive State Transition:**
   * Instant transition upon parent confirmation to **In Review** (cash handoff or UPI reference verification) without page reloads.
3. **12-Month Payment Ledger:**
   * Chronological breakdown of historical payments.
   * Standard row schema: `[Month & Year]`, `[Transaction Date & Method]`, `[Fee Amount ₹]`, and `[Status Badge: Paid / In Review]`.
4. **Digital Receipt View:**
   * Clean printable receipt drawer with receipt number, transaction timestamp, GST/tax breakdown, and download/share actions.

### Admin Fee Ledger & Roster Actions
1. **Financial KPIs:** Total Invoiced, Collected YTD, Total Outstanding Dues.
2. **Bulk Roster Utilities:**
   * Positioned immediately below filters: **Export to Excel** (`table_view` icon) and **Copy List** (`content_copy` icon).
   * Minimum touch target size: 44×44px with subtle interactive press feedback.
3. **Student Account Cards:**
   * Two-letter monogram avatar, student name in bold slate-900, registered parent phone number beneath, and right-aligned balance with status badge.

---

## 5. Role-Based Navigation Architecture

The bottom navigation bar docks persistently with mobile safe-area padding:
`fixed bottom-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe h-16 flex justify-around items-center`

| User Role | Tab 1 | Tab 2 | Tab 3 | Tab 4 |
| :--- | :--- | :--- | :--- | :--- |
| **Academy Admin** | `Home` (`home`) | `Reports` (`analytics`) | `Users` (`group`) | `Settings` (`settings`) |
| **Parent / Player**| `Home` (`home`) | `Payments` (`payments`) | `Profile` (`person`) | — |
| **Coach** | `Home` (`home`) | `Schedule` (`calendar_today`) | `Roster` (`groups`) | `Profile` (`person`) |

---

## 6. Mobile Constraints, Spacing & Accessibility (WCAG 2.1 Level AA)

* **Viewport Constraint:** Web layouts simulate mobile constraints using `max-w-md mx-auto min-h-screen bg-slate-50 relative flex flex-col` to prevent widescreen stretching on desktop viewports.
* **Touch Ergonomics:** All buttons, chips, selectors, and icon-only triggers maintain a minimum touch bounding box of **44×44px**.
* **Contrast Compliance:** 
  * Dark slate text (`text-slate-900` / `#0F172A`) against pure white surfaces yields a contrast ratio exceeding **13:1** (exceeding WCAG AAA standards).
  * Muted captions (`text-slate-500` / `#64748B`) against white surfaces maintain **4.6:1** contrast (exceeding WCAG AA minimum 4.5:1).
* **Screen Reader Accessibility:**
  * All icon-only interactive controls require explicit `aria-label` attributes.
  * Form inputs require explicit `<label>` bindings and active focus rings (`focus:ring-2 focus:ring-slate-900 focus:outline-none`).
  * Radio selections and role switchers utilize semantic `<fieldset>` and `<legend>` groupings.

---

## 7. Developer Implementation Cheat Sheet (Tailwind CSS)

```jsx
// Standard Card Container
<div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
  {/* Card Content */}
</div>

// Primary Action Button
<button 
  className="w-full h-12 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2"
  aria-label="Confirm Action"
>
  Confirm
</button>

// Semantic Status Pill (e.g. Paid)
<span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">check_circle</span>
  Paid
</span>
```

---

## 8. Shared Primitives & Engineering Conventions

New features must reuse the shared primitives in `apps/web/components/` and `apps/web/lib/` instead of creating raw overlays, ad-hoc inputs, or duplicated layout wrappers:

### UI & Layout Primitives
* **`AppShell` (`components/layout/AppShell.tsx`):** Standard `max-w-md` centered mobile shell with `#main-content` skip-link target and safe bottom-nav padding.
* **`Modal` (`components/ui/Modal.tsx`):** Portals to `document.body` with focus trapping, `Escape` dismissal, body scroll lock, and enter/exit transitions. Set `closeOnBackdropClick={false}` for data-entry/form modals so accidental outside clicks don't discard unsaved input.
* **`TextInput` & `getInputClassName` (`components/ui/TextInput.tsx`, `components/ui/inputStyles.ts`):** Canonical `h-12`, `rounded-xl`, `border-slate-200`, `focus-visible:ring-2` input styling with automatic `htmlFor` / `aria-describedby` / error wiring.
* **`FormField` & `FormFieldGroup` (`components/ui/FormField.tsx`):** Compound wrappers for `<select>`, `<textarea>`, and `<fieldset>` / `<legend>` radio groups.
* **`EmptyState` (`components/ui/EmptyState.tsx`) & `useSnackbar` (`components/ui/Snackbar.tsx`):** Standard empty-state card and accessible `role="status"` toast notifications (never use `window.alert()`).

### Navigation, Formatting & Accessibility Rules
* **Single Back Button on Nested Pages:** Nested views rely on `TopAppBar`'s back button (configured in `lib/routes.ts` or `HeaderContext`); do not add a second inline back arrow inside the page body.
* **Focused Task Flows:** Screens with a sticky bottom primary CTA (e.g., `/coach/new-session` `Submit Attendance`) hide the bottom navigation bar to prevent overlap.
* **Icons & Focus Rings:** Add `aria-hidden="true"` to decorative Material Symbol `<span>` icons, use `focus-visible:ring-*` (not `focus:ring-*`) for keyboard focus, and respect `prefers-reduced-motion`.
* **Shared Helpers & Constants:** Use `getUserDisplayInfo` (`lib/user-display.ts`) for display name/initials and `DEFAULT_LOCALE` / `DEFAULT_COUNTRY_CODE` (`lib/constants/locale.ts`) instead of hardcoding `'en-US'` or `'+91'`.
* **Route Resilience:** Add `error.tsx` and `loading.tsx` (`PageSkeleton`) per route segment so failures and transitions stay inside `<AppShell>`.

---
*Created for Sports Connect engineering handoff and cross-functional design review.*
