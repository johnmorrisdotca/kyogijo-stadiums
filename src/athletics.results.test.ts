import { describe, expect, it } from "vitest";
import { SPRINT_CURVE, distanceRun, raceReplay } from "./charts.athletics.ts";
import { ResultsFeedError, boardTable, loadResultsFeed, readResultsFeed, resultsFeedFromText, roundsReplay, type ResultsFeed } from "./athletics.results.ts";
import { cuesOf } from "./sound.mix.ts";

const feed = (): ResultsFeed => ({
  kind: "kyogijo-results",
  version: 1,
  sport: "athletics",
  event: "100m",
  title: "Made-up Games",
  credit: "Made up for the tests",
  rounds: [
    {
      name: "Heat 1",
      athletes: [
        { lane: 3, name: "Made-up A", country: "AAA", reaction: 0.151, time: 10.12, splits: [{ distance: 50, time: 6.1 }] },
        { lane: 4, name: "Made-up B", country: "BBB", reaction: 0.172, time: 10.3 },
        { lane: 5, name: "Made-up C", country: "CCC", status: "dns" },
        { lane: 6, name: "Made-up D", country: "DDD", reaction: 0.2, time: 10.3 },
      ],
    },
    { name: "Final", athletes: [{ lane: 4, name: "Made-up E", reaction: 0.14, time: 9.81 }, { lane: 5, name: "Made-up F", reaction: 0.16, time: 9.9 }] },
  ],
});

describe("the sprint's shape", () => {
  const runner = { lane: 1, name: "a", time: 9.8, reaction: 0.15 };
  it("meets the reaction, the finish and every split exactly, and never runs backwards", () => {
    const withSplit = { ...runner, splits: [{ distance: 60, time: 6.4 }] };
    expect(distanceRun(withSplit, 100, 0.15)).toBe(0);
    expect(distanceRun(withSplit, 100, 6.4)).toBeCloseTo(60, 9);
    expect(distanceRun(withSplit, 100, 9.8)).toBeCloseTo(100, 9);
    let before = 0;
    for (let t = 0; t <= 9.8; t += 0.05) {
      const d = distanceRun(withSplit, 100, t);
      expect(d).toBeGreaterThanOrEqual(before);
      before = d;
    }
  });
  it("is quick out of the blocks, tops out in the middle and slows a little at the line, as a sprinter does", () => {
    const speed = (t: number): number => (distanceRun(runner, 100, t + 0.05) - distanceRun(runner, 100, t - 0.05)) / 0.1;
    const speeds = Array.from({ length: 96 }, (_, i) => speed(0.2 + i * 0.1));
    const top = Math.max(...speeds);
    const at = 0.2 + speeds.indexOf(top) * 0.1;
    expect(top).toBeGreaterThan(11.5);
    expect(top).toBeLessThan(12.8);
    expect(at).toBeGreaterThan(5);
    expect(at).toBeLessThan(8);
    expect(speed(0.8)).toBeLessThan(top * 0.8);
    expect(speed(9.7)).toBeLessThan(top);
    expect(speed(9.7)).toBeGreaterThan(top * 0.94);
    expect(SPRINT_CURVE.rise).toBeLessThan(SPRINT_CURVE.slow);
  });
  it("leaves a race of more than 200 m in straight lines between the known times", () => {
    expect(distanceRun({ lane: 1, name: "a", time: 40, reaction: 0 }, 400, 20)).toBeCloseTo(200, 9);
  });
  it("says it is modelled", () => {
    expect(raceReplay([{ lane: 1, name: "a", time: 10 }], { race: "100m" }).note).toBe("Modelled between the known times.");
    expect(raceReplay([{ lane: 1, name: "a", time: 10 }], { race: "100m", language: "ja" }).note).toContain("計算");
  });
});

describe("reading a results feed", () => {
  it("reads the format and keeps only what it names", () => {
    const read = readResultsFeed({ ...feed(), extra: 1 });
    expect(read.ok).toBe(true);
    if (read.ok) {
      expect(Object.keys(read.feed).sort()).toEqual(["credit", "event", "kind", "rounds", "sport", "title", "version"]);
      expect(read.feed.rounds[0].athletes[2].time).toBeUndefined();
    }
  });
  it("refuses what is not one, in words", () => {
    for (const bad of [null, [], "x", { kind: "other" }, { ...feed(), version: 2 }, { ...feed(), event: "4x100m" }, { ...feed(), event: "nope" }, { ...feed(), rounds: [] }, { ...feed(), rounds: [{ name: "x", athletes: [{ lane: 1, name: "a" }] }] }]) {
      const read = readResultsFeed(bad);
      expect(read.ok).toBe(false);
      if (!read.ok) expect(read.error.length).toBeGreaterThan(10);
    }
    expect(resultsFeedFromText("not json")).toEqual({ ok: false, error: "This is not JSON." });
    expect(resultsFeedFromText("x".repeat(5_000_001)).ok).toBe(false);
    expect(resultsFeedFromText(JSON.stringify(feed())).ok).toBe(true);
  });
  it("skips a runner with no lane or name or in a lane twice, drops times that are not numbers and keeps text as text", () => {
    const read = readResultsFeed({
      ...feed(),
      rounds: [{ name: "<img src=x onerror=alert(1)>", athletes: [{ lane: 1, name: "ok", time: 10 }, { lane: 1, name: "twice", time: 11 }, { lane: 0, name: "no", time: 11 }, { lane: 2, time: 11 }, { lane: 3, name: "n", time: "fast", reaction: -1, splits: [{ distance: 500, time: 1 }, { distance: 50, time: 5 }] }] }],
    });
    expect(read.ok).toBe(true);
    if (read.ok) {
      const [round] = read.feed.rounds;
      expect(round.athletes.map((a) => a.name)).toEqual(["ok", "n"]);
      expect(round.athletes[1].time).toBeUndefined();
      expect(round.athletes[1].reaction).toBeUndefined();
      expect(round.athletes[1].splits).toEqual([{ distance: 50, time: 5 }]);
      expect(boardTable({ round: 0, name: round.name, phase: "waiting", clock: 0, rows: [] })).not.toContain("<img");
    }
  });
});

describe("loading a results feed from an address", () => {
  const answer = (status: number, body: string) => async () => new Response(body, { status });
  it("reads the answer, sending nothing of the page's", async () => {
    let init: RequestInit | undefined;
    const got = await loadResultsFeed("https://feeds.example.test/100m.json", { fetch: async (_u, i) => ((init = i), new Response(JSON.stringify(feed()))) });
    expect(got.rounds).toHaveLength(2);
    expect(init).toMatchObject({ credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" });
  });
  it("says what went wrong", async () => {
    const kind = async (promise: Promise<unknown>): Promise<string> => promise.then(() => "none", (e: ResultsFeedError) => e.kind);
    expect(await kind(loadResultsFeed("javascript:alert(1)"))).toBe("address");
    expect(await kind(loadResultsFeed("https://a.example.test/x", { fetch: async () => Promise.reject(new TypeError("x")) }))).toBe("blocked");
    expect(await kind(loadResultsFeed("https://a.example.test/x", { fetch: answer(403, "") }))).toBe("refused");
    expect(await kind(loadResultsFeed("https://a.example.test/x", { fetch: answer(429, "") }))).toBe("busy");
    expect(await kind(loadResultsFeed("https://a.example.test/x", { fetch: answer(500, "") }))).toBe("http");
    expect(await kind(loadResultsFeed("https://a.example.test/x", { fetch: answer(200, "<html>") }))).toBe("json");
    expect(await kind(loadResultsFeed("https://a.example.test/x", { fetch: answer(200, "{}") }))).toBe("format");
  });
});

describe("the rounds played back to back", () => {
  const play = roundsReplay(feed());
  it("puts every round on one timeline, one after another, with the gun and a period for each", () => {
    expect(play.rounds).toHaveLength(2);
    expect(play.rounds[1].start).toBeGreaterThan(play.rounds[0].end + 3);
    expect(play.timeline.events.filter((e) => e.kind === "gun")).toHaveLength(2);
    expect(play.timeline.periods.map((p) => [p.number, p.start])).toEqual([[1, 2], [2, play.rounds[1].gun]]);
    expect(play.timeline.clock).toBe("up");
    const times = play.timeline.frames.map((f) => f.t);
    expect(times).toEqual([...times].sort((a, b) => a - b));
    expect(new Set(times).size).toBe(times.length);
    expect(play.summary).toBe("2 races of the 100 m, one after another.");
    expect(play.credit).toBe("Made up for the tests");
  });
  it("keeps the rounds' runners apart and leaves out a runner who did not start", () => {
    const ids = (t: number): string[] => play.timeline.frames.reduce((best, f) => (Math.abs(f.t - t) < Math.abs(best.t - t) ? f : best)).objects.map((o) => o.id);
    expect(ids(1)).toEqual(["r1-lane-3", "r1-lane-4", "r1-lane-6"]);
    expect(ids(play.rounds[1].gun + 1)).toEqual(["r2-lane-4", "r2-lane-5"]);
  });
  it("has every runner at the line at the finish time and at the start line before the gun", () => {
    const [round] = play.rounds;
    const at = (t: number) => play.timeline.frames.find((f) => Math.abs(f.t - t) < 1e-6)!;
    const start = at(0.5).objects.find((o) => o.id === "r1-lane-3")!;
    const line = at(round.gun + 10.1).objects.find((o) => o.id === "r1-lane-3")!;
    expect(line.x - start.x).toBeGreaterThan(95);
    expect(line.x - start.x).toBeLessThan(105);
  });
  it("gives the board: the lanes before the gun, the order on the track on the way, the places and times at the end", () => {
    const [round] = play.rounds;
    expect(play.boardAt(0).phase).toBe("waiting");
    expect(play.boardAt(0).rows.map((r) => r.lane)).toEqual([3, 4, 5, 6]);
    expect(play.boardAt(0).rows[0].reaction).toBe("0.151");
    const running = play.boardAt(round.gun + 5);
    expect(running.phase).toBe("running");
    expect(running.clock).toBeCloseTo(5, 9);
    expect(running.rows.map((r) => r.run)).toEqual([...running.rows.map((r) => r.run)].sort((a, b) => b - a));
    const a = running.rows.find((r) => r.lane === 3)!;
    expect(a.splits).toEqual([]);
    expect(a.time).toBeUndefined();
    expect(play.boardAt(round.gun + 6.2).rows.find((r) => r.lane === 3)!.splits).toEqual([{ distance: 50, time: "6.10" }]);
    const done = play.boardAt(round.end + 1);
    expect(done.phase).toBe("finished");
    expect(done.clock).toBeCloseTo(10.3, 9);
    expect(done.rows.map((r) => [r.lane, r.place, r.time])).toEqual([[3, 1, "10.12"], [4, 2, "10.30"], [6, 2, "10.30"], [5, undefined, undefined]]);
    expect(done.rows[3].status).toBe("dns");
    expect(play.boardAt(play.rounds[1].start + 0.5).name).toBe("Final");
    expect(play.boardAt(round.end + 1).name).toBe("Heat 1");
  });
  it("slows the last 20 m and only those", () => {
    const [round] = play.rounds;
    expect(round.slow).toBeDefined();
    const { from, to } = round.slow!;
    expect(to).toBeCloseTo(round.end, 9);
    const leader = distanceRun(round.runners[0], 100, from - round.gun);
    expect(leader).toBeCloseTo(80, 3);
    expect(play.speedAt(from - 0.01)).toBe(1);
    expect(play.speedAt(from + 0.01)).toBe(0.25);
    expect(play.speedAt(to + 0.01)).toBe(1);
    expect(roundsReplay(feed(), { slowMetres: 0 }).speedAt(from + 0.01)).toBe(1);
  });
  it("has events the sound reads: a gun at the start and a finish for each runner", () => {
    expect(cuesOf({ kind: "gun" }, "athletics")).toEqual(["gun"]);
    expect(play.timeline.events.filter((e) => e.kind === "finish")).toHaveLength(5);
    expect(play.timeline.events[1].by).toMatch(/^r1-lane-/);
  });
  it("is a pure function of the feed, and in Japanese when asked", () => {
    expect(JSON.stringify(roundsReplay(feed()).timeline)).toBe(JSON.stringify(play.timeline));
    expect(roundsReplay(feed(), { language: "ja" }).summary).toBe("100mの2レースを続けて再生します。");
    expect(roundsReplay({ ...feed(), rounds: [feed().rounds[1]] }).summary).toBe("2 athletes run the 100 m.");
    expect(boardTable(play.boardAt(play.rounds[0].end + 1), "ja")).toContain("順位");
  });
});
