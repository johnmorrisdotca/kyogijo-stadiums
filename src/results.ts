import { type AthleticsRunner, distanceRun, formatTime, replayRunners } from "./charts.athletics.ts";
import { esc } from "./format.ts";
import type { BoardOptions } from "./overlay.ts";
import { replaySwimmers } from "./pool.replay.ts";
import type { ReplayEvent, ReplayLook, ReplayTimeline } from "./replay.types.ts";
import { type LaneResult, type ResultsFeed, readResults } from "./results.feed.ts";
import { KYOGIJO_STRINGS, fill } from "./strings.core.ts";
import type { Language, SurfaceOptions } from "./types.ts";

/** The race, with a second before the signal so that the replay can sound it. */
export interface ResultsReplay {
  options: SurfaceOptions;
  timeline: ReplayTimeline;
  look: ReplayLook;
  results: readonly LaneResult[];
  distance: number;
  signal: number;
  finish: number;
  /** The first runner's time at 20 m to go, on the replay clock. */
  slowFrom?: number;
  model: string;
}

/** Keep a third decimal when the time was recorded to the thousandth. */
export function resultTime(seconds: number): string {
  return formatTime(seconds, Math.round(seconds * 100) / 100 === seconds ? 2 : 3);
}

/** The exponential rise of Furusawa, Hill and Parkinson, with a linear loss of speed.
 * Integrate the velocity and scale its area to the race distance. */
function sprint(u: number): number {
  const rise = 0.13;
  const area = (x: number) => x + rise * Math.expm1(-x / rise) - 0.05 * x * x;
  return area(u) / area(1);
}

function run(runner: AthleticsRunner, distance: number, t: number): number {
  const start = runner.reaction ?? 0;
  if (runner.splits?.length || t > runner.time) return distanceRun(runner, distance, t);
  if (t <= start) return 0;
  if (t === runner.time) return distance;
  return distance * sprint((t - start) / (runner.time - start));
}

/** Put a frame at every known time. In particular, interpolation must never cut a corner at a turn. */
export function resultsReplay(feed: ResultsFeed, language: Language = "en"): ResultsReplay {
  const { sport, distance, lanes } = readResults(feed);
  const pool = sport === "swimming";
  const signal = 1;
  const results = [...lanes].sort((a, b) => a.time - b.time || a.lane - b.lane);
  const duration = results[results.length - 1].time;
  const words = KYOGIJO_STRINGS[language].athletics.data;
  const times = new Set<number>([0, duration + 3]);
  const events: ReplayEvent[] = [];
  const athletes = lanes.map((row) => {
    const by = `lane-${row.lane}`;
    const splits = row.splits ?? [];
    const first = splits[0]?.time ?? row.time;
    const reaction = row.reaction ?? Math.min(pool ? 0.7 : 0.15, first / 2);
    times.add(reaction);
    if (row.reaction !== undefined) {
      events.push({ t: reaction, kind: "reaction", by, label: `${row.athlete}, ${fill(words.reaction, { t: reaction.toFixed(3) })}` });
    }
    for (const split of splits) {
      times.add(split.time);
      events.push({ t: split.time, kind: "split", by, label: `${row.athlete}, ${fill(words.split, { d: split.distance, t: resultTime(split.time) })}` });
    }
    times.add(row.time);
    return { lane: row.lane, name: row.athlete, time: row.time, reaction, splits };
  });
  const fps = pool ? 5 : 20;
  for (let i = 1; i < (duration + 3) * fps; i += 1) times.add(i / fps);
  const samples = [...times].sort((a, b) => a - b);
  let options: SurfaceOptions;
  let timeline: ReplayTimeline;
  let look: ReplayLook;
  let slowFrom: number | undefined;
  if (pool) {
    const swimmers = athletes.map((a) => {
      const splits = Array.from({ length: distance / 50 - 1 }, (_, i) => a.splits.find((s) => s.distance === (i + 1) * 50)?.time ?? "");
      return { ...a, splits };
    });
    const count = lanes.some((row) => row.lane === 0 || row.lane === 9) ? 10 : 8;
    options = { sport, language, pool: { lanes: count, look: "water" } };
    timeline = replaySwimmers({ pool: { lanes: count, race: { distance, splitEvery: 50, swimmers } } }, { language, lead: 0, block: 0 }, samples, resultTime);
    look = { trail: 0, numbers: true };
  } else {
    const race = distance === 100 ? "100m" : distance === 200 ? "200m" : "400m";
    const replay = replayRunners(athletes, { language, race }, samples, run, resultTime);
    ({ options, timeline, look } = replay);
    let lo = 0;
    let hi = results[0].time;
    for (let i = 0; i < 32; i += 1) {
      const mid = (lo + hi) / 2;
      if (athletes.some((a) => run(a, distance, mid) >= distance - 20)) hi = mid;
      else lo = mid;
    }
    slowFrom = signal + hi;
  }
  const frames = [{ ...timeline.frames[0], t: 0 }, ...timeline.frames.map((frame) => ({ ...frame, t: signal + frame.t }))];
  events.push(...(timeline.events ?? []));
  events.sort((a, b) => a.t - b.t);
  return {
    options,
    timeline: { ...timeline, frames, events: events.map((event) => ({ ...event, t: signal + event.t })) },
    look,
    results,
    distance,
    signal,
    finish: signal + duration,
    slowFrom,
    model: words.model ?? "modelled between the known times",
  };
}

/** The clock and the field at a replay time. A tied place leaves a gap before the next place. */
export function resultsAt(replay: ResultsReplay, t: number) {
  const { signal, finish, results } = replay;
  const clock = Math.max(0, Math.min(t, finish) - signal);
  const rows = results.map((row) => {
    const done = t >= signal + row.time;
    return {
      lane: row.lane,
      athlete: row.athlete,
      nation: row.nation,
      reaction: row.reaction !== undefined && t >= signal + row.reaction ? row.reaction : undefined,
      splits: (row.splits ?? []).filter((split) => t >= signal + split.time),
      time: done ? row.time : undefined,
      place: done ? results.findIndex((other) => other.time === row.time) + 1 : undefined,
    };
  });
  rows.sort((a, b) => (a.place ?? Infinity) - (b.place ?? Infinity) || a.lane - b.lane);
  return { clock, rows, finished: t >= finish };
}

/** A board for the drawing's `board` option, in either view. */
export function resultsBoard(replay: ResultsReplay): BoardOptions {
  const { rows } = resultsAt(replay, replay.finish);
  const words = KYOGIJO_STRINGS[replay.options.language ?? "en"].athletics.data;
  const height = 76 + rows.length * 38;
  const title = fill(words.results, { race: `${replay.distance} ${words.metres}` });
  const headings = words.columns;
  const header = `<text x="20" y="58">${esc(headings.place)}</text><text x="98" y="58">${esc(headings.lane)}</text><text x="180" y="58">${esc(headings.athlete)}</text><text x="570" y="58">${esc(headings.country)}</text><text x="780" y="58" text-anchor="end">${esc(headings.time)}</text>`;
  const lines = rows.map((row, i) => {
    const y = 98 + i * 38;
    const time = resultTime(row.time ?? 0);
    const fit = row.athlete.length > 17 ? ' textLength="370" lengthAdjust="spacingAndGlyphs"' : "";
    return `<text x="20" y="${y}">${row.place}</text><text x="98" y="${y}">${row.lane}</text><text x="180" y="${y}"${fit}>${esc(row.athlete)}</text><text x="570" y="${y}" font-size="16">${esc(row.nation ?? "")}</text><text x="780" y="${y}" text-anchor="end">${time}</text>`;
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 ${height}"><rect width="800" height="${height}" fill="#10243b"/><g fill="white" font-family="sans-serif" font-size="22"><text x="20" y="28">${esc(title)}</text><g fill="#addaf0" font-size="16">${header}</g>${lines.join("")}</g></svg>`;
  const label = [title, ...rows.map((row) => `${row.place}. ${row.athlete} ${resultTime(row.time ?? 0)}`)].join(", ");
  return { svg, label, position: "top", share: 0.65, cover: true };
}
