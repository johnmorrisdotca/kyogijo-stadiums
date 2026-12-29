// The NHL adapter on an answer in the raw shape of the public gamecenter/<id>/play-by-play, as a reader's saved file has it: src/feeds.nhl.stub.json, invented from end to end (teams, players, ids, places,
// result). No real answer is read, and nothing is fetched.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { NHL_OVERTIME, NHL_PERIOD } from "./feeds.nhl.ts";
import { readFeedText } from "./feeds.ts";
import { replayBoard, replayGameClock, replayGameTime } from "./replay.board.ts";
import { interpolate } from "./replay.ts";

const text = readFileSync("src/feeds.nhl.stub.json", "utf8");
const raw = JSON.parse(text);
const game = readFeedText(text);

describe("an NHL play-by-play file as it comes", () => {
  it("is told apart by itself and read whole: the sides, the state, the players", () => {
    expect(game.format).toBe("nhl");
    expect(game.sport).toBe("nhl");
    expect(game.ended).toBe(true);
    expect(game.teams).toEqual({ home: { abbr: "LKM", name: "Moths" }, away: { abbr: "HRO", name: "Owls" } });
    expect(Object.keys(game.players)).toHaveLength(raw.rosterSpots.length);
    expect(game.players.p8101).toEqual({ side: "home", number: 11, name: "Ada Quill" });
  });

  it("puts every play with a time on the game's clock, three periods of twenty minutes and a regular-season overtime of five", () => {
    const periods = game.timeline.periods;
    expect(periods.map((p) => [p.number, p.length])).toEqual([[1, NHL_PERIOD], [2, NHL_PERIOD], [3, NHL_PERIOD], [4, NHL_OVERTIME]]);
    expect(periods[0].start).toBe(0);
    for (const [i, p] of periods.entries()) {
      if (i > 0) expect(p.start).toBe(periods[i - 1].end);
      expect(replayGameTime(game.timeline, p.start)).toBe(i * NHL_PERIOD);
      expect(p.end - p.start).toBeGreaterThan(p.length);
    }
    const kinds = (key) => raw.plays.filter((p) => p.typeDescKey === key).length;
    const events = game.timeline.events;
    expect(events.filter((e) => e.kind === "goal")).toHaveLength(kinds("goal"));
    expect(events.filter((e) => e.kind === "shot")).toHaveLength(kinds("shot-on-goal") + kinds("missed-shot") + kinds("blocked-shot"));
    expect(events.filter((e) => e.kind === "whistle")).toHaveLength(kinds("stoppage") + kinds("penalty"));
    // Every place on the ice, in the frame the file is in (feet from centre ice).
    expect(game.timeline.from).toBe("nhl-api");
    for (const f of game.timeline.frames) {
      for (const object of f.objects) {
        expect(Math.abs(object.x)).toBeLessThanOrEqual(100);
        expect(Math.abs(object.y)).toBeLessThanOrEqual(42.5);
      }
    }
  });

  it("scores as the file does: the board at the end is its final score, and at each goal the score the play says", () => {
    const end = game.timeline.periods.at(-1).end;
    expect(replayBoard(game.timeline, end).score).toEqual([raw.homeTeam.score, raw.awayTeam.score]);
    const goals = game.timeline.events.filter((e) => e.kind === "goal");
    for (const [i, play] of raw.plays.filter((p) => p.typeDescKey === "goal").entries()) {
      const [m, s] = play.timeInPeriod.split(":").map(Number);
      const t = goals[i].t;
      expect(replayGameTime(game.timeline, t)).toBeCloseTo((play.periodDescriptor.number - 1) * NHL_PERIOD + m * 60 + s, 9);
      expect(replayBoard(game.timeline, t).score, play.timeInPeriod).toEqual([play.details.homeScore, play.details.awayScore]);
    }
    expect(replayBoard(game.timeline, game.timeline.periods[3].start + 60)).toMatchObject({ period: 4, clock: "4:00" });
  });

  it("holds the clock through each stop, hides the puck and brings it back at the dot", () => {
    const { timeline } = game;
    const stops = timeline.stoppages;
    expect(stops.map((s) => s.reason)).toEqual([
      "save", "penalty", "goal", "goal", "period-end",
      "save", "goal", "penalty", "goal", "period-end",
      "save", "penalty", "period-end", "goal",
    ]);
    expect(stops[0]).toMatchObject({ start: 73, x: 69, y: -22 });
    expect(stops[1]).toMatchObject({ team: "away", x: 69, y: 22 });
    expect(stops[7]).toMatchObject({ team: "away", x: -69, y: 22 });
    expect(stops[2]).toMatchObject({ x: 0, y: 0 });
    for (const stop of stops) {
      expect(stop.end).toBeGreaterThan(stop.start);
      expect(replayGameClock(timeline, stop.start + 1).running).toBe(false);
      expect(replayGameTime(timeline, stop.end)).toBeCloseTo(replayGameTime(timeline, stop.start), 9);
      expect(replayBoard(timeline, stop.end).clock).toBe(replayBoard(timeline, stop.start).clock);
      expect(replayGameClock(timeline, stop.end).running).toBe(true);
    }
    expect(replayBoard(timeline, 74).clock).toBe("18:47");
    expect(interpolate(timeline, 74)).toEqual([{ id: "puck", team: "puck", x: 71, y: -12 }]);
    expect(interpolate(timeline, 75)).toEqual([]);
    expect(interpolate(timeline, stops[0].end)).toEqual([{ id: "puck", team: "puck", x: 69, y: -22 }]);
  });

  it("counts the minors in game time and ends the first on the home power-play goal", () => {
    const { timeline } = game;
    const [first, second, third] = timeline.penalties;
    expect(timeline.penalties).toHaveLength(3);
    expect(first).toEqual({ team: "away", by: "p8809", kind: "minor", minutes: 2, short: true, start: timeline.stoppages[1].start, end: timeline.stoppages[2].start, endedBy: "goal" });
    expect(replayBoard(timeline, first.start + 2)).toMatchObject({ strength: [5, 4], penalties: [{ team: "away", left: "2:00", short: true }] });
    expect(replayBoard(timeline, first.end - 1).penalties[0].left).toBe("0:14");
    expect(replayBoard(timeline, first.end)).toMatchObject({ strength: [5, 5], penalties: [] });
    for (const penalty of [second, third]) {
      expect(penalty.endedBy).toBeUndefined();
      expect(replayGameTime(timeline, penalty.end) - replayGameTime(timeline, penalty.start)).toBeCloseTo(120, 9);
    }
  });

  it("keeps a delayed call live and puts a shared whistle and its recorded face-off on opposite ends of one stop", () => {
    const [opening, faceoff] = raw.plays;
    const call = raw.plays.find((p) => p.typeDescKey === "penalty");
    const plays = [
      opening, faceoff,
      { ...call, typeDescKey: "delayed-penalty", timeInPeriod: "07:10" },
      call,
      { ...call, details: { typeCode: "BEN", duration: 2, eventOwnerTeamId: 91, servedByPlayerId: 8101 } },
      { ...faceoff, timeInPeriod: call.timeInPeriod, sortOrder: call.sortOrder + 1, details: { xCoord: -69, yCoord: -22 } },
    ];
    const { timeline } = readFeedText(JSON.stringify({ ...raw, plays }));
    expect(replayGameClock(timeline, 430).running).toBe(true);
    expect(timeline.stoppages).toHaveLength(1);
    const [stop] = timeline.stoppages;
    expect(stop).toMatchObject({ start: 435, reason: "penalty", x: -69, y: -22 });
    expect(timeline.events.map((e) => [e.kind, e.t])).toEqual([["whistle", 435], ["whistle", 435], ["faceoff", stop.end]]);
    expect(timeline.penalties).toMatchObject([{ by: "p8809", short: false }, { by: "p8101", kind: "bench-minor", short: false }]);
    expect(replayBoard(timeline, stop.end + 1).strength).toEqual([5, 5]);
  });

  it("carries a minor through a period end at 20:00 and resumes its clock in the next period", () => {
    const call = raw.plays.find((p) => p.typeDescKey === "penalty");
    const end = raw.plays.find((p) => p.typeDescKey === "period-end");
    const next = raw.plays.find((p) => p.periodDescriptor.number === 2);
    const plays = [raw.plays[0], { ...call, timeInPeriod: "19:30" }, { ...end, timeInPeriod: "20:00" }, next];
    const { timeline } = readFeedText(JSON.stringify({ ...raw, plays }));
    const [first, second] = timeline.periods;
    const stop = timeline.stoppages[1];
    expect(stop).toMatchObject({ reason: "period-end", end: first.end, x: 0, y: 0 });
    expect(replayBoard(timeline, stop.start + 1)).toMatchObject({ period: 1, clock: "0:00", penalties: [{ left: "1:30" }] });
    expect(second.start).toBe(stop.end);
    expect(replayBoard(timeline, second.start)).toMatchObject({ period: 2, clock: "20:00", penalties: [{ left: "1:30" }] });
    expect(timeline.penalties[0].end).toBe(second.start + 90);
    expect(replayBoard(timeline, second.start + 90).strength).toEqual([5, 5]);
  });

  it("keeps the whistle for an unsupported call without putting anyone in the box", () => {
    const call = raw.plays.find((p) => p.typeDescKey === "penalty");
    const plays = [
      raw.plays[0],
      { ...call, details: { ...call.details, typeCode: "PS", duration: 0 } },
      { ...call, timeInPeriod: "08:00", details: { ...call.details, eventOwnerTeamId: 99 } },
      { ...call, timeInPeriod: "09:00", typeDescKey: "stoppage", details: { reason: "constructor" } },
    ];
    const { timeline } = readFeedText(JSON.stringify({ ...raw, plays }));
    expect(timeline.stoppages.map((s) => s.reason)).toEqual(["penalty", "penalty", "whistle"]);
    expect(timeline.penalties).toBeUndefined();
  });
});
