// The demo's sample results feed: a file of the repository, not of the package, as the script makes it.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { makeSample } from "../scripts/make-sample-results.mjs";
import { readResultsFeed, roundsReplay } from "./athletics.results.ts";

describe("the sample results feed", () => {
  const text = readFileSync("examples/results/100m-sample.json", "utf8");
  const read = readResultsFeed(JSON.parse(text));

  it("is what the script makes, and a feed the package reads whole", () => {
    expect(JSON.parse(text)).toEqual(makeSample());
    expect(read.ok).toBe(true);
    if (!read.ok) return;
    expect(read.feed.rounds.map((r) => r.name)).toEqual(["Heat 1", "Heat 2", "Heat 3", "Heat 4", "Heat 5", "Semi-final 1", "Semi-final 2", "Semi-final 3", "Final"]);
    expect(read.feed).toEqual(JSON.parse(text));
  });

  it("has a race's rhythm: eight runners a race, reactions of 0.12 to 0.22 s, times from 9.7 to 11.0 s, places that follow the times, and a split at 60 m in the later rounds", () => {
    if (!read.ok) return;
    for (const [i, round] of read.feed.rounds.entries()) {
      expect(round.athletes, round.name).toHaveLength(8);
      for (const a of round.athletes) {
        expect(a.reaction).toBeGreaterThanOrEqual(0.12);
        expect(a.reaction).toBeLessThanOrEqual(0.22);
        expect(a.time).toBeGreaterThan(9.7);
        expect(a.time).toBeLessThan(11);
        expect(a.splits === undefined, `${round.name} ${a.name}`).toBe(i < 5);
        if (a.splits !== undefined) expect(a.splits[0].time / a.time).toBeGreaterThan(0.62);
      }
      const byPlace = [...round.athletes].sort((a, b) => a.place - b.place);
      expect(byPlace.map((a) => a.time)).toEqual([...byPlace.map((a) => a.time)].sort((a, b) => a - b));
    }
    const final = read.feed.rounds[8].athletes;
    expect(Math.min(...final.map((a) => a.time))).toBeLessThan(10);
    expect(new Set(read.feed.rounds.flatMap((r) => r.athletes.map((a) => a.name))).size).toBeGreaterThan(30);
  });

  it("plays every round, one after another, with a slow last 20 m in each", () => {
    if (!read.ok) return;
    const play = roundsReplay(read.feed);
    expect(play.rounds).toHaveLength(9);
    expect(play.duration).toBeGreaterThan(150);
    expect(play.rounds.every((r) => r.slow !== undefined)).toBe(true);
  });
});
