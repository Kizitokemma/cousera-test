# ChillRide

Production-quality MVP for discovering creative chill spots. Built with Next.js App Router, TypeScript, TailwindCSS, Zustand, and React Query.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Features
- Uber-like discovery flow with map + list, search, filters, and sorting.
- Spot detail pages with AI-style insights, reviews, and share links.
- Plan/reserve flow with confirmation screen.
- Saved collections + favorites stored in `localStorage`.
- Mock API routes backed by local JSON data.

## Design decisions
- **White premium theme:** high whitespace, subtle borders, soft shadows, vibrant accent colors for key actions.
- **Map placeholder:** intentionally structured to swap in Mapbox/Google Maps later without UI changes.
- **State + data:** Zustand handles local persistence and UI state; React Query powers async API fetching and caching.

## API endpoints
- `GET /api/spots` (supports query params for filters, sort, search)
- `GET /api/spots/:id`
- `POST /api/reviews`
- `POST /api/plans`
