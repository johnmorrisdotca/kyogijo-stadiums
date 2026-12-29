import { describe, expect, it } from "vitest";
import { drawBowlingLane } from "./index.ts";

const plan = drawBowlingLane();
const parts = (svg: string, part: string) => [...svg.matchAll(new RegExp(`<[^>]+data-part="${part}"[^>]*>`, "g"))].map(([tag]) => tag);
const points = (tag: string) => tag.match(/points="([^"]+)"/)![1].split(" ").map((point) => point.split(",").map(Number));
const centre = (tag: string) => [Number(tag.match(/cx="([^"]+)"/)![1]), Number(tag.match(/cy="([^"]+)"/)![1])];

describe("a ten-pin lane", () => {
  it("measures 15 feet to the foul line and 60 feet from its lane edge to the head pin", () => {
    const approach = points(parts(plan, "approach")[0]);
    const foul = points(parts(plan, "foul-line")[0]);
    const [head, middle] = centre(parts(plan, "spot")[0]);
    expect(approach[1][0] - approach[0][0]).toBe(15 * 12);
    expect(foul[1][0]).toBe(approach[1][0]);
    expect(head - foul[1][0]).toBe(60 * 12);
    expect(middle).toBe(0);
  });

  it("puts a gutter on either side of the 41.5 inch strip and the pit beyond the deck", () => {
    const lane = points(parts(plan, "lane")[0]);
    const deck = points(parts(plan, "pin-deck")[0]);
    const pit = points(parts(plan, "pit")[0]);
    expect(lane[2][1] - lane[1][1]).toBe(41.5);
    expect(parts(plan, "gutter").map((tag) => points(tag)[0][1])).toEqual([-20.75, 20.75]);
    expect(deck[0]).toEqual(lane[1]);
    expect(pit[0][0]).toBe(deck[1][0]);
    expect(pit[1][0]).toBeGreaterThan(pit[0][0]);
  });

  it("has dots on the approach and the lane, and seven arrows pointing towards the pins", () => {
    expect(parts(plan, "approach-dot").map(centre).every(([x]) => x < 0)).toBe(true);
    expect(parts(plan, "approach-dot")).toHaveLength(21);
    expect(parts(plan, "lane-dot").map(centre).every(([x]) => x === 84)).toBe(true);
    expect(parts(plan, "lane-dot")).toHaveLength(6);
    const arrows = parts(plan, "arrow").map(points);
    expect(arrows).toHaveLength(7);
    for (const [tip, ...tail] of arrows) expect(tail.every(([x]) => x < tip[0])).toBe(true);
    expect(arrows[3][0]).toEqual([180, 0]);
  });

  it("sets all ten pins on their spots, in four rows with a foot between neighbours", () => {
    const spots = parts(plan, "spot").map(centre);
    const pins = [...plan.matchAll(/<circle data-pin="(\d+)"[^>]*>/g)];
    expect(pins.map(([, number]) => Number(number))).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(pins.map(([tag]) => centre(tag))).toEqual(spots);
    expect(spots.slice(6).map(([, y]) => y)).toEqual([-18, -6, 6, 18]);
    for (const [a, b] of [[1, 2], [1, 3], [2, 3], [2, 4], [2, 5], [3, 6], [4, 7], [5, 8], [5, 9], [6, 10]]) {
      const [x, y] = spots[a - 1];
      const [u, v] = spots[b - 1];
      expect(Math.abs(Math.hypot(x - u, y - v) - 12)).toBeLessThan(0.01);
    }
  });

  it("stands ten striped pins over the projected spots and drops the pit below the deck", () => {
    const svg = drawBowlingLane({ view: "3d" });
    expect(parts(svg, "spot")).toHaveLength(10);
    expect(parts(svg, "arrow")).toHaveLength(7);
    expect(parts(svg, "pit-wall")).toHaveLength(2);
    const pins = [...svg.matchAll(/<g data-pin="(\d+)">(.*?)<\/g>/g)];
    expect(pins.map(([, number]) => Number(number)).sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    for (const [, , body] of pins) {
      const outline = points(body);
      expect(outline[0][1] - outline[8][1]).toBeGreaterThan(10);
      expect(Math.abs(outline[0][0] - outline.at(-1)![0])).toBeGreaterThan(1);
      expect(body.match(/fill="#c52830"/g)).toHaveLength(2);
    }
  });

  it("fits both views and the close-ups inside their boxes", () => {
    for (const view of ["2d", "3d"] as const) {
      for (const part of ["lane", "deck"] as const) {
        const svg = drawBowlingLane({ view, part });
        expect(svg).not.toMatch(/undefined|NaN|Infinity/);
        const [left, top, width, height] = svg.match(/viewBox="([^"]+)"/)![1].split(" ").map(Number);
        for (const [tag] of svg.matchAll(/<polygon [^>]+>/g)) {
          for (const [x, y] of points(tag)) {
            expect(x).toBeGreaterThanOrEqual(left);
            expect(x).toBeLessThanOrEqual(left + width);
            expect(y).toBeGreaterThanOrEqual(top);
            expect(y).toBeLessThanOrEqual(top + height);
          }
        }
        expect(parts(svg, "approach")).toHaveLength(part === "deck" ? 0 : 1);
        expect(parts(svg, "spot")).toHaveLength(10);
      }
    }
  });

  it("is repeatable, names the view and keeps outside values out of the markup", () => {
    expect(drawBowlingLane({ view: "2d" })).toBe(plan);
    expect(plan).toContain('role="img"');
    expect(plan).toContain("60 feet");
    expect(drawBowlingLane({ language: "ja", view: "3d" })).toContain("アプローチ側から見た3D");
    expect(drawBowlingLane({ language: "fr", part: "deck" })).toContain("Plateau des dix quilles");
    expect(drawBowlingLane({ theme: "dark" })).toContain('data-theme="dark"');
    expect(drawBowlingLane({ theme: "light" })).toContain('data-theme="light"');
    const hostile = '"><script>alert(1)</script>' as never;
    expect(drawBowlingLane({ language: hostile, view: hostile, theme: hostile, part: hostile })).toBe(plan);
  });
});
