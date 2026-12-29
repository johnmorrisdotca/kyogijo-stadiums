import type { Pt } from "./crowd.ts";
import { type DistrictPlan, turnBy } from "./district.ts";
import { venueGates } from "./gates.ts";
import { FEET_PER_METRE } from "./geometry.ts";
import { type OutsideCrowd, outsideCrowd, outsideGround } from "./outside.ts";
import { centroidOf, edgeDistance, metresFrom } from "./venues.geo.ts";
import { type WalkMask, walkable } from "./walk.ts";

export const WALK_SECONDS = 1800;
const FIRST_ENTRY = 180;
const LINE_METRES = 12;
const SHORTCUT = 16;

interface Door {
  at: Pt;
  bearing: number;
}

interface Line {
  door: Pt;
  tail: Pt;
  cell: number;
  people: number;
  slots: number;
}

export function doorsFor(ground: ReturnType<typeof outsideGround>, key: string): Door[] {
  const { data, buildings } = ground;
  const id = key.split(":")[0];
  const ring = buildings[data.venues.findIndex((venue) => venue.split(":")[0] === id)];
  const gates = venueGates(id).map((gate) => ({ at: metresFrom(data.origin, [gate.at])[0], bearing: gate.bearing }));
  const mapped: Door[] = [];
  for (const at of metresFrom(data.origin, data.entrances ?? [])) {
    if (edgeDistance(ring, at) > 5 || mapped.some((door) => Math.hypot(door.at[0] - at[0], door.at[1] - at[1]) < 1)) continue;
    let nearest = -1;
    let best = 20;
    for (let i = 0; i < gates.length; i += 1) {
      const d = Math.hypot(gates[i].at[0] - at[0], gates[i].at[1] - at[1]);
      if (d < best) {
        nearest = i;
        best = d;
      }
    }
    if (nearest >= 0) mapped.push({ at, bearing: gates.splice(nearest, 1)[0].bearing });
    else {
      const [x, y] = centroidOf(ring);
      mapped.push({ at, bearing: (Math.atan2(at[0] - x, at[1] - y) * 180) / Math.PI });
    }
  }
  return [...mapped, ...gates];
}

function cellOf(mask: WalkMask, x: number, y: number): number {
  return Math.floor((y - mask.y0) / mask.cell) * mask.width + Math.floor((x - mask.x0) / mask.cell);
}

function centreOf(mask: WalkMask, cell: number): Pt {
  return [mask.x0 + ((cell % mask.width) + 0.5) * mask.cell, mask.y0 + (Math.floor(cell / mask.width) + 0.5) * mask.cell];
}

// A road can cut the line short. Try the gate's bearing first, then fan out along the apron.
function lineFor(mask: WalkMask, { at, bearing }: Door): Line {
  let cell = -1;
  let length = 0;
  for (const offset of [0, -30, 30, -60, 60, -75, 75]) {
    const angle = ((bearing + offset) * Math.PI) / 180;
    for (let d = mask.cell; d <= LINE_METRES; d += mask.cell) {
      const x = at[0] + Math.sin(angle) * d;
      const y = at[1] + Math.cos(angle) * d;
      if (!walkable(mask, x, y)) {
        if (d > 1) break;
        continue;
      }
      if (d > length) {
        length = d;
        cell = cellOf(mask, x, y);
      }
    }
    if (length === LINE_METRES) break;
  }
  const tail = cell < 0 ? at : centreOf(mask, cell);
  return { door: at, tail, cell, people: 0, slots: Math.max(1, Math.floor(length / 0.75)) };
}

// One search per venue, from all its queues. Each cell shares the rest of its route with its neighbours.
function routesFor(mask: WalkMask, lines: Line[]) {
  const { width, cells } = mask;
  const parent = new Int32Array(cells.length).fill(-1);
  const depth = new Uint32Array(cells.length);
  const shortcut = new Uint32Array(cells.length);
  const line = new Uint16Array(cells.length);
  const pending = new Uint32Array(mask.walkable);
  let end = 0;
  lines.forEach(({ cell }, index) => {
    if (cell < 0 || parent[cell] !== -1) return;
    parent[cell] = cell;
    line[cell] = index;
    shortcut[cell] = cell;
    pending[end++] = cell;
  });
  const visit = (from: number, next: number) => {
    if (cells[next] !== 1 || parent[next] !== -1) return;
    parent[next] = from;
    line[next] = line[from];
    depth[next] = depth[from] + 1;
    shortcut[next] = depth[from] % SHORTCUT === 0 ? from : shortcut[from];
    pending[end++] = next;
  };
  for (let i = 0; i < end; i += 1) {
    const cell = pending[i];
    if (cell % width !== 0) visit(cell, cell - 1);
    if (cell % width !== width - 1) visit(cell, cell + 1);
    visit(cell, cell - width);
    visit(cell, cell + width);
  }
  return { lines, parent, depth, shortcut, line };
}

type Routes = ReturnType<typeof routesFor>;

// A disconnected patch of pavement has no route on the mask. Use a direct approach to its nearest queue.
function nearestLine(lines: Line[], x: number, y: number): number {
  let best = Infinity;
  let nearest = 0;
  lines.forEach(({ tail }, index) => {
    const distance = (x - tail[0]) ** 2 + (y - tail[1]) ** 2;
    if (distance < best) {
      best = distance;
      nearest = index;
    }
  });
  return nearest;
}

export function planWalk(plan: DistrictPlan) {
  const crowd = outsideCrowd(plan);
  if (crowd === undefined) return undefined;
  const ground = outsideGround(plan, crowd.mask);
  const { mask, shiftX, shiftY } = ground;
  const routes = crowd.venues.map(({ key }) => routesFor(mask, doorsFor(ground, key).map((door) => lineFor(mask, door))));
  if (routes.some((route) => route.lines.length === 0)) return undefined;
  const cells = new Uint32Array(crowd.count);
  const queues = new Uint16Array(crowd.count);
  const entry = new Float64Array(crowd.count);
  const approach = new Float64Array(crowd.count);
  const duration = new Float64Array(crowd.count);
  for (let i = 0; i < crowd.count; i += 1) {
    const [fx, fy] = turnBy([crowd.x[i], crowd.y[i]], -plan.turn);
    const x = fx / FEET_PER_METRE - shiftX;
    const y = -fy / FEET_PER_METRE - shiftY;
    const route = routes[crowd.venue[i]];
    const cell = cellOf(mask, x, y);
    const queue = route.parent[cell] === -1 ? nearestLine(route.lines, x, y) : route.line[cell];
    cells[i] = cell;
    queues[i] = queue;
    route.lines[queue].people += 1;
    entry[i] = route.lines[queue].people;
    const distance = route.parent[cell] === -1 ? Math.hypot(x - route.lines[queue].tail[0], y - route.lines[queue].tail[1]) : (route.depth[cell] + 1) * mask.cell;
    approach[i] = Math.max(0.5, Math.min(FIRST_ENTRY, distance / 1.4));
  }
  for (let i = 0; i < crowd.count; i += 1) {
    const line = routes[crowd.venue[i]].lines[queues[i]];
    const interval = (WALK_SECONDS - FIRST_ENTRY) / line.people;
    duration[i] = Math.min(FIRST_ENTRY / 2, interval * line.slots);
    entry[i] = entry[i] === line.people ? WALK_SECONDS : FIRST_ENTRY + entry[i] * interval;
    approach[i] = Math.min(entry[i] - duration[i], approach[i]);
  }
  return { crowd, routes, cells, queues, entry, approach, duration, mask, shiftX, shiftY, turn: plan.turn };
}

type Walk = NonNullable<ReturnType<typeof planWalk>>;

function alongRoute(mask: WalkMask, route: Routes, cell: number, progress: number): Pt {
  const steps = progress * (route.depth[cell] + 1) - 1;
  let left = Math.floor(steps);
  while (left >= SHORTCUT) {
    const next = route.shortcut[cell];
    left -= route.depth[cell] - route.depth[next];
    cell = next;
  }
  while (left > 0) {
    cell = route.parent[cell];
    left -= 1;
  }
  const [x, y] = centreOf(mask, cell);
  const [toX, toY] = centreOf(mask, route.parent[cell]);
  const share = steps - Math.floor(steps);
  return [x + (toX - x) * share, y + (toY - y) * share];
}

/** Seconds since the doors opened, or since the game ended. Both directions use the same paths and times. */
export function walkFrame(walk: Walk, seconds: number, leaving: boolean): OutsideCrowd {
  const { crowd, routes, cells, queues, entry, approach, duration, mask, shiftX, shiftY, turn } = walk;
  const time = leaving ? WALK_SECONDS - seconds : seconds;
  const x = new Float32Array(crowd.count);
  const y = new Float32Array(crowd.count);
  const venue = new Uint8Array(crowd.count);
  let count = 0;
  for (let i = 0; i < crowd.count; i += 1) {
    const remaining = entry[i] - time;
    if (remaining <= 0) continue;
    const route = routes[crowd.venue[i]];
    const line = route.lines[queues[i]];
    const cell = cells[i];
    const progress = 1 - (remaining - duration[i]) / approach[i];
    const first = route.parent[cell] === -1 ? 1 : 1 / (route.depth[cell] + 1);
    if (progress <= 0) {
      x[count] = crowd.x[i];
      y[count] = crowd.y[i];
    } else {
      let point: Pt;
      if (remaining <= duration[i]) {
        const share = remaining / duration[i];
        point = [line.door[0] + (line.tail[0] - line.door[0]) * share, line.door[1] + (line.tail[1] - line.door[1]) * share];
      } else if (progress < first) point = route.parent[cell] === -1 ? line.tail : centreOf(mask, cell);
      else point = alongRoute(mask, route, cell, progress);
      const [px, py] = turnBy([(shiftX + point[0]) * FEET_PER_METRE, -(shiftY + point[1]) * FEET_PER_METRE], turn);
      const share = Math.min(1, progress / first);
      x[count] = crowd.x[i] + (px - crowd.x[i]) * share;
      y[count] = crowd.y[i] + (py - crowd.y[i]) * share;
    }
    venue[count] = crowd.venue[i];
    count += 1;
  }
  return { ...crowd, count, x: x.subarray(0, count), y: y.subarray(0, count), venue: venue.subarray(0, count) };
}
