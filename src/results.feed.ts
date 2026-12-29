import { FeedError, feedText } from "./feeds.core.ts";
import { parseTime } from "./pool.race.ts";

/** A time from the signal, at a distance in metres. */
export interface ResultSplit {
  distance: number;
  time: number;
}

/** One finisher. A missing reaction is estimated for the motion only. */
export interface LaneResult {
  lane: number;
  athlete: string;
  nation?: string;
  reaction?: number;
  splits?: readonly ResultSplit[];
  time: number;
}

/** The open results timeline. All times are in seconds from the signal, to at most three decimal places. */
export interface ResultsFeed {
  kind: "kyogijo-results";
  version: 1;
  sport: "athletics" | "swimming";
  distance: number;
  lanes: readonly LaneResult[];
}

function record(value: unknown): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) throw new FeedError("format", "expected an object in the results");
  return value as Record<string, unknown>;
}

function resultSeconds(value: unknown): number | undefined {
  const time = parseTime(value);
  if (time === undefined) return undefined;
  const seconds = Math.round(time * 1000) / 1000;
  return typeof value === "number" && time !== seconds ? undefined : seconds;
}

/** Check the whole field before making frames. A bad split would put a mark in the wrong place. */
export function readResults(json: unknown): ResultsFeed {
  const { kind, version, sport, distance, lanes } = record(json);
  if (kind !== "kyogijo-results" || version !== 1) throw new FeedError("format", "expected kyogijo-results version 1");
  if (sport !== "athletics" && sport !== "swimming") throw new FeedError("format", "expected athletics or swimming");
  const pool = sport === "swimming";
  if (typeof distance !== "number" || (pool ? distance < 50 || distance > 1500 || distance % 50 !== 0 : ![100, 200, 400].includes(distance))) {
    throw new FeedError("format", "use 100, 200 or 400 m on the track, or 50 to 1500 m in lengths of 50 m in the pool");
  }
  if (!Array.isArray(lanes) || lanes.length === 0) throw new FeedError("empty", "the race needs a list of finishers");
  if (lanes.length > (pool ? 10 : 8)) throw new FeedError("format", "too many finishers for the lanes");
  const seen = new Set<number>();
  const rows = Array.from(lanes, (value: unknown) => {
    const row = record(value);
    const lane = row.lane;
    if (typeof lane !== "number" || !Number.isInteger(lane) || lane < (pool ? 0 : 1) || lane > (pool ? 9 : 8) || seen.has(lane)) {
      throw new FeedError("format", "each finisher needs a different lane, 1 to 8 on the track or 0 to 9 in the pool");
    }
    seen.add(lane);
    const athlete = feedText(row.athlete);
    const nation = feedText(row.nation, 12);
    if (athlete === undefined || (row.nation !== undefined && nation === undefined)) throw new FeedError("format", `lane ${lane} needs an athlete's name and a nation if given`);
    const time = resultSeconds(row.time);
    const reaction = row.reaction === undefined ? undefined : resultSeconds(row.reaction);
    if (time === undefined || time <= 0 || time > (pool ? 3600 : 300) || (row.reaction !== undefined && (reaction === undefined || reaction >= time))) {
      throw new FeedError("format", `lane ${lane} needs a finish time after the reaction`);
    }
    const splits: ResultSplit[] = [];
    if (row.splits !== undefined) {
      if (!Array.isArray(row.splits) || row.splits.length > 100) throw new FeedError("format", `lane ${lane} needs a list of up to 100 splits`);
      let lastTime = reaction ?? 0;
      let lastDistance = 0;
      for (const value of row.splits) {
        const split = record(value);
        const d = split.distance;
        const t = resultSeconds(split.time);
        if (typeof d !== "number" || !Number.isFinite(d) || d <= lastDistance || d >= distance || (pool && d % 50 !== 0) || t === undefined || t <= lastTime || t >= time) {
          throw new FeedError("format", `lane ${lane} needs increasing distances and times before the finish`);
        }
        splits.push({ distance: d, time: t });
        lastTime = t;
        lastDistance = d;
      }
    }
    // A name cut in the middle of a pair must still be safe to encode in the board image.
    return {
      lane,
      athlete: athlete.replace(/[\uD800-\uDFFF]/gu, "�"),
      nation: nation?.replace(/[\uD800-\uDFFF]/gu, "�"),
      reaction,
      time,
      splits,
    };
  });
  return { kind, version, sport, distance, lanes: rows };
}

/** Read a results file or pasted text. */
export function readResultsText(text: string): ResultsFeed {
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    throw new FeedError("format", "not JSON: the results could not be read");
  }
  return readResults(json);
}
