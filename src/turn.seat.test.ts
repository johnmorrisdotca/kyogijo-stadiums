import { describe, expect, it } from "vitest";
import { crowdStands } from "./index.ts";
import { buildTurn, layoutOf, presetView, turnMarkup, type ArenaSeat, type TurnModel } from "./turn-entry.ts";
import type { SurfaceOptions } from "./types.ts";

const upper: ArenaSeat = { level: 2, side: "top" };
const rink: SurfaceOptions = { sport: "nhl", crowd: true };

function floorOf(model: TurnModel, zoom = 1, focus?: [number, number, number]) {
  const { transforms } = layoutOf(model, { ...model.view, zoom }, 960, 600, undefined, false, 1, focus);
  const m = transforms[0].slice("matrix3d(".length, -1).split(",").map(Number);
  return (x: number, y: number) => {
    const u = (x - model.viewBox.x) * model.scale;
    const v = (y - model.viewBox.y) * model.scale;
    const w = m[3] * u + m[7] * v + m[15];
    return { x: (m[0] * u + m[4] * v + m[12]) / w, y: (m[1] * u + m[5] * v + m[13]) / w, w };
  };
}

describe("a view from the stands", () => {
  it("puts the eye over the chosen tier and looks down towards the centre of the ice", () => {
    const { rings, box } = crowdStands(rink)!;
    const { hole, region, height } = rings[1];
    if (hole?.kind !== "rrect" || region.kind !== "rrect") throw new Error("expected a bowl");
    const model = buildTurn(rink, { seat: upper, preset: "overhead" });
    const { distance, target } = model.seat!;
    expect(target).toEqual([box.x + box.w / 2, box.y + box.h / 2]);
    expect(model.view.yaw).toBe(-180);
    const angle = (model.view.pitch * Math.PI) / 180;
    const y = target[1] - distance * Math.sin(angle);
    const z = distance * Math.cos(angle);
    expect(y).toBeGreaterThan(region.y0);
    expect(y).toBeLessThan(hole.y0);
    expect(z).toBeGreaterThan(height[0]);
    expect(z).toBeLessThan(height[1]);
    const lower = buildTurn(rink, { seat: { level: 1, side: "top" } });
    expect(lower.view.pitch).toBeGreaterThan(model.view.pitch);
  });

  it.each(["top", "bottom", "left", "right"] as const)("frames the court from the %s and keeps the near side larger", (side) => {
    const court: SurfaceOptions = { sport: "nba", crowd: true };
    const { box } = crowdStands(court)!;
    const model = buildTurn(court, { seat: { level: 3, side } });
    const floor = floorOf(model);
    const corners = [box.x, box.x + box.w].flatMap((x) => [box.y, box.y + box.h].map((y) => floor(x, y)));
    for (const point of corners) {
      expect(point.w).toBeGreaterThan(0);
      expect(Math.abs(point.x)).toBeLessThan(480);
      expect(Math.abs(point.y)).toBeLessThan(300);
    }
    const near = corners.reduce((a, b) => (a.y > b.y ? a : b));
    const far = corners.reduce((a, b) => (a.y < b.y ? a : b));
    expect(near.w).toBeLessThan(far.w);
    const centre = floor(...model.seat!.target);
    expect(centre.w).toBeCloseTo(1);
    expect(floorOf(model, 2)(box.x, box.y).w).toBeCloseTo(corners[0].w);
  });

  it("follows the puck across the ice without moving the eye", () => {
    const model = buildTurn(rink, { seat: upper });
    const [x, y] = model.seat!.target;
    const shot = (px: number, py: number) => floorOf(model, 2, [(px - model.centre[0]) * model.scale, (py - model.centre[1]) * model.scale, 0.5]);
    const centre = shot(x, y);
    const right = shot(x + 50, y + 10);
    expect(right(x + 50, y + 10).x).toBeCloseTo(centre(x, y).x);
    expect(right(x + 50, y + 10).y).toBeCloseTo(centre(x, y).y);
    expect(right(x, y).x).not.toBeCloseTo(centre(x, y).x);
    expect(right(x, y).w).toBeCloseTo(centre(x, y).w);
    expect(right(x, y + 10).w).toBeCloseTo(centre(x, y + 10).w);
  });

  it("keeps the near rows visible from inside and gives way again on the end view", () => {
    const model = buildTurn(rink, { seat: upper });
    const seated = layoutOf(model, model.view, 960, 600);
    const end = layoutOf(model, presetView("end", "nhl")!, 960, 600);
    const rows = model.planes.flatMap((p, i) => (p.kind === "seats" ? [i + 1] : []));
    expect(rows.length).toBeGreaterThan(0);
    expect(rows.every((i) => seated.fade[i] === 1)).toBe(true);
    expect(rows.some((i) => end.fade[i] < 1)).toBe(true);
    expect(end.transforms[0]).toBe(layoutOf(buildTurn(rink), presetView("end", "nhl")!, 960, 600).transforms[0]);
  });

  it("uses the drawn levels of a named arena, including a third tier", () => {
    const options: SurfaceOptions = { sport: "nhl", arena: "grand-casino-arena", crowd: { real: true, boards: { score: [3, 2] } } };
    const seat: ArenaSeat = { level: 3, side: "right" };
    const model = buildTurn(options, { seat });
    expect(model.view.yaw).toBe(90);
    expect(turnMarkup(options, { seat })).toContain('data-preset="seat"');
    expect(buildTurn(rink, { seat }).seat).toBeUndefined();
  });

  it("keeps the opening viewpoint when there is no such seat", () => {
    const settings = { seat: upper, preset: "overhead" } as const;
    for (const options of [{ sport: "nhl" }, { sport: "nhl", crowd: { stands: false } }, { sport: "nhl", crowd: { shape: "sides" } }, { sport: "soccer", crowd: true }] as const) {
      expect(buildTurn(options, settings).view).toEqual(presetView("overhead", options.sport));
    }
    expect(buildTurn(rink, { ...settings, venue: false }).seat).toBeUndefined();
    for (const level of [0, 1.5, 3, Number.NaN]) {
      expect(buildTurn(rink, { ...settings, seat: { ...upper, level } }).view).toEqual(presetView("overhead", "nhl"));
    }
    expect(buildTurn(rink, { seat: { ...upper, side: "north" as ArenaSeat["side"] } }).seat).toBeUndefined();
  });
});
