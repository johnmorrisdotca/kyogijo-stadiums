import { BOWLING_WORDS } from "./bowling.words.ts";
import { el, num } from "./format.ts";
import { project } from "./turn.camera.ts";
import type { Language, Theme } from "./types.ts";
import { VERSION } from "./version.ts";

/** One ten-pin lane. The plan and the 3D view use the same pin spots and markings. */
export interface BowlingLaneOptions {
  /** From above (the default) or from the approach side. */
  view?: "2d" | "3d";
  /** The whole lane (the default) or a close look at the pins and pit. */
  part?: "lane" | "deck";
  language?: Language;
  theme?: Theme;
}

// Inches from the lane edge of the foul line and the centre board. See docs/sources.md#ten-pin-bowling.
const approach = 15 * 12;
const head = 60 * 12;
const half = 41.5 / 2;
const outer = half + 9.25;
const back = head + 34.1875;
const pitEnd = back + 30;
const spacing = 12;
const height = 15;
const radius = 4.766 / 2;
const board = (2 * half) / 39;
const pins = Array.from({ length: 4 }, (_, row) =>
  Array.from({ length: row + 1 }, (_, column) => ({
    number: (row * (row + 1)) / 2 + column + 1,
    x: head + (row * spacing * Math.sqrt(3)) / 2,
    y: (column - row / 2) * spacing,
  })),
).flat();

type Point = [number, number, number];

const darkBoards = { approach: "#bc844d", lane: "#d8a466", "pin-deck": "#e4b67d", seam: "#ac733e" };
const autoBoards = ".ky-bowling:not([data-theme])";
const darkRules = (scope: string) => Object.entries(darkBoards)
  .map(([part, fill]) => `:where(${scope})>[data-part=${part}]{fill:${fill}}`)
  .join("");
const boardStyle = `@media (prefers-color-scheme:dark){${darkRules(`html:not([data-theme=light]) ${autoBoards},${autoBoards}:root`)}}
${darkRules(`html[data-theme=dark] ${autoBoards}`)}`;

/** Draw a single ten-pin bowling lane as an SVG string. The plan's coordinates are inches. */
export function drawBowlingLane(options: BowlingLaneOptions = {}): string {
  const deck = options.part === "deck";
  const raised = options.view === "3d";
  const language = options.language === "ja" || options.language === "fr" ? options.language : "en";
  const text = BOWLING_WORDS[language];
  const title = deck ? text.deck : text.lane;
  const description = [raised ? text.side : text.plan, deck ? "" : text.approach, text.pins].filter(Boolean).join(language === "ja" ? "" : " ");
  const start = deck ? head - 12 : -approach;
  const middle = (start + pitEnd) / 2;
  const camera = deck ? { yaw: -40, pitch: 58, zoom: 1 } : { yaw: -22, pitch: 67, zoom: 1 };
  const distance = deck ? 180 : 1800;
  const screen = ([x, y, z]: Point): [number, number] => {
    if (!raised) return [x, y];
    const [u, v] = project([x - middle, y, z], camera, { k: 1, tx: 0, ty: 0 }, distance);
    return [u, v];
  };
  const corners = [start, pitEnd].flatMap((x) => [-outer, outer].flatMap((y) => [-10, height].map((z) => screen([x, y, z]))));
  const xs = corners.map(([x]) => x);
  const ys = corners.map(([, y]) => y);
  const left = Math.min(...xs) - 1;
  const top = Math.min(...ys) - 1;
  const width = Math.max(...xs) + 1 - left;
  const depth = Math.max(...ys) + 1 - top;
  const art: string[] = [];
  const polygon = (part: string, fill: string, points: Point[]) => {
    art.push(el("polygon", { "data-part": part, fill, points: points.map((p) => screen(p).map(num).join(",")).join(" ") }));
  };
  const floor = (part: string, fill: string, x0: number, x1: number, y0: number, y1: number, z = 0) => {
    polygon(part, fill, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]);
  };
  const disc = (part: string, fill: string, x: number, y: number, r: number) => {
    if (!raised) {
      art.push(el("circle", { "data-part": part, fill, cx: x, cy: y, r }));
      return;
    }
    const points = Array.from({ length: 16 }, (_, i): Point => {
      const angle = (i * Math.PI) / 8;
      return [x + r * Math.cos(angle), y + r * Math.sin(angle), 0];
    });
    polygon(part, fill, points);
  };

  if (raised) {
    polygon("pit-wall", "#283137", [[pitEnd, -outer, 0], [pitEnd, outer, 0], [pitEnd, outer, -10], [pitEnd, -outer, -10]]);
    polygon("pit-wall", "#38444b", [[back, -outer, 0], [pitEnd, -outer, 0], [pitEnd, -outer, -10], [back, -outer, -10]]);
    polygon("edge", "#98592d", [[start, outer, 0], [back, outer, 0], [back, outer, -3], [start, outer, -3]]);
  }
  floor("pit", "#171f26", back, pitEnd, -outer, outer, -10);
  const dark = options.theme === "dark";
  if (!deck) floor("approach", dark ? darkBoards.approach : "#edbf83", start, 0, -outer, outer);
  const laneStart = deck ? start : 0;
  for (const side of [-1, 1]) {
    const inner = side * half;
    const edge = side * outer;
    floor("gutter", "#27353f", laneStart, back, inner, edge);
    floor("gutter-bed", "#42505b", laneStart, back, inner + side * 2, edge - side * 2, -2);
  }
  floor("lane", dark ? darkBoards.lane : "#f5ce94", laneStart, head, -half, half);
  floor("pin-deck", dark ? darkBoards["pin-deck"] : "#f9d9a7", head, back, -half, half);
  for (let i = 1; i < 39; i++) {
    const y = i * board - half;
    floor("seam", dark ? darkBoards.seam : "#d99e63", start, back, y, y + 0.06);
  }
  if (!deck) {
    floor("foul-line", "#222529", -1, 0, -outer, outer);
    for (const x of [-144, -120, -24]) {
      for (let i = -3; i <= 3; i++) disc("approach-dot", "#563427", x, i * 5 * board, 0.45);
    }
    for (const i of [-3, -2, -1, 1, 2, 3]) disc("lane-dot", "#563427", 84, i * 5 * board, 0.45);
    for (let i = -3; i <= 3; i++) {
      const x = 180 - 6 * Math.abs(i);
      const y = i * 5 * board;
      polygon("arrow", "#563427", [[x, y, 0], [x - 5, y - 0.65, 0], [x - 4, y, 0], [x - 5, y + 0.65, 0]]);
    }
  }

  for (const { number, x, y } of pins) {
    disc("spot", "#805338", x, y, 2.75);
    if (!raised) {
      art.push(el("circle", { "data-pin": number, cx: x, cy: y, r: radius, fill: "#fffdf8", stroke: "#593d30", "stroke-width": 0.22 }));
    }
  }
  if (raised) {
    // Paint farthest first so the near pins hide the ones behind them.
    const angle = (-camera.yaw * Math.PI) / 180;
    const neck = [[9, 1.05], [11, 0.92]];
    const [[low, wide], [high, narrow]] = neck;
    const neckRadius = (z: number) => wide + ((z - low) / (high - low)) * (narrow - wide);
    const profile = [
      [0, 1],
      [1, 1.5],
      [4, radius],
      [6, 2.2],
      ...neck,
      [13, 1.25],
      [14, 1.1],
      [height, 0.45],
    ];
    const order = [...pins].sort((a, b) => (a.y - b.y) * Math.cos(angle) - (a.x - b.x) * Math.sin(angle));
    for (const { number, x, y } of order) {
      const point = (z: number, r: number): Point => [x + r * Math.cos(angle), y + r * Math.sin(angle), z];
      const outline = profile.map(([z, r]) => point(z, r)).concat([...profile].reverse().map(([z, r]) => point(z, -r)));
      const body = el("polygon", {
        points: outline.map((p) => screen(p).map(num).join(",")).join(" "),
        fill: "#fffdf8",
        stroke: "#635857",
        "stroke-width": 0.14,
      });
      const bands = [9.4, 10.3]
        .map((z) => {
          const bottom = neckRadius(z);
          const top = neckRadius(z + 0.5);
          const stripe = [point(z, -bottom), point(z, bottom), point(z + 0.5, top), point(z + 0.5, -top)];
          return el("polygon", { points: stripe.map((p) => screen(p).map(num).join(",")).join(" "), fill: "#c52830" });
        })
        .join("");
      art.push(el("g", { "data-pin": number }, body + bands));
    }
  }
  const theme = options.theme === "dark" || options.theme === "light" ? options.theme : undefined;
  return el(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      class: "ky-bowling",
      role: "img",
      lang: language,
      "aria-label": title,
      "data-version": VERSION,
      "data-view": raised ? "3d" : "2d",
      "data-theme": theme,
      viewBox: [left, top, width, depth].map(num).join(" "),
    },
    el("title", {}, title) + el("desc", {}, description) + (theme ? "" : el("style", {}, boardStyle)) + art.join(""),
  );
}
