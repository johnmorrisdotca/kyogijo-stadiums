// The NHL adapter's stoppages and penalties, on a made-up play-by-play shaped as the NHL's: a stoppage, a goal and a penalty each followed by their face-off, and the plays that stop nothing. No request is made.
import { describe, expect, it } from "vitest";

import { nhlPlayByPlay } from "./feeds.nhl.ts";
import { replayBoard, replayGameClock, replayGameTime } from "./replay.board.ts";
import { replayStoppages } from "./replay.deadtime.ts";

const play = (number: number, time: string, type: string, details: Record<string, unknown> = {}) => ({
  periodDescriptor: { number, periodType: "REG" },
  timeInPeriod: time,
  typeDescKey: type,
  sortOrder: 0,
  details,
});
const faceoff = (number: number, time: string, x: number, y: number) => play(number, time, "faceoff", { xCoord: x, yCoord: y, eventOwnerTeamId: 1 });
const answer = (plays: ReturnType<typeof play>[]) => ({
  gameState: "LIVE",
  gameType: 2,
  homeTeam: { id: 1, abbrev: "HOM" },
  awayTeam: { id: 2, abbrev: "AWY" },
  plays: plays.map((p, i) => ({ ...p, sortOrder: i + 1 })),
});

const PLAYS = [
  play(1, "00:00", "period-start"),
  faceoff(1, "00:00", 0, 0),
  play(1, "01:00", "shot-on-goal", { xCoord: 70, yCoord: -8, eventOwnerTeamId: 1 }),
  play(1, "01:01", "stoppage", { reason: "goalie-stopped-after-sog" }),
  faceoff(1, "01:01", 69, -22),
  play(1, "03:00", "hit", { xCoord: -50, yCoord: 10, eventOwnerTeamId: 2 }),
  play(1, "05:00", "penalty", { xCoord: -60, yCoord: 20, typeCode: "MIN", duration: 2, eventOwnerTeamId: 2, committedByPlayerId: 9 }),
  play(1, "05:00", "stoppage", { reason: "tv-timeout" }),
  faceoff(1, "05:00", -69, 22),
  play(1, "05:40", "shot-on-goal", { xCoord: 75, yCoord: 3, eventOwnerTeamId: 1 }),
  play(1, "05:50", "goal", { xCoord: 85, yCoord: 1, eventOwnerTeamId: 1, scoringPlayerId: 7 }),
  faceoff(1, "05:50", 0, 0),
  play(1, "08:00", "delayed-penalty", { eventOwnerTeamId: 2 }),
  play(1, "09:00", "penalty", { typeCode: "MIS", duration: 10, eventOwnerTeamId: 1, committedByPlayerId: 4 }),
  play(1, "09:00", "stoppage", { reason: "icing" }),
  play(1, "19:59", "period-end"),
];

describe("the NHL adapter's stoppages and penalties", () => {
  const game = nhlPlayByPlay(answer(PLAYS));
  const stops = replayStoppages(game.timeline);

  it("writes a stoppage for each stop that a face-off follows, with the reason the rule set gives it, and none for the rest", () => {
    expect(stops.map((s) => s.reason)).toEqual(["save", "penalty", "goal"]);
    // The icing at 9:00 is followed by no face-off before the period ends, and a delayed penalty stops nothing.
    expect(stops.every((s) => s.end > s.start)).toBe(true);
    expect(stops[1]).toMatchObject({ team: "away", x: -69, y: 22 });
    // A goal is celebrated: its dead time is longer than a whistle's.
    expect(stops[2].end - stops[2].start).toBeGreaterThan(stops[0].end - stops[0].start);
  });

  it("stands the game clock still through each, and the clock reads the feed's own time at each play", () => {
    for (const s of stops) {
      const before = replayGameClock(game.timeline, s.start).played;
      for (const f of [0.25, 0.5, 0.99]) expect(replayGameClock(game.timeline, s.start + (s.end - s.start) * f).played).toBeCloseTo(before, 6);
    }
    // Every event is at the feed's own game second, whatever dead time came before it.
    expect(game.timeline.events?.map((e) => Math.round(replayGameTime(game.timeline, e.t)))).toEqual([60, 61, 300, 300, 340, 350, 480, 540, 540]);
    // The goal at 5:50 of the first period: the board reads that period, a clock of 14:10 (to the rounding of the dead time's hundredths) and the score.
    const goal = game.timeline.events?.find((e) => e.kind === "goal");
    expect(goal).toBeDefined();
    expect(["14:10", "14:11"]).toContain(replayBoard(game.timeline, goal!.t).clock);
    expect(replayBoard(game.timeline, goal!.t).score).toEqual([1, 0]);
  });

  it("keeps the puck where play stopped, and puts it on the feed's face-off spot at the drop", () => {
    const save = stops[0];
    const atStop = game.timeline.frames.find((f) => f.t === save.start)?.objects.find((o) => o.id === "puck");
    expect(atStop).toMatchObject({ x: 70, y: -8 });
    const drop = game.timeline.frames.find((f) => f.t === save.end)?.objects.find((o) => o.id === "puck");
    expect(drop).toMatchObject({ x: 69, y: -22 });
  });

  it("serves a penalty by the rules: a minor is two minutes of game clock, a power-play goal ends it, a misconduct leaves the strength even", () => {
    const [minor, misconduct] = game.timeline.penalties ?? [];
    expect(game.timeline.penalties).toHaveLength(2);
    expect(minor).toMatchObject({ team: "away", minutes: 2, kind: "minor", endedBy: "goal" });
    expect(minor).not.toHaveProperty("short");
    expect(misconduct).toMatchObject({ team: "home", minutes: 10, kind: "misconduct", short: false });
    // At the call the board has the away side a skater short; after the home goal it is five on five again.
    expect(replayBoard(game.timeline, minor.start + 0.5).strength).toEqual([5, 4]);
    expect(replayBoard(game.timeline, goalTime(game) + 5).strength).toEqual([5, 5]);
  });

  it("is the same game without stoppages when no face-off follows a stop", () => {
    const quiet = nhlPlayByPlay(answer(PLAYS.filter((p) => p.typeDescKey !== "faceoff" || p.timeInPeriod === "00:00")));
    expect(quiet.timeline.stoppages).toBeUndefined();
    expect(quiet.timeline.events?.map((e) => e.t)).toContain(350);
  });
});

const goalTime = (game: ReturnType<typeof nhlPlayByPlay>): number => game.timeline.events?.find((e) => e.kind === "goal")?.t ?? 0;
