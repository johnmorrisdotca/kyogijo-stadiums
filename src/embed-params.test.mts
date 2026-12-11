import { describe, expect, it } from "vitest";
import { fromParams, toParams } from "../demo/embed-params.js";

describe("the embed address", () => {
  it("round-trips the pitch, score, team marks and match details", () => {
    const match = {
      sport: "soccer", orientation: "portrait", theme: "dark", size: "compact", language: "ja",
      pitch: "fifa", ground: "maracana", league: "fifa", pitchType: "statsbomb", goals: "line", stripePattern: "checks", cornerFlags: false,
      away: { name: "日本", abbr: "JPN", color: "#a8182e", score: "–", flag: "JP", penalties: 0 },
      home: { name: "Canada", abbr: "CAN", color: "#d52b1e", score: 0, logo: "https://example.com/crest.svg", penalties: 3 },
      status: "final-pens", competition: "Cup & final", date: "12 December", label: "Final", winner: "home", pageant: { style: "carpet" },
    };
    const address = toParams(match);
    expect(address.get("ascore")).toBe("–");
    expect(address.get("hscore")).toBe("0");
    expect(address.get("flags")).toBe("0");
    expect(address.get("lang")).toBe("ja");
    expect(fromParams(new URLSearchParams(address.toString()))).toEqual(match);
  });

  it.each([
    ["curling", { sheet: { show: "folded" } }, [["sheet", "folded"]]],
    ["curling", { sheet: { show: "half", end: "bottom" } }, [["sheet", "bottom"]]],
    ["swimming", { pool: { look: "water", deck: "tiled", course: "short", lanes: 6, section: true } }, [["poollanes", "6"], ["poolsection", "1"]]],
    ["judo", { budo: { look: "green-beige", areas: 4, size: 10.5, hall: "budokan", officials: true, tassels: true } }, [["budosize", "10.5"], ["budohall", "1"]]],
    ["dojo", { dojo: { jo: 50, look: "green-beige", shinzen: true } }, [["dojojo", "50"], ["dojoshinzen", "1"]]],
    ["nhl", { arena: "td-garden", year: 2004 }, [["arena", "td-garden"], ["year", "2004"]]],
  ])("preserves the %s surface options in the public query", (sport, details, fields) => {
    const address = toParams({ sport, ...details });
    for (const [key, value] of fields) expect(address.get(key)).toBe(value);
    expect(fromParams(address)).toEqual({ sport, orientation: "auto", ...details });
  });

  it("keeps defaults implicit, including when there is only one team", () => {
    const address = toParams({ sport: "nhl", size: "full", orientation: "auto", theme: "auto", language: "en" });
    expect(address.toString()).toBe("sport=nhl");
    expect(fromParams(new URLSearchParams("home=Canada&hscore=2"))).toEqual({ sport: "nhl", orientation: "auto" });
  });

  it("ignores malformed numbers, flags and choices in the address", () => {
    const address = new URLSearchParams("sheet=middle&poollanes=-1&poolsection=2&budoareas=42&budosize=ten&dojojo=1000&year=89&pageant=other&away=Japan&aflag=J!&apens=no&home=Canada");
    expect(fromParams(address)).toEqual({ sport: "nhl", orientation: "auto", away: { name: "Japan" }, home: { name: "Canada" } });
  });
});
