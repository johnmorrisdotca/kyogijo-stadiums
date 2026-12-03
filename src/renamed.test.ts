// A venue renamed after it was released keeps its old id: every by-id lookup gives the venue it became. The modules are read again with a renamed map in place of the empty one.
import { beforeAll, describe, expect, it, vi } from "vitest";
import { withoutVersion } from "./fingerprint.fixture.ts";

type Modules = {
  renamed: typeof import("./renamed.ts");
  parks: typeof import("./parks.ts");
  grounds: typeof import("./grounds.ts");
  arenas: typeof import("./arenas.ts");
  stadiums: typeof import("./stadiums.ts");
  venues: typeof import("./venues.ts");
  circuits: typeof import("./circuits.ts");
  atlas: typeof import("./atlas.ts");
  catalogue: typeof import("./catalogue.ts");
  draw: typeof import("./draw.ts");
};
let m: Modules;

beforeAll(async () => {
  const map = { "old-fenway": "fenway-park", "old-maracana": "maracana", "old-garden": "boston-garden", "old-place": "bc-place", "old-honda": "honda-center", "old-vegas": "las-vegas" };
  vi.resetModules();
  vi.doMock("./renamed.ts", () => ({ RENAMED_IDS: map, currentId: (id: string | undefined) => (id !== undefined && Object.hasOwn(map, id) ? (map as Record<string, string>)[id] : id) }));
  await import("./all-venues.fixture.ts");
  m = {
    renamed: await import("./renamed.ts"),
    parks: await import("./parks.ts"),
    grounds: await import("./grounds.ts"),
    arenas: await import("./arenas.ts"),
    stadiums: await import("./stadiums.ts"),
    venues: await import("./venues.ts"),
    circuits: await import("./circuits.ts"),
    atlas: await import("./atlas.ts"),
    catalogue: await import("./catalogue.ts"),
    draw: await import("./draw.ts"),
  };
});

describe("an id that was renamed", () => {
  it("is listed with the id it became", () => {
    expect(m.renamed.RENAMED_IDS["old-fenway"]).toBe("fenway-park");
  });

  it("finds the venue it became in every list", () => {
    expect(m.parks.parkById("old-fenway")).toBe(m.parks.parkById("fenway-park"));
    expect(m.grounds.groundById("old-maracana")).toBe(m.grounds.groundById("maracana"));
    expect(m.arenas.arenaById("old-garden")).toBe(m.arenas.arenaById("boston-garden"));
    expect(m.stadiums.stadiumById("old-place")).toBe(m.stadiums.stadiumById("bc-place"));
    expect(m.venues.venueById("old-honda")).toBe(m.venues.venueById("honda-center"));
    expect(m.circuits.circuitById("old-vegas")).toBe(m.circuits.circuitById("las-vegas"));
    expect(m.atlas.placeById("old-fenway")).toBe(m.atlas.placeById("fenway-park"));
    expect(m.catalogue.catalogueById("old-fenway")).toBe(m.catalogue.catalogueById("fenway-park"));
  });

  it("finds the venue under its new id, and an id that was never a venue finds nothing", () => {
    expect(m.parks.parkById("fenway-park")).toBeDefined();
    expect(m.parks.parkById("old-fenway")?.id).toBe("fenway-park");
    expect(m.catalogue.catalogueById("old-fenway")?.id).toBe("fenway-park");
    expect(m.parks.parkById("old-nope")).toBeUndefined();
    expect(m.catalogue.catalogueById("old-nope")).toBeUndefined();
  });

  it("draws the venue it became", () => {
    // A drawing's default id is made from its options, so the two are compared as the fingerprint tests compare them.
    expect(withoutVersion(m.draw.drawKyogijo({ sport: "mlb", park: "old-fenway" }))).toBe(withoutVersion(m.draw.drawKyogijo({ sport: "mlb", park: "fenway-park" })));
  });
});

describe("the ids renamed so far", () => {
  it("are none yet: an id is renamed by adding it to src/renamed.ts, with the test above to hold the lookups", async () => {
    vi.doUnmock("./renamed.ts");
    vi.resetModules();
    expect((await import("./renamed.ts")).RENAMED_IDS).toEqual({});
  });
});
