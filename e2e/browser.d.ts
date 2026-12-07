import type { KyogijoRace, RaceViewSettings } from "../src/circuits-entry.ts";
import type { mountDistrictRace } from "../src/district-entry.ts";
import type { Flythrough } from "../src/flythrough-entry.ts";
import type { KyogijoMount, KyogijoReplay } from "../src/mount-entry.ts";
import type { ReplayTimeline } from "../src/replay.types.ts";
import type { GovernorTuning, KyogijoTurn, TurnReplaySettings, TurnSettings } from "../src/turn-entry.ts";

type ReplayTestSettings = { view?: TurnSettings; replay?: TurnReplaySettings };

declare global {
  interface Window {
    flythrough: Flythrough;
    __audio: {
      contexts: number;
      resumes: number;
      suspends: number;
      decodes: number;
      state: string;
      sources: number;
      running: number;
      tones: number[];
      cues: number[];
    };
    __boardWrites: number;
    __copied: string | null;
    __counts: { asked: number; most: number; now?: number; frame?: number; inNow: number };
    __flat: KyogijoReplay;
    __followView: KyogijoTurn | KyogijoMount;
    __frames: number;
    __frameStats: { asked: number; inFrame: Map<number, number>; now?: number };
    __game: { timeline: ReplayTimeline };
    __game3d: KyogijoReplay;
    __kyogijoQualityTuning: Partial<GovernorTuning>;
    __last: number;
    __listeners: () => number;
    __listening: () => (string | undefined)[];
    __loops: number;
    __mountFollow: (kind: string, settings?: ReplayTestSettings, timeline?: ReplayTimeline) => void;
    __mountRace: (settings?: RaceViewSettings) => void;
    __mountReplay: (timeline?: ReplayTimeline, settings?: ReplayTestSettings) => void;
    __outside: string[];
    __pending: () => number;
    __ready: number;
    __painted: number;
    __printed: number;
    __puts: number;
    __race: KyogijoRace | ReturnType<typeof mountDistrictRace>;
    __circuitRace: KyogijoRace;
    __circuitRace3d: KyogijoRace;
    __replay: KyogijoReplay;
    __replayWrites: string[];
    __shift: number | null;
    __shifts: { value: number; at: number; sources: string[] }[];
    __short: ReplayTimeline;
    __track: (ms: number) => Promise<{ cx: number; cy: number; size: number; at: number }[]>;
    __view: KyogijoTurn;
    __writes: number;
    webkitAudioContext: typeof AudioContext;
  }
}
