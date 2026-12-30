import type { CrowdStands } from "./crowd.ts";
import { PITCH_MAX, covered, wrap, type Placement, type TurnView } from "./turn.camera.ts";

/** A place in the drawn bowl. Levels start at 1, including courtside, and sides follow the wide drawing. */
export interface ArenaSeat {
  level: number;
  side: "top" | "bottom" | "left" | "right";
}

export interface SeatCamera {
  view: TurnView;
  /** The centre of the playing surface, in feet. */
  target: [number, number];
  /** The distance from the eye to the target, in feet. */
  distance: number;
  width: number;
  height: number;
}

export function seatCamera(stands: CrowdStands, seat: ArenaSeat): SeatCamera | undefined {
  const { box, rings } = stands;
  if (stands.shape !== "bowl" || !Number.isInteger(seat?.level)) return undefined;
  const ring = rings[seat.level - 1];
  if (ring?.region.kind !== "rrect" || ring.hole?.kind !== "rrect" || ring.closed) return undefined;
  const { region, hole } = ring;
  const target: [number, number] = [box.x + box.w / 2, box.y + box.h / 2];
  // Sit a little past the middle of the tier, with the eye four feet above the step.
  const row = 0.6;
  const edge = (a: number, b: number) => a + row * (b - a);
  let [x, y] = target;
  switch (seat.side) {
    case "top":
      y = edge(hole.y0, region.y0);
      break;
    case "bottom":
      y = edge(hole.y1, region.y1);
      break;
    case "left":
      x = edge(hole.x0, region.x0);
      break;
    case "right":
      x = edge(hole.x1, region.x1);
      break;
    default:
      return undefined;
  }
  // The tunnel and the camera platform can take the middle of the bench side.
  for (const { box: [x0, y0, x1, y1] } of stands.gaps) {
    if (x >= x0 && x <= x1 && y >= y0 && y <= y1) x = x1 + 3;
  }
  const [dx, dy] = [x - target[0], y - target[1]];
  const run = Math.hypot(dx, dy);
  // At the end of a shallow tier, raise the eye just enough to keep the tilt within range.
  const z = Math.max(edge(...ring.height) + 4, run / Math.tan((PITCH_MAX * Math.PI) / 180));
  const yaw = wrap((Math.atan2(dx, dy) * 180) / Math.PI);
  const pitch = Math.min(PITCH_MAX, (Math.atan2(run, z) * 180) / Math.PI);
  return { view: { yaw, pitch, zoom: 1 }, target, distance: Math.hypot(dx, dy, z), width: box.w, height: box.h };
}

/** A zoom changes the lens. A turn or a tilt takes the eye back outside the bowl. */
export function atSeat(seat: SeatCamera | undefined, view: TurnView): seat is SeatCamera {
  return seat !== undefined && wrap(view.yaw - seat.view.yaw) === 0 && view.pitch === seat.view.pitch;
}

/** Fit the playing surface alone, leaving room for the far stands above it and the near rows below. */
export function seatPlacement(seat: SeatCamera, scale: number, width: number, height: number): Placement {
  const [x, y] = [seat.width / 2, seat.height / 2];
  const bounds = covered({ x0: -x, x1: x, y0: -y, y1: y, z0: 0, z1: 0 }, seat.view, { k: 1, tx: 0, ty: 0 }, seat.distance);
  const k = Math.min((width * 0.94) / (bounds.x1 - bounds.x0), (height * 0.68) / (bounds.y1 - bounds.y0));
  return { k: k / scale, tx: (-k * (bounds.x0 + bounds.x1)) / 2, ty: height * 0.32 - bounds.y1 * k };
}
