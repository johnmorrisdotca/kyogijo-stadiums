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
    const spots = parts(svg, "spot").map(points);
    expect(spots).toHaveLength(10);
    expect(parts(svg, "arrow")).toHaveLength(7);
    const walls = parts(svg, "pit-wall").map(points);
    expect(walls).toHaveLength(2);
    for (const wall of walls) {
      expect(wall[3][1] - wall[0][1]).toBeGreaterThan(8);
      expect(wall[2][1] - wall[1][1]).toBeGreaterThan(8);
    }
    const pit = points(parts(svg, "pit")[0]);
    expect(walls[0].slice(2)).toEqual([pit[2], pit[1]]);
    expect(walls[1].slice(2)).toEqual([pit[1], pit[0]]);
    const pins = [...svg.matchAll(/<g data-pin="(\d+)">(.*?)<\/g>/g)];
    expect(pins.map(([, number]) => Number(number))).toEqual([7, 4, 8, 2, 5, 9, 1, 3, 6, 10]);
    for (const [, number, body] of pins) {
      const outline = points(body);
      const spot = spots[Number(number) - 1];
      for (const axis of [0, 1]) {
        const base = (outline[0][axis] + outline.at(-1)![axis]) / 2;
        const centre = (spot[0][axis] + spot[8][axis]) / 2;
        expect(Math.abs(base - centre)).toBeLessThan(0.02);
      }
      expect(outline[0][1] - outline[8][1]).toBeGreaterThan(10);
      expect(Math.abs(outline[0][0] - outline.at(-1)![0])).toBeGreaterThan(1);
      const bands = [...body.matchAll(/<polygon [^>]+fill="#c52830"[^>]*>/g)];
      expect(bands).toHaveLength(2);
      for (const [tag] of bands) {
        const stripe = points(tag);
        for (const [i, [x, y]] of stripe.entries()) {
          const [low, high] = i === 0 || i === 3 ? [13, 12] : [4, 5];
          const [x0, y0] = outline[low];
          const [x1, y1] = outline[high];
          const edge = x0 + ((y - y0) / (y1 - y0)) * (x1 - x0);
          expect(Math.abs(x - edge)).toBeLessThan(0.02);
        }
      }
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

  it("follows the page and device unless the lane has its own theme", () => {
    expect(drawBowlingLane({ theme: "auto" })).toBe(plan);
    const dark = drawBowlingLane({ theme: "dark" });
    const light = drawBowlingLane({ theme: "light" });
    expect(dark).toContain('data-theme="dark"');
    expect(light).toContain('data-theme="light"');
    expect(dark).not.toContain("<style>");
    expect(light).not.toContain("<style>");
    const [device, page] = plan.match(/<style>([\s\S]+)<\/style>/)![1].split("\n");
    expect(device).toContain("@media (prefers-color-scheme:dark)");
    expect(device).toContain("html:not([data-theme=light]) .ky-bowling:not([data-theme])");
    expect(device).toContain(".ky-bowling:not([data-theme]):root");
    expect(page).toContain("html[data-theme=dark] .ky-bowling:not([data-theme])");
    for (const [part, day, night] of [
      ["approach", "#edbf83", "#bc844d"],
      ["lane", "#f5ce94", "#d8a466"],
      ["pin-deck", "#f9d9a7", "#e4b67d"],
      ["seam", "#d99e63", "#ac733e"],
    ]) {
      expect(parts(plan, part)[0]).toContain(`fill="${day}"`);
      expect(parts(light, part)[0]).toContain(`fill="${day}"`);
      expect(parts(dark, part)[0]).toContain(`fill="${night}"`);
      expect(device).toContain(`[data-part=${part}]{fill:${night}}`);
      expect(page).toContain(`[data-part=${part}]{fill:${night}}`);
    }
  });

  it("is repeatable, names the view and keeps outside values out of the markup", () => {
    expect(drawBowlingLane({ view: "2d" })).toBe(plan);
    expect(plan).toContain('role="img"');
    expect(plan).toContain("60 feet");
    expect(drawBowlingLane({ language: "ja", view: "3d" })).toContain("アプローチ側から見た3D");
    expect(drawBowlingLane({ language: "fr", part: "deck" })).toContain("Plateau des dix quilles");
    const hostile = '"><script>alert(1)</script>' as never;
    expect(drawBowlingLane({ language: hostile, view: hostile, theme: hostile, part: hostile })).toBe(plan);
  });
});
