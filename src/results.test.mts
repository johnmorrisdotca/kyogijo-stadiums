import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { readMeeting } from "../demo/meeting.js";
import { athleticsPlan } from "./athletics/plan.ts";
import { FeedError, loadResults, readResults, readResultsText } from "./feeds-entry.ts";
import { resolveBoard } from "./overlay.ts";
import { createReplay, drawFrame, interpolate, resultsAt, resultsBoard, resultsReplay, resultTime } from "./replay-entry.ts";
import { cuesOfChange } from "./sound.mix.ts";

const file = (name) => readFileSync(`examples/races/${name}.json`, "utf8");
const track = readResultsText(file("track-100m"));
const pool = readResultsText(file("pool-200m"));
const at = (race, lane, seconds) => interpolate(race.timeline, race.signal + seconds).find((mark) => mark.number === lane);

describe("the demo's meetings", () => {
  it("plays every round for over ten minutes of racing, even without the boards and the lead-in", () => {
    for (const { name, heats, final } of [
      { name: "track-100m", heats: 48, final: track },
      { name: "pool-200m", heats: 3, final: pool },
    ]) {
      const races = readMeeting(file(`${name}-meeting`), readResults);
      expect(races.map((race) => race.round)).toEqual([...Array.from({ length: heats }, () => "laneHeat"), "laneSemi", "laneSemi", "laneFinal"]);
      expect(races[heats]).toMatchObject({ number: 1 });
      expect(races[heats + 1]).toMatchObject({ number: 2 });
      expect(races.at(-1).feed).toEqual(final);
      const seconds = races.map(({ feed }) => Math.max(...feed.lanes.map((row) => row.time))).reduce((sum, longest) => sum + longest, 0);
      expect(seconds).toBeGreaterThan(600);
      const qualifiers = (fields, count) => fields.flatMap(({ feed }) => feed.lanes)
        .sort((a, b) => a.time - b.time).slice(0, count).map((row) => row.athlete).sort();
      const semis = races.slice(heats, -1);
      const athletes = semis.flatMap(({ feed }) => feed.lanes.map((row) => row.athlete));
      expect(qualifiers(races.slice(0, heats), athletes.length)).toEqual(athletes.sort());
      expect(qualifiers(semis, final.lanes.length)).toEqual(final.lanes.map((row) => row.athlete).sort());
    }
  });

  it("accepts one race and checks the whole meeting, including the last lane of the final", () => {
    expect(readMeeting(file("track-100m"), readResults)).toEqual([{ feed: track }]);
    const meeting = JSON.parse(file("track-100m-meeting"));
    const final = [...meeting.final.slice(0, -1), { ...meeting.final.at(-1), time: 0 }];
    for (const bad of [{ version: 2 }, { heats: [] }, { semifinals: null }, { final }]) {
      expect(() => readMeeting(JSON.stringify({ ...meeting, ...bad }), readResults)).toThrow();
    }
  });
});

describe("a file of results", () => {
  it("reads the same race from a file, an object or an address the reader gives", async () => {
    const text = file("pool-200m");
    expect(readResults(JSON.parse(text))).toEqual(pool);
    const fetch = async (url, init) => {
      expect(url).toBe("https://example.org/pool.json");
      expect(init).toMatchObject({ credentials: "omit", referrerPolicy: "no-referrer" });
      return new Response(text);
    };
    expect(await loadResults("pool.json", { base: "https://example.org/", fetch })).toEqual(pool);
    await expect(loadResults("file:///pool.json", { fetch })).rejects.toMatchObject({ kind: "address" });
    await expect(loadResults("https://example.org/pool.json", { fetch, most: 10 })).rejects.toMatchObject({ kind: "too-large" });
    expect(() => readResultsText("{")).toThrow(FeedError);
  });

  it("checks the whole field before playing", () => {
    for (const bad of [null, [], {}, { ...track, kind: "game" }, { ...track, version: 2 }, { ...track, sport: "rowing" }, { ...track, distance: 800 }, { ...pool, distance: 25 }, { ...pool, distance: 1550 }, { ...track, lanes: [] }, { ...track, lanes: null }, { ...track, lanes: Array(9).fill(track.lanes[0]) }]) {
      expect(() => readResults(bad)).toThrow(FeedError);
    }
    const row = track.lanes[0];
    const split = { distance: 50, time: 5 };
    for (const bad of [null, { lane: 0 }, { lane: 9 }, { lane: 1.5 }, { athlete: " " }, { nation: 3 }, { time: 0 }, { time: Infinity }, { time: 301 }, { reaction: -1 }, { reaction: row.time }, { splits: {} }, { splits: [null] }, { splits: [split, split] }, { splits: [{ ...split, time: row.reaction }] }, { splits: [{ ...split, time: row.time }] }, { splits: [{ ...split, distance: 100 }] }, { splits: [{ ...split, distance: 25 }, split] }]) {
      const lanes = [bad === null ? null : { ...row, ...bad }];
      expect(() => readResults({ ...track, lanes })).toThrow(FeedError);
    }
    expect(() => readResults({ ...track, lanes: [row, row] })).toThrow(/different lane/);
    expect(() => readResults({ ...pool, lanes: [{ ...row, splits: [{ ...split, distance: 25 }] }] })).toThrow(FeedError);
  });

  it("rejects times finer than a thousandth in numbers and text", () => {
    const row = track.lanes[0];
    for (const bad of [{ time: 10.2101 }, { time: "10.2102" }, { reaction: 0.1421 }, { splits: [{ distance: 50, time: 5.7101 }] }]) {
      expect(() => readResults({ ...track, lanes: [{ ...row, ...bad }] })).toThrow(FeedError);
    }
  });

  it("takes a clock time and keeps the thousandth that separates two swimmers", () => {
    const feed = readResults({ ...pool, lanes: [{ lane: 0, athlete: "A", time: "1:52.001" }, { lane: 9, athlete: "B", time: "112,002" }] });
    const race = resultsReplay(feed);
    expect(race.options.pool?.lanes).toBe(10);
    expect(resultsAt(race, race.finish).rows.map((row) => row.place)).toEqual([1, 2]);
    expect(resultTime(feed.lanes[0].time)).toBe("1:52.001");
    expect(resultsBoard(race).svg).toContain("1:52.002");
    expect(race.timeline.events.filter((event) => event.kind === "finish").map((event) => event.label)).toEqual(["A, finish 1:52.001", "B, finish 1:52.002"]);
  });

  it("announces the recorded thousandth on the track", () => {
    const race = resultsReplay({ ...track, lanes: [{ ...track.lanes[0], time: 10.211 }] });
    expect(race.timeline.events.find((event) => event.kind === "finish")?.label).toBe("Rin Noma finishes in 10.211");
  });
});

describe("the race clock and the board", () => {
  it("shows a reaction, a split and a finish only from the time each happened", () => {
    const race = resultsReplay(track);
    const row = (t) => resultsAt(race, t).rows.find((r) => r.lane === 5);
    expect(resultsAt(race, 0).clock).toBe(0);
    expect(row(1.15).reaction).toBeUndefined();
    expect(row(1.151).reaction).toBe(0.151);
    expect(row(6.7).splits).toEqual([]);
    expect(row(6.71).splits).toEqual([{ distance: 50, time: 5.71 }]);
    expect(row(11.28).time).toBeUndefined();
    expect(row(11.29)).toMatchObject({ time: 10.29, place: 2 });
    expect(resultsAt(race, 11.29).finished).toBe(false);
    expect(resultsAt(race, 14)).toMatchObject({ clock: 10.36, finished: true });
    expect(resultsAt(race, race.finish).rows.map((r) => [r.place, r.lane])).toEqual([[1, 4], [2, 5], [3, 3], [3, 6]]);
    expect(row(0).place).toBeUndefined();
    expect(race.model).toBe("modelled between the known times");
    expect(resultsReplay(track, "ja").model).toContain("推定");
  });

  it("escapes a name on the finish board and gives the drawing a board it can read", () => {
    const athlete = "<b>Sam & Lee</b>";
    const race = resultsReplay({ ...track, lanes: [{ ...track.lanes[0], athlete }] });
    const board = resultsBoard(race);
    expect(board.svg).toContain("&lt;b&gt;Sam &amp; Lee&lt;/b&gt;");
    expect(board.svg).not.toContain("<b>");
    expect(resolveBoard(board)?.width).toBe(800);
    expect(drawFrame({ ...race.options, board }, race.timeline, race.finish, race.look)).toContain("data:image/svg+xml");
  });

  it("sounds the gun or the pool signal and the finish on play, not on a seek", () => {
    for (const feed of [track, pool]) {
      const race = resultsReplay(feed);
      const control = createReplay(race.timeline);
      const voices = [];
      control.subscribe((change) => voices.push(...cuesOfChange(change, 0, feed.sport).map((cue) => cue.voice)));
      control.play();
      control.advance(race.signal);
      expect(voices).toEqual([feed === track ? "gun" : "beep"]);
      control.advance(feed.lanes[0].time + 1);
      expect(voices).toContain("swell");
      const count = voices.length;
      control.seek(0);
      control.seek(race.finish);
      expect(voices).toHaveLength(count);
    }
  });
});

describe("the marks", () => {
  it("holds the blocks, speeds up, slows down and reaches the line at the recorded time", () => {
    const race = resultsReplay(track);
    const x = (t) => at(race, 4, t).x;
    expect(x(0.168)).toBe(x(0));
    expect(x(1) - x(0)).toBeLessThan(x(5) - x(4));
    expect(x(10) - x(9)).toBeLessThan(x(5) - x(4));
    expect(x(10.21) - x(0)).toBeCloseTo(100, 3);
    expect(at(race, 5, 5.71).x - at(race, 5, 0).x).toBeCloseTo(50, 3);
    expect(x(race.slowFrom - race.signal) - x(0)).toBeCloseTo(80, 2);
    expect(x(12)).toBeGreaterThan(x(10.21));
  });

  it("uses the staggered starts and the same finish line for the 200 and the 400", () => {
    for (const distance of [200, 400]) {
      const lanes = [1, 8].map((lane) => ({ lane, athlete: String(lane), time: distance / 10 }));
      const race = resultsReplay({ ...track, distance, lanes });
      const plan = athleticsPlan(race.options);
      const marks = plan.races.find((r) => r.race.distance === distance);
      for (const row of lanes) {
        const start = marks.starts.find((s) => s.lane === row.lane);
        expect(at(race, row.lane, 0).x).toBeCloseTo(start.x, 2);
        expect(at(race, row.lane, 0).y).toBeCloseTo(start.y, 2);
        expect(at(race, row.lane, row.time).x).toBeCloseTo(plan.oval.straight / 2, 1);
      }
      expect(resultsAt(race, race.finish).rows.map((r) => r.place)).toEqual([1, 1]);
      expect(resultsAt(race, race.finish).rows[0].reaction).toBeUndefined();
    }
  });

  it("touches every wall exactly, even between frames or with a missing split", () => {
    const race = resultsReplay(pool);
    expect(race.slowFrom).toBeUndefined();
    expect([0.68, 26.51, 54.78, 83.39, 111.88].map((t) => at(race, 3, t).x)).toEqual([-25, 25, -25, 25, -25]);
    expect(at(race, 3, (26.51 + 54.78) / 2).x).toBeCloseTo(0, 2);
    const row = { lane: 1, athlete: "A", time: 111, reaction: 1, splits: [{ distance: 100, time: 53.25 }] };
    const partial = resultsReplay({ ...pool, lanes: [row] });
    expect(at(partial, 1, 27.125).x).toBe(25);
    expect(at(partial, 1, 82.125).x).toBe(25);
    expect(resultsAt(partial, partial.finish).rows[0].splits).toEqual(row.splits);
  });
});
