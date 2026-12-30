import type { RaceState } from "./circuits.race.dom.ts";
import type { RaceMoment, raceAt } from "./circuits.race.moment.ts";
import type { CircuitRace } from "./circuits.race.ts";
import type { Pt } from "./crowd.ts";
import type { FollowBox, FollowShot } from "./replay.follow.ts";

export interface RaceFrame {
  race: CircuitRace;
  moment: RaceMoment;
  at: typeof raceAt;
  state: RaceState;
  inSight: boolean;
  shot?: FollowShot;
  zoom: number;
  box: FollowBox;
  place: (point: Pt) => Pt;
  reason: "sync" | "tick" | "seek" | "loop" | "destroy";
}

// The sound shares the view's clock and its already computed standings, even when a feed replaces the race.
export const raceClocks = new WeakMap<object, (hear: (frame: RaceFrame) => void) => () => void>();
