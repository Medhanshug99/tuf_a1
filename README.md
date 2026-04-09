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

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
  app/
    page.tsx              # Root page
    layout.tsx            # App shell
    globals.css           # CSS custom properties
  components/
    calendar/
      CalendarWidget.tsx  # Root component
      CalendarGrid.tsx    # Month grid renderer
      DayCell.tsx         # Single day cell (pure, memoized)
      HeroImage.tsx       # Hero image panel with fallback
      MonthNav.tsx        # Prev/Next navigation
      NotesPanel.tsx      # Notes textarea + counter
      index.ts            # Barrel export
  hooks/
    useCalendar.ts        # All calendar state logic
    usePersistentNotes.ts # localStorage adapter
  utils/
    calendarHelpers.ts    # Pure functions: buildDayGrid, getRangeKey
    constants.ts          # MONTH_IMAGES, HOLIDAYS, MAX_NOTE_LENGTH
  types/
    calendar.types.ts     # DateRange, DayCellProps, etc.
```

## Scripts

```bash
npm run dev     # Start dev server
npm run build   # Production build
npm run lint    # ESLint check
```
