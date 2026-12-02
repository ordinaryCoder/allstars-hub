# AllStars Hub — Design System (`design.md`)

> Last reviewed: 2026-12-02 · Related: [components.md](./components.md) · [engineering-conventions.md](./engineering-conventions.md) · [product-flows.md](./product-flows.md)

## 1. Principles
* **Mobile-first single column:** All app views render inside a centered `max-w-md` (`448px`) mobile shell on `bg-slate-50`.
* **White-label neutral:** Surfaces and primary actions use `slate-*` neutrals so tenant logos inject without color clashes.
* **Strict semantic color:** Reserve `emerald`, `rose`, and `amber` exclusively for status, feedback, and attendance states.
* **Accessible by default:** 44×44px minimum touch targets, `focus-visible` keyboard rings, and WCAG AA contrast.
* **Dark mode:** **Not supported** (light-only canvas; `color-scheme: light`). Do not add `dark:` classes.

---

## 2. Tokens

### Color & White-Label Mechanism
* **Logo slot (`AcademyLogo`):** `apps/web/components/icons/AcademyLogo.tsx` renders `object-contain rounded-full` (`w-16 h-16` default; `w-20 h-20` on auth & confirm-email screens; `alt="AllStars Academy logo"`). In-app headers use the user's 40×40px monogram/portrait avatar in `TopAppBar` rather than repeating the academy logo.
* **Theming:** Components use neutral `slate-*` classes and CSS variables in `apps/web/app/globals.css` until multi-tenant accent tokens are introduced.

| Role | Tailwind | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Canvas | `bg-slate-50` | `#F8FAFC` | Page background |
| Surface | `bg-white` | `#FFFFFF` | Cards, modals, sticky bars |
| Muted / Inset | `bg-slate-100` | `#F1F5F9` | Secondary chips, inactive pills, avatar fallback |
| Border | `border-slate-200` | `#E2E8F0` | 1px card, input, and bar dividers |
| Primary Action | `bg-slate-900 text-white` | `#0F172A` | Primary CTAs, active tabs, monogram avatars |
| Text Primary | `text-slate-900` | `#0F172A` | Headings, values, active labels |
| Text Body | `text-slate-700` | `#334155` | Form labels, body copy |
| Text Muted | `text-slate-500` | `#64748B` | Captions, timestamps, subtitles |

### Semantic Status Tokens
| State | Tailwind Classes | Icon |
| :--- | :--- | :--- |
| Success / Present / Paid | `bg-emerald-50 text-emerald-700 border-emerald-200` | `check_circle` |
| Danger / Absent / Overdue | `bg-rose-50 text-rose-700 border-rose-200` | `cancel` / `error` |
| Warning / Late / In Review | `bg-amber-50 text-amber-700 border-amber-200` | `schedule` / `pending_actions` |
| Neutral / Draft / Inactive | `bg-slate-100 text-slate-700 border-slate-200` | `filter_list` / `label` |

### Typography (`Inter, system-ui`)
| Role | Classes |
| :--- | :--- |
| Page / Modal Title | `text-xl font-bold tracking-tight text-slate-900` |
| TopAppBar Title | `text-lg font-bold tracking-tight text-slate-900 truncate` |
| Section / Card Title | `text-base font-semibold text-slate-900` |
| Metric / Currency | `text-3xl font-extrabold tracking-tight text-slate-900` |
| Body / Form Label | `text-sm font-medium text-slate-700` |
| Table / Ledger Row | `text-sm font-semibold leading-5 text-slate-900` (sub-label: `text-xs font-normal leading-4 text-slate-500`) |
| Caption / Badge | `text-xs font-medium text-slate-500` *(minimum 12px; never use `10px`/`11px`)* |

### Spacing, Radius, Z-Index & Motion
* **Page gutters:** `px-4 py-6` (or `p-4` inside `AppShell`); `pb-24` when bottom nav is visible.
* **Stack & sub-control gaps:** `gap-3` (12px) between list cards, `gap-4` (16px) between sections, `mt-4 mb-1` for exterior sub-controls below `TopAppBar`.
* **Card padding:** `p-4` (compact rows/cards), `p-5` (feature cards), `p-6` (modals/profiles).
* **Radius:** `rounded-2xl` (cards, modals on desktop), `rounded-xl` (inputs, buttons, selects), `rounded-full` (status pills, avatars).
* **Z-index ladder:** `TopAppBar` (`z-50`), `BottomNav` (`z-50`), `Modal` (`z-[70]`), `Snackbar` (`z-[80]`).
* **Motion:** `transition-all duration-200` for modals/snackbars (`opacity` + `translate-y` / `scale-95` enter & exit); `active:scale-[0.98]` on buttons. All animations/transitions must honor `@media (prefers-reduced-motion: reduce)`.

---

## 3. Layout

### Shell & Top Header
* **Shell:** `max-w-md mx-auto min-h-screen bg-slate-50 relative flex flex-col`
* **Sticky Header (`TopAppBar`):** `sticky top-0 z-50 h-16 px-4 bg-white border-b border-slate-200 flex items-center justify-between`
  * **Left:** Optional `←` back button (nested routes only) + `TopAppBar` title (`text-lg`).
  * **Right:** Circular monogram/portrait avatar (`w-10 h-10`, `bg-slate-900 text-white text-sm font-bold`) opening account menu.
  * **Exterior Sub-Controls:** Switchers (e.g., `PlayerSwitcher`), search inputs, and filters live **below** the header (`mt-4 mb-1`), never inside it.

### Role-Based Bottom Navigation
Fixed dock (`fixed bottom-0 left-0 right-0 max-w-md mx-auto z-50 h-16 md:h-20 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe flex justify-around items-center` — `md:h-20` provides extra dock height on wider viewports):

| Role | Active Routes (Implemented) | Upcoming ([product-flows.md](./product-flows.md)) |
| :--- | :--- | :--- |
| **Admin** | `Home` (`home`), `Schedule` (`calendar_month`), `Users` (`group`), `Profile` (`person`) | `Reports` (`analytics`), `Settings` (`settings`) |
| **Parent / Player** | `Home` (`home`), `Profile` (`person`) | `Payments` (`payments`) |
| **Coach** | `Home` (`home`), `Roster` (`groups`), `Schedule` (`calendar_today`), `Profile` (`person`) | — |

*(Hide bottom nav on focused task screens with a sticky bottom primary CTA, such as `/coach/new-session`.)*

---

## 4. Accessibility Rules
* Minimum **44×44px** touch target for buttons, chips, and icon triggers *(current exceptions in existing code: `TopAppBar` avatar `w-10 h-10` and `AttendanceRoster` `P/A/L` toggles `w-10 h-10`)*.
* Contrast: `slate-900` on white (≥13:1) and `slate-500` on white (≥4.6:1, WCAG AA).
* Every icon-only button requires `aria-label`; decorative Material Symbol `<span>`s require `aria-hidden="true"`.
* Bind every `<label htmlFor>` to an input `id`; wrap radio/multi-select groups in `<fieldset>` + `<legend>`.
* Use `focus-visible:ring-*` (never `focus:ring-*`) so focus rings appear only on keyboard navigation.
* Modals require `role="dialog"`, `aria-modal="true"`, focus trap, `Escape` key handler, and body scroll lock.

---

## 5. Forms, Validation & Data Formatting
* **Validation:** Mark required fields with `*` (`aria-hidden="true"` + `required`). Show form-level submit errors in a top `role="alert"` banner (`bg-rose-50 border-rose-200 text-rose-700`) and field-level errors directly below the control via `aria-describedby`.
* **Locale & Phone:** Currently `DEFAULT_LOCALE` is `'en-US'` and `DEFAULT_COUNTRY_CODE` is `'+91'` in `apps/web/lib/constants/locale.ts`.
* **Currency:** Format Indian Rupee (`₹`) with Indian grouping (`en-IN`, e.g., `₹1,25,000`, `₹2,500`) for fee screens.

> For component props, all visual states, and usage snippets, see [components.md](./components.md).
