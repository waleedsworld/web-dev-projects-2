# web-dev-projects-2 — Admin Dashboard (archived tutorial clone) 📊

> **Archival notice.** This repository is a **preserved copy of a third-party React admin-dashboard tutorial project originally written by [judygab](https://github.com/judygab)**. It was kept here as a learning reference. It is **not original work of this account** — all credit for the underlying dashboard belongs to the original author. See [`NOTICE`](NOTICE) for attribution.

<p align="center">
  <img src="docs/media/dashboard-light.png" alt="Admin dashboard in light mode" width="100%" />
</p>

The project is a single-page **React 18 + Vite** admin dashboard styled with **Bootstrap 5 (Sass)** and charted with **ApexCharts**: stat cards, a stacked-bar sales chart, a radial views gauge, and a paginated/sortable transactions table.

This archived copy has received only **light maintenance to keep it runnable** on current tooling (the original `node-sass` build no longer compiles on modern Node) plus a few honest bug fixes. It is preserved for reference, not presented as new original work.

<p align="center">
  <img src="docs/media/dashboard-dark.png" alt="Dashboard in dark mode" width="49%" />
  <img src="docs/media/transactions-dark.png" alt="Transactions table in dark mode" width="49%" />
</p>

---

## Attribution

- **Original author:** judygab (`https://github.com/judygab`)
- **This repository:** an archived clone kept as a personal learning reference under `waleedsworld`.
- Please refer to the original author's channels/repositories for the canonical version, licensing, and any usage terms.

See [`NOTICE`](NOTICE) for the full attribution statement.

---

## Running it locally

Requires **Node.js 18+** and npm.

```bash
git clone https://github.com/waleedsworld/web-dev-projects-2.git
cd web-dev-projects-2/admin-dashboard
npm install
npm run dev      # Vite dev server, usually http://localhost:5173
```

Production build:

```bash
npm run build    # static output in admin-dashboard/dist/
npm run preview  # preview that build locally
```

---

## Maintenance applied to this archive

To keep the archived code buildable and honest, the following non-authorship maintenance was applied (see commit history):

- Migrated the deprecated `node-sass` dependency to **dart-sass** (`sass`), which the project already listed — the old `node-sass` fails to compile on Node 18+.
- Pinned `react-apexcharts` to a version compatible with ApexCharts v3 to resolve an install-time peer-dependency conflict.
- Fixed the sidebar/topbar background rendering transparently in light mode (theme CSS variables were only defined under the dark theme).
- Wired up the previously non-functional header controls (menu toggle, theme switch) and made the sidebar responsive on small screens.
- Compressed an oversized (~3 MB) background image to ~150 KB.

These are maintenance edits on top of the original author's work, not a claim of original authorship.

---

## Live demo

Not deployed. This is an archived reference copy.

---

## Tech stack

React 18 · Vite · Bootstrap 5 + Sass · ApexCharts · react-table · react-router-dom · Font Awesome.
