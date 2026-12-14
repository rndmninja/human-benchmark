# Human Benchmark

A small React and TypeScript app with reaction-time and sequence-memory games.
It is built with Vite.

## Requirements

- Node.js and npm

## Getting started

Install dependencies, then start the development server:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your browser. The development server
supports hot reloading as you edit the app.

## Using the app

The home page links to two tests:

- **Reaction Time:** Start a round and click the test area when it turns green.
  The result is shown in milliseconds.
- **Sequence Memory:** Memorize the numbered tiles, then select them in
  ascending order. Completing a full sequence increases your current completion
  streak. A wrong tile resets the current streak. Your best streak is saved in
  the browser and shown in the game and on the home page.

Scores are stored in browser `localStorage`; they are not synchronized between
browsers or devices and do not require an account.

## Development commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm test` | Run the unit tests once |
| `npm run test:watch` | Run the unit tests in watch mode |

## Project structure

- `src/App.tsx` — app layout, home page, and page navigation
- `src/tests/` — reaction-time and sequence-memory games
- `src/storage/scores.ts` — local score storage and best-score handling
- `src/test/` — Vitest and Testing Library tests

## Running tests

Run the complete test suite with:

```bash
npm test
```

Tests use Vitest, jsdom, and React Testing Library.
