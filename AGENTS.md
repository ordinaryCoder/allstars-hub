# AllStars Hub — Agent Index

> Last reviewed: 2026-12-02 · **On conflict, the topic file wins.**

## Commands
Run from repo root (`c:\Users\rax\allstars-hub`):
* `pnpm dev` — Start Next.js dev server (`apps/web`)
* `pnpm build` — Production build (`next build --webpack` + Serwist PWA)
* `pnpm lint` — Run ESLint
* `pnpm start` — Start production server

> Explicitly confirm beofre running below commands: 
* `pnpm db:generate` — Regenerate Prisma client (`packages/database`)
* `pnpm db:migrate:*` — Prisma Migrations Deployment (`packages/database`)


## Documentation Map

| File | Contains | Read when |
| :--- | :--- | :--- |
| [design.md](./design.md) | Tokens, typography, spacing/radius/motion, z-index, shell, header, bottom nav, a11y, formatting, white-label | Any UI work |
| [components.md](./components.md) | Shared primitives (`Modal`, `TextInput`, `FormField`, `EmptyState`, `Snackbar`, `Loading`, `Pagination`) + button/pill/card/roster class patterns | Building or editing a screen |
| [engineering-conventions.md](./engineering-conventions.md) | Where primitives live, tenant isolation, server actions, routing, `error.tsx`/`loading.tsx`, helpers & constants | Writing or refactoring code |
| [product-flows.md](./product-flows.md) | Attendance roster flow & edge cases (implemented) and fee state machine/ledger (upcoming) | Feature work |

> Note: Next.js 16 breaking-change rules live in [apps/web/AGENTS.md](./apps/web/AGENTS.md).

## Top 11 Rules Agents Break Most Often
1. **Stay in the mobile shell:** All app views render inside `max-w-md` (`448px`) on `bg-slate-50`.
2. **No dark mode:** Light-only canvas (`color-scheme: light`); never add `dark:` classes.
3. **Reuse shared primitives:** Always use `Modal`, `TextInput`, `FormField`, `EmptyState`, `useSnackbar`, `Loading`, and `Pagination` from `apps/web/components/ui/`. (`Button`, `StatusPill`, `Card`, and `Avatar` are currently Tailwind class patterns in [components.md](./components.md) until extracted.)
4. **Never call `window.alert()`:** Use `useSnackbar()` for feedback.
5. **Protect form modals:** Set `closeOnBackdropClick={false}` on `Modal` when it contains a form or unsaved edits.
6. **Keep `TopAppBar` clean:** Place switchers, search bars, and date filters **below** the header (`mt-4 mb-1`), never inside it.
7. **Single back button:** Nested routes get their `←` button from `TopAppBar`; never render a second inline back arrow.
8. **Keyboard focus rings:** Use `focus-visible:ring-*`, never `focus:ring-*`.
9. **Touch targets & icons:** Enforce ≥44×44px touch targets on buttons/icon triggers (see [design.md](./design.md) for current exceptions), `aria-label` on icon-only buttons, and `aria-hidden="true"` on decorative Material Symbols.
10. **Internal navigation:** Use Next.js `<Link>` for internal routes; reserve `<a>` for `mailto:`, `tel:`, or external URLs.
11. **Tenant isolation:** Scope every Prisma query and server action by `academy_id` derived from authenticated server state.
