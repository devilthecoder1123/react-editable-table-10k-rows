# Advanced Editable Data Table

React + TypeScript app for the frontend technical task. You get a big employee table (10,000 rows), inline editing, sorting, filtering, virtual scroll, and a few extra bits like CSV export and unsaved-change warnings.

---

## Setup instructions

**What you need**

- Node.js 20+ (I used 20.18; 20.19+ is fine)
- npm (comes with Node)

**Run it locally**

```bash
# 1. Go into the project folder
cd Advance-table

# 2. Install packages
npm install

# 3. Start dev server
npm run dev
```

Then open **http://localhost:5173** in your browser.

**Other commands**

```bash
npm run build    # check production build
npm run preview  # serve the built app
npm run lint     # run ESLint
```

**If you want a zip instead of GitHub**

Zip the whole project folder but **skip** `node_modules` (it’s huge). Whoever runs it just does `npm install` then `npm run dev` like above.

---

## What’s in the app

| Requirement | How it’s done |
|-------------|----------------|
| Edit text & numbers inline | Click edit on a row, change fields, Save / Cancel |
| Save, Cancel, Undo per row | Undo brings back the last **saved** version for that row |
| 10,000+ rows | Mock data generated on load |
| Performance | Virtual scroll (default) — only visible rows render |
| Pagination fallback | Toggle “Pages” in the toolbar |
| Sort | Click column header: ascending → descending → off (multi-column) |
| Filter | Inputs per column + “Clear all” |
| UI | MUI, full-width layout, simple neutral styling |
| CSV export | “Export” button exports current filtered/sorted rows |
| Unsaved changes | Warning banner + browser prompt if you try to leave mid-edit |
| State management | Redux Toolkit |

**Quick tour**

1. Scroll the table — virtual mode only paints rows you see.
2. Use filters at the top, then sort by clicking headers.
3. Edit a row → Save or Cancel. Undo icon restores the previous saved snapshot for that row.
4. Switch to **Pages** if you want classic pagination instead of scroll.
5. **Export** downloads a CSV of what you’re currently viewing (after filters/sort).

---

## Approach and decisions

I treated this like something I’d actually maintain: one feature folder, business logic out of components, and state in one place.

### Folder structure (short version)

```
src/
  app/              → layout, theme, providers
  features/data-table/
    domain/         → filter, sort, validate, CSV (plain TS, no React)
    store/          → Redux slice + selectors
    hooks/          → wires UI to store
    components/     → table UI only
  shared/           → small reusable bits (dialog, badges, etc.)
  store/            → root Redux store
```

**Why split it like this?**  
Components stay dumb. If sorting rules change, I fix `tableQuery.service.ts` — not ten React files. Same idea for validation and CSV.

### Performance (10k rows)

Rendering 10,000 `<tr>` elements would kill the tab. Default mode uses **react-window** so only ~15–20 rows exist in the DOM at once.

Filtering and sorting run on the full array but through **memoized selectors** (`createSelector`). So if you only change one cell’s draft, we don’t re-sort 10k rows for no reason.

There’s also a **pagination mode** if you want a smaller DOM chunk per page (25 / 50 / 100 / 200).

Table height fills the viewport; `ResizeObserver` sets the list height so virtual scroll uses the space below the filters.

### State and editing

All table state lives in Redux:

- `employees` — saved data
- `rowEdits` — drafts while you’re editing (not committed until Save)
- `rowHistory` — stack per row for Undo
- `filters`, `sortConfigs`, `viewMode`, `page`, `pageSize`

Flow: **Edit** copies row into `rowEdits` → you type → **Save** validates, pushes old row to history, writes to `employees` → **Cancel** drops the draft → **Undo** pops from history.

Validation (email format, positive salary, etc.) is in `rowValidation.service.ts` so it’s easy to test without mounting components.

### UI choices

- **MUI** for inputs, buttons, alerts — saves time and gives decent a11y out of the box.
- **Full-width layout** — table uses the browser width; columns are flex-based so no horizontal scrollbar on normal screens. Long emails truncate with a tooltip.
- Kept the visual design **plain** (warm gray background, one blue accent) so it reads like a real internal tool, not a flashy template.

### Tech stack

- React 19 + TypeScript + Vite 6  
- Material UI 9  
- Redux Toolkit + react-redux  
- react-window v2  

---

## Known limitations

Being straight about what I didn’t build:

1. **No backend** — everything is in-memory mock data. Refresh = reset unless you exported CSV.
2. **Undo is per row, one step** — not a global undo across the whole table.
3. **Fixed row height** in virtual scroll (52px) — no variable-height rows.
4. **Filters are simple “contains”** — no “greater than”, date ranges, etc.
5. **Multi-sort order** is whatever order you clicked columns — no drag-to-reorder priority UI.
6. **No unit tests** in the repo (domain services are written so tests would be straightforward to add).
7. **Large filter + sort on 10k rows** is fine on a modern laptop but still O(n) work each time filters/sort change — good enough for the assignment, would need server-side query in production.

---

## How this maps to the evaluation points

**Code quality** — Feature-based folders, shared column layout helper, pure services for business rules, typed Redux slice.

**Performance** — Virtual list + memoized selectors; pagination as backup.

**State / forms** — Draft vs committed rows in Redux, validation before save, undo stack.

**UI/UX** — Keyboard-focusable controls, ARIA on table regions, skip link, unsaved warning, empty state when filters match nothing.

---

## Submitting

- **GitHub:** push this repo and send the link.  
- **Zip:** include source, `package.json`, lockfile, README — exclude `node_modules` and `dist`.

If anything doesn’t run on your machine, ping me — usually it’s Node version or needing `npm install` again.
