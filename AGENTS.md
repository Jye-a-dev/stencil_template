# Stencil v4 Project Rules

## Stack & Language

- Stencil `@stencil/core` v4.45+, TypeScript strict (`tsconfig.json`), Tailwind CSS v4 (`@tailwindcss/cli`, `@import "tailwindcss";` in `src/styles/tailwind.css` — never create `tailwind.config.js`).
- Path alias: always use `@/*` (`./src/*`) for cross-module imports; never add `"baseUrl"` in `tsconfig.json`.
- Merge classes with `cn()` from `@/utils/cn`. Render SVG icons via `UiIcon` + `lucide-static`.
- `src/styles/tailwind.css` compiles to `src/global/app.css` via `scripts/dev.mjs` and `scripts/build.mjs`; never edit `src/global/app.css` manually.

## Modern Stencil v4 Syntax

- Use `@Component`, `@Prop`, `@State`, `@Event`, `@Listen`, `@Watch`, `@Method`, `<Host>`, and `FunctionalComponent` from `@stencil/core`.
- Never use legacy Stencil v1/v2 APIs (`hostData()`, `@stencil/router` v0 patterns, or `stencil.config.js`).
- Keep `@Prop()`, `@State()`, `@Event()`, `@Element()` single-line; keep `@Watch()` and `@Listen()` multi-line above their handler methods.
- Mark `@Prop()` fields `readonly` (never mutate props unless `mutable: true`); never default boolean `@Prop()` to `true`.
- Keep internal component helper methods and non-decorated class fields `private` (use `protected` only for `@Watch`/`@Listen` handlers).
- All `@Method()` class methods must be `async` and return a `Promise`.
- Prefer JSX event handlers (`onClick`, `onInput`, `onSubmit`) over `@Listen` for DOM events; reserve `@Listen` for `window`/`document` or custom child events.
- Use explicit comparisons (`value !== null`, `items.length > 0`) instead of truthy/falsy shorthand on strings/numbers/nullables.
- Keep `shadow: false` on Tailwind v4 layout/feature components so utility classes apply directly from `globalStyle`.
- Do not hand-edit `src/components.d.ts`; it is regenerated automatically by Stencil's compiler.

## Architecture & Boundaries

- Keep `src/components/app-root/` and `src/pages/` thin; place domain logic inside `src/features/<feature>/` (`api/`, `components/`, `schemas/`, `services/`, `types/`).
- Put shared stateless UI primitives (`FunctionalComponent`) in `src/components/ui/`.
- Validate all external inputs, API payloads, and runtime `Env` variables with `zod` (`src/config/env.ts`).
- Do not bypass `scripts/env.mjs` or hardcode `--port` flags in `package.json`; port resolution always follows `process.env.PORT > .env PORT > 5000` on `0.0.0.0`.

## Quality Gates

- Before finishing any change, run `npm run type-check`, `npm run lint`, and `npm run build` (plus `npm run format` when formatting files).
- Verify `dev` and `preview` startup against `.env` (`PORT=5000`) or an explicit `PORT` override before merging.
- Follow Conventional Commits (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`); Husky + `lint-staged` + `commitlint` enforce this on every commit.
