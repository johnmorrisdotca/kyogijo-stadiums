// What a scoreboard shows of a replayed game at a time: the score, the period and the game clock, worked out from the same timeline the replay plays (its goals and its periods). Pure: a timeline and a time
// give the same board every time, so a seek, a step and a period's button all land on the right figures at once, and a replay that goes back finds the score as it was. The 3D view draws it on the scoreboard
// hung over the surface (`turn.replay.ts`); a page that draws its own board reads it the same way.
import { deadSeconds, stoppageAt } from "./replay.deadtime.ts";
import { HOCKEY_PENALTY_MINUTES, type HockeyPenaltyKind, hockeyPenaltySchedule } from "./replay.hockey.ts";
import { replayEvents, replayInfo } from "./replay.ts";
import type { ReplayPenalty, ReplayPeriod, ReplayStoppage, ReplayTimeline } from "./replay.types.ts";

/** The board at a time. */
export interface ReplayBoardState {
  /** The goals so far: the events of kind `goal` at or before the time, by `team`. */
  score: [number, number];
  /** The period's number, or `undefined` when the timeline has no periods. */
  period?: number;
  /** The game clock as it is written, `19:20`: the time left in the period, or the time gone when the timeline counts `up`. Whole seconds, so it changes once a second of game time at most. */
  clock: string;
  /** Only when the timeline has penalties: the skaters each side has on the ice (`[5, 4]` is a power play for the home side). */
  strength?: [number, number];
  /** Only when the timeline has penalties: each penalty being served at the time, by its side, with its time left as the board writes it (`1:42`), those that make the side play short first. */
  penalties?: { team: "home" | "away"; left: string; short: boolean }[];
}

const isNum = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value);
const two = (n: number): string => String(n).padStart(2, "0");

/** Seconds on a board's clock, `19:20`. A board has two digits of minutes, so more than 99:59 is shown as 99:59. */
export function boardClock(seconds: number): string {
  const whole = Math.min(99 * 60 + 59, Math.max(0, Math.floor(isNum(seconds) ? seconds : 0)));
  return `${Math.floor(whole / 60)}:${two(whole % 60)}`;
}

/** The periods of a timeline in order, each with its number; the whole replay as one period with no number when it gives none. */
export function replayPeriods(timeline: ReplayTimeline): readonly (ReplayPeriod & { number?: number })[] {
  const given = (timeline.periods ?? []).filter((p) => isNum(p?.start) && isNum(p?.end) && p.end >= p.start);
  if (given.length === 0) {
    const info = replayInfo(timeline);
    return [{ start: info.start, end: info.end }];
  }
  return [...given].sort((a, b) => a.start - b.start).map((p, i) => ({ ...p, number: isNum(p.number) ? p.number : i + 1 }));
}

/** The game clock at a time on the replay's clock. */
export interface ReplayGameClock {
  /** The period's number, or `undefined` when the timeline has no periods. */
  period?: number;
  /** Seconds of the period played on the game clock, and seconds left of it. */
  played: number;
  left: number;
  /** `false` in a stoppage (and before a period has begun or after it has ended): the game clock is standing still. */
  running: boolean;
  /** The stoppage the time is in, when it is in one. */
  stoppage?: ReplayStoppage;
}

/**
 * The game clock at a time `t` on the replay's clock: the period it is in (the last that has begun; the first, before any has) and how much of it has been played. The game clock runs only while play is
 * on: it stands still in each of the timeline's `stoppages`, while the replay's clock moves on through it. A period's `length` is spread over the seconds of it that are not in a stoppage, so a game
 * re-timed to minutes reads like the real one. Pure.
 * @example
 * ```ts
 * import { replayGameClock } from "@johnmorrisdotca/kyogijo-stadiums/replay";
 * const timeline = {
 *   frames: [{ t: 0, objects: [] }, { t: 70, objects: [] }],
 *   periods: [{ start: 0, end: 70, length: 1200 }],
 *   stoppages: [{ start: 30, end: 40, reason: "goal" }],
 * };
 * const at = (t: number) => { const c = replayGameClock(timeline, t); return `${c.played} ${c.running}`; };
 * console.log(at(15), at(30), at(35), at(40), at(55));
 * // 300 true 600 false 600 false 600 true 900 true
 * ```
 */
export function replayGameClock(timeline: ReplayTimeline, t: number): ReplayGameClock {
  const periods = replayPeriods(timeline);
  let at = periods[0];
  for (const p of periods) if (p.start <= t) at = p;
  const live = at.end - at.start - deadSeconds(timeline, at.start, at.end);
  const into = Math.min(at.end, Math.max(at.start, t));
  const gone = into - at.start - deadSeconds(timeline, at.start, into);
  const share = live > 0 ? Math.min(1, Math.max(0, gone / live)) : 0;
  const length = isNum(at.length) && at.length > 0 ? at.length : live;
  const stoppage = stoppageAt(timeline, t);
  // A game can end with time left. Its last period still has the full clock.
  const final = replayEvents(timeline).at(-1);
  const played = final?.kind === "game-end" && final.t === at.end ? Math.min(length, gone) : share * length;
  const running = stoppage === undefined && t >= at.start && t < at.end;
  return { ...(at.number === undefined ? {} : { period: at.number }), played, left: length - played, running, ...(stoppage === undefined ? {} : { stoppage }) };
}

/**
 * The game time at `t` on the replay's clock: the seconds of game clock played since the first period began (the lengths of the periods before, and what has been played of this one). It stands still in a
 * stoppage, as the game clock does: a penalty's two minutes are two minutes of it.
 */
export function replayGameTime(timeline: ReplayTimeline, t: number): number {
  const periods = replayPeriods(timeline);
  let before = 0;
  for (const p of periods) {
    if (p.end > t) break;
    const next = periods[periods.indexOf(p) + 1];
    if (next === undefined || next.start > t) break;
    before += isNum(p.length) && p.length > 0 ? p.length : p.end - p.start - deadSeconds(timeline, p.start, p.end);
  }
  return before + replayGameClock(timeline, t).played;
}

/** The penalties of a timeline, each checked: a side, a start and minutes that are numbers. Kept for the next call. */
const PENALTIES = new WeakMap<object, readonly ReplayPenalty[]>();
export function replayPenalties(timeline: ReplayTimeline): readonly ReplayPenalty[] {
  const hit = PENALTIES.get(timeline);
  if (hit !== undefined) return hit;
  const given = Array.isArray(timeline.penalties) ? timeline.penalties : [];
  const out = given.filter((p) => typeof p === "object" && p !== null && (p.team === "home" || p.team === "away") && isNum(p.start) && isNum(p.minutes) && p.minutes > 0 && (p.end === undefined || (isNum(p.end) && p.end >= p.start))).map((p) => ({ ...p }));
  PENALTIES.set(timeline, out);
  return out;
}

/** A penalty being served at a time, and its game seconds left. */
export interface ServedPenalty {
  penalty: ReplayPenalty;
  left: number;
}

// A goal can cut the countdown short. Recover its starting time from the calls and goals
// so a saved timeline only needs the time the player entered the box.
const COUNTDOWNS = new WeakMap<ReplayTimeline, { from: number; second?: number }[]>();
function hockeyCountdown(timeline: ReplayTimeline, penalties: readonly ReplayPenalty[]): { from: number; second?: number }[] {
  const cached = COUNTDOWNS.get(timeline);
  if (cached !== undefined) return cached;
  const calls = penalties.map((p) => ({ team: p.team, kind: p.kind as HockeyPenaltyKind, at: Math.round(replayGameTime(timeline, p.start)) }));
  if (calls.some((c) => !Object.hasOwn(HOCKEY_PENALTY_MINUTES, c.kind))) {
    const times = calls.map((c) => ({ from: c.at }));
    COUNTDOWNS.set(timeline, times);
    return times;
  }
  const goals = replayEvents(timeline).flatMap((e) =>
    e.kind === "goal" && e.team !== undefined ? [{ team: e.team, at: Math.round(replayGameTime(timeline, e.t)) }] : [],
  );
  const times = hockeyPenaltySchedule(calls, goals);
  COUNTDOWNS.set(timeline, times);
  return times;
}

/**
 * The penalties being served at `t` (the player is in the box: from the call to his `end`) with the game seconds left of each, and each side's skaters on the ice: five, less one for each penalty that
 * makes it play short, never fewer than three. A penalty's time left is the game clock from now to its `end` (it runs only while the game clock does), or, with no end or one a power-play goal
 * brought early (`endedBy: "goal"`), its minutes from the drop after the call. Pure.
 * @example
 * ```ts
 * import { penaltiesAt } from "@johnmorrisdotca/kyogijo-stadiums/replay";
 * const timeline = {
 *   frames: [{ t: 0, objects: [] }, { t: 60, objects: [] }],
 *   periods: [{ start: 0, end: 60, length: 1200 }],
 *   penalties: [{ team: "away" as const, by: "a4", start: 10, end: 16, minutes: 2 }],
 * };
 * const at = penaltiesAt(timeline, 12);
 * console.log(at.strength, at.served.map((s) => `${s.penalty.by} ${s.left}`), penaltiesAt(timeline, 16).strength);
 * // [ 5, 4 ] [ 'a4 80' ] [ 5, 5 ]
 * ```
 */
export function penaltiesAt(timeline: ReplayTimeline, t: number): { served: ServedPenalty[]; strength: [number, number] } {
  const served: ServedPenalty[] = [];
  const short = { home: 0, away: 0 };
  const now = replayGameTime(timeline, t);
  const penalties = replayPenalties(timeline);
  for (const [i, p] of penalties.entries()) {
    if (p.start > t || (p.end !== undefined && p.end <= t)) continue;
    const full = p.minutes * 60;
    // Its time left: to its end on the game clock (a penalty that waited for a side two short begins its count later), or, with no end or one a power-play goal brought early, its minutes from the call.
    const count = timeline.from === "nhl-api" && (p.endedBy === "goal" || p.kind === "double-minor") ? hockeyCountdown(timeline, penalties)[i] : undefined;
    // A double minor counts all four minutes until a goal ends its first two.
    const cut = count?.second !== undefined && now >= count.second ? count.second - 120 : undefined;
    const left = p.end !== undefined && p.endedBy !== "goal" && (count === undefined || cut !== undefined) ? Math.min(full, replayGameTime(timeline, p.end) - now) : full - Math.max(0, now - (cut ?? count?.from ?? replayGameTime(timeline, p.start)));
    if (left <= 0 && p.end === undefined) continue;
    served.push({ penalty: p, left: Math.max(0, left) });
    if (p.short !== false) short[p.team] += 1;
  }
  return { served, strength: [Math.max(3, 5 - short.home), Math.max(3, 5 - short.away)] };
}

/**
 * The scoreboard of a replay at a time `t`, in seconds on the timeline's clock. The score is the goals at or before it; the period and the clock are the game clock's (`replayGameClock`): the clock runs
 * through the period from its full length to nothing, or from nothing up when the timeline counts `up`, and stands still in a stoppage. A period with a `length` of its own runs its clock through that many
 * seconds however long it lasts on the timeline, so a game re-timed to minutes can read like the real one. A timeline with `penalties` adds each side's `strength` and the penalties being served,
 * with their time left (`penaltiesAt`).
 * @example
 * ```ts
 * import { replayBoard } from "@johnmorrisdotca/kyogijo-stadiums/replay";
 * const frames = [0, 60, 120].map((t) => ({ t, objects: [{ id: "puck", team: "puck" as const, x: 0, y: 0 }] }));
 * const timeline = {
 *   frames,
 *   events: [{ t: 30, kind: "goal", team: "home" as const }],
 *   periods: [{ start: 0, end: 60, length: 1200 }, { start: 60, end: 120, length: 1200 }],
 * };
 * const at = (t: number) => JSON.stringify(replayBoard(timeline, t));
 * console.log(at(0));
 * console.log(at(30));
 * console.log(at(90));
 * // {"score":[0,0],"period":1,"clock":"20:00"}
 * // {"score":[1,0],"period":1,"clock":"10:00"}
 * // {"score":[1,0],"period":2,"clock":"10:00"}
 * ```
 */
export function replayBoard(timeline: ReplayTimeline, t: number): ReplayBoardState {
  const score: [number, number] = [0, 0];
  for (const e of replayEvents(timeline)) {
    if (e.t > t) break;
    if (e.kind === "goal" && (e.team === "home" || e.team === "away")) score[e.team === "home" ? 0 : 1] += 1;
  }
  const game = replayGameClock(timeline, t);
  // Down: the time left, rounded up, so that the full length shows until the period has moved and nothing shows only at its end. Up: the whole seconds gone.
  const clock = timeline.clock === "up" ? boardClock(game.played) : boardClock(Math.ceil(game.left - 1e-9));
  const board: ReplayBoardState = game.period === undefined ? { score, clock } : { score, period: game.period, clock };
  if (replayPenalties(timeline).length > 0) {
    const { served, strength } = penaltiesAt(timeline, t);
    board.strength = strength;
    board.penalties = served
      .map((s) => ({ team: s.penalty.team, left: boardClock(Math.ceil(s.left - 1e-9)), short: s.penalty.short !== false, seconds: s.left }))
      .sort((a, b) => Number(b.short) - Number(a.short) || a.seconds - b.seconds)
      .map(({ team, left, short }) => ({ team, left, short }));
  }
  return board;
}
