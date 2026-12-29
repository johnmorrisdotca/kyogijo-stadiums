// The stands and the crowd as SVG: each tier a band of seats under a tile of a pattern, and the people in it a few dozen dots, a shirt and a head each, written once per tile
// (a dot is a stroke of no length with round caps, a few bytes), so that a stadium is a few shapes however many seats it has, in the home colours with the empty seats showing.
// All of it is patterns, paths and rectangles, which every renderer of the package reads. The tiles are made from a seed with a generator of our own, so the same options give
// the same crowd. Written for this package; no photograph or other drawing was copied.
import { el, num } from "./format.ts";
import { hangsOver, planRibbons, planScoreboard, resolveBoards } from "./venue.boards.ts";
import { NHL } from "./geometry.ts";
import { POOL, WASH, beamSvg, chase, resolveLighting } from "./venue.lighting.ts";
import { arenaLabels, sectionText } from "./venue.sections.ts";
import type { Language } from "./types.ts";
import { NORTH_AT, generator, outlinePath, type Crowd, type CrowdStands, type Pt, type RealShell, type StandRing, type StandSector } from "./crowd.ts";

/** The width and the height of a tile of the crowd, in feet, and the seats' pitch. */
const TILE = 14.4;
const PITCH = 2.4;

const SHIRTS = ["#9aa3b0", "#3a4252", "#6a7384", "#a08f76", "#2a2c33", "#7d90a8"];
const HAIR = ["#17120e", "#251a12", "#3d2a1b", "#8c7040", "#5c5c5c", "#b07c5a"];

const n1 = (v: number): string => {
  const t = (Math.round(v * 10) / 10).toString();
  return t === "-0" ? "0" : t.replace(/^0\./, ".");
};

/** One tile of people: the seats of a block 18 feet square, each taken with the probability `density`, in the colour of a team with the probability `share` and else in a neutral. */
function tile(seed: number, density: number, share: number, team: "ky-cr-h" | "ky-cr-a", neutral = false): string {
  const next = generator(seed);
  const shirts = new Map<string, string[]>();
  const heads = new Map<string, string[]>();
  const empty: string[] = [];
  const put = (map: Map<string, string[]>, key: string, x: number, y: number): void => {
    const list = map.get(key) ?? [];
    list.push(`M${n1(x)} ${n1(y)}h.01`);
    map.set(key, list);
  };
  for (let j = 0; j < TILE / PITCH; j += 1) {
    for (let i = 0; i < TILE / PITCH; i += 1) {
      const x = (i + 0.5) * PITCH + (next() - 0.5) * 0.2;
      const y = (j + 0.5) * PITCH + (next() - 0.5) * 0.2;
      const taken = next() < density;
      const shirt = next();
      const hair = next();
      if (!taken) {
        empty.push(`M${n1(x)} ${n1(y)}h.01`);
        continue;
      }
      // A team's fans are in its colour, some of them in a darker shade of it (a jacket, a shadow), the rest in neutrals.
      put(shirts, shirt < share * 0.72 ? team : shirt < share ? `${team}-d` : `#${SHIRTS[Math.floor(next() * SHIRTS.length)].slice(1)}`, x, y);
      put(heads, HAIR[Math.floor(hair * HAIR.length)], x, y);
    }
  }
  let out = "";
  if (empty.length > 0) out += el("path", { class: neutral ? "ky-cr-seat ky-bud-gseat" : "ky-cr-seat", d: empty.join("") });
  for (const [key, list] of shirts) out += key.startsWith("ky-") ? el("path", { class: key, d: list.join("") }) : el("path", { stroke: key, d: list.join("") });
  const headPaths = [...heads].map(([colour, list]) => el("path", { stroke: colour, "stroke-width": 1.15, d: list.join("") })).join("");
  return el("g", { fill: "none", "stroke-linecap": "round", "stroke-width": 2.3 }, out + headPaths);
}

/** The tiles a crowd needs: the home tile, the home tile of the upper tiers (emptier) and the visitors', and the display tiles. */
export function patterns(id: string, crowd: Crowd, density: number, tifo: { home: boolean; away: boolean } | undefined, neutral = false, rows = false, shut = false): string {
  // A 3D view's tiles carry the lines of the rows too (a row every third of a tile, along the tile's x), so that a raked plane is textured and not drawn seat by seat.
  const rowLines = rows ? el("path", { class: "ky-cr-row", d: `M0 .3H${TILE}M0 ${TILE / 3 + 0.3}H${TILE}M0 ${(2 * TILE) / 3 + 0.3}H${TILE}`, fill: "none" }) : "";
  const make = (suffix: string, body: string, size = TILE): string => el("pattern", { id: `${id}-cr-${suffix}`, width: size, height: size, patternUnits: "userSpaceOnUse" }, size === TILE ? body + rowLines : body);
  let out = make("h", tile(crowd.seed * 7 + 1, density, neutral ? 0 : 0.88, "ky-cr-h", neutral)) + make("a", tile(crowd.seed * 7 + 3, Math.min(1, density * 1.04), 0.94, "ky-cr-a"));
  // The seats of a closed band: the same seats, every one empty.
  if (shut) out += make("e", tile(crowd.seed * 7 + 5, 0, 0, "ky-cr-h", true));
  if (tifo !== undefined) {
    const stripes = (cls: string): string => el("rect", { class: cls, width: 3, height: 6 }) + el("rect", { class: "ky-cr-tw", x: 3, width: 3, height: 6 });
    const checks = (cls: string): string => el("rect", { class: cls, width: 3, height: 3 }) + el("rect", { class: cls, x: 3, y: 3, width: 3, height: 3 }) + el("rect", { class: "ky-cr-tw", x: 3, width: 3, height: 3 }) + el("rect", { class: "ky-cr-tw", y: 3, width: 3, height: 3 });
    const one = crowd.tifoDesign === "checks" ? checks : stripes;
    if (tifo.home) out += make("th", one("ky-cr-th"), 6);
    if (tifo.away) out += make("ta", one("ky-cr-ta"), 6);
  }
  return out;
}

const path = (ring: StandRing): string => [ring.region, ...(ring.more ?? [])].map((o) => outlinePath(o)).join("") + (ring.hole === null ? "" : outlinePath(ring.hole, true));

/** The aisles of a band as one path: the lines the stands data gives, every fourth a vomitory, drawn wider. */
function aisles(ring: StandRing, night = false): string {
  const line = ([[x0, y0], [x1, y1]]: [Pt, Pt]): string => `M${Math.round(x0)} ${Math.round(y0)}L${Math.round(x1)} ${Math.round(y1)}`;
  const plain = ring.aisles.filter((_, i) => i % 4 !== 0).map(line).join("");
  const vomitories = ring.aisles.filter((_, i) => i % 4 === 0).map(line).join("");
  return (plain === "" ? "" : el("path", { class: "ky-cr-aisle", d: plain, "stroke-width": 1.2 })) + (vomitories === "" ? "" : el("path", { class: night ? "ky-cr-aisle ky-cr-vom" : "ky-cr-aisle", d: vomitories, "stroke-width": 2.6 }));
}

/** The pitch of the row lines, in feet: every second row of seats. */
const ROW = 5;

/** The row lines of a band, as one path: the outlines of the band's edges stepped across it, so that they follow its curves (a polygon, which has no concentric outlines, has a few). */
function rows(ring: StandRing): string {
  const r = ring.region;
  const h = ring.hole;
  const d: string[] = [];
  const depth = ring.to - ring.from;
  if (r.kind === "rrect" && h !== null && h.kind === "rrect") {
    // A rounded rectangle as relative arcs, a row's lines being the same shape stepped outwards.
    const hr = Math.min(h.r, (h.x1 - h.x0) / 2, (h.y1 - h.y0) / 2);
    for (let k = ROW; k < depth - 1; k += ROW) {
      const rr = Math.round(hr + k);
      const w = Math.round(h.x1 - h.x0 + 2 * k) - 2 * rr;
      const v = Math.round(h.y1 - h.y0 + 2 * k) - 2 * rr;
      d.push(`M${Math.round(h.x0 - k) + rr} ${Math.round(h.y0 - k)}h${w}a${rr} ${rr} 0 0 1 ${rr} ${rr}v${v}a${rr} ${rr} 0 0 1 ${-rr} ${rr}h${-w}a${rr} ${rr} 0 0 1 ${-rr} ${-rr}v${-v}a${rr} ${rr} 0 0 1 ${rr} ${-rr}z`);
    }
  } else if (r.kind === "ellipse" && h !== null && h.kind === "ellipse") {
    for (let k = ROW; k < depth - 1; k += ROW) d.push(outlinePath({ kind: "ellipse", cx: h.cx, cy: h.cy, rx: h.rx + k, ry: h.ry + k }));
  } else if (r.kind === "poly") {
    for (const piece of [r, ...(ring.more ?? [])]) {
      if (piece.kind !== "poly") continue;
      const pts = piece.points;
      const m = pts.length / 2;
      for (const f of [0.25, 0.5, 0.75]) d.push(`M${Array.from({ length: m }, (_, j) => `${n1(pts[j][0] + f * (pts[2 * m - 1 - j][0] - pts[j][0]))} ${n1(pts[j][1] + f * (pts[2 * m - 1 - j][1] - pts[j][1]))}`).join("L")}`);
    }
  }
  return d.length === 0 ? "" : el("path", { class: "ky-cr-row", d: d.join("") });
}

/**
 * The seats of a hall's gallery seen from above: its band stepped into rows (a gallery's rows are about 0.8 m, 2.6 feet, deep), each row a dashed line for the cushions with a thinner, darker one behind
 * it for the backs, and the aisles across the band as lighter stripes between the blocks of seats. Plain seats and empty: the people, when asked for, are laid over.
 */
function galleryRows(ring: StandRing): string {
  const h = ring.hole;
  const depth = ring.to - ring.from;
  const rows = ring.rows ?? Math.max(1, Math.round(depth / 2.62));
  if (h === null || h.kind !== "rrect") return "";
  const step = depth / rows;
  const line = (k: number): string => outlinePath({ kind: "rrect", x0: h.x0 - k, y0: h.y0 - k, x1: h.x1 + k, y1: h.y1 + k, r: h.r + k });
  const cushions: string[] = [];
  const backs: string[] = [];
  for (let i = 0; i < rows; i += 1) {
    const k = (i + 0.5) * step;
    cushions.push(line(k - step * 0.12));
    backs.push(line(k + step * 0.32));
  }
  const gaps = ring.aisles.map(([[x0, y0], [x1, y1]]) => `M${n1(x0)} ${n1(y0)}L${n1(x1)} ${n1(y1)}`).join("");
  return (
    el("path", { class: "ky-bud-grow", d: cushions.join(""), fill: "none", "stroke-width": num(step * 0.5), "stroke-dasharray": "1.5 .5" }) +
    el("path", { class: "ky-bud-gback", d: backs.join(""), fill: "none", "stroke-width": num(step * 0.16), "stroke-dasharray": "1.5 .5" }) +
    (gaps === "" ? "" : el("path", { class: "ky-bud-gaisle", d: gaps, fill: "none", "stroke-width": 3.4 }))
  );
}

const poly = (points: readonly Pt[]): string => `M${points.map(([x, y]) => `${Math.round(x)} ${Math.round(y)}`).join("L")}Z`;

/** How the crowd is drawn: the prefix of ids, the options read, the share of seats taken, the detail, and the class of the ground the stands stand on. */
export interface DrawInput {
  id: string;
  language?: Language;
  portrait?: boolean;
  crowd: Crowd;
  density: number;
  fine: boolean;
  ground: string;
  /** The teams' colours of the drawing's score, where it has them: what a lighting's team colours are (the crowd's own `home` and `away` come first). */
  team?: { home?: string; away?: string };
}

/** The building of a real venue and, where its rink's orientation is known, a small arrow with an N that says where north lies. The N is a path of three strokes, so that no font is needed. */
export function realMarkup(real: RealShell): string {
  const fp = real.footprint;
  let svg = el("path", { class: real.ivy === true ? "ky-cr-shell ky-cr-ivy" : "ky-cr-shell", d: `M${fp.map(([x, y]) => `${n1(x)} ${n1(y)}`).join("L")}Z` });
  if (real.north !== undefined) {
    const top = Math.min(...fp.map((p) => p[1]));
    const right = Math.max(...fp.map((p) => p[0]));
    const [cx, cy] = [right - 34, top - NORTH_AT];
    const a = (real.north * Math.PI) / 180;
    const [dx, dy] = [Math.sin(a), -Math.cos(a)];
    const at = (along: number, across = 0): string => `${n1(cx + dx * along - dy * across)} ${n1(cy + dy * along + dx * across)}`;
    svg += el("path", { class: "ky-cr-north", d: `M${at(-13)}L${at(14)}M${at(14)}L${at(6, 4.5)}L${at(6, -4.5)}Z` });
    const [gx, gy] = [cx + dx * 24, cy + dy * 24];
    svg += el("path", { class: "ky-cr-north-n", d: `M${n1(gx - 3.5)} ${n1(gy + 4.5)}V${n1(gy - 4.5)}L${n1(gx + 3.5)} ${n1(gy + 4.5)}V${n1(gy - 4.5)}` });
  }
  return el("g", { class: "ky-cr-real" }, svg);
}

/** The stands and the crowd as markup and the defs it uses. The markup is laid over the ground and under the surface. */
export function drawCrowd(stands: CrowdStands, o: DrawInput): { defs: string; markup: string; over: string } {
  const { id, crowd, density, fine } = o;
  const tifo = { home: stands.sectors.some((s) => s.kind === "tifo-home"), away: stands.sectors.some((s) => s.kind === "tifo-away") };
  // A real venue's building lies under its stands; with `stands: false` it is all there is.
  const building = stands.real === undefined ? "" : realMarkup(stands.real);
  if (!crowd.stands && stands.real !== undefined) return { defs: "", markup: el("g", { class: "ky-crowd" }, building), over: "" };
  let body = building;
  // A ballpark's stands stand on a plaza of their own, not on the grass of the foul ground.
  if (stands.sport === "mlb") for (const ring of stands.rings) body += el("path", { class: "ky-cr-plaza", d: path(ring) });
  // The walks between the tiers: a thin darker band.
  for (const c of stands.concourses) body += el("path", { class: "ky-cr-conc", d: outlinePath(c.region) + (c.hole === null ? "" : outlinePath(c.hole, true)) });
  // A gridiron stadium's field under a soccer pitch is drawn over the pitch, faintly, so that the gap between the two is seen.
  let over = "";
  if (stands.footprint !== undefined) {
    const { field, endZones } = stands.footprint;
    over += endZones.map((z) => el("rect", { class: "ky-cr-ez", x: n1(z.x), y: n1(z.y), width: n1(z.w), height: n1(z.h) })).join("");
    const lines: string[] = [];
    for (let x = field.x + endZones[0].w; x <= field.x + field.w - endZones[1].w + 0.01; x += 15) lines.push(`M${n1(x)} ${n1(field.y)}v${n1(field.h)}`);
    over += el("path", { class: "ky-cr-yard", d: lines.join(""), "stroke-width": 0.5 });
    over += el("rect", { class: "ky-cr-yard", x: n1(field.x), y: n1(field.y), width: n1(field.w), height: n1(field.h), "stroke-width": 0.9, fill: "none", "stroke-dasharray": "5 3" });
    over = el("g", { class: "ky-cr-footprint" }, over);
  }
    for (const ring of stands.rings) {
    // The upper tiers are a little emptier: their paint is the same tile with the empty seats' bed showing through a veil.
    // The bed of seats under the tile, so that no seam of the pattern shows light.
    const bed = stands.gallery === true ? "ky-cr-bed ky-bud-gbed" : "ky-cr-bed";
    // A hall's gallery, seen from above, is neat rows of seats along its band (a few people are not drawn: it is subtle).
    if (ring.closed === true) {
      // Closed seats: the bed and the same seats, every one empty, so that the closed part is the same drawing in every configuration that closes it.
      body += el("path", { class: bed, d: path(ring) }) + (fine ? el("path", { class: "ky-cr-shut", d: path(ring), fill: `url(#${id}-cr-e)` }) + el("path", { class: "ky-cr-shut-veil", d: path(ring) }) : el("path", { class: "ky-cr-blk", d: path(ring), "fill-opacity": num(0.28) }));
      continue;
    }
    if (stands.gallery === true && fine) body += el("path", { class: bed, d: path(ring) }) + galleryRows(ring) + (density > 0 ? el("path", { class: "ky-cr-people", d: path(ring), fill: `url(#${id}-cr-h)` }) : "");
    else if (fine) body += el("path", { class: bed, d: path(ring) }) + el("path", { class: "ky-cr-people", d: path(ring), fill: `url(#${id}-cr-h)` });
    else body += el("path", { class: bed, d: path(ring) }) + el("path", { class: stands.gallery === true ? "ky-cr-blk ky-bud-gblk" : "ky-cr-blk", d: path(ring), "fill-opacity": num(0.28 + 0.6 * density * ring.fill) });
    if (fine && ring.fill < 0.95) body += el("path", { class: "ky-cr-bed", d: path(ring), "fill-opacity": num(Math.min(0.5, (1 - ring.fill) * 1.6)) });
  }
  for (const s of stands.sectors) body += sector(s, id, fine, density);
  // The house is down: a dark veil over the seats, under the aisles' lights.
  const light = stands.gallery === true ? undefined : resolveLighting(crowd.lighting, { home: crowd.home ?? o.team?.home, away: crowd.away ?? o.team?.away });
  const night = light?.aisles === "dots";
  const down = light?.aisles === "beams";
  if (light !== undefined) for (const ring of stands.rings) body += el("path", { class: light.house === "dark" ? "ky-cr-veil ky-cr-veil-down" : light.house === "half" ? "ky-cr-veil ky-cr-veil-half" : "ky-cr-veil", d: path(ring) });
  const labels = arenaLabels(stands, crowd, o.language, o.portrait);
  if (fine || labels.length > 0) {
    for (const ring of stands.rings) {
      if (stands.gallery === true) continue;
      if (fine) body += rows(ring);
      if (!down || light === undefined) body += aisles(ring, night);
      else {
        // The lights down: the front of each tier edged with light, each stair aisle a beam from above with its rails (a vomitory a broader one).
        body += ring.hole === null ? "" : el("path", { class: "ky-cr-edge", d: outlinePath(ring.hole), fill: "none", stroke: light.beam, "stroke-opacity": 0.6, "stroke-width": 0.6 });
        ring.aisles.forEach(([[x0, y0], [x1, y1]], i) => {
          const beam = beamSvg([x0, y0], [x1, y1], light.beam, "ky-cr-beam", i % 4 === 0);
          const { x, y, w, h } = stands.box;
          body += light.preset === "celebration" ? el("g", { class: "ky-cr-chase", style: chase(light, [x + w / 2, y + h / 2], x0, y0) }, beam) : beam;
        });
      }
    }
  }
  // Depth: the front wall of a tier throws a shade on its first rows (and the ground in front of it), the roof's edge on the last rows of the upper tier.
  // A gallery's railing: a line along its front edge, over the seats.
  if (stands.gallery === true) for (const ring of stands.rings) if (ring.hole !== null) body += el("path", { class: "ky-bud-rail", d: outlinePath(ring.hole), fill: "none" });
  if (fine && stands.gallery !== true) {
    for (const ring of stands.rings) {
      if (ring.hole !== null) body += el("path", { d: outlinePath(ring.hole), fill: "none", stroke: "#000", "stroke-opacity": 0.2, "stroke-width": 7 });
      if (ring.tier === "upper" && crowd.roof) body += el("path", { d: outlinePath(ring.region), fill: "none", stroke: "#000", "stroke-opacity": 0.16, "stroke-width": 18 });
    }
  }
  // The LED boards: a lit line along the front of the upper tiers, and the scoreboard over the middle of the surface (over it, in `over`).
  const boards = resolveBoards(crowd.boards, { home: crowd.home, away: crowd.away }, light !== undefined);
  const lit = boards?.ribbon === true ? planRibbons(stands, boards) : "";
  if (boards?.scoreboard === true && hangsOver(stands.sport)) over += planScoreboard(stands.box, boards);
  // The surface is lit: a pool of light round it, clear over the markings.
  let pool = "";
  if (light?.wash !== undefined) {
    const b = stands.box;
    pool += el("radialGradient", { id: `${id}-wash`, cx: 0.5, cy: 0.5, r: 0.72 }, el("stop", { offset: 0, "stop-color": light.wash, "stop-opacity": WASH.middle }) + el("stop", { offset: 1, "stop-color": light.wash, "stop-opacity": WASH.edge }));
    over += el("rect", { class: "ky-cr-wash", x: n1(b.x), y: n1(b.y), width: n1(b.w), height: n1(b.h), rx: stands.sport === "nhl" ? NHL.cornerRadius : undefined, fill: `url(#${id}-wash)` });
  }
  if (light?.pool === true) {
    const b = stands.box;
    const [w, h] = [b.w + 2 * POOL.reach, b.h + 2 * POOL.reach];
    pool += el("radialGradient", { id: `${id}-pool`, cx: 0.5, cy: 0.5, r: 0.5 }, [[0, 0], [POOL.edge - 0.12, 0], [POOL.edge, POOL.strength], [1, 0]].map(([offset, opacity]) => el("stop", { offset, "stop-color": "#fff4dc", "stop-opacity": opacity })).join(""));
    over += el("rect", { class: "ky-cr-pool", x: n1(b.x - POOL.reach), y: n1(b.y - POOL.reach), width: n1(w), height: n1(h), fill: `url(#${id}-pool)` });
  }
  for (const [x0, y0, x1, y1] of stands.covers) body += el("rect", { class: o.ground, x: n1(x0), y: n1(y0), width: n1(x1 - x0), height: n1(y1 - y0) });
  for (const g of stands.gaps) {
    const [x0, y0, x1, y1] = g.box;
    body += el("rect", { class: `ky-cr-${g.kind}`, x: n1(x0), y: n1(y0), width: n1(x1 - x0), height: n1(y1 - y0), rx: g.kind === "bench" ? 1 : undefined });
  }
  for (const label of labels) body += sectionText(label, ...label.at, o.portrait);
  return { defs: (fine && (stands.gallery !== true || density > 0) ? patterns(id, crowd, density, tifo.home || tifo.away ? tifo : undefined, stands.gallery === true || stands.real !== undefined, false, stands.rings.some((r) => r.closed === true) || stands.sectors.some((s) => s.kind === "closed")) : "") + pool, markup: el("g", { class: light === undefined ? "ky-crowd" : light.house === "dark" ? "ky-crowd ky-night ky-down" : light.house === "half" ? "ky-crowd ky-night ky-half" : "ky-crowd ky-night" }, body) + lit, over };
}

/** A block of visitors or a card display, a polygon over the band it is in. */
function sector(s: StandSector, id: string, fine: boolean, density: number): string {
  // A block of closed seats: the bed and the same seats, every one empty.
  if (s.kind === "closed") {
    const d = `M${s.points.map(([x, y]) => `${n1(x)} ${n1(y)}`).join("L")}Z`;
    return el("path", { class: "ky-cr-bed", d }) + (fine ? el("path", { class: "ky-cr-shut", d, fill: `url(#${id}-cr-e)` }) + el("path", { class: "ky-cr-shut-veil", d }) : el("path", { class: "ky-cr-blk", d, "fill-opacity": num(0.28) }));
  }
  if (s.kind === "away") return fine ? el("path", { class: "ky-cr-people", d: poly(s.points), fill: `url(#${id}-cr-a)` }) : el("path", { class: "ky-cr-blk-a", d: poly(s.points), "fill-opacity": num(0.3 + 0.6 * density) });
  const team = s.kind === "tifo-home" ? "th" : "ta";
  return fine ? el("path", { class: "ky-cr-tifo", d: poly(s.points), fill: `url(#${id}-cr-${team})` }) : el("path", { class: s.kind === "tifo-home" ? "ky-cr-th" : "ky-cr-ta", d: poly(s.points) });
}

/** The colours that run round the aisles in a celebration, written only into a drawing that has them. */
export const KYOGIJO_CHASE_STYLE = `
@media (prefers-reduced-motion:no-preference){
@keyframes ky-aisle-light{0%,100%{stroke:var(--ky-first)}50%{stroke:var(--ky-second)}}
.kyogijo .ky-cr-chase .ky-cr-beam{animation:ky-aisle-light 16s linear infinite;animation-delay:var(--ky-delay)}
[data-lights-paused] .ky-cr-chase .ky-cr-beam{animation-play-state:paused}
}
`.trim();

/** The rules of the stands and the crowd, written into a drawing that has one (and in `KYOGIJO_STYLE`, for a page that supplies the stylesheet), light and dark. */
export const KYOGIJO_CROWD_STYLE = `
:where(.kyogijo){--ky-cr-bed:#4a525d;--ky-cr-empty:#7d8794;--ky-cr-gap:#14181d;--ky-cr-conc:#8c929b;--ky-cr-rim:#1c2127;--ky-cr-dim:1}
@media (prefers-color-scheme:dark){:where(html:not([data-theme=light]) .kyogijo:not([data-theme=light])){--ky-cr-bed:#242a32;--ky-cr-empty:#4a535f;--ky-cr-gap:#050709;--ky-cr-conc:#2a3038;--ky-cr-rim:#07090c;--ky-cr-dim:.82}}
:where(html[data-theme=dark] .kyogijo,.kyogijo[data-theme=dark]){--ky-cr-bed:#242a32;--ky-cr-empty:#4a535f;--ky-cr-gap:#050709;--ky-cr-conc:#2a3038;--ky-cr-rim:#07090c;--ky-cr-dim:.82}
.kyogijo .ky-crowd{opacity:var(--ky-cr-dim)}
.kyogijo .ky-cr-bed{fill:var(--ky-cr-bed);stroke:var(--ky-cr-rim);stroke-width:1.8;stroke-opacity:.55;stroke-linejoin:round}
.kyogijo .ky-cr-shut-veil{fill:var(--ky-cr-empty);fill-opacity:.42}
.kyogijo .ky-cr-seat{fill:none;stroke:var(--ky-cr-empty);stroke-width:1.3;stroke-opacity:.65}
.kyogijo .ky-cr-h{stroke:var(--ky-cr-home,var(--ky-right))}
.kyogijo .ky-cr-a{stroke:var(--ky-cr-away,var(--ky-left))}
.kyogijo .ky-cr-h-d{stroke:var(--ky-cr-home,var(--ky-right));stroke-opacity:.6}
.kyogijo .ky-cr-a-d{stroke:var(--ky-cr-away,var(--ky-left));stroke-opacity:.6}
.kyogijo .ky-cr-blk{fill:var(--ky-cr-home,var(--ky-right))}
.kyogijo .ky-cr-blk-a{fill:var(--ky-cr-away,var(--ky-left))}
.kyogijo .ky-cr-th{fill:var(--ky-cr-home,var(--ky-right))}
.kyogijo .ky-cr-ta{fill:var(--ky-cr-away,var(--ky-left))}
.kyogijo .ky-cr-tw{fill:#f2f0ea}
.kyogijo .ky-cr-aisle{fill:none;stroke:var(--ky-cr-gap);stroke-opacity:.8}
.kyogijo .ky-cr-row{fill:none;stroke:var(--ky-cr-gap);stroke-opacity:.5;stroke-width:.5}
.kyogijo .ky-cr-conc{fill:var(--ky-cr-conc)}
.kyogijo .ky-cr-tunnel{fill:#101317;fill-opacity:.72}
.kyogijo .ky-cr-bench{fill:#1c2127;fill-opacity:.55}
.kyogijo .ky-cr-media{fill:#1c2127;fill-opacity:.4}
.kyogijo .ky-cr-camera{fill:#1c2127;fill-opacity:.75}
.kyogijo .ky-cr-shell{fill:var(--ky-cr-conc);fill-opacity:.55;stroke:var(--ky-cr-rim);stroke-width:1.6;stroke-linejoin:round}
.kyogijo .ky-cr-ivy{fill:#5b8a45;fill-opacity:.6}
.kyogijo .ky-cr-north{fill:var(--ky-cr-rim);stroke:var(--ky-cr-rim);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.kyogijo .ky-cr-north-n{fill:none;stroke:var(--ky-cr-rim);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.kyogijo .ky-cr-plaza{fill:var(--ky-apron);stroke:var(--ky-apron);stroke-width:8;stroke-linejoin:round}
.kyogijo .ky-cr-ez{fill:var(--ky-line);fill-opacity:.16}
.kyogijo .ky-cr-yard{stroke:var(--ky-line);stroke-opacity:.5;fill:none}
.kyogijo .ky-night{--ky-cr-bed:#11151a;--ky-cr-empty:#2a313a;--ky-cr-gap:#020304;--ky-cr-conc:#171c22;--ky-cr-rim:#07090c}
.kyogijo .ky-cr-veil{fill:#04060a;fill-opacity:.6}
.kyogijo .ky-cr-veil-down{fill-opacity:.8}
.kyogijo .ky-cr-veil-half{fill-opacity:.3}
.kyogijo .ky-half{--ky-cr-bed:#2a3039;--ky-cr-empty:#4a535f;--ky-cr-gap:#0a0c0f;--ky-cr-conc:#2a3038}
${KYOGIJO_CHASE_STYLE}
.kyogijo .ky-cr-beam,.kyogijo .ky-cr-edge{stroke-linecap:butt}
.kyogijo .ky-night .ky-cr-aisle{stroke:#ffd9a3;stroke-opacity:.95;stroke-dasharray:1.1 3.4;stroke-linecap:round}
.kyogijo .ky-night .ky-cr-vom{stroke:#7dffb0;stroke-opacity:.6;stroke-dasharray:none}
.kyogijo .ky-night .ky-cr-shell{fill:#171c22}
.kyogijo .ky-cr-led-bed{fill:#0b0f14}
.kyogijo .ky-cr-led-line{fill:none;stroke:#0b0f14;stroke-linejoin:round}
.kyogijo .ky-cr-led{stroke-linecap:butt}`.trim();
