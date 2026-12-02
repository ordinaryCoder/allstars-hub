# AllStars Hub — Product Flows (`product-flows.md`)

> Last reviewed: 2026-12-02 · Tokens live in [design.md](./design.md). Component specs live in [components.md](./components.md). Code rules live in [engineering-conventions.md](./engineering-conventions.md).

## 1. Attendance Roster Flow (Implemented)
1. **Entry:** Coach taps **Mark Attendance** from `/coach` (either on `TodaySessions` for a scheduled session or the primary dashboard CTA for a spontaneous session) → navigates to `/coach/new-session`.
2. **Location & Search:** If multiple locations are assigned, coach selects the location (`<select>` reloads `?locationId=...`) and filters players via `type="search"`.
3. **Summary & Bulk Actions:**
   * 3-card summary strip displays **Attended** (`P + L`), **Absent** (`A`), and **Remaining** (unmarked).
   * **Mark All** bar toggles all currently filtered players to `P` or `A`.
4. **Per-Player Marking:** Each row has `P` (Present), `A` (Absent), and `L` (Late) toggle buttons (`aria-pressed`). Tapping an active state clears it.
5. **Submission:** Sticky bottom bar (bottom nav hidden on this route) displays `{attendedCount}/{total} Attended` and **Submit Attendance** CTA → saves via `saveAttendance` and routes back to `/coach`.

### Attendance Edge Cases
* **Double-submit protection:** `saving` state disables the Submit CTA (`disabled={saving}`) and ignores repeat clicks while the request is in flight.
* **Save failure & retry:** Failures catch and surface an error via `useSnackbar({ type: 'error' })`, resetting `saving` to `false` with all in-memory roster marks preserved for immediate retry.
* **Submitted sessions:** Re-opening a scheduled `sessionId` updates/upserts attendance records for that session.
* **Offline PWA:** Serwist caches the app shell, but submitting attendance requires network connectivity (no offline background sync queue is implemented yet).

---

## 2. Fee Management & Payment Patterns (Upcoming Spec)

### Currency & Urgency
* Format all amounts in Indian Rupee (`₹`) with `en-IN` grouping (e.g., `₹1,25,000`) via a shared `formatCurrency` helper.
* Highlight due dates and urgency tags (e.g., *"Due in 5 days"*, *"Overdue by 12 days"*).

### Fee State Machine
```
Pending ──(Parent/Player submits UPI or Cash proof)──▶ In Review
In Review ──(Admin approves)──▶ Paid
In Review ──(Admin rejects)──▶ Rejected ──(Parent/Player resubmits)──▶ In Review
Pending ──(Past due date)──▶ Overdue ──(Parent/Player submits)──▶ In Review
```
* **Verification rule:** Both offline cash and manual UPI submissions enter **In Review** and require **Admin approval** to transition to **Paid** (never auto-mark `Paid` without gateway webhook verification).
* **Unsupported in v1:** Partial payments, fee waivers, and refunds are **not supported**.

### Parent / Player Payment Flow
1. **Pending Fee Card:** High-prominence white card (`rounded-2xl border-slate-200 p-5`) with due amount in `text-3xl font-extrabold text-slate-900`, billing cycle label, line-item breakdown (Tuition, Kit, Tournament), and primary CTA (`Pay Now` / `Mark as Paid`).
2. **12-Month Payment Ledger:** Chronological list of monthly rows: Month & Year (`font-semibold text-slate-900`), payment date/method (`text-xs text-slate-500`), fee amount (`text-sm font-bold`), and status pill (`Paid`, `In Review`, `Overdue`, `Rejected`).
3. **Digital Receipt View:** `<Modal>` showing receipt number, breakdown summary, transaction ID, timestamp, and print/download actions.

### Admin Fee Ledger & Roster Actions
1. **Financial KPIs:** 3-column summary grid for **Total Collections**, **Pending Dues**, and **Overdue Accounts**.
2. **Quick Utility Actions:** Positioned directly below filters — **Export to Excel** (`table_view` icon) and **Copy List** (`content_copy` icon), each ≥44×44px touch target.
3. **Student Roster Cards:** Monogram avatar, student name (`text-sm font-semibold text-slate-900`), registered parent phone below (`text-xs text-slate-500`), and right-aligned `₹` balance + status pill (`Overdue`, `In Review`, `Pending`, `Paid`).
