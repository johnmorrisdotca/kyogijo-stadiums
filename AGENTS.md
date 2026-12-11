# Agents: Kyogijo Stadiums

- **Ports.** Only 7125 to 7149 (this package's block): 7125 demo and dev server, 7126 browser tests, 7127 pictures, 7128 and up for anything else and for worktrees (`scripts/perf-district.mjs` uses 7128, `scripts/bundle-report.mjs` 7129 and 7130). Every server and every Playwright run names its port explicitly. Check `lsof -iTCP:<port> -sTCP:LISTEN` first.
