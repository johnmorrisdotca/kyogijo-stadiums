// The playground's settings (demo/model.js), on every surface: the first view draws, every choice has its word in both languages, and the address a reader
// copies gives the same settings back.
import { URLSearchParams } from "node:url";

import { describe, expect, it, vi } from "vitest";

import { SPORTS, drawKyogijo } from "./index.ts";
import { FIELDS, SEGS, TOGGLES, applyParams, flagCodes, hiddenRows, hiddenStatus, labelOf, loadGame, makeState, optionsFor, seasonRange, hasSeasons, urlPairs, usesEmblems, usesFlags } from "../demo/model.js";
import { WORDS } from "../demo/words.js";

// The emblems are drawn by Dougu Sports, which the page loads from its site build: their names are enough here.
vi.mock("../demo/emblems.js", () => ({ EMBLEM_GROUPS: { crest: ["crest:shield", "crest:roundel"], sport: [], trophy: ["trophy:soccer-globe"], medal: [], award: [], ball: [], gear: [] } }));

const LANGUAGES = ["en", "ja"] as const;
const sayIn = (lang) => (key) => {
  if (!(key in WORDS[lang])) throw new Error(`no ${lang} word for ${key}`);
  return WORDS[lang][key];
};
/** The settings a page has once it has read `address`, as demo.js does it. */
const read = (address: string, lang: string) => {
  const params = new URLSearchParams(address);
  const state = makeState(params);
  loadGame(state, state.sport, lang);
  applyParams(state, params);
  return state;
};
const written = (state, lang) => new URLSearchParams(urlPairs(state, lang).filter(([, value]) => value !== null) as [string, string][]).toString();

describe("the playground's settings", () => {
  it("keeps a sky in the address and leaves the default out", () => {
    for (const sky of ["clear", "clouds", "overcast"]) {
      const state = read(`sport=soccer&view=3d&sky=${sky}`, "en");
      expect(state.sky).toBe(sky);
      expect(read(written(state, "en"), "ja").sky).toBe(sky);
    }
    for (const query of ["", "sky=off", "sky=night", "sky=other"]) {
      const state = read(query, "en");
      expect(state.sky).toBe("off");
      expect(new URLSearchParams(written(state, "en")).has("sky")).toBe(false);
    }
  });

  it("keeps the seat and its crowd in the address only for a level the 3D view has", () => {
    const state = read("sport=nba&view=3d&seat=3-left", "en");
    expect(state.crowd).toBe(true);
    expect(hiddenRows(state)["seat-row"]).toBe(false);
    expect(read(written(state, "en"), "en").seat).toBe("3-left");
    state.crowd = false;
    expect(new URLSearchParams(written(state, "en")).has("seat")).toBe(false);
    for (const address of ["sport=nhl&view=3d&seat=3-left", "sport=nhl&view=3d&seat=1-north", "sport=nhl&seat=1-top", "sport=nhl&size=badge&view=3d&seat=1-top", "sport=tennis&view=3d&seat=1-left"]) {
      expect(read(address, "ja").seat, address).toBeNull();
    }
  });

  it.each(LANGUAGES)("draw the first view of every surface (%s)", (lang) => {
    for (const sport of SPORTS) expect(drawKyogijo(optionsFor(read(`sport=${sport}`, lang), lang)), sport).toMatch(/^<svg/);
  });

  it("have a word in both languages for every choice, and one of the choices is on", () => {
    for (const lang of LANGUAGES)
      for (const sport of SPORTS) {
        const state = read(`sport=${sport}`, lang);
        const words = labelOf(sayIn(lang), state);
        for (const { id, kind, values, get } of SEGS) {
          for (const value of values) if (!(kind === "status" && hiddenStatus(sport, value))) expect(words[kind](value), `${lang} ${sport} ${id} ${value}`).toBeTruthy();
          expect(values, `${sport} ${id}`).toContain(get(state));
        }
        for (const { id, get } of TOGGLES) expect(typeof get(state), id).toBe("boolean");
        for (const { id, get } of FIELDS) expect(typeof get(state), id).toBe("string");
      }
  });

  it("come back from the address that was copied, on every surface", () => {
    for (const sport of SPORTS) {
      const first = read(`sport=${sport}&size=compact&view=3d&theme=dark&ascore=7&hname=Harbour&alogo=ready&winner=home&stripes=0&crowd=1&detail=simple`, "en");
      const address = written(first, "en");
      const again = read(address, "en");
      expect(again, sport).toEqual(first);
      expect(written(again, "en"), sport).toBe(address);
    }
  });

  it("know the flags and emblems a game uses, and hide the rows of other sports", () => {
    const flags = read("sport=nhl", "en");
    expect(usesFlags(flags)).toBe(true);
    expect(flagCodes(flags)).toHaveLength(2);
    expect(usesEmblems(flags)).toBe(false);
    expect(usesEmblems(read("sport=nhl&alogo=ready", "en"))).toBe(true);
    expect(hiddenRows(read("sport=mlb", "en"))["park-row"]).toBe(false);
    expect(hiddenRows(read("sport=nhl", "en"))["park-row"]).toBe(true);
  });

  it("offer seasons only where the surface has a history", () => {
    for (const sport of SPORTS) {
      const state = read(`sport=${sport}`, "en");
      expect(hiddenRows(state)["era-group"], sport).toBe(!hasSeasons(state));
      if (hasSeasons(state)) expect(seasonRange(state).from, sport).toBeLessThan(seasonRange(state).to);
    }
  });
});
