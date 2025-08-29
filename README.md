# React 19 POC – Task Board

A realistic React 19 + TypeScript + Vite proof of concept demonstrating:

- Suspense data fetching
- `useOptimistic` optimistic UI updates
- `startTransition` for non-blocking updates
- ESLint + Prettier + Husky pre-commit with lint-staged

## Getting started

```bash
npm install
npm run dev
```

## Scripts

- `dev`: start Vite dev server
- `build`: type-check and build
- `lint`: run ESLint
- `format`: run Prettier

## Code map

- `src/components/TaskBoard.tsx` – main feature showcasing React 19 concepts
- `src/api.ts` – in-memory API with artificial latency
- `src/types.ts` – TypeScript types

## Husky

Husky is initialized via `npm run prepare`. Commits run Prettier and ESLint against staged files.
