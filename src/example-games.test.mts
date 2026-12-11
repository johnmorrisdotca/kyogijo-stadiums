// The index of the examples' games (examples/games/index.json): each entry names a file beside it, played on the surface the file says, in the frame its timeline is in; and the demo's reader of it
// keeps only whole entries, so that a page offers Play a game on exactly the surfaces that have one.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SPORTS } from "./index.ts";
import { FRAMES } from "./frames-entry.ts";
import { gameColours, gameFromFeed, gameOptions, gameTimeline, gamesFor, periodAt, readIndex, scoreAt } from "../demo/game.js";
import { readFeed } from "./feeds.ts";

const raw = JSON.parse(readFileSync("examples/games/index.json", "utf8"));
const games = readIndex(raw);

describe("the index of the example games", () => {
  it("reads every entry of the file, and each names a game of its own surface and frame", () => {
    expect(games.length).toBe(raw.games.length);
    expect(games.length).toBeGreaterThan(0);
    for (const entry of games) {
      expect(SPORTS).toContain(entry.sport);
      const path = `examples/games/${entry.file}`;
      expect(existsSync(path)).toBe(true);
      const game = JSON.parse(readFileSync(path, "utf8"));
      expect(game.kind).toBe("kyogijo-game");
      expect(game.sport).toBe(entry.sport);
      expect(game.timeline.from).toBe(entry.frame);
      expect(FRAMES[entry.frame]?.sport).toBe(entry.sport);
    }
  });

  it("lists every file of the folder", () => {
    const listed = games.map((g) => g.file).sort();
    expect(readdirSync("examples/games").filter((name) => name.endsWith(".json") && name !== "index.json").sort()).toEqual(listed);
  });

  it("finds the games of a surface: the rink has one today, and a line for another surface is all it takes to give it one", () => {
    expect(gamesFor(games, "nhl").map((g) => g.id)).toEqual(["canada-japan"]);
    expect(gamesFor(games, "tennis")).toEqual([]);
    const more = readIndex({ ...raw, games: [...raw.games, { id: "a-rally", sport: "tennis", file: "a-rally.json", frame: "tennis-feet", title: { en: "A rally", ja: "ラリー" } }] });
    expect(gamesFor(more, "tennis").map((g) => g.id)).toEqual(["a-rally"]);
  });

  it("leaves out an entry that is not whole, a second of one id, and anything that is not an index", () => {
    const good = raw.games[0];
    const read = readIndex({
      ...raw,
      games: [
        good, { ...good }, { ...good, id: "x", file: "../secret.json" }, { ...good, id: "y", title: { en: "Only English" } }, { ...good, id: "z", sport: "NHL" },
        { ...good, id: 42 }, { ...good, id: "numeric-sport", sport: 42 }, { ...good, id: "object-file", file: { toString: "sample.json" } }, null, "canada-japan",
      ],
    });
    expect(read.map((g) => g.id)).toEqual(["canada-japan"]);
    for (const wrong of [null, [], {}, { ...raw, kind: "kyogijo-game" }, { ...raw, version: 2 }, { ...raw, games: {} }]) expect(readIndex(wrong)).toEqual([]);
  });
});

describe("loading an example game", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("shares the index and a game request, and plays the first entry by default", async () => {
    vi.resetModules();
    const { GAMES_URL, loadGames, loadGame } = await import("../demo/game.js");
    const sample = { title: "A sample game" };
    const fetch = vi.fn(async (url: string) => Response.json(url === GAMES_URL ? raw : sample));
    vi.stubGlobal("fetch", fetch);

    const index = loadGames();
    expect(loadGames()).toBe(index);
    const [entry] = await index;
    const requested = loadGame(entry);
    expect(loadGame(entry)).toBe(requested);
    await expect(loadGame(undefined)).resolves.toEqual(sample);
    await expect(requested).resolves.toEqual(sample);
    expect(fetch.mock.calls).toEqual([[GAMES_URL], [`examples/games/${entry.file}`]]);
  });

  it("lets a game retry after a failed transfer", async () => {
    vi.resetModules();
    const { loadGame } = await import("../demo/game.js");
    const fetch = vi.fn<() => Promise<Response>>()
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockResolvedValueOnce(Response.json({ title: "Available again" }));
    vi.stubGlobal("fetch", fetch);
    await expect(loadGame(games[0])).rejects.toThrow("503");
    await expect(loadGame(games[0])).resolves.toEqual({ title: "Available again" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("offers no game when the index cannot be read", async () => {
    vi.resetModules();
    const { loadGame, loadGames } = await import("../demo/game.js");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Unavailable")));
    await expect(loadGames()).resolves.toEqual([]);
    await expect(loadGame(undefined)).rejects.toThrow("no game in the index");
  });
});

it("turns a reader's feed into a replay with teams, labels, score and clock", () => {
  const feed = readFeed({
    kind: "kyogijo-game",
    sport: "nhl",
    teams: { home: { name: "Owls", color: "#345678" }, away: { abbr: "FOX" } },
    rosters: { home: [{ id: "a", name: "Ari", number: 7 }] },
    timeline: {
      clock: "up",
      frames: [{ t: 3, objects: [{ id: "a", team: "home", x: 0, y: 0 }] }, { t: 8, objects: [] }],
      events: [{ t: 7, kind: "goal", team: "home", by: "a" }],
    },
  });
  const game = gameFromFeed(feed, { home: "Home", away: "Away" });
  expect(game.periods).toEqual([{ number: 1, start: 3, end: 8 }]);
  expect(gameColours(game)).toEqual({ layerHome: "#345678", layerAway: undefined });
  expect(scoreAt(game, 6.9)).toEqual({ home: 0, away: 0 });
  const score = scoreAt(game, 7);
  expect(gameOptions(game, "ja", score, periodAt(game, 7))).toMatchObject({
    sport: "nhl", home: { name: "Owls", score: 1 }, away: { name: "FOX", score: 0 }, homeSide: "left",
  });
  const goalWords = ({ team, name }) => `${team}: ${name}`;
  const timeline = gameTimeline(game, "ja", goalWords);
  expect(timeline.clock).toBe("up");
  expect(timeline.frames[0].objects[0].label).toBe("Ari");
  expect(timeline.events[0].label).toBe("Owls: Ari");
  expect(gameTimeline(game, "ja", goalWords)).toBe(timeline);
  expect(gameTimeline(game, "en", goalWords)).not.toBe(timeline);
});
