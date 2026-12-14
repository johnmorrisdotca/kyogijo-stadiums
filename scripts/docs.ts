// Rewrites the document that is made from the source (docs/strings-ja.md, docs/strings-fr.md, docs/variants.md and the tables made from the source in the other pages), by running its test with leave to
// write. On any platform: no shell syntax is involved.
import { spawnSync } from "node:child_process";
import process from "node:process";

const made = spawnSync("pnpm", ["exec", "vitest", "run", "src/docs.test.mts", "src/docs.made.test.mts"], { stdio: "inherit", shell: process.platform === "win32", env: { ...process.env, UPDATE_DOCS: "1" } });
process.exit(made.status ?? 1);
