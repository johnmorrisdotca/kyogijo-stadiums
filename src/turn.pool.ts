import { esc } from "./format.ts";
import { ARTISTIC, DIVING, SWIMMING, WATER_POLO } from "./pool.figures.ts";
import { feet, type PoolPlan, type SwimPlan } from "./pool.ts";
import type { Basin } from "./surfaces/surface.ts";
import { n, plane, shy, wall, type Plane } from "./turn.kit.ts";

function targets(plan: SwimPlan, depth: number, basin: Basin): string {
  const { target, pad } = SWIMMING;
  const down = feet(Math.min(depth, target.maxDepth));
  const cross = feet(target.crossBelowSurface);
  return plan.lanes.map(({ y }) => {
    const x = feet(y);
    const panel = plan.pads ? `<rect x="${n(x - feet(pad.width / 2))}" width="${n(feet(pad.width))}" height="${n(feet(Math.min(depth, pad.below)))}" fill="${basin.pad ?? "#f4d86c"}"/>` : "";
    const d = `M${n(x)} 0V${n(down)}M${n(x - feet(target.cross / 2))} ${n(cross)}h${n(feet(target.cross))}`;
    return `${panel}<path d="${d}" fill="none" stroke="${basin.stroke ?? "#10385a"}" stroke-width="${n(feet(target.width))}"/>`;
  }).join("");
}

export function basinPlanes(plan: PoolPlan, basin: Basin): Plane[] {
  const [w, h] = [feet(plan.length), feet(plan.width)];
  let depth: number;
  switch (plan.sport) {
    case "swimming":
      depth = plan.depth;
      break;
    case "diving":
      depth = DIVING.depthBoards;
      break;
    case "waterpolo":
      depth = WATER_POLO.depth;
      break;
    case "artisticswimming":
      depth = ARTISTIC[plan.area].depth;
      break;
  }
  const shallow = plan.sport === "swimming" && plan.kind === "warm-up" && !plan.blocks ? Math.min(depth, SWIMMING.depth.least) : depth;
  const [a, b] = [feet(shallow), feet(depth)];
  const planes: Plane[] = [];

  const floor = (name: string, x: number, y: number, width: number, height: number, start: number, end: number): void => {
    const scale = Math.hypot(width, end - start) / width;
    const rect = `<rect width="${n(width * scale)}" height="${n(height)}"`;
    const tiles = basin.tiles === undefined ? "" : `${rect} class="ky-pl-tl" fill="url(#${esc(basin.tiles)})"/>`;
    const lines = basin.line === undefined ? "" : `<svg width="${n(width * scale)}" height="${n(height)}" overflow="hidden"><path d="${basin.line}" transform="scale(${scale} 1) translate(${n(-x)} ${n(-y)})" stroke="${basin.stroke ?? "#10385a"}" stroke-width="${n(basin.width ?? 0)}" fill="none"/></svg>`;
    const svg = `${rect} fill="#b9e6ee"/>${tiles}${lines}`;
    planes.push(plane(`basin-${name}`, "floor", [x, y, -start], [width, 0, start - end], [0, height, 0], svg));
  };
  const side = (name: string, x: number, y: number, dx: number, dy: number, start: number, end: number, marks = ""): void => {
    const length = Math.hypot(dx, dy);
    const d = `M0 0H${n(length)}V${n(end)}L0 ${n(start)}Z`;
    const svg = `<path d="${d}" fill="#82c8dc" stroke="#4b92b2" stroke-width=".1"/>${marks}`;
    const p = wall(`basin-${name}`, "wall", x, y, x + dx, y + dy, -Math.max(start, end), 0, svg);
    planes.push({ ...shy(p, [w / 2, h / 2]), fadeSide: basin.cut, fadeTo: basin.cut ? 0 : 0.12 });
  };

  const deep = plan.sport === "artisticswimming" ? plan.deep : undefined;
  if (deep === undefined) floor("floor", 0, 0, w, h, a, b);
  else {
    const [x, y, dw, dh] = [feet(deep.x), feet(deep.y), feet(deep.length), feet(deep.width)];
    const bottom = feet(ARTISTIC.minimum.deepDepth);
    floor("left", 0, 0, x, h, b, b);
    floor("right", x + dw, 0, w - x - dw, h, b, b);
    floor("top", x, 0, dw, y, b, b);
    floor("bottom", x, y + dh, dw, h - y - dh, b, b);
    floor("deep", x, y, dw, dh, bottom, bottom);
    for (const [i, [px, py, dx, dy]] of [[x, y, dw, 0], [x, y + dh, dw, 0], [x, y, 0, dh], [x + dw, y, 0, dh]].entries()) {
      const svg = `<rect width="${n(Math.hypot(dx, dy))}" height="${n(bottom - b)}" fill="#6eb1cc"/>`;
      planes.push(wall(`basin-step-${i}`, "wall", px, py, px + dx, py + dy, -bottom, -b, svg));
    }
  }
  side("north", 0, 0, w, 0, a, b);
  side("south", 0, h, w, 0, a, b);
  side("start", 0, 0, 0, h, a, a, plan.sport === "swimming" ? targets(plan, shallow, basin) : "");
  side("turn", w, 0, 0, h, b, b, plan.sport === "swimming" ? targets(plan, depth, basin) : "");
  return planes;
}
