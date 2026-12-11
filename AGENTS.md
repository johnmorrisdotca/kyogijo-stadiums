# Agents: Kyogijo Stadiums

- **Ports.** Only 7125 to 7149 (this package's block): 7125 demo and dev server, 7126 browser tests, 7127 pictures, 7128 and up for anything else and for worktrees (`scripts/perf-district.ts` uses 7128, `scripts/bundle-report.ts` 7129 and 7130). Every server and every Playwright run names its port explicitly. Check `lsof -iTCP:<port> -sTCP:LISTEN` first.
- **Gate.** `pnpm check` runs Biome (`pnpm lint`), strict library TypeScript (`pnpm typecheck`), the build, Vitest with V8 coverage (`pnpm test:coverage`), and the packed-package check. Coverage thresholds for lines, branches, functions, and statements may only rise.
- **Browser.** `PLAYWRIGHT_PORT=7126 pnpm test:demo` builds the demo and runs the Playwright projects used in public CI. The desktop Chromium suite checks screenshot baselines and runs axe on the main pages. Use the Linux Playwright image from `.github/workflows/ci.yml` for screenshot comparisons and updates.
