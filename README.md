# Interactive Wall Calendar

A production-grade interactive wall calendar built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## Features

- **Month view** with a seasonal hero image panel
- **Date range selection** — click to set start and end dates, with live hover preview
- **Integrated notes** scoped to the selected range, persisted via `localStorage`
- **Holiday markers** displayed on relevant day cells
- **Responsive layout** — side-by-side on desktop, stacked on mobile
- **Past date guard** — navigation and selection locked to current month and forward
- **Touch-friendly** — pointer event detection prevents hover bleed on mobile

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v3 |
| Date logic | date-fns v3 |
| Persistence | Browser `localStorage` |


## Scripts

```bash
npm run dev     # Start dev server
npm run build   # Production build
npm run lint    # ESLint check
```
