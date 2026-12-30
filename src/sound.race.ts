import type { RaceFrame } from "./circuits.race.clock.ts";
import type { RaceMoment } from "./circuits.race.moment.ts";
import type { CircuitRace, RaceStop } from "./circuits.race.ts";
import type { SoundCue } from "./sound.mix.ts";
import { SOUND_SETS, type CueKind } from "./sound.sets.ts";

// A simulation holds the car at the box. A feed may give just the two ends of the lane and the time stopped.
function atBox(race: CircuitRace, index: number, stop: RaceStop): number {
  const lane = race.pit[index];
  const first = Math.ceil(stop.in / race.sample);
  const last = Math.min(lane.length - 1, Math.floor(stop.out / race.sample));
  for (let i = first; i < last; i++) {
    if (lane[i] === lane[i + 1]) return i * race.sample;
  }
  return stop.in + Math.max(0, stop.out - stop.in - stop.stop) / 2;
}

function crossed(race: CircuitRace, before: RaceMoment, moment: RaceMoment, started: boolean): SoundCue[] {
  const from = before.t;
  const to = moment.t;
  const cues: SoundCue[] = [];
  const add = (kind: CueKind, t: number): void => {
    for (const voice of SOUND_SETS.racing.cues[kind] ?? []) cues.push({ kind, t, voice });
  };
  if (from === 0 && !started) add("lights-out", 0);
  if (to <= from) return cues;
  const leader = before.standings[0];
  const first = moment.standings[0];
  if (!moment.flag && leader?.status === "running" && first?.status === "running" && leader.index !== first.index) {
    const passed = moment.standings.find((line) => line.index === leader.index);
    if (passed?.status === "running") add("lead-change", to);
  }
  const best = moment.fastest;
  if (best !== undefined && best.time < (before.fastest?.time ?? Infinity)) add("fastest-lap", race.crossings[best.index][best.lap - 1]);
  for (const line of moment.standings) {
    for (const stop of race.stops[line.index]) {
      if (stop.stop <= 0 || stop.in > to || stop.out <= from) continue;
      const t = atBox(race, line.index, stop);
      if (t > from && t <= to) add("pit", t);
    }
  }
  if (from < race.flag && to >= race.flag) add("flag", race.flag);
  return cues.sort((a, b) => a.t - b.t);
}

export function raceCues(before: RaceFrame, frame: RaceFrame, started = before.reason === "loop"): SoundCue[] {
  const { race, moment } = frame;
  if (race !== before.race) return [];
  if (frame.reason === "loop") {
    return [
      ...crossed(race, before.moment, frame.at(race, race.duration), started),
      ...crossed(race, frame.at(race, 0), moment, false),
    ];
  }
  if (frame.reason !== "tick" || moment.t <= before.moment.t) return [];
  return crossed(race, before.moment, moment, started);
}

// A few continuous voices cover the whole field. No new sources are needed as cars pass.
export function raceEngines(ctx: BaseAudioContext, out: AudioNode) {
  const bank = (ratios: number[], cutoff: number) => {
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = cutoff;
    const amp = ctx.createGain();
    amp.gain.value = 0;
    filter.connect(amp);
    amp.connect(out);
    const saws = ratios.map(() => {
      const saw = ctx.createOscillator();
      saw.type = "sawtooth";
      saw.connect(filter);
      saw.start();
      return saw;
    });
    return {
      set(hz: number, gain: number) {
        const now = ctx.currentTime;
        amp.gain.setTargetAtTime(gain, now, 0.05);
        filter.frequency.setTargetAtTime(cutoff + hz * 3, now, 0.08);
        saws.forEach((saw, i) => saw.frequency.setTargetAtTime(hz * ratios[i], now, 0.04));
      },
      stop() {
        for (const saw of saws) saw.stop();
        filter.disconnect();
        amp.disconnect();
      },
    };
  };
  const field = bank([0.98, 1.01, 1.04], 420);
  const near = bank([0.994, 1.006], 720);
  const limiter = bank([1, 1.02], 280);
  const distances = new Map<number, number>();
  let last: RaceFrame | undefined;
  return {
    update(frame: RaceFrame) {
      const { race, moment, box, shot, place, state } = frame;
      const zoom = frame.zoom * (shot?.zoom ?? 1);
      const x = shot?.x ?? box.x + box.w / 2;
      const y = shot?.y ?? box.y + box.h / 2;
      const radius = Math.max(1, Math.min(box.w, box.h) / (4 * zoom));
      if (last?.race !== race) distances.clear();
      const dt = frame.reason === "tick" && last?.race === race ? moment.t - last.moment.t : 0;
      const following = state.follow === "leader" && !state.followHeld;
      let density = 0;
      let pitch = 0;
      let closest = 0;
      let passing = 0;
      let pits = 0;
      for (const line of moment.standings) {
        if (line.status === "out" || line.status === "finished") continue;
        const [px, py] = place(line.at);
        const distance = Math.hypot(px - x, py - y);
        const weight = 1 / (1 + (distance / radius) ** 2);
        const previous = distances.get(line.index);
        distances.set(line.index, distance);
        if (line.status === "pit") {
          pits += weight;
          continue;
        }
        const samples = race.distance[line.index];
        const i = Math.max(0, Math.min(samples.length - 2, Math.floor(moment.t / race.sample)));
        const speed = Math.max(0, Math.min(100, ((samples[i + 1] ?? samples[i]) - samples[i]) / race.sample));
        const approach = dt > 0 && previous !== undefined ? (previous - distance) / dt : 0;
        const shift = Math.max(-0.23, Math.min(0.23, approach / 1125));
        const hz = (80 + speed * 3.4) * (1 + shift);
        pitch += weight * hz;
        density += weight;
        if (weight > closest || (following && line.position === 1)) {
          closest = following && line.position === 1 ? 1 : weight;
          passing = hz;
        }
      }
      const lift = following ? 1.4 : 1;
      field.set(pitch / Math.max(0.01, density), lift * 0.09 * Math.min(1, Math.sqrt(density / 6)));
      near.set(passing, lift * 0.13 * closest);
      limiter.set(142, 0.1 * Math.min(1, pits));
      last = frame;
    },
    stop() {
      field.stop();
      near.stop();
      limiter.stop();
    },
  };
}
