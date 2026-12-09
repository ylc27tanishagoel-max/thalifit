# ThaliFit

Hit your daily protein target eating the Indian food you already love.

ThaliFit is a protein tracker built around Indian food. Most trackers are built for Western
meals, so logging dal, paneer or rajma means guessing. ThaliFit ships with an Indian food
database measured in katoris, rotis and glasses, sets your target from your body weight, and
suggests what to eat when you fall short.

## Features

- Landing page and tracker in one app, no sign up required
- Daily protein target calculated at 1.2 g per kg of body weight
- Searchable Indian food database (50 items across dals, dairy, grains, soy, nuts, vegetables, eggs)
- Live progress ring, 7-day history bars and a streak counter
- "Close the gap" suggestions when you are short on protein
- All data stored locally in the browser (localStorage), with a graceful in-memory fallback
  when storage is blocked
- Input validation and empty states throughout

## Tech stack

- React 18 + Vite 5
- Plain CSS (custom properties, no framework)
- No backend: the app is fully static and deploys to any static host

## Architecture

```
src/
  data/foods.js        Indian food protein database + search
  lib/storage.js       localStorage persistence with safe fallback
  lib/protein.js       target, streak and suggestion logic (pure functions, testable)
  components/
    Landing.jsx        marketing landing page
    Tracker.jsx        main app: target setup, logging, progress, suggestions
    FoodSearch.jsx     search + quantity form with validation
    ProgressRing.jsx   SVG progress ring
  App.jsx              view switching (landing <-> tracker)
  styles.css           design system + layout
```

State lives in `Tracker.jsx` and persists to localStorage under a versioned key. The protein
math is kept in pure functions in `lib/protein.js` so it can be unit tested without the DOM.

## Built with AI

This product was built using AI in the development process: product copy, food data curation,
component code and styling were drafted with AI assistance, then reviewed and tested by hand.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build    # outputs static files to dist/
npm run preview  # serve the production build locally
```

## Deploy

Any static host works. The project deploys on Vercel's free tier with zero config:

```bash
npm i -g vercel
vercel --prod
```

Then point a custom domain at the deployment (Vercel dashboard, Domains). A free domain for
students is available through the GitHub Student Developer Pack.

## Disclaimer

Protein values are approximations from standard Indian food composition tables. ThaliFit is a
tracking tool, not medical advice.
