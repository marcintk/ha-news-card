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

## Tests

- `test/unit/` mirrors `src/`: one file per source file (`index.test.ts` for the element;
  `snapshot.test.ts` is an extra file for `render.ts`), run in-process, may reach into private
  fields.
- `test/integration/` drives the card only through the element: `createElement`, `setConfig`,
  `hass`, attach/detach, `getCardSize`, `getStubConfig`, and assertions on `shadowRoot`. No private
  fields, no imports from `src/` other than `index`. `test/repo-rules.test.ts` enforces this and the
  git hook wiring.
- `test/toolkit/` holds the shared helpers.
- `npx vitest run test/integration --coverage` shows what the public interface alone covers of
  `src/index.ts`; moving `index.test.ts` there through the DOM is still to do.

## Conventions

Treat data from outside as untrusted: values from the card config and from Home Assistant
(`hass.states[...]`, entity attributes) are typed as possibly missing, and the config is validated
once, where it enters the card. Everything after that point trusts the validated result.

Cover every user-settable option with tests for its missing, wrong and empty value. Internal tables
and derived arrays need no such tests.

Keep index reads honest: `noUncheckedIndexedAccess` is on, so type fixed tables as tuples or iterate
instead of indexing. `any` and `!` are lint errors.
