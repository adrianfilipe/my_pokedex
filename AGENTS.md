# AGENTS.md

## Project overview
- This repo is a Next.js 15 + TypeScript Pokédex starter for the workshop.
- The main user-facing app lives under src/app and the shared data/API helpers under src/lib.
- Use the existing docs as the source of truth instead of duplicating them:
  - [README.md](README.md)
  - [workshop/GUIDE.md](workshop/GUIDE.md)

## Working conventions
- Prefer small, focused changes that fit the current starter scope: search, selection, and pagination.
- Keep UI work in the existing React/Tailwind components; use the current color palette and class patterns already used in src/app/components.
- Keep data fetching and type definitions in src/lib:
  - src/lib/api.ts for PokeAPI requests
  - src/lib/types.ts for shared interfaces
  - src/lib/constants.ts for shared constants such as BATCH
- Use the path alias @/* for imports from src.

## Architecture notes
- src/app/page.tsx is a server component that loads the initial Pokémon list.
- src/app/components/PokedexApp.tsx is the main client-side state container for search, loading more, and selection.
- src/app/api/pokemon/route.ts exposes the paginated API used by the client.
- The PokeAPI is the external dependency; keep fetch logic centralized rather than duplicating requests across components.

## Commands
- npm install
- npm run dev
- npm run build
- npm run test
- npm run serve-docs

## Agent guidance
- If a task involves UI changes, update the relevant component in src/app/components and keep the existing structure intact.
- If a task involves data fetching, update src/lib/api.ts or src/app/api/pokemon/route.ts rather than adding ad-hoc fetch logic in components.
- If a task mentions workshop features (favorites, random, team builder, sharing), use the workshop guide for context and avoid inventing new app architecture.
- Keep changes minimal and testable; do not rewrite the app for unrelated refactors.
