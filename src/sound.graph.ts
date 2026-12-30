import type { SoundMix } from "./sound.mix.ts";
import type { raceEngines } from "./sound.race.ts";
import type { SoundLayer } from "./sound.sets.ts";

export interface Graph {
  master: GainNode;
  mix: GainNode;
  wet: GainNode;
  dry: GainNode;
  convolver: ConvolverNode;
  decay: number;
  layers: Map<SoundLayer, { source: AudioBufferSourceNode; gain: GainNode }>;
  swell: { source: AudioBufferSourceNode; gain: GainNode } | undefined;
  cues: GainNode;
  engines?: ReturnType<typeof raceEngines>;
}

type Loop = (ctx: BaseAudioContext, layer: SoundLayer, into: AudioNode) => AudioBufferSourceNode;

/** Lay the bed of the surface into the graph: a loop for each of its layers, and the roar's swell. */
export function layBed(ctx: BaseAudioContext, g: Graph, mix: SoundMix, loop: Loop): void {
  // A race lays its engines over the crowd and its cues, so its bus leaves room for them: full volume stays under -1 dBFS.
  g.mix.gain.value = mix.bed.id === "circuit" ? 0.6 : 1;
  for (const layer of mix.bed.layers) {
    const gain = ctx.createGain();
    gain.gain.value = mix.layers[layer] * mix.gain;
    gain.connect(g.mix);
    g.layers.set(layer, { gain, source: loop(ctx, layer, gain) });
  }
  if (mix.bed.layers.includes("roar")) {
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.connect(g.mix);
    g.swell = { gain, source: loop(ctx, "roar", gain) };
  }
}

export function clearBed(g: Graph): void {
  for (const { source, gain } of [...g.layers.values(), ...(g.swell === undefined ? [] : [g.swell])]) {
    source.stop();
    source.disconnect();
    gain.disconnect();
  }
  g.layers.clear();
  g.swell = undefined;
}

/** Make the graph and start the bed: when the sound becomes heard. */
export function openGraph(ctx: BaseAudioContext, mix: SoundMix, volume: number, echo: AudioBuffer, loop: Loop): Graph {
  const master = ctx.createGain();
  master.gain.value = volume;
  master.connect(ctx.destination);
  const mixBus = ctx.createGain();
  const dry = ctx.createGain();
  const wet = ctx.createGain();
  const convolver = ctx.createConvolver();
  convolver.buffer = echo;
  dry.gain.value = 1 - mix.wet;
  wet.gain.value = mix.wet;
  mixBus.connect(dry);
  mixBus.connect(convolver);
  convolver.connect(wet);
  dry.connect(master);
  wet.connect(master);
  const cues = ctx.createGain();
  cues.gain.value = 0.9;
  cues.connect(mixBus);
  const graph: Graph = { master, mix: mixBus, dry, wet, convolver, decay: mix.decay, layers: new Map(), swell: undefined, cues };
  layBed(ctx, graph, mix, loop);
  return graph;
}

/** Stop the bed and take the graph away: when the sound stops being heard. */
export function closeGraph(graph: Graph): void {
  graph.engines?.stop();
  clearBed(graph);
  for (const node of [graph.cues, graph.mix, graph.dry, graph.wet, graph.convolver, graph.master]) node.disconnect();
}
