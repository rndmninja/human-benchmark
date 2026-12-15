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
  The result is shown in milliseconds. The lowest time is saved as a personal best.
- **Sequence Memory:** Memorize the numbered tiles, then select them in
  ascending order. Completing a full sequence increases your current completion
  streak. After a successful sequence, choose Next sequence to continue or
  Finish test to see the result. A wrong tile ends the session and reports
  the completed streak. The best streak is saved after every completed sequence.

Both games use shared instructions and result screens. Try again starts a
new session; Back to home shows updated personal bests on the game cards.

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
- `src/types.ts` — shared game metadata, score types and game callback contract
- `src/components/GameSession.tsx` — shared instructions, gameplay and result flow
- `src/components/InstructionsScreen.tsx` and `ResultScreen.tsx` — reusable screens
- `src/hooks/useLocalStorage.ts` — general-purpose local storage hook (score storage uses its own functions)
- `src/storage/scores.ts` — local score storage and best-score handling
- `src/test/` — Vitest and Testing Library tests

## Running tests

Run the complete test suite with:

```bash
npm test
```

Tests use Vitest, jsdom, and React Testing Library.

## Adding a game

1. Add its metadata to `TEST_CONFIG` in `src/types.ts`, including a unique
   path, unit and score direction (`lower` or `higher`).
2. Implement the game component using the `TestProps` contract. Call
   `onFinish(score)` once the game ends; use `onProgress(score)` if a game
   needs to save a record during a multi-round session. Use `onExit()` to
   return to the menu if the game supplies its own exit control.
3. Register the component and instructions in `GAME_COMPONENTS` in `src/App.tsx`.
   Its route and card are generated from the configuration.
4. Add tests for the game and its integration. Run the build, lint and tests.

The session handles score persistence and result presentation. Do not write to
the score storage key separately from a game component.
