// Race results as a feed: kyogijo's open results timeline (`kyogijo-results`, version 1), read strictly, and played as a replay of every round back to back, with a results board, the reaction times at the gun
// and a slow-motion window for the last metres. A feed says who ran in which lane, their reaction, splits and time; between the known times the runners are modelled (`distanceRun`). Pure: no request is
// made here but the one `loadResultsFeed` is asked to make, by the reader's own browser, to the address the reader gave.
import { distanceRun, raceReplay, type AthleticsRunner, type RaceReplay } from "./charts.athletics.ts";
import { wordsOf } from "./charts.ts";
import { raceById } from "./athletics/events.ts";
import type { AthleticsRace } from "./athletics/types.ts";
import { esc } from "./format.ts";
import type { ReplayEvent, ReplayFrame, ReplayObject, ReplayPeriod, ReplayTimeline } from "./replay.types.ts";
import { fill } from "./strings.core.ts";
import type { Language } from "./types.ts";

/** A runner of a round of a feed. Everything but the lane and the name is optional. Times are seconds from the gun. */
export interface ResultsFeedAthlete {
  lane: number;
  name: string;
  /** The country's code or name, as the feed writes it. */
  country?: string;
  /** The time from the gun to the feet leaving the blocks. */
  reaction?: number;
  /** The times, from the gun, at distances along the way. */
  splits?: { distance: number; time: number }[];
  /** The final time; missing for a runner who did not finish. */
  time?: number;
  /** The place, from 1. Worked out from the times where the feed gives none. */
  place?: number;
  /** `dq`, `dns` or `dnf`: no time, and no place on the track. */
  status?: "dq" | "dns" | "dnf";
  /** A word of the feed's own for the board: a qualifying mark (`Q`, `q`), a record. */
  note?: string;
}

/** One race of a feed: a heat, a semi-final, a final. */
export interface ResultsFeedRound {
  name: string;
  athletes: ResultsFeedAthlete[];
}

/** kyogijo's open results timeline: any feed, file or program can write it. */
export interface ResultsFeed {
  kind: "kyogijo-results";
  version: 1;
  sport: "athletics";
  /** The race, as the package names it: `100m`, `110m-hurdles`, `200m`. */
  event: AthleticsRace;
  /** A line about the feed: which Games, which year. */
  title?: string;
  /** Where the data comes from, and its licence: shown with the board. */
  credit?: string;
  rounds: ResultsFeedRound[];
}

/** What reading a feed gives: the feed, or why it is not one, in words. */
export type ResultsFeedResult = { ok: true; feed: ResultsFeed } | { ok: false; error: string };

/** The most a feed may hold. */
export const RESULTS_LIMITS = Object.freeze({ rounds: 60, athletes: 12, splits: 20, bytes: 5_000_000 });

const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const text = (v: unknown, max: number): string | undefined => {
  if (typeof v !== "string") return undefined;
  const one = v.replace(/\s+/g, " ").trim();
  return one === "" ? undefined : one.slice(0, max);
};
const STATUSES = ["dq", "dns", "dnf"] as const;

function readAthlete(raw: unknown, distance: number, lanes: Set<number>): ResultsFeedAthlete | undefined {
  if (typeof raw !== "object" || raw === null) return undefined;
  const a = raw as Record<string, unknown>;
  const lane = a.lane;
  const name = text(a.name, 60);
  if (!Number.isInteger(lane) || (lane as number) < 1 || (lane as number) > RESULTS_LIMITS.athletes || name === undefined || lanes.has(lane as number)) return undefined;
  lanes.add(lane as number);
  const out: ResultsFeedAthlete = { lane: lane as number, name };
  const country = text(a.country, 40);
  if (country !== undefined) out.country = country;
  if (isNum(a.reaction) && a.reaction >= 0 && a.reaction < 2) out.reaction = a.reaction;
  if (Array.isArray(a.splits)) {
    const splits = a.splits
      .filter((s): s is { distance: number; time: number } => typeof s === "object" && s !== null && isNum((s as { distance?: unknown }).distance) && isNum((s as { time?: unknown }).time))
      .filter((s) => s.distance > 0 && s.distance < distance && s.time > 0)
      .slice(0, RESULTS_LIMITS.splits)
      .map((s) => ({ distance: s.distance, time: s.time }));
    if (splits.length > 0) out.splits = splits;
  }
  const status = STATUSES.find((s) => s === a.status);
  if (status !== undefined) out.status = status;
  else if (isNum(a.time) && a.time > 0 && a.time < 1000) out.time = a.time;
  if (Number.isInteger(a.place) && (a.place as number) > 0 && (a.place as number) <= RESULTS_LIMITS.athletes) out.place = a.place as number;
  const note = text(a.note, 12);
  if (note !== undefined) out.note = note;
  return out;
}

/**
 * Read kyogijo's open results timeline. Anything that is not one is refused with a sentence that says why (not an object, another `kind` or `version`, an event that is not a race of one lane's straight or one lap,
 * no round with a runner who finished); a field the format does not name is left behind, a runner with no lane or name is skipped, and every text is only text, cut short.
 * @example
 * ```ts
 * import { readResultsFeed } from "@johnmorrisdotca/kyogijo-stadiums/athletics";
 * const read = readResultsFeed({ kind: "kyogijo-results", version: 1, sport: "athletics", event: "100m", rounds: [{ name: "Final", athletes: [{ lane: 4, name: "Made-up A", time: 9.9 }, { lane: 5, name: "Made-up B", time: 10.1 }] }] });
 * console.log(read.ok && read.feed.rounds[0].athletes.length, readResultsFeed({ kind: "other" }).ok);
 * // 2 false
 * ```
 */
export function readResultsFeed(data: unknown): ResultsFeedResult {
  if (typeof data !== "object" || data === null || Array.isArray(data)) return { ok: false, error: "This is not a results feed: it is not an object." };
  const d = data as Record<string, unknown>;
  if (d.kind !== "kyogijo-results") return { ok: false, error: 'This is not a results feed: its "kind" is not "kyogijo-results".' };
  if (d.version !== 1) return { ok: false, error: "This results feed is of a version this package does not read (it reads version 1)." };
  const info = raceById(d.event);
  if (info === undefined || info.legs !== undefined || typeof info.distance !== "number") return { ok: false, error: "This results feed names no race the package can replay: its \"event\" is a race such as \"100m\" (a relay is not replayed)." };
  const rounds: ResultsFeedRound[] = [];
  for (const raw of Array.isArray(d.rounds) ? d.rounds.slice(0, RESULTS_LIMITS.rounds) : []) {
    if (typeof raw !== "object" || raw === null || !Array.isArray((raw as { athletes?: unknown }).athletes)) continue;
    const lanes = new Set<number>();
    const athletes = ((raw as { athletes: unknown[] }).athletes.slice(0, 40) as unknown[]).map((a) => readAthlete(a, info.distance as number, lanes)).filter((a): a is ResultsFeedAthlete => a !== undefined);
    if (!athletes.some((a) => a.time !== undefined)) continue;
    rounds.push({ name: text((raw as { name?: unknown }).name, 40) ?? `Round ${rounds.length + 1}`, athletes });
  }
  if (rounds.length === 0) return { ok: false, error: "This results feed has no round with a runner who finished." };
  const feed: ResultsFeed = { kind: "kyogijo-results", version: 1, sport: "athletics", event: info.id, rounds };
  const title = text(d.title, 120);
  if (title !== undefined) feed.title = title;
  const credit = text(d.credit, 240);
  if (credit !== undefined) feed.credit = credit;
  return { ok: true, feed };
}

/** Read a feed from text (pasted, or a file's): the answer is a feed, or a sentence that says why not. */
export function resultsFeedFromText(input: string): ResultsFeedResult {
  if (input.length > RESULTS_LIMITS.bytes) return { ok: false, error: "This is too big to be a results feed (over 5 MB)." };
  let data: unknown;
  try {
    data = JSON.parse(input);
  } catch {
    return { ok: false, error: "This is not JSON." };
  }
  return readResultsFeed(data);
}

/** Why a results feed could not be loaded from an address. */
export class ResultsFeedError extends Error {
  readonly kind: "address" | "blocked" | "refused" | "busy" | "http" | "big" | "json" | "format";
  constructor(kind: ResultsFeedError["kind"], message: string) {
    super(message);
    this.name = "ResultsFeedError";
    this.kind = kind;
  }
}

/**
 * Read a results feed from an address the reader gave, with the reader's own browser: no cookie, no referrer, nothing kept. It throws a `ResultsFeedError` whose message says what went wrong: a source that does not
 * let pages on other sites read it (CORS), a refusal (401 or 403), too many requests (429), another status, too big, not JSON, not a feed.
 * @example
 * ```ts no-run
 * import { loadResultsFeed, roundsReplay } from "@johnmorrisdotca/kyogijo-stadiums/athletics";
 * const feed = await loadResultsFeed("https://example.org/100m.json");
 * const replay = roundsReplay(feed);
 * ```
 */
export async function loadResultsFeed(address: string, options: { fetch?: (url: string, init?: RequestInit) => Promise<Response>; signal?: AbortSignal; base?: string } = {}): Promise<ResultsFeed> {
  let url: URL;
  try {
    url = new URL(address.trim(), options.base);
  } catch {
    throw new ResultsFeedError("address", "This is not a web address (it needs to start with https://).");
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") throw new ResultsFeedError("address", "This is not a web address (it needs to start with https://).");
  const fetcher = options.fetch ?? ((u, init) => fetch(u, init));
  let answer: Response;
  try {
    answer = await fetcher(url.href, { signal: options.signal, credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" });
  } catch (error) {
    if ((error as Error)?.name === "AbortError") throw error;
    throw new ResultsFeedError("blocked", "The browser could not read this address: the source may not let pages on other sites read it (CORS), or it could not be reached. Paste its answer, or save it and choose the file.");
  }
  if (answer.status === 401 || answer.status === 403) throw new ResultsFeedError("refused", `The source refused the request (${answer.status}): it may need a sign-in or a key, or not allow this use.`);
  if (answer.status === 429) throw new ResultsFeedError("busy", "The source says it has had too many requests (429): wait before trying again.");
  if (!answer.ok) throw new ResultsFeedError("http", `The source answered ${answer.status}.`);
  const body = await answer.text();
  if (body.length > RESULTS_LIMITS.bytes) throw new ResultsFeedError("big", "The answer is too big to be a results feed (over 5 MB).");
  let data: unknown;
  try {
    data = JSON.parse(body);
  } catch {
    throw new ResultsFeedError("json", "The answer is not JSON.");
  }
  const read = readResultsFeed(data);
  if (!read.ok) throw new ResultsFeedError("format", read.error);
  return read.feed;
}

// ----- the rounds, played back to back

/** What `roundsReplay` is made with. */
export interface RoundsReplayOptions {
  /** The language of the words. English by default. */
  language?: Language;
  /** Seconds between two frames. 0.1 by default. */
  step?: number;
  /** Seconds the runners stand on the blocks before the gun. 2 by default. */
  lead?: number;
  /** Seconds the board stays after a race before the next one. 6 by default. */
  gap?: number;
  /** The metres at the end of the race that are played in slow motion. 20 by default; 0 for none. */
  slowMetres?: number;
  /** The speed of the slow motion. 0.25 by default. */
  slowSpeed?: number;
}

/** A runner on the board at a moment. */
export interface BoardRow {
  lane: number;
  name: string;
  country: string | undefined;
  /** The place, once the runner has finished; the status's word for a runner who did not. */
  place: number | undefined;
  /** The final time as it is written, once the runner has crossed the line. */
  time: string | undefined;
  reaction: string | undefined;
  status: "dq" | "dns" | "dnf" | undefined;
  note: string | undefined;
  /** The metres run. */
  run: number;
  /** The splits passed, as `{ distance, time }` written. */
  splits: { distance: number; time: string }[];
}

/** The results board of a moment of the rounds' replay. */
export interface ResultsBoard {
  /** The round on the board, from 0. */
  round: number;
  name: string;
  /** `waiting` before the gun, `running`, `finished` once everyone has crossed the line. */
  phase: "waiting" | "running" | "finished";
  /** The race clock, seconds from the gun: 0 before it, stopped at the last finish. */
  clock: number;
  rows: BoardRow[];
}

/** One round of the replay: where it sits on the timeline, and its race. */
export interface RoundPlay {
  name: string;
  /** The timeline's seconds of the start of its lead, of the gun and of the last finish. */
  start: number;
  gun: number;
  end: number;
  replay: RaceReplay;
  runners: (AthleticsRunner & { place?: number; note?: string; status?: "dq" | "dns" | "dnf"; country?: string })[];
  /** The seconds of the timeline in which the leader has the last metres to run, to the last finish: the slow motion's window. */
  slow: { from: number; to: number } | undefined;
}

/** The rounds of a feed played one after another. */
export interface RoundsReplay {
  timeline: ReplayTimeline & { frames: ReplayFrame[]; events: ReplayEvent[]; periods: ReplayPeriod[] };
  /** The drawing's options and the look of the first round's replay: every round is on the same track. */
  options: RaceReplay["options"];
  look: RaceReplay["look"];
  rounds: RoundPlay[];
  title: string;
  summary: string;
  /** Said beside the replay: the places between the known times are modelled. */
  note: string;
  credit: string | undefined;
  duration: number;
  /** The results board at a time of the timeline. */
  boardAt(t: number): ResultsBoard;
  /** The speed the replay should play at a time of the timeline: `slowSpeed` in a round's slow window, else 1. */
  speedAt(t: number): number;
}

const clockText = (seconds: number): string => {
  const hundredths = Math.round(seconds * 100);
  return `${Math.floor(hundredths / 100)}.${String(hundredths % 100).padStart(2, "0")}`;
};

/**
 * Every round of a results feed as one replay, back to back: the heats, the semi-finals and the final on the same track, each with its runners on the blocks for `lead` seconds, the gun, the race (each runner at his
 * reaction time and, between the known times, on the shape of a sprint: it is modelled), the finish and the board for `gap` seconds. The timeline has a period for each race, counted up from the gun, so a
 * scoreboard shows the race clock; `boardAt(t)` gives the results board; `speedAt(t)` the speed to play at, slower for the last metres. A runner who did not start or finish is on the board, not on the track.
 * @example
 * ```ts
 * import { roundsReplay } from "@johnmorrisdotca/kyogijo-stadiums/athletics";
 * const feed = { kind: "kyogijo-results" as const, version: 1 as const, sport: "athletics" as const, event: "100m" as const, rounds: [{ name: "Final", athletes: [{ lane: 4, name: "A", time: 9.9, reaction: 0.15 }, { lane: 5, name: "B", time: 10.1 }] }] };
 * const play = roundsReplay(feed);
 * console.log(play.rounds.length, play.boardAt(0).phase, play.boardAt(play.rounds[0].end + 1).rows.map((r) => `${r.place} ${r.time}`).join());
 * // 1 waiting 1 9.90,2 10.10
 * ```
 */
export function roundsReplay(feed: ResultsFeed, options: RoundsReplayOptions = {}): RoundsReplay {
  const language: Language = options.language === "ja" ? "ja" : "en";
  const words = wordsOf(language).athletics.data;
  const step = isNum(options.step) && options.step > 0 ? options.step : 0.1;
  const lead = isNum(options.lead) && options.lead >= 0 ? options.lead : 2;
  const gap = isNum(options.gap) && options.gap >= 0 ? options.gap : 6;
  const slowMetres = isNum(options.slowMetres) && options.slowMetres >= 0 ? options.slowMetres : 20;
  const slowSpeed = isNum(options.slowSpeed) && options.slowSpeed > 0 && options.slowSpeed <= 1 ? options.slowSpeed : 0.25;
  const info = raceById(feed.event);
  if (info === undefined || typeof info.distance !== "number") throw new RangeError(`The feed's event "${String(feed.event)}" is not a race that is replayed`);
  const total = info.distance;
  const frames: ReplayFrame[] = [];
  const events: ReplayEvent[] = [];
  const periods: ReplayPeriod[] = [];
  const rounds: RoundPlay[] = [];
  let first: RaceReplay | undefined;
  let offset = 0;
  feed.rounds.forEach((round, index) => {
    const placed = [...round.athletes].filter((a) => a.time !== undefined && a.status === undefined).sort((a, b) => (a.time as number) - (b.time as number));
    const places = new Map<number, number>();
    let last: number | undefined;
    let place = 0;
    placed.forEach((a, i) => {
      if (a.time !== last) place = i + 1;
      last = a.time;
      places.set(a.lane, a.place ?? place);
    });
    const runners = round.athletes.map((a) => ({
      lane: a.lane,
      name: a.name,
      time: a.time ?? 0,
      ...(a.country === undefined ? {} : { country: a.country }),
      ...(a.reaction === undefined ? {} : { reaction: a.reaction }),
      ...(a.splits === undefined ? {} : { splits: a.splits }),
      ...(a.status === undefined ? {} : { status: a.status }),
      ...(a.note === undefined ? {} : { note: a.note }),
      ...(places.has(a.lane) ? { place: places.get(a.lane) } : {}),
    }));
    const running = runners.filter((r) => r.time > 0 && r.status === undefined);
    const replay = raceReplay(running, { race: feed.event, step, language });
    first ??= replay;
    const gun = offset + lead;
    const end = gun + replay.duration;
    const stop = gun + replay.duration + 3.2;
    // The leader's way to the last metres: the first moment any runner has `slowMetres` to run.
    let slow: RoundPlay["slow"];
    if (slowMetres > 0 && slowMetres < total) {
      let from = Infinity;
      for (const r of running) {
        let lo = 0;
        let hi = r.time;
        for (let i = 0; i < 40; i += 1) {
          const mid = (lo + hi) / 2;
          if (distanceRun(r, total, mid) < total - slowMetres) lo = mid;
          else hi = mid;
        }
        from = Math.min(from, hi);
      }
      slow = { from: gun + from, to: end };
    }
    const id = (lane: number | string): string => `r${index + 1}-lane-${lane}`;
    const remap = (o: ReplayObject): ReplayObject => ({ ...o, id: id(String(o.id).replace("lane-", "")) });
    const start = replay.timeline.frames[0];
    for (let t = offset; t < gun - 1e-9; t += step) frames.push({ t: Math.round(t * 1000) / 1000, objects: start.objects.map(remap) });
    for (const f of replay.timeline.frames) frames.push({ t: Math.round((gun + f.t) * 1000) / 1000, objects: f.objects.map(remap) });
    const lastFrame = replay.timeline.frames[replay.timeline.frames.length - 1];
    const hold = Math.round((stop + gap) * 1000) / 1000;
    if (gap > 0) frames.push({ t: hold, objects: lastFrame.objects.map(remap) });
    for (const e of replay.timeline.events ?? []) {
      const by = typeof e.by === "string" ? id(e.by.replace("lane-", "")) : undefined;
      events.push({ ...e, t: Math.round((gun + e.t) * 1000) / 1000, ...(by === undefined ? {} : { by }) });
    }
    periods.push({ number: index + 1, start: gun, end: Math.max(end, gun + 1) });
    rounds.push({ name: round.name, start: offset, gun, end, replay, runners, slow });
    offset = hold + (gap > 0 ? step : 0);
  });
  events.sort((a, b) => a.t - b.t);
  const timeline = { frames, events, periods, clock: "up" as const, from: "athletics", units: "m" as const };
  const raceName = (info.name[language] ?? feed.event) as string;
  const board = (t: number): ResultsBoard => {
    let at = 0;
    rounds.forEach((r, i) => {
      if (t >= r.start) at = i;
    });
    const round = rounds[at];
    const since = t - round.gun;
    const rows: BoardRow[] = round.runners.map((r) => {
      const finished = r.status === undefined && r.time > 0 && since >= r.time;
      const run = r.status === undefined && r.time > 0 ? distanceRun(r, total, Math.max(0, since)) : 0;
      return {
        lane: r.lane,
        name: r.name,
        country: r.country,
        place: finished ? r.place : undefined,
        time: finished ? clockText(r.time) : undefined,
        reaction: r.reaction === undefined ? undefined : r.reaction.toFixed(3),
        status: r.status,
        note: finished ? r.note : undefined,
        run: Math.min(run, total),
        splits: (r.splits ?? []).filter((s) => since >= s.time).map((s) => ({ distance: s.distance, time: clockText(s.time) })),
      };
    });
    const done = since >= (round.end - round.gun);
    const phase = since < 0 ? "waiting" : done ? "finished" : "running";
    // On the way the order is the order on the track; at the end, the places; before the gun, the lanes.
    if (phase === "waiting") rows.sort((a, b) => a.lane - b.lane);
    else if (phase === "running") rows.sort((a, b) => b.run - a.run || a.lane - b.lane);
    else rows.sort((a, b) => (a.place ?? 99) - (b.place ?? 99) || a.lane - b.lane);
    return { round: at, name: round.name, phase, clock: Math.max(0, Math.min(since, round.end - round.gun)), rows };
  };
  return {
    timeline,
    options: (first as RaceReplay).options,
    look: (first as RaceReplay).look,
    rounds,
    title: feed.title ?? fill(words.replay, { race: raceName }),
    summary: fill(rounds.length === 1 ? words.summaryReplay : words.summaryRounds, { n: rounds.length === 1 ? rounds[0].runners.length : rounds.length, race: raceName }),
    note: words.modelled,
    credit: feed.credit,
    duration: offset,
    boardAt: board,
    speedAt: (t) => (rounds.some((r) => r.slow !== undefined && t >= r.slow.from && t < r.slow.to) ? slowSpeed : 1),
  };
}

/** The board as an HTML table: place, lane, athlete, country, time, reaction. Every cell is escaped. */
export function boardTable(board: ResultsBoard, language: Language = "en"): string {
  const c = wordsOf(language).athletics.data.columns;
  const row = (r: BoardRow): string =>
    `<tr><td>${r.place ?? (r.status === undefined ? "" : esc(r.status.toUpperCase()))}</td><td>${r.lane}</td><td>${esc(r.name)}</td><td>${esc(r.country ?? "")}</td><td>${esc(r.time ?? "")}${r.note === undefined ? "" : ` ${esc(r.note)}`}</td><td>${esc(r.reaction ?? "")}</td></tr>`;
  return `<table><caption>${esc(board.name)}</caption><thead><tr><th>${esc(c.place)}</th><th>${esc(c.lane)}</th><th>${esc(c.athlete)}</th><th>${esc(c.country)}</th><th>${esc(c.time)}</th><th>${esc(c.reaction)}</th></tr></thead><tbody>${board.rows.map(row).join("")}</tbody></table>`;
}
