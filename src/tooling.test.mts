import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";

it("keeps type checking enabled and explains expected type errors", () => {
  const violations: string[] = [];
  for (const folder of ["src", "demo", "scripts", "e2e"]) {
    for (const entry of readdirSync(folder, { recursive: true })) {
      if (!/\.[cm]?[jt]sx?$/.test(entry)) continue;
      const file = join(folder, entry);
      const source = readFileSync(file, "utf8");
      for (const [, directive, description] of source.matchAll(/^\s*(?:\/\/|\/\*+|\*)\s*@ts-(nocheck|expect-error)\b([^\r\n]*)/gm)) {
        if (directive === "nocheck" || description.replace(/\*\/$/, "").trim().length < 3) violations.push(`${file}: @ts-${directive}`);
      }
    }
  }
  expect(violations).toEqual([]);
});
