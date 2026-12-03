// After tsc: writes dist/revisions.json, for each venue its current revision, the version it first shipped in and every revision before it, from the ledger scripts/revisions.json. Run by `pnpm build`.
import { readFileSync, writeFileSync } from "node:fs";
import { readLedger, shippedText } from "./revisions.mjs";

const version = JSON.parse(readFileSync("package.json", "utf8")).version;
const ledger = readLedger();
writeFileSync("dist/revisions.json", shippedText(ledger, version));
console.log(`revisions.json written for ${Object.keys(ledger).length} venues`);
