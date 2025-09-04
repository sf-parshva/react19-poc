# React 19 POC – Task Board

A realistic React 19 + TypeScript + Vite proof of concept demonstrating:

- Suspense data fetching
- `useOptimistic` optimistic UI updates
- `startTransition` for non-blocking updates
- ESLint + Prettier + Husky pre-commit with lint-staged
- Custom web components integration
- Advanced forms with `useActionState`
- Caching with `use` and memoization

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

## Scripts

- `dev`: Start Vite dev server
- `build`: Type-check and build for production
- `lint`: Run ESLint
- `lint:fix`: Run ESLint with auto-fix
- `format`: Run Prettier
- `prepare`: Initialize Husky
- `preview`: Preview production build

## Features

- **Task Board:** Organize tasks in columns (`todo`, `in-progress`, `done`) with drag-and-drop, inline editing, and optimistic updates.  
  See [`src/components/TaskBoard.tsx`](src/components/TaskBoard.tsx).
- **API:** In-memory API with artificial latency for realistic async demos.  
  See [`src/api.ts`](src/api.ts).
- **Types:** TypeScript types for tasks and columns.  
  See [`src/types.ts`](src/types.ts).
- **Advanced Forms:** Demo of `useActionState` and validation.  
  See [`src/components/useFormState.tsx`](src/components/useFormState.tsx).
- **Optimistic UI:** Demo of optimistic comment posting.  
  See [`src/components/useOptimistic.tsx`](src/components/useOptimistic.tsx).
- **Caching:** Demo of caching expensive computations with `use`.  
  See [`src/components/useCache.tsx`](src/components/useCache.tsx).
- **Web Components:** Integration of a custom web component.  
  See [`src/components/WebComponentDemo.tsx`](src/components/WebComponentDemo.tsx) and [`src/web-components/hello-card.ts`](src/web-components/hello-card.ts).

## Husky & Lint-Staged

Husky is initialized via `npm run prepare`.  
Pre-commit hooks run Prettier and ESLint against staged files for consistent code quality.

## Project Structure

- [`src/`](src/)
  - [`components/`](src/components/) – React components
  - [`pages/`](src/pages/) – Route pages
  - [`web-components/`](src/web-components/) – Custom elements
  - [`api.ts`](src/api.ts) – In-memory API
  - [`types.ts`](src/types.ts) – TypeScript types

## License

MIT