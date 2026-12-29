import { describe, expect, it } from "vitest";
import { planDistrict, turnBy } from "./district.ts";
import { venueGates } from "./gates.ts";
import { FEET_PER_METRE } from "./geometry.ts";
import { outsideGround } from "./outside.ts";
import { doorsFor, planWalk, WALK_SECONDS, walkFrame } from "./outside.walk.ts";
import { metresFrom } from "./venues.geo.ts";

const plan = planDistrict({ venues: ["bc-place", "rogers-arena"], turn: 37 });
const walk = planWalk(plan)!;
const { crowd, routes, entry, duration, queues } = walk;

describe("walking in and out", () => {
  it("has no walk for a district without a mask", () => {
    expect(planWalk(planDistrict({ venues: ["t-mobile-park", "lumen-field"] }))).toBeUndefined();
  });

  it("uses the gates, replacing a nearby gate with a mapped entrance only once", () => {
    const ground = outsideGround(plan, crowd.mask);
    const gates = venueGates("bc-place");
    const at = gates[0].at;
    const data = { ...ground.data, entrances: [at, at, [-123, 49]] as const };
    const doors = doorsFor({ ...ground, data }, "bc-place:cfl");
    expect(doors).toHaveLength(gates.length);
    expect(doors[0]).toEqual({ at: metresFrom(data.origin, [at])[0], bearing: gates[0].bearing });
    expect(doorsFor({ ...ground, data }, "rogers-arena")).toEqual(doorsFor(ground, "rogers-arena"));
  });

  it("gives every person a place in a queue for their venue and a time within the half hour", () => {
    expect(crowd.count).toBe(73_371);
    expect(routes.map((route) => route.lines.length)).toEqual([8, 4]);
    for (const [i, route] of routes.entries()) {
      expect(route.lines.reduce((sum, line) => sum + line.people, 0)).toBe(crowd.venues[i].placed);
      expect(route.lines.some((line) => line.people > 0 && line.slots > 1)).toBe(true);
    }
    expect(entry.every((time, i) => time > duration[i] && time <= WALK_SECONDS && walk.approach[i] > 0)).toBe(true);
    expect(entry.every((_, i) => queues[i] < routes[crowd.venue[i]].lines.length)).toBe(true);
  });

  it("follows adjoining walkable cells towards the tail of the assigned queue", () => {
    const { cells, width } = walk.mask;
    for (const { parent, depth, line, lines } of routes) {
      expect(parent.every((next, cell) => {
        if (next === -1) return true;
        if (cells[cell] !== 1 || line[next] !== line[cell]) return false;
        if (next === cell) return depth[cell] === 0 && lines[line[cell]].cell === cell;
        const step = Math.abs(cell - next);
        return depth[next] === depth[cell] - 1 && (step === width || (step === 1 && Math.floor(cell / width) === Math.floor(next / width)));
      })).toBe(true);
    }
  });

  it("interpolates the first step from the person's own position towards the centre of the cell", () => {
    const i = walk.cells.findIndex((cell, index) => routes[crowd.venue[index]].depth[cell] > 16);
    const cell = walk.cells[i];
    const { width, x0, y0, cell: size } = walk.mask;
    const steps = routes[crowd.venue[i]].depth[cell] + 1;
    const time = entry[i] - duration[i] - walk.approach[i] * (1 - 0.5 / steps);
    const frame = walkFrame(walk, time, false);
    const index = entry.subarray(0, i).filter((t) => t > time).length;
    const x = x0 + (cell % width + 0.5) * size;
    const y = y0 + (Math.floor(cell / width) + 0.5) * size;
    const [fx, fy] = turnBy([(walk.shiftX + x) * FEET_PER_METRE, -(walk.shiftY + y) * FEET_PER_METRE], plan.turn);
    expect(frame.x[index]).toBeCloseTo((crowd.x[i] + fx) / 2, 3);
    expect(frame.y[index]).toBeCloseTo((crowd.y[i] + fy) / 2, 3);
  });

  it("puts the first two people in line in order, halfway to the door and a place behind", () => {
    const first = entry.reduce((best, time, i) => (time < entry[best] ? i : best), 0);
    const second = queues.findIndex((q, i) => i > first && q === queues[first] && crowd.venue[i] === crowd.venue[first]);
    const line = routes[crowd.venue[first]].lines[queues[first]];
    const time = entry[first] - duration[first] / 2;
    const frame = walkFrame(walk, time, false);
    expect(frame.count).toBe(crowd.count);
    expect(line.slots).toBeGreaterThan(1);
    for (const i of [first, second]) {
      const share = (entry[i] - time) / duration[i];
      const x = line.door[0] + (line.tail[0] - line.door[0]) * share;
      const y = line.door[1] + (line.tail[1] - line.door[1]) * share;
      const [fx, fy] = turnBy([(walk.shiftX + x) * FEET_PER_METRE, -(walk.shiftY + y) * FEET_PER_METRE], plan.turn);
      expect(frame.x[i]).toBeCloseTo(fx, 3);
      expect(frame.y[i]).toBeCloseTo(fy, 3);
    }
    expect(Math.hypot(frame.x[first] - frame.x[second], frame.y[first] - frame.y[second])).toBeGreaterThan(0);
  });

  it("starts with everyone outside, reaches zero and retraces the same positions after the game", () => {
    for (const frame of [walkFrame(walk, 0, false), walkFrame(walk, WALK_SECONDS, true)]) {
      expect(frame.count).toBe(crowd.count);
      expect(frame.x.every((x, i) => x === crowd.x[i] && frame.y[i] === crowd.y[i])).toBe(true);
    }
    expect(walkFrame(walk, WALK_SECONDS, false).count).toBe(0);
    expect(walkFrame(walk, 0, true).count).toBe(0);
    const entering = walkFrame(walk, 720, false);
    const leaving = walkFrame(walk, WALK_SECONDS - 720, true);
    expect(entering.count).toBe(entry.filter((time) => time > 720).length);
    expect(entering.count).toBeLessThan(crowd.count);
    expect(entering.count).toBeGreaterThan(0);
    expect(leaving.count).toBe(entering.count);
    expect(entering.x.every((x, i) => x === leaving.x[i] && entering.y[i] === leaving.y[i] && entering.venue[i] === leaving.venue[i])).toBe(true);
  });
});
