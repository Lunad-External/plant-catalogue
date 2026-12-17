# PlantCatalogue

A responsive nursery plant catalogue and enquiry interface built with Next.js (App Router), React, TypeScript, and Tailwind CSS using local mock data.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To run a production build:

```bash
npm run build
npm start
```

## Image Sources

All 14 plant photographs in `public/plants/` are real botanical photos sourced from **Wikimedia Commons** (via the Wikimedia Commons and Wikipedia REST APIs) and stored locally so the application works reliably without external CDN failures.

## Folder Map

- `src/types/plant.ts` — Shared TypeScript types (`Plant`, `FilterState`, `SortOption`, `EnquiryValues`).
- `src/data/plants.ts` — Local dataset of 14 plants with INR prices and `getPlantBySlug()`.
- `src/lib/filter.ts` — Pure `filterPlants()` and `countActiveFilters()` functions.
- `src/lib/sort.ts` — Pure `sortPlants()` and `formatPrice()` functions.
- `src/lib/validation.ts` — Pure `validateEnquiry()` and `validateEnquiryField()` functions.
- `src/hooks/` — `useDebounce` (~200 ms) and `useLockBodyScroll`.
- `src/components/` — Layout (`Header`, `Footer`, `MobileNav`), Catalogue (`CatalogueClient` with circular category strip & hero slider, `SearchBar`, `FilterPanel`, `ActiveFilters`, `SortSelect`, `PlantGrid`, `PlantCard`, `EmptyState`), Plant (`PlantDetail`, `CareMeta`, `AvailabilityBadge`, `PriceTag`), Enquiry (`EnquiryModal`, `EnquiryForm`, `Field`, `useFormValidation`), and `ui/Modal`.
- `src/app/` — App Router pages (`/`, `/plants/[slug]`, `/enquiry`, `not-found.tsx`).

## Deliberate Decisions

- **Client-side filtering & sorting**: The dataset has 14 records, so filtering and sorting in memory inside `useMemo` is instantaneous and avoids unnecessary API routes or backend state.
- **`priceOnRequest` sort placement**: Plants marked `priceOnRequest: true` always sort to the end in both ascending and descending price sorts so priced items stay directly comparable.
- **State living in `CatalogueClient`**: Search, filter, and sort state live together in `CatalogueClient` so all three compose cleanly without prop drilling across routes or an external state library.
- **Validation timing**: Fields validate on submit and re-validate on blur only after an error has been shown, preventing premature error messages before the user finishes typing.

## Component Structure

The Server Component in `src/app/page.tsx` passes the local `PLANTS` array to `CatalogueClient`, which owns the search query, three combinable filter groups (placement, category, availability), sort order, and modal state. Filtering and sorting are separated into pure functions in `src/lib/filter.ts` and `src/lib/sort.ts`, while `useDebounce` delays search filtering by 200 ms. `PlantGrid` renders `PlantCard` items that link to static `/plants/[slug]` detail routes generated at build time via `generateStaticParams`. Both the detail page (`PlantDetail`) and standalone `/enquiry` route reuse the same `EnquiryForm` and `useFormValidation` hook.

## Challenges & Solutions

1. **Focus trapping & restoration in the enquiry modal**: `Modal.tsx` traps `Tab` / `Shift+Tab` within focusable elements, closes on `Escape`, and restores focus to the button that opened it.
2. **Composing search, filters, and sorting**: `CatalogueClient` derives `visiblePlants` inside `useMemo` by passing the debounced query and all three filter groups into `filterPlants()` first, then `sortPlants()`.
3. **Keeping validation from firing too early**: `useFormValidation` validates all fields on submit, moves focus to the first invalid input, and only re-validates on `blur` for fields that already have an error.
4. **Next.js 16 `<Suspense>` boundaries for URL data**: Both `/plants/[slug]` and `/enquiry` wrap async `params` / `searchParams` access inside `<Suspense>` so static shells stream cleanly without blocking navigation.
