# ha-news-card

TypeScript + Rollup → `dist/card.js` | Vitest | Biome + Prettier | HACS plugin

## Commands

```bash
mise install           # provision the toolchain (mise.toml)
mise run setup         # npm ci + enable git hooks, once per clone

mise run build         # bundle src/ → dist/card.js
mise run build-prod    # minified build (VERSION env var stamps the bundle)
mise run dev           # rollup watch mode
mise run demo          # record docs/demo.gif (needs ffmpeg and playwright chromium)

# read-only checks
mise run test          # run tests
mise run coverage      # run tests with the 100% coverage gate
mise run typecheck     # tsc --noEmit
mise run lint          # typecheck + biome check + prettier check
mise run check         # everything CI runs: lint + coverage
mise run ci            # what the build workflow runs: build + check

# these rewrite files
mise run fix           # biome lint + format of the whole repo
mise run format-md     # prettier for markdown files
npx stryker run --mutate src/<file>.ts  # mutation testing (StrykerJS, on demand)
```

Each mise task wraps the matching `npm run` script; `mise tasks ls` lists them.

Git hooks (`.githooks/`, enabled by `mise run setup`): `pre-commit` refuses commits on `main` and
runs `lint` when a `.ts`, `.mjs`, `.js`, `.cjs`, `.json`, `.jsonc` or `.md` file is staged;
`pre-push` runs `check`. Neither fixes anything, so after a failed commit run `mise run fix` and
`mise run format-md`, then re-stage.

<important if="you are writing or modifying tests, or about to report a task/slice complete">
Run `mise run coverage` (not bare `mise run test`) before considering work or a slice done — only the
`--coverage` flag enforces the 100% thresholds configured in `vitest.config.mjs`. `mise run test` runs the
same suite without checking those thresholds, so a slice can look green under `npm test` while still
failing CI's `test:coverage` gate.
</important>
