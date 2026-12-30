import { describe, expect, it, vi } from "vitest";
import { raceClocks, type RaceFrame } from "./circuits.race.clock.ts";
import { raceAt, raceFromFeed, simulateRace, type CircuitRace } from "./circuits-entry.ts";
import { SOUND_TAIL, createKyogijoSound, type SoundFetch } from "./sound.dom.ts";
import { fakeAudio, fakeDoc } from "./sound.fixture.ts";
import { raceCues, raceEngines } from "./sound.race.ts";

const feed = raceFromFeed({
  kind: "kyogijo-race",
  version: 1,
  laps: 3,
  cars: [{ id: "b" }, { id: "a" }],
  crossings: [
    { car: "a", lap: 1, t: 100 },
    { car: "b", lap: 1, t: 101 },
    { car: "a", lap: 2, t: 197 },
    { car: "b", lap: 2, t: 220 },
    { car: "a", lap: 3, t: 294 },
    { car: "b", lap: 3, t: 318 },
  ],
  pits: [{ car: "b", in: 195, out: 218, stop: 2.4 }],
});

function frame(race: CircuitRace, t: number, reason: RaceFrame["reason"] = "tick"): RaceFrame {
  return {
    race,
    moment: raceAt(race, t),
    at: raceAt,
    zoom: 1,
    state: { t, duration: race.duration, playing: true, ended: false, speed: 1, loop: false, markers: false, labels: false, tower: false, overlay: false, follow: "off", followHeld: false, motion: "smooth" },
    box: { x: 0, y: 0, w: 4000, h: 4000 },
    place: (point) => point,
    inSight: true,
    reason,
  };
}

function make() {
  const audio = fakeAudio();
  const create = vi.fn(() => audio.context);
  const fetch = vi.fn<SoundFetch>();
  const page = fakeDoc();
  const cues: string[] = [];
  const sound = createKyogijoSound({ sport: "racing", level: "auto", audio: create, fetch, files: { murmur: "crowd", cheer: "cheer" }, doc: page.doc, onCue: ({ voice, t }) => cues.push(`${voice} ${t}`) });
  let current = frame(feed, 0, "sync");
  current.state.playing = false;
  const view = { race: feed, state: () => current.state, moment: () => current.moment };
  let hear: ((next: RaceFrame) => void) | undefined;
  raceClocks.set(view, (listener) => {
    hear = listener;
    listener(current);
    return () => { hear = undefined; };
  });
  sound.followRace(view);
  const send = (next: RaceFrame) => {
    current = next;
    audio.context.currentTime += 1;
    hear?.(current);
  };
  return { sound, audio, create, fetch, page, cues, send };
}

describe("a circuit's sound", () => {
  it("waits for Sound and Play, then follows the feed from lights out to the flag", async () => {
    const { sound, audio, create, fetch, cues, send } = make();
    send(frame(feed, 1));
    expect(create).not.toHaveBeenCalled();
    expect(cues).toEqual([]);
    const grid = frame(feed, 0, "seek");
    grid.state.playing = false;
    send(grid);
    await sound.enable();
    expect(sound.state().quiet).toBe("paused");
    expect(audio.running()).toEqual([]);
    send(frame(feed, 0, "sync"));
    send(frame(feed, 1));
    expect(audio.running().filter((n) => n.loop)).toHaveLength(5);
    expect(audio.running().filter((n) => n.type === "sawtooth")).toHaveLength(7);
    expect(audio.context.nodes.some((n) => n.frequency?.calls.some(([kind, hz]) => kind === "linear" && hz === 520))).toBe(true);
    send(frame(feed, 100));
    send(frame(feed, 197));
    send(frame(feed, 205));
    const limiter = audio.running().filter((n) => n.type === "sawtooth").at(-1)!;
    expect(limiter.connected[0].connected[0].gain?.calls.at(-1)?.[1]).toBeGreaterThan(0);
    send(frame(feed, 206));
    send(frame(feed, 207));
    send(frame(feed, 294));
    send(frame(feed, 295));
    expect(cues).toEqual(["rev 0", "pass-by 100", "swell 100", "cheer 197", "wheel-guns 205.3", "flag 294", "swell 294"]);
    expect(sound.state().heard).toBe("roar");
    expect(audio.context.nodes.some((n) => n.type === "bandpass" && n.frequency?.value === 1800)).toBe(true);
    expect(audio.context.nodes.some((n) => n.type === "highpass" && n.frequency?.value === 950)).toBe(true);
    expect(fetch).not.toHaveBeenCalled();
    expect(audio.context.decodes).toBe(0);
    expect(create).toHaveBeenCalledTimes(1);
    sound.destroy();
  });

  it("drops cues on a seek, a pause, a new feed and while out of sight, muted or hidden", async () => {
    const { sound, audio, page, cues, send } = make();
    await sound.enable();
    send(frame(feed, 300, "seek"));
    send(frame(feed, 0, "seek"));
    const paused = frame(feed, 1);
    paused.state.playing = false;
    send(paused);
    expect(audio.running()).toEqual([]);
    send(frame(feed, 1, "sync"));
    const away = frame(feed, 100);
    away.inSight = false;
    send(away);
    expect(sound.state().quiet).toBe("out-of-sight");
    expect(audio.running()).toEqual([]);
    send(frame(feed, 100, "sync"));
    sound.setVolume(0);
    send(frame(feed, 197));
    expect(audio.context.state).toBe("suspended");
    sound.setVolume(0.5);
    page.hide(true);
    send(frame(feed, 206));
    expect(audio.running()).toEqual([]);
    page.hide(false);
    const replacement = { ...feed };
    send(frame(replacement, 295));
    expect(cues).toEqual([]);
    send(frame(replacement, 0, "loop"));
    expect(cues).toEqual(["rev 0"]);
    sound.disable();
    send(frame(feed, 300));
    expect(cues).toEqual(["rev 0"]);
    await sound.enable();
    send(frame(feed, 300, "destroy"));
    expect(sound.state().following).toBe(false);
    expect(audio.running()).toEqual([]);
    sound.destroy();
  });

  it("lets the flag and crowd sound out on the last tick, until the timer, a seek or a restart", async () => {
    vi.useFakeTimers();
    const { sound, audio, cues, send } = make();
    try {
      await sound.enable();
      const finish = frame(feed, feed.duration);
      finish.state.playing = false;
      finish.state.ended = true;
      send(frame(feed, 293, "seek"));
      send(finish);
      expect(cues).toEqual(["flag 294", "swell 294"]);
      expect(sound.state()).toMatchObject({ quiet: "paused", audible: true });
      vi.advanceTimersByTime(SOUND_TAIL * 1000);
      expect(audio.running()).toEqual([]);
      send(frame(feed, 293, "seek"));
      send(finish);
      const seek = frame(feed, 200, "seek");
      seek.state.playing = false;
      send(seek);
      expect(audio.running()).toEqual([]);
      send(frame(feed, 293, "seek"));
      send(finish);
      send(frame(feed, 0, "seek"));
      send(frame(feed, 1));
      expect(cues.at(-1)).toBe("rev 0");
      expect(vi.getTimerCount()).toBe(0);
    } finally {
      sound.destroy();
      vi.useRealTimers();
    }
  });

  it("plays the finish before the next start and calls lights out once even at an exact wrap", async () => {
    const { sound, cues, send } = make();
    await sound.enable();
    send(frame(feed, 293, "seek"));
    send(frame(feed, 0, "loop"));
    send(frame(feed, 0, "sync"));
    send(frame(feed, 1));
    expect(cues).toEqual(["flag 294", "swell 294", "rev 0"]);
    send(frame(feed, 293, "seek"));
    send(frame(feed, 210, "loop"));
    expect(cues.slice(3)).toEqual(["flag 294", "swell 294", "rev 0", "cheer 197", "wheel-guns 205.3"]);
    sound.destroy();
  });

  it("keeps the start rev and the same loops on a feed refresh at the same time", async () => {
    const { sound, audio, cues, send } = make();
    await sound.enable();
    send(frame(feed, 0, "sync"));
    send(frame(feed, 1));
    const sources = audio.running();
    const replacement = { ...feed };
    send(frame(replacement, 1, "sync"));
    expect(audio.running()).toEqual(sources);
    send(frame(replacement, 100));
    expect(cues).toEqual(["rev 0", "pass-by 100", "swell 100"]);
    sound.destroy();
  });

  it("keeps a drive-through and the end of a live feed free of stop and finish cues", () => {
    const live = {
      ...feed,
      flag: feed.duration + 1,
      finish: [undefined, undefined],
      stops: [[{ ...feed.stops[0][0], stop: 0 }], []],
    };
    expect(raceCues(frame(live, 204), frame(live, 208))).toEqual([]);
    expect(raceCues(frame(live, 293), frame(live, 295))).toEqual([]);
    expect(raceCues(frame(feed, 1), frame(live, 100))).toEqual([]);
  });

  it("plays the wheel guns at the first still sample of a simulated stop", () => {
    const race = simulateRace({ circuit: "las-vegas", laps: 50 });
    const index = race.stops.findIndex((stops) => stops.length > 0);
    const stop = race.stops[index][0];
    const lane = race.pit[index];
    const at = lane.findIndex((p, i) => i >= stop.in && i < stop.out && p === lane[i + 1]);
    expect(at).toBeGreaterThan(stop.in);
    const cues = raceCues(frame(race, at - 0.1), frame(race, at + 0.1));
    expect(cues).toContainEqual({ kind: "pit", voice: "wheel-guns", t: at });
  });

  it("raises the pitch on approach, lowers it on departure and lifts the leader while following", () => {
    const { context, running } = fakeAudio();
    const engines = raceEngines(context, context.destination);
    const saws = running();
    const pitch = () => saws[3].frequency!.calls.at(-1)![1];
    const gain = (i: number) => saws[i].connected[0].connected[0].gain!.calls.at(-1)![1];
    const race = { ...feed, distance: feed.distance.map(() => Float64Array.from([0, 40, 80, 120, 160, 200])) };
    const pass = (t: number, x: number, other: number) => {
      const next = frame(race, t);
      next.shot = { x: 0, y: 0, zoom: 2 };
      next.moment.standings[0].at = [x, 0];
      next.moment.standings[1].at = [other, 0];
      return next;
    };
    engines.update(pass(1, -200, 4000));
    const first = pitch();
    const thin = gain(0);
    engines.update(pass(2, 0, 200));
    expect(pitch()).toBeGreaterThan(first);
    expect(gain(0)).toBeGreaterThan(thin);
    const departure = pass(3, 200, 4000);
    engines.update(departure);
    expect(pitch()).toBeLessThan(first);
    const normal = gain(3);
    departure.zoom = 2;
    engines.update(departure);
    expect(gain(3)).toBeCloseTo(0.13 / (1 + (200 / 250) ** 2));
    departure.zoom = 1;
    departure.state.follow = "leader";
    engines.update(departure);
    expect(gain(3)).toBeGreaterThan(normal);
    departure.state.followHeld = true;
    engines.update(departure);
    expect(gain(3)).toBe(normal);
    const slow = pitch();
    race.distance[0][5] = 240;
    engines.update(pass(4, 200, 4000));
    expect(pitch()).toBeGreaterThan(slow);
    engines.stop();
    expect(running()).toEqual([]);
  });
});
