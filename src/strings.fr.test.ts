import { describe, expect, it } from "vitest";
import { BOWLING_WORDS } from "./bowling.words.ts";
import { CIRCUIT_WORDS } from "./circuits.words.ts";
import { RACE_WORDS } from "./circuits.race.words.ts";
import { drawKyogijo, describe as describeOf } from "./draw.ts";
import { FLYTHROUGH_WORDS } from "./flythrough.words.ts";
import { JUDGING_WORDS } from "./judging.words.ts";
import { MULTI_WORDS } from "./multi.words.ts";
import { SOUND_WORDS } from "./sound.words.ts";
import { situationText } from "./situation.ts";
import { KYOGIJO_STRINGS } from "./strings.ts";

const flat = (words: unknown, prefix = ""): [string, string][] =>
  Object.entries(words as Record<string, unknown>).flatMap(([key, value]) =>
    typeof value === "string" ? [[`${prefix}${key}`, value] as [string, string]] : Array.isArray(value) ? value.map((text, i): [string, string] => [`${prefix}${key}.${i}`, String(text)]) : flat(value, `${prefix}${key}.`),
  );
const slots = (text: string): string[] => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

const TABLES = {
  "a ten-pin lane's words": [BOWLING_WORDS.en, BOWLING_WORDS.fr],
  "the drawing's words": [KYOGIJO_STRINGS.en, KYOGIJO_STRINGS.fr],
  "a circuit's words": [CIRCUIT_WORDS.en, CIRCUIT_WORDS.fr],
  "a race's words": [RACE_WORDS.en, RACE_WORDS.fr],
  "the fly-through's words": [FLYTHROUGH_WORDS.en, FLYTHROUGH_WORDS.fr],
  "a judging assignment's words": [JUDGING_WORDS.en, JUDGING_WORDS.fr],
  "a tournament layout's words": [MULTI_WORDS.en, MULTI_WORDS.fr],
  "the sound's words": [SOUND_WORDS.en, SOUND_WORDS.fr],
} as const;

describe("the French words", () => {
  for (const [name, [en, fr]] of Object.entries(TABLES)) {
    it(`${name} have the keys of the English and the same placeholders in each`, () => {
      const english = flat(en);
      const french = Object.fromEntries(flat(fr));
      expect(Object.keys(french).sort()).toEqual(english.map(([key]) => key).sort());
      for (const [key, text] of english) {
        expect(slots(french[key]), key).toEqual(slots(text));
        if (!/(^|\.)(gap|sep|joiner|and|last)$/.test(key)) expect(french[key], key).toMatch(/\S/);
        expect(french[key], key).not.toMatch(/[぀-ヿ一-鿿]/u);
      }
    });

    it(`${name} put a no-break space before a colon and no space before a semicolon`, () => {
      for (const [key, text] of flat(fr)) {
        expect(text, key).not.toMatch(/[^ \s0-9]: |[^ ]:$| :\S/);
        expect(text, key).not.toMatch(/ ;| ;| [?!]| [?!]/);
      }
    });
  }

  it("say what a drawing is, in French, and keep every figure", () => {
    const { title, description } = describeOf({ sport: "nhl", language: "fr", away: { name: "Canada", score: 3 }, home: { name: "Suède", score: 2 }, status: "final-ot" });
    expect(title).toBe("Canada 3, Suède 2, Final/Prol.");
    expect(description).toContain("Surface dessinée : une patinoire de hockey sur glace de 200 sur 85 pieds");
    expect(description).toContain("Canada l'emporte.");
    expect(describeOf({ sport: "soccer", language: "fr" }).title).toBe("Terrain de soccer");
    expect(describeOf({ sport: "soccer", language: "fr" }).description).toContain("105 sur 68 mètres");
  });

  it("are the words of the drawing's language, and the SVG says it is French", () => {
    const svg = drawKyogijo({ sport: "curling", language: "fr" });
    expect(svg).toContain("<title");
    expect(svg).toContain("Allée de curling");
    expect(drawKyogijo({ sport: "curling", language: "fr", away: { name: "Canada", score: 6 }, home: { name: "Suisse", score: 4 }, status: "live" })).toContain("<title id=\"ky-");
  });

  it("write an inning as a French ordinal and a down as one of the tag's", () => {
    expect(situationText({ sport: "mlb", language: "fr", situation: { inning: 1, half: "top", outs: 1, balls: 3, strikes: 2 } })).toBe("Haut 1 · 1 ret. · 3-2");
    expect(describeOf({ sport: "mlb", language: "fr", situation: { inning: 1, half: "top" } }).description).toContain("Haut de la 1re manche.");
    expect(describeOf({ sport: "mlb", language: "fr", situation: { inning: 7, half: "bottom" } }).description).toContain("Bas de la 7e manche.");
    expect(situationText({ sport: "nfl", language: "fr", situation: { down: 3, toGo: 7, ballOn: 88 } })).toBe("3e et 7 · ADV 12");
  });
});
