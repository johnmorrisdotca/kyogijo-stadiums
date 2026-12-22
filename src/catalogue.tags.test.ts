// The kinds of venue: the vocabulary, which venues carry what, and the searches they are for.
import { describe, expect, it } from "vitest";
import { catalogueTagCounts, findCatalogue } from "./catalogue.find.ts";
import { CATALOGUE_TAGS } from "./catalogue.tags.ts";
import { CATALOGUE, catalogueById } from "./catalogue.ts";

describe("the kinds of venue", () => {
  it("have their names in every language, a reading in kana, a parent that exists and at least one venue", () => {
    const ids = new Set<string>(CATALOGUE_TAGS.map((tag) => tag.id));
    expect(ids.size).toBe(CATALOGUE_TAGS.length);
    const counts = catalogueTagCounts();
    for (const tag of CATALOGUE_TAGS) {
      expect(tag.id).toMatch(/^[a-z]+(-[a-z]+)*$/);
      expect(tag.en && tag.ja && tag.fr && tag.search.en.length && tag.search.ja.length && tag.search.fr.length, tag.id).toBeTruthy();
      expect(tag.reading).toMatch(/^[ぁ-ゖー]+$/);
      if ("parent" in tag) expect(ids.has(tag.parent) && tag.parent !== tag.id, tag.id).toBe(true);
      expect(counts[tag.id], tag.id).toBeGreaterThan(0);
    }
  });

  it("are on every venue, sorted and with the broader kinds", () => {
    for (const entry of CATALOGUE) {
      expect(entry.tags, entry.id).toContain("venue");
      expect(entry.tags, entry.id).toEqual([...new Set(entry.tags)].sort());
      expect(entry.tags.length, entry.id).toBeGreaterThan(1);
      for (const one of entry.tags) {
        const tag = CATALOGUE_TAGS.find((other) => other.id === one);
        if (tag !== undefined && "parent" in tag) expect(entry.tags, `${entry.id} ${one}`).toContain(tag.parent);
      }
    }
  });

  it("say what the venues are", () => {
    expect(catalogueById("fenway-park")?.tags).toContain("ballpark");
    expect(catalogueById("barclays-center")?.tags).not.toContain("stadium");
    expect(catalogueById("korakuen-hall")?.tags).toEqual(["hall", "indoor", "venue"]);
    expect(catalogueById("tokyo-dome")?.tags).toContain("indoor");
    expect(catalogueById("mgm-grand-garden-arena")?.tags).toContain("indoor");
  });

  it("are found by every name, reading and search word", () => {
    for (const tag of CATALOGUE_TAGS) {
      const members = CATALOGUE.filter((entry) => entry.tags.includes(tag.id));
      for (const term of [tag.id, tag.en, tag.ja, tag.reading, tag.fr, ...tag.search.en, ...tag.search.ja, ...tag.search.fr]) {
        const found = new Set(findCatalogue(term));
        expect(members.every((entry) => found.has(entry)), term).toBe(true);
      }
    }
  }, 120_000);

  it("find venues by kind across statuses", () => {
    const rinks = findCatalogue("indoor ice rink");
    expect(rinks.length).toBeGreaterThan(0);
    expect(rinks.every((entry) => entry.tags.includes("rink") && entry.tags.includes("indoor"))).toBe(true);
    const tracks = findCatalogue("陸上競技場");
    expect(tracks.every((entry) => entry.sports.includes("athletics"))).toBe(true);
    expect(new Set(tracks.map((entry) => entry.status)).has("wanted")).toBe(true);
    const circuits = findCatalogue("outdoor motorsport circuit");
    expect(circuits.length).toBeGreaterThan(40);
    expect(circuits.every((entry) => entry.sports.includes("motor-racing"))).toBe(true);
    expect(findCatalogue("pool").every((entry) => entry.sports.includes("swimming"))).toBe(true);
    expect(findCatalogue("zzzx-no-such-kind")).toEqual([]);
  });

  it("keep an exact name first and narrow by tag, status, sport and limit", () => {
    expect(findCatalogue("Fenway Park")[0]?.id).toBe("fenway-park");
    expect(findCatalogue("")).toHaveLength(CATALOGUE.length);
    expect(findCatalogue("", { tag: [] })).toHaveLength(CATALOGUE.length);
    expect(findCatalogue("", { tag: ["ballpark", "rink"], status: "wanted" }).every((entry) => entry.status === "wanted" && (entry.tags.includes("ballpark") || entry.tags.includes("rink")))).toBe(true);
    expect(findCatalogue("tokyo", { sport: "baseball" }).map((entry) => entry.id)).toContain("tokyo-dome");
    expect(findCatalogue("", { limit: 2 })).toHaveLength(2);
  });
});
