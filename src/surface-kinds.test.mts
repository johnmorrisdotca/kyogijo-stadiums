// The playground's surface picker (demo/surface-kinds.js): every surface in one kind, each kind's sports A to Z in both languages, the football
// fields as one sport with its three surfaces, and the address's surface key kept: a key gives a choice, and the choice gives the key back.
import { URLSearchParams } from "node:url";

import { describe, expect, it, vi } from "vitest";

import { SPORTS } from "./index.ts";
import { READING_JA, SURFACE_GROUPS, SURFACE_KINDS, choiceOf, groupOf, kindOf, orderedChips, pickerHtml, sportChips, surfaceOf } from "../demo/surface-kinds.js";
import { WORDS } from "../demo/words.js";

// The page's model, as the page loads it: its imports of the built package are the package's source here (vitest.config.mjs, demo-dist-is-source).
vi.mock("../demo/emblems.js", () => ({ EMBLEM_GROUPS: { crest: ["crest:shield", "crest:roundel"], sport: [], trophy: ["trophy:soccer-globe"], medal: [], award: [], ball: [], gear: [] } }));

const sayIn = (lang) => (key) => {
  if (!(key in WORDS[lang])) throw new Error(`no ${lang} word for ${key}`);
  return WORDS[lang][key];
};
const KANA = /^[ぁ-ゖァ-ヺー・]+$/u;

describe("the kinds", () => {
  it("put every surface in exactly one kind, and every kind has a surface", () => {
    for (const sport of SPORTS) expect(SURFACE_KINDS).toContain(kindOf(sport));
    const chips = sportChips(SPORTS);
    expect(chips.flatMap((chip) => chip.surfaces).sort()).toEqual([...SPORTS].sort());
    for (const kind of SURFACE_KINDS) expect(chips.some((chip) => chip.kind === kind)).toBe(true);
  });

  it("have their words in both languages, as have the chips", () => {
    for (const lang of ["en", "ja"] as const) {
      const say = sayIn(lang);
      for (const key of ["surfaceKinds", "surfaceVariant", "surfaceGame", ...SURFACE_KINDS.map((kind) => `surfaceKind_${kind}`)]) expect(say(key)).not.toBe("");
      for (const chip of sportChips(SPORTS)) expect(say(chip.word)).not.toBe("");
    }
  });

  it("are where a reader looks for each surface", () => {
    expect(Object.fromEntries(SURFACE_KINDS.map((kind) => [kind, sportChips(SPORTS).filter((chip) => chip.kind === kind).map((chip) => chip.id).sort()]))).toEqual({
      field: ["afl", "cricket", "fieldhockey", "football", "gaelic", "lacrosse", "mlb", "rugby", "soccer"],
      court: ["badminton", "handball", "nba", "netball", "padel", "pickleball", "racquetball", "roundnet", "sepaktakraw", "squash", "tabletennis", "tennis", "teqball", "volleyball"],
      ice: ["curling", "nhl", "skating"],
      pool: ["artisticswimming", "diving", "swimming", "waterpolo"],
      track: ["athletics"],
      budo: ["dojo", "judo", "karate", "kendo", "kyudo", "sumo"],
      ring: ["boxing", "mma", "prowrestling", "wrestling"],
    });
  });
});

describe("the sports of a kind", () => {
  const names = (lang, kind) => orderedChips(SPORTS, sayIn(lang), lang).filter((chip) => chip.kind === kind).map((chip) => sayIn(lang)(chip.word));

  it("come kind by kind in the row's order", () => {
    for (const lang of ["en", "ja"] as const) {
      const kinds = orderedChips(SPORTS, sayIn(lang), lang).map((chip) => chip.kind);
      expect(kinds).toEqual([...kinds].sort((a, b) => SURFACE_KINDS.indexOf(a) - SURFACE_KINDS.indexOf(b)));
    }
  });

  it("are A to Z by the English name", () => {
    const collator = new Intl.Collator("en", { sensitivity: "base" });
    for (const kind of SURFACE_KINDS) {
      const shown = names("en", kind);
      expect(shown).toEqual([...shown].sort(collator.compare));
    }
    expect(names("en", "ice")).toEqual(["Curling", "Ice hockey", "Ice skating"]);
    expect(names("en", "field")).toEqual(["Australian football", "Baseball", "Cricket", "Field hockey", "Gaelic games", "Gridiron football", "Lacrosse", "Rugby", "Soccer"]);
  });

  it("are in gojūon order by reading in Japanese, a name in kanji by the reading the table gives it", () => {
    const say = sayIn("ja");
    for (const chip of sportChips(SPORTS)) {
      const name = say(chip.word).replace(/[・ー]/g, "");
      if (!KANA.test(say(chip.word)) || name === "") expect(READING_JA[chip.id], `${chip.id} (${say(chip.word)}) needs a reading`).toMatch(KANA);
    }
    for (const reading of Object.values(READING_JA)) expect(reading).toMatch(KANA);
    const collator = new Intl.Collator("ja");
    for (const kind of SURFACE_KINDS) {
      const chips = orderedChips(SPORTS, say, "ja").filter((chip) => chip.kind === kind);
      const readings = chips.map((chip) => READING_JA[chip.id] ?? say(chip.word));
      expect(readings).toEqual([...readings].sort(collator.compare));
    }
    expect(names("ja", "budo")).toEqual(["空手", "弓道", "剣道", "柔道", "相撲", "道場"]);
    expect(names("ja", "field")).toEqual(["アメリカンフットボール", "オーストラリアンフットボール", "クリケット", "ゲーリック・ゲームズ", "サッカー", "フィールドホッケー", "野球", "ラグビー", "ラクロス"]);
    const court = names("ja", "court");
    expect(court.slice(court.indexOf("セパタクロー"), court.indexOf("セパタクロー") + 4)).toEqual(["セパタクロー", "卓球", "テックボール", "テニス"]);
  });
});

describe("a sport of several surfaces", () => {
  it("is one chip, with its surfaces in the package's order under it", () => {
    const football = sportChips(SPORTS).find((chip) => chip.id === "football");
    expect(football).toMatchObject({ kind: "field", surfaces: ["nfl", "cfl", "ifaf"], word: "surfaceSport_football" });
    expect(sportChips(SPORTS).filter((chip) => ["nfl", "cfl", "ifaf"].includes(chip.id))).toEqual([]);
    for (const sport of ["nfl", "cfl", "ifaf"]) expect(groupOf(sport)).toBe("football");
    expect(groupOf("nhl")).toBeNull();
    // Every surface of a group is a surface of the package.
    for (const surfaces of Object.values(SURFACE_GROUPS)) for (const one of surfaces) expect(SPORTS).toContain(one);
  });

  it("chooses its first surface when it is pressed, and keeps the one on show when that is one of its own", () => {
    expect(surfaceOf({ chip: "football", variant: "nhl" })).toBe("nfl");
    expect(surfaceOf({ chip: "football", variant: "ifaf" })).toBe("ifaf");
    expect(surfaceOf({ chip: "tennis", variant: "cfl" })).toBe("tennis");
  });
});

describe("the address", () => {
  it("gives a choice for every surface key, and the choice gives the key back", () => {
    for (const sport of SPORTS) {
      const choice = choiceOf(sport);
      expect(choice.kind).toBe(kindOf(sport));
      expect(surfaceOf(choice)).toBe(sport);
    }
  });

  it("round trips every surface key through the page's state and the address it writes", async () => {
    const model = await import("../demo/model.js");
    for (const sport of SPORTS) {
      const state = model.makeState(new URLSearchParams(`sport=${sport}`), null);
      model.loadGame(state, state.sport, "en");
      const pairs = new URLSearchParams(model.urlPairs(state, "en").filter(([, value]) => value !== null));
      expect(pairs.get("sport")).toBe(sport);
      const again = model.makeState(pairs, null);
      expect(again.sport).toBe(sport);
      expect(surfaceOf(choiceOf(again.sport))).toBe(sport);
    }
  });
});

describe("the options the playground draws from an address", () => {
  it("keeps the arena of an NHL rink or NBA court in the drawing and in the copied address", async () => {
    const model = await import("../demo/model.js");
    for (const sport of ["nhl", "nba", "soccer"]) {
      const address = new URLSearchParams({ sport, arena: "td-garden", size: "surface" });
      const state = model.makeState(address);
      model.loadGame(state, sport, "en");
      expect(model.optionsFor(state, "en").arena).toBe(sport === "soccer" ? undefined : "td-garden");
      expect(model.urlPairs(state, "en")).toContainEqual(["arena", sport === "soccer" ? null : "td-garden"]);
    }
  });

  it("keeps edited team names, a blank field and valid colours in a copied address", async () => {
    const model = await import("../demo/model.js");
    const address = new URLSearchParams({
      sport: "soccer", aname: "アウェイ", hname: "", acolor: "#777777", hcolor: "not a colour",
      ascore: "0", hscore: "1", apens: "3", hpens: "4", status: "final-pens", exact: "1", stripes: "0",
    });
    const state = model.makeState(address);
    model.loadGame(state, "soccer", "ja");
    model.applyParams(state, address);
    const options = model.optionsFor(state, "ja");
    expect(options).toMatchObject({
      away: { name: "アウェイ", color: "#777777", score: 0, penalties: 3 },
      home: { name: "", score: 1, penalties: 4 },
      status: "final-pens", exactLines: true, stripes: false,
    });
    expect(options.home.color).not.toBe("not a colour");
    expect(model.urlPairs(state, "ja")).toContainEqual(["hname", ""]);
  });

  it("keeps valid placed points in a flat game and out of the 3D view", async () => {
    const model = await import("../demo/model.js");
    const address = new URLSearchParams({ sport: "nhl", drop: "1", shots: "8,12~not-a-point~-3.5,4.25" });
    const state = model.makeState(address);
    model.loadGame(state, "nhl", "en");
    expect(model.optionsFor(state, "en")).toMatchObject({
      pointer: true,
      layers: [{ kind: "points", data: [{ x: 8, y: 12, title: "8, 12" }, { x: -3.5, y: 4.25, title: "-3.5, 4.25" }] }],
    });
    expect(model.optionsFor(state, "en", true).pointer).toBeUndefined();
    expect(model.urlPairs(state, "en")).toContainEqual(["shots", "8,12~-3.5,4.25"]);
    expect(model.optionsFor({ ...state, view: "3d" }, "en").layers).toBeUndefined();
  });

  it("draws the chosen court, formation and league without losing team edits", async () => {
    const model = await import("../demo/model.js");
    const address = new URLSearchParams({ sport: "nba", court: "twoTone", baseline: "1", hardwood: "1", lineup: "jersey", aname: "Visitors", league: "wnba" });
    const state = model.makeState(address);
    model.loadGame(state, "nba", "en");
    model.applyParams(state, address);
    const options = model.optionsFor(state, "en");
    expect(options).toMatchObject({
      league: "wnba", court: { hardwood: true, baselineText: ["VISITORS", state.home.name.toUpperCase()] },
      away: { name: "Visitors" },
    });
    expect(options.layers).toHaveLength(2);
    expect(options.layers).toEqual([
      expect.objectContaining({ kind: "lineup", shape: "jersey", side: "home" }),
      expect.objectContaining({ kind: "lineup", shape: "jersey", side: "away" }),
    ]);
  });

  it("forwards a short swimming course and the race without team decorations", async () => {
    const model = await import("../demo/model.js");
    const address = new URLSearchParams({ sport: "swimming", poollook: "water", pooldeck: "tiled", poolcourse: "short", poollanes: "6", poolrace: "pace", poolsection: "1" });
    const state = model.makeState(address);
    model.loadGame(state, "swimming", "en");
    const options = model.optionsFor(state, "en");
    expect(options).toMatchObject({ pool: { look: "water", deck: "tiled", course: "short", lanes: 6, section: true } });
    expect(options.pool.race.swimmers.length).toBeGreaterThan(0);
    expect(options.pool.race.swimmers.every(({ lane }) => lane <= 6)).toBe(true);
    expect(model.usesFlags(state)).toBe(true);
    expect(options.away).toBeUndefined();
    expect(options.home).toBeUndefined();
  });
});

describe("the markup", () => {
  const say = sayIn("en");
  const count = (html, pattern) => (html.match(pattern) ?? []).length;

  it("has the address's kind and sport checked, the other kinds' sports hidden, and the group's row only for the group", () => {
    const html = pickerHtml(SPORTS, "cfl", say);
    expect(count(html, /role="radio"/g)).toBe(SURFACE_KINDS.length + sportChips(SPORTS).length + 3);
    expect(html).toMatch(/data-kind="field" aria-checked="true" tabindex="0"/);
    expect(html).toMatch(/data-chip="football" data-surfaces="nfl cfl ifaf" aria-checked="true"/);
    expect(html).toMatch(/data-group="football" data-value="cfl" aria-checked="true"/);
    expect(count(html, /aria-checked="true"/g)).toBe(3);
    expect(count(html, /data-kind="court"[^>]*hidden/g)).toBe(14);
    expect(pickerHtml(SPORTS, "nhl", say)).toMatch(/id="surface-variants"[^>]*hidden/);
  });

  it("marks only the surfaces the games' index names", () => {
    const marked = (html) => [...html.matchAll(/data-chip="([a-z]+)"[^>]*>(?:(?!<\/button>).)*?class="sk-game"[^>]*?(hidden)?>/g)].filter((m) => m[2] === undefined).map((m) => m[1]);
    expect(marked(pickerHtml(SPORTS, "nhl", say, ["nhl"]))).toEqual(["nhl"]);
    expect(marked(pickerHtml(SPORTS, "nhl", say, ["nhl", "cfl"])).sort()).toEqual(["football", "nhl"]);
    expect(marked(pickerHtml(SPORTS, "nhl", say, []))).toEqual([]);
  });
});
