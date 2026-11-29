# ha-news-card

TypeScript + Rollup → `dist/card.js` | Vitest | Biome + Prettier | HACS plugin

## Tooling

Setup, once per clone: `mise install`, then `mise run setup` (installs dependencies and enables the
git hooks). `mise tasks ls` lists every task.

Done means `mise run ci` is green: build, lint (typecheck, Biome and Prettier, no writes) and the
100% coverage gate from `vitest.config.mjs`. `mise run test` runs the same suite without the
thresholds, so it can pass while CI fails.

Git hooks (`.githooks/`): `pre-commit` refuses commits on `main` and lints staged code and markdown;
`pre-push` runs `check` (lint and coverage). They only check; after a failure run `mise run fix` and
`mise run format-md`, then re-stage.

Mutation testing: `mise run mutate` runs Stryker over `src/` (slow; the weekly CI run uploads an
HTML report). For one file: `npx stryker run --mutate src/<file>.ts`.
