# AllStars Hub — Shared Components (`components.md`)

> Last reviewed: 2026-12-02 · Tokens, touch targets, and accessibility rules live in [design.md](./design.md). File paths and mandatory usage rules live in [engineering-conventions.md](./engineering-conventions.md).

## 1. Class-String Patterns (Not Yet Extracted as Primitives)
Until `Button`, `StatusPill`, `Card`, and `Avatar` are extracted into `apps/web/components/ui/`, reuse these exact class strings:

### Buttons
| Variant | Default | Hover / Active | Disabled / Loading |
| :--- | :--- | :--- | :--- |
| Primary | `h-12 bg-slate-900 text-white font-semibold text-sm rounded-xl` | `hover:bg-slate-800 active:scale-[0.98]` | `disabled:opacity-50 disabled:cursor-not-allowed` + `<Spinner size="sm" color="white" />` |
| Secondary | `h-12 bg-white text-slate-700 border border-slate-200 font-semibold text-sm rounded-xl` | `hover:bg-slate-50 active:bg-slate-100` | `disabled:opacity-50` |
| Destructive | `h-11 bg-rose-600 text-white font-semibold text-sm rounded-xl` | `hover:bg-rose-700 active:scale-[0.98]` | `disabled:opacity-50` |

**Do:** Use explicit hover/active shades (`hover:bg-slate-800 active:scale-[0.98]`).
**Don't:** Use `hover:opacity-90` on solid buttons.

### Cards, Status Pills & Avatars
* **Card:** `bg-white rounded-2xl border border-slate-200 p-4 shadow-sm` (`hover:border-slate-300` when clickable).
* **Status Pill:** `inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-medium` using semantic tokens from [design.md](./design.md).
* **Avatar:** `rounded-full bg-slate-100 text-slate-700 font-bold flex items-center justify-center` (`w-12 h-12` in roster rows; `w-10 h-10 bg-slate-900 text-white` in `TopAppBar`).

---

## 2. `Modal`
* **Props:** `isOpen`, `onClose`, `title?`, `description?`, `children`, `maxWidth?` (`'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'`), `showCloseButton?`, `closeOnBackdropClick?`, `className?`, `'aria-label'?`, `'aria-describedby'?`.
* **States:** Closed (`null`), Entering/Open (`200ms` fade + slide/scale at `z-[70]`), Exiting (`200ms` reverse). Traps focus, locks body scroll, closes on `Escape`.

```tsx
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Edit Profile"
  closeOnBackdropClick={false}
>
  {/* Form content */}
</Modal>
```

**Do:** Set `closeOnBackdropClick={false}` on form or confirmation modals.
**Don't:** Build custom `fixed inset-0` overlay `<div>`s inside pages.

---

## 3. `TextInput` & `getInputClassName`
* **Props (`TextInputProps`):** Extends `InputHTMLAttributes<HTMLInputElement>` with `label?`, `error?`, `helperText?`, `leftIcon?`, `rightIcon?`, `onRightIconClick?`, `containerClassName?`.
* **Helper (`getInputClassName`):** `{ error?, leftPadding?, rightPadding?, className? }` for native `<select>` or custom controls.
* **States:**
  * **Default:** `h-12 bg-white border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400`
  * **Focus:** `focus-visible:ring-2 focus-visible:ring-slate-900/10 focus:border-slate-900`
  * **Error:** `border-rose-300 text-rose-900 focus:border-rose-500 focus-visible:ring-rose-200` + `<p role="alert">`
  * **Disabled:** `disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed`

```tsx
<TextInput
  label="Phone Number"
  required
  error={errors.phone}
  helperText="10-digit Indian mobile number"
/>
```

**Do:** Pass `error` so `aria-invalid` and `aria-describedby` wire automatically.
**Don't:** Duplicate raw input border/focus Tailwind strings inline.

---

## 4. `FormField` & `FormFieldGroup`
* **Props (`FormFieldProps`):** `label`, `htmlFor?`, `error?`, `helperText?`, `required?`, `className?`, `children` (ReactNode or render-prop receiving accessibility props).
* **States:** Default (optional `helperText`), Error (renders `role="alert"` message and passes `aria-invalid`/`aria-describedby` in render-prop mode), Required (`*` marker).

```tsx
<FormField label="Location" htmlFor="location" required error={errors.location}>
  <select id="location" className={getInputClassName({ error: Boolean(errors.location) })}>
    ...
  </select>
</FormField>
```

**Do:** Wrap radio/checkbox groups in `FormFieldGroup` (`<fieldset>` + `<legend>`).
**Don't:** Leave `<select>` or `<textarea>` without a bound `<label htmlFor>`.

---

## 5. `EmptyState`
* **Props (`EmptyStateProps`):** `icon?`, `title`, `description?`, `action?` (`{ label, onClick?, href? }`), `className?`.
* **States:** Informational (no action) or Actionable (primary button or `<Link>` CTA).

```tsx
<EmptyState
  icon="groups"
  title="No players found"
  description="Try clearing your search filter."
  action={{ label: 'Reset Filter', onClick: reset }}
/>
```

**Do:** Include a clear recovery action when the empty state is caused by filters.
**Don't:** Render plain unstyled `"No items"` `<p>` tags.

---

## 6. `useSnackbar`
* **API:** `const { showSnackbar } = useSnackbar();` → `showSnackbar({ message, type?: 'success' | 'error' | 'info', duration?: number })`.
* **States:** `success` (emerald), `error` (rose), `info` (slate-900); auto-dismisses after `duration` (default `3000ms`), `role="status"`, `bottom-24 z-[80]`.

```tsx
showSnackbar({ message: 'Attendance saved', type: 'success' });
```

**Do:** Use `type: 'error'` for failed server actions or validation failures.
**Don't:** Use `window.alert()` or `window.confirm()`.

---

## 7. `Loading`
* **Exports:** `Skeleton`, `Spinner` (`size?: 'xs' | 'sm' | 'md' | 'lg'`, `color?: 'black' | 'white' | 'emerald' | 'indigo' | 'slate'`), `CardSkeleton`, `ListSkeleton`, `PageSkeleton`.
* **States:** Pulsing `slate-200`/`slate-100` shimmer (`animate-pulse`) or rotating border spinner.

**Do:** Return `<PageSkeleton />` or `<ListSkeleton />` in route `loading.tsx`.
**Don't:** Wrap `PageSkeleton` in a duplicate `AppShell` or bottom nav.

---

## 8. `Pagination`
* **Props (`PaginationProps`):** `currentPage`, `totalPages`, `totalItems`, `pageSize`, `pageSizeOptions?` (default `[5, 10, 20]`), `onPageChange`, `onPageSizeChange?`, `showPageSizeSelector?`, `className?`.
* **States:** First page (`Previous` disabled), middle pages, last page (`Next` disabled).

**Do:** Sync `currentPage` back to `1` whenever table filters change.
**Don't:** Leave stale page numbers after filtering narrows `totalPages`.

---

## 9. `AttendanceRoster` Row Pattern
* **Layout:** Left: 48×48px initials avatar + player name + `Player` badge. Right: `P` / `A` / `L` `w-10 h-10` toggle buttons (`aria-pressed`).
* **States:** Active `P` (`bg-emerald-600 text-white`), `A` (`bg-rose-500 text-white`), `L` (`bg-amber-500 text-white`); inactive (`text-slate-700 hover:bg-white`).

**Do:** Place the **Mark All** bar (`Present` / `Absent`) above the filtered roster list.
**Don't:** Put child/location switchers inside `TopAppBar`.
