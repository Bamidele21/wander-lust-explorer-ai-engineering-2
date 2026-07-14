# Wonderlust Explorer

Multi-page, mobile-first Next.js travel experience explorer built with App Router, TypeScript, and Tailwind CSS.

## Features

- Home page with hero CTA to the explorer.
- Explorer page with 100 local experiences rendered as cards.
- URL-driven search and filters (`search`, `category`, `destination`) with prefilled inputs.
- Detail page for each experience (`/experiences/[id]`).
- Favorites flow with heart toggle and shared top-level React state.
- Profile page with mock user details and favorites summary.
- Case-insensitive regex search by experience title.
- Responsive layouts for mobile and desktop.

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- React hooks (`useState`, `useMemo`, `useEffect`)

## Data Notes

- The app uses a deterministic local dataset of 100 experiences.
- Placeholder photography uses seeded Lorem Picsum URLs themed for travel/place scenarios.

## Design References

- Tripadvisor (layout rhythm, card density, discovery UI): https://www.tripadvisor.com/
- GetYourGuide (tour card presentation and filtering patterns): https://www.getyourguide.com/
- Airbnb Experiences (destination discovery and listing hierarchy): https://www.airbnb.com/experiences

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Scripts

```bash
npm run dev
npm run lint
npm run build
```
