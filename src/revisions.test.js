// Every supported venue has a revision, counted by `pnpm catalogue` from the fingerprint of its reference drawing: it moves when the drawing does, and for nothing else.
// Plain JavaScript, so that reading files needs no Node types.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import process from "node:process";
import { describe, expect, it } from "vitest";
import { LEDGER, NEXT, currentOf, hashOf, readLedger, shippedText, updateLedger } from "../scripts/revisions.mjs";
import { ARENA_IDS } from "./arenas.ts";
import { CATALOGUE, catalogueByStatus } from "./catalogue.ts";
import { drawCircuit } from "./circuits.draw.ts";
import { CIRCUIT_IDS } from "./circuits.ts";
import { drawKyogijo } from "./draw.ts";
import { fingerprint } from "./fingerprint.fixture.ts";
import { GROUND_IDS } from "./grounds.ts";
import { PARK_IDS } from "./parks.ts";
import { RENAMED_IDS } from "./renamed.ts";
import { STADIUM_IDS } from "./stadiums.ts";
import { VENUE_IDS } from "./venues.ts";

const entry = (revision, version, hash) => ({ revision, version, hash });
const reference = (venue) => (venue.drawn === "circuit" ? drawCircuit({ circuit: venue.id }) : drawKyogijo(venue.draw));

describe("the revision ledger, as it is updated", () => {
  const released = { "fenway-park": [entry(1, "1.0.0", "aaaa")], "bc-place": [entry(1, "1.0.0", "bbbb"), entry(2, "1.2.0", "cccc")] };

  it("leaves every venue as it was when no drawing changed", () => {
    expect(updateLedger(released, { "fenway-park": "aaaa", "bc-place": "cccc" })).toEqual(released);
  });

  it("takes a new venue in at revision 1, marked next until a release stamps it", () => {
    const next = updateLedger(released, { "fenway-park": "aaaa", "bc-place": "cccc", "td-garden": "dddd" });
    expect(next["td-garden"]).toEqual([entry(1, NEXT, "dddd")]);
    expect(updateLedger(next, { "fenway-park": "aaaa", "bc-place": "cccc", "td-garden": "dddd" }, { release: true, version: "1.1.0" })["td-garden"]).toEqual([entry(1, "1.1.0", "dddd")]);
  });

  it("gives a venue whose drawing changed its next revision, and no other venue", () => {
    const next = updateLedger(released, { "fenway-park": "eeee", "bc-place": "cccc" });
    expect(next["fenway-park"]).toEqual([entry(1, "1.0.0", "aaaa"), entry(2, NEXT, "eeee")]);
    expect(next["bc-place"]).toEqual(released["bc-place"]);
    expect(currentOf(next["fenway-park"])).toEqual({ revision: 2, revisedIn: NEXT });
  });

  it("keeps one revision for a drawing changed twice before a release, and none for one changed back", () => {
    const once = updateLedger(released, { "fenway-park": "eeee", "bc-place": "cccc" });
    const twice = updateLedger(once, { "fenway-park": "ffff", "bc-place": "cccc" });
    expect(twice["fenway-park"]).toEqual([entry(1, "1.0.0", "aaaa"), entry(2, NEXT, "ffff")]);
    expect(updateLedger(twice, { "fenway-park": "aaaa", "bc-place": "cccc" })["fenway-park"]).toEqual(released["fenway-park"]);
  });

  it("stamps the revisions marked next with the release's version, and no others", () => {
    const changed = updateLedger(released, { "fenway-park": "eeee", "bc-place": "cccc" });
    const stamped = updateLedger(changed, { "fenway-park": "eeee", "bc-place": "cccc" }, { release: true, version: "1.1.0" });
    expect(stamped["fenway-park"]).toEqual([entry(1, "1.0.0", "aaaa"), entry(2, "1.1.0", "eeee")]);
    expect(stamped["bc-place"]).toEqual(released["bc-place"]);
  });

  it("does not change the ledger it was given", () => {
    const before = JSON.parse(JSON.stringify(released));
    updateLedger(released, { "fenway-park": "eeee", "bc-place": "zzzz", "td-garden": "dddd" }, { release: true, version: "1.1.0" });
    expect(released).toEqual(before);
  });

  it("refuses a released id that is neither a venue nor renamed: an id is never removed", () => {
    expect(() => updateLedger(released, { "fenway-park": "aaaa" })).toThrow(/bc-place/);
    expect(updateLedger(released, { "fenway-park": "aaaa", "bc-place-new": "cccc" }, { renamed: { "bc-place": "bc-place-new" } })["bc-place-new"]).toEqual(released["bc-place"]);
  });

  it("fingerprints a drawing without its version, the same each time", () => {
    expect(hashOf("<svg/>")).toBe(hashOf("<svg/>"));
    expect(hashOf("<svg/>")).not.toBe(hashOf("<svg />"));
    expect(hashOf("<svg/>")).toMatch(/^[0-9a-f]{16}$/);
    const drawn = (version) => `<svg data-version="${version}" aria-labelledby="ky-abc1234-t"><title id="ky-abc1234-t">x</title></svg>`;
    expect(hashOf(drawn("1.0.0"))).toBe(hashOf(drawn("1.1.0")));
  });

  it("fingerprints as the tests' own fingerprint does: the text without its versions and default ids", () => {
    const text = drawKyogijo({ sport: "nhl" });
    expect(text).toContain("data-version=");
    expect(hashOf(text)).toBe(hashOf(text.replace(/ data-version="[^"]*"/g, " data-version=\"9.9.9\"")));
    expect(fingerprint(text)).toBe(fingerprint(text.replace(/ data-version="[^"]*"/g, " data-version=\"9.9.9\"")));
  });
});

describe("the revision ledger, as it stands", () => {
  const ledger = readLedger();
  const supported = catalogueByStatus("supported");

  it("holds every supported venue, at the fingerprint of the drawing it has now (if not: pnpm build, then pnpm catalogue)", () => {
    for (const venue of supported) {
      expect(ledger[venue.id], venue.id).toBeDefined();
      expect(ledger[venue.id].at(-1)?.hash, `${venue.id} is drawn differently from its last revision: run pnpm build, then pnpm catalogue`).toBe(hashOf(reference(venue)));
    }
  });

  it("holds every id of the package's own lists, so that an id is never removed", () => {
    for (const id of [...PARK_IDS, ...GROUND_IDS, ...ARENA_IDS, ...STADIUM_IDS, ...VENUE_IDS, ...CIRCUIT_IDS]) expect(ledger[id], `${id} is a venue the package draws but is not in ${LEDGER}`).toBeDefined();
  });

  it("holds no id that is not a supported venue: ids are never removed or renamed away", () => {
    const ids = new Set(supported.map((venue) => venue.id));
    for (const id of Object.keys(ledger)) expect(ids.has(id), `${id} is in ${LEDGER} but is not a supported venue`).toBe(true);
    for (const [old, now] of Object.entries(RENAMED_IDS)) {
      expect(ids.has(old), `${old} is renamed, so it is no venue`).toBe(false);
      expect(ids.has(now), `${old} is renamed to ${now}, which is no venue`).toBe(true);
    }
  });

  it("numbers each venue's revisions 1, 2, 3 in order, with a version that never goes back", () => {
    for (const [id, entries] of Object.entries(ledger)) {
      expect(entries.map((one) => one.revision), id).toEqual(entries.map((_, at) => at + 1));
      for (const one of entries.slice(0, -1)) expect(one.version, `${id}: only the latest revision can be marked ${NEXT}`).not.toBe(NEXT);
    }
  });

  it("is on the catalogue's entries, each supported venue's revision and the version it first shipped in, and on no other entry", () => {
    for (const venue of CATALOGUE) {
      if (venue.status === "supported") expect({ revision: venue.revision, revisedIn: venue.revisedIn }, venue.id).toEqual(currentOf(ledger[venue.id]));
      else expect([venue.revision, venue.revisedIn], venue.id).toEqual([undefined, undefined]);
    }
  });

  it("has no revision marked next once the changelog's Unreleased is empty (a release: run pnpm catalogue --release)", () => {
    const log = readFileSync("CHANGELOG.md", "utf8").replace(/\r\n/g, "\n");
    const unreleased = log.split(/^## \[Unreleased\]\n/m)[1]?.split(/^## \[/m)[0].trim() ?? "";
    const waiting = Object.entries(ledger).filter(([, entries]) => entries.some((one) => one.version === NEXT)).map(([id]) => id);
    if (unreleased === "") expect(waiting, "a release has revisions not yet stamped with its version: run pnpm catalogue --release").toEqual([]);
  });
});

describe("the built revisions.json", () => {
  it("lists every supported venue's current revision and its history, for the package's own version", () => {
    if (!existsSync("dist/revisions.json")) throw new Error("dist/revisions.json is not built: run pnpm build first (pnpm check does)");
    const file = JSON.parse(readFileSync("dist/revisions.json", "utf8"));
    const ledger = readLedger();
    expect(file.version).toBe(JSON.parse(readFileSync("package.json", "utf8")).version);
    expect(Object.keys(file.venues).sort()).toEqual(catalogueByStatus("supported").map((venue) => venue.id).sort());
    for (const venue of catalogueByStatus("supported")) expect(file.venues[venue.id], venue.id).toEqual({ revision: venue.revision, revisedIn: venue.revisedIn, history: ledger[venue.id] });
    expect(readFileSync("dist/revisions.json", "utf8")).toBe(shippedText(ledger, file.version));
  });

  it("is in the packed package, and package.json exports it", () => {
    const packed = JSON.parse(execFileSync("npm", ["pack", "--dry-run", "--json", "--ignore-scripts"], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, shell: process.platform === "win32" }));
    expect(packed[0].files.map((file) => file.path)).toContain("dist/revisions.json");
    expect(JSON.parse(readFileSync("package.json", "utf8")).exports["./revisions.json"]).toBe("./dist/revisions.json");
  }, 60_000);
});
