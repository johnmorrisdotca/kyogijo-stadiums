// The stands round a surface, raised: `crowdStands()` says where each tier of seats is (its outline, the height of its first and last row, its aisles, the blocks of visitors and the places left
// open), and this makes of it what the 3D view stands on the floor: every tier a strip of raked planes (a quad to every straight side and a few to every corner, so that a whole bowl is a few dozen
// elements, however many seats it has), textured with the crowd's own pattern and the lines of its rows, the concourses between the tiers, the low wall under the first row, the seats on top of a
// ballpark's wall, and, when asked, the roof or canopy over the top tier. Pure: data in, planes out.
import { densityOf, resolveCrowd, type Crowd, type CrowdStands, type Pt, type StandRing } from "./crowd.ts";
import { patterns } from "./crowd.draw.ts";
import { crowdStands } from "./draw.ts";
import { NHL } from "./geometry.ts";
import { heldGround } from "./grounds.core.ts";
import { ARC_STEPS, clipAround, clipConvex, clipSegment, areaOf, pointList, raked, slopeOf, stripsOf, tidy, type Cut, type Strip } from "./venue.geom.ts";
import { APRON_RISE, apronPlanes, backEdges, backWall, concourseFloor, rimAt, suiteWall } from "./venue.fill.ts";
import { firstHit, realBuilding } from "./venue.real.ts";
import { arenaLabels, sectionText } from "./venue.sections.ts";
import { beamSvg, chase, edgeSvg, lightPool, lightWash, resolveLighting, teamColors } from "./venue.lighting.ts";
import { boardFace, centreBoard, fasciaRibbon, hangsOver, ledStrip, resolveBoards, ribbonHigh, ribbonShare, tierLinks } from "./venue.boards.ts";
import { n, pole, shy, wall, type Plane, type Upright } from "./turn.kit.ts";
import type { LedBoardOptions, LightingOptions, SurfaceOptions } from "./types.ts";

/** What can be asked of the venue. */
export interface VenueSettings {
  /** The sky above an open venue in 3D. Off by default. The venue's lighting picks day or night. */
  sky?: "off" | "clear" | "clouds" | "overcast";
  /** Folder of 2:1 panoramas with the horizon halfway down, named clear.jpg, clouds.jpg, overcast.jpg and night.jpg. A gradient stands in for a missing picture. */
  skyFolder?: string;
  /** Roofs and canopies over the top tier of the stands: a canopy over the back of the top tier in the open, a lid over a hall. They give way to the eye as the walls do. Off by default. */
  roof?: boolean;
  /** A retractable roof (a real venue's: BC Place's) drawn open, the fabric gathered into its pod, instead of closed over the opening. Closed by default. */
  roofOpen?: boolean;
  /** The walls of a real venue's building (`crowd: { real: true }`), raised on its outline: they follow `roof` where left out (a roof and walls together, as before), and `walls: true` with `roof` off raises the walls alone, `roof: true` with `walls: false` the roof alone. */
  walls?: boolean;
  /** Fill the empty places of the stands (the apron round the surface, the back of each bowl): on for a real venue's, off for the usual stands (where it is a tournament layout's hall that asks for it). */
  fill?: boolean;
  /**
   * The LED boards: ribbon boards along the fascia between the seating levels (on the front of the one level a venue has, where there is no walk) and a scoreboard hung over the middle of the playing surface. `true` for both in the package's
   * colours, or `{ ribbon, scoreboard, colors, pattern, score }`. Generic content, never a logo, a sponsor or a real board's text. Off by default; it wins over the crowd's own `boards`, and `false` turns that one off. See `docs/boards.md`.
   */
  boards?: boolean | LedBoardOptions;
  /**
   * The lighting: `"night"` (or `true`, or `{ preset: "night" }`) dims the seats, lights the surface with a pool of light round it, shows small lights along the aisles and the exits, makes the boards glow and lights the rim of the concourse.
   * Off by default; it wins over the crowd's own `lighting`, and `false` turns that one off. See `docs/venues.md`.
   */
  lighting?: LightingOptions;
  /** How finely the curves are cut: `low` a facet to each corner, `auto` (the default) three, `high` six; an oval is 12, 28 or 56 facets round. */
  detail?: Cut;
}

/** The settings a venue is built from: the asker's, and the prefix of the ids of what it draws, which the view gives. */
export interface VenueBuild extends VenueSettings {
  id: string;
  /** Leave the scoreboard hung over the middle out (a tournament hall has scoreboards of its own). */
  noCentre?: boolean;
  /** The teams' colours the drawing has (a crowd's `home` and `away`, or a score's teams'): what a lighting's team colours are. */
  team?: { home?: string; away?: string };
}

/** What the venue is made of: the things that stand, and the patterns they are drawn with (the contents of a `defs`). */
export interface Venue {
  items: Upright[];
  defs: string;
  /** How far the venue reaches beyond the surface's box on its widest side, in feet: the ground the floor needs for it to stand on. 0 for none. */
  reach: number;
}

export const NO_VENUE: Venue = { items: [], defs: "", reach: 0 };

/** The sports played under a roof: their stands have a lid and not a canopy. */
export const INDOOR: readonly string[] = ["nhl", "nba", "volleyball", "badminton", "tabletennis", "handball", "judo", "karate", "kendo", "sumo", "dojo", "curling", "squash", "racquetball", "pickleball", "netball", "skating", "swimming", "waterpolo", "diving", "artisticswimming", "teqball", "roundnet", "sepaktakraw"];

/** How far the roof stands over the top row at its edge, in feet (ours: no rule gives it), and how far it reaches over the seats. */
export const ROOF = { clearance: 26, canopyReach: 0.62, canopyDrop: 6, lidRise: 26 } as const;

const round = (v: number): number => Math.round(v * 1000) / 1000;

/** The top of a set of planes. */
const topOf = (planes: readonly Plane[]): number => Math.max(0, ...planes.flatMap((p) => [p.o[2], p.o[2] + p.u[2], p.o[2] + p.v[2], p.o[2] + p.u[2] + p.v[2]]));

/** The tiers a roof covers: the highest of those that are not a ballpark's wall seats or bleachers. */
function topRing(stands: CrowdStands): StandRing | undefined {
  const rings = stands.rings.filter((r) => r.tier !== "wall" && r.tier !== "bleachers");
  return rings.reduce<StandRing | undefined>((best, r) => (best === undefined || r.height[1] > best.height[1] ? r : best), undefined);
}

/** The quads of the strips of a ring, with their slopes. */
function* quadsOf(strips: readonly Strip[]): Generator<[Pt, Pt, Pt, Pt]> {
  for (const strip of strips) for (let i = 0; i + 1 < strip.inner.length; i += 1) yield [strip.inner[i], strip.inner[i + 1], strip.outer[i + 1], strip.outer[i]];
}

// The fittings of a generic venue. The dimensions here are in feet.
function fittings(stands: CrowdStands, top: StandRing, lift: number, indoor: boolean, colors: readonly string[]): Plane[] {
  const { box, reach } = stands;
  const planes: Plane[] = [];
  const back = lift + top.height[1];
  const height = back + ROOF.clearance;
  const lamps = `<rect width="12" height="6" class="u-leg"/>` + [0, 1, 2].map((row) => `<path stroke="#fff7cf" stroke-width="1.2" stroke-dasharray="1.4 .8" d="M1 ${row * 2 + 1}H11"/>`).join("");
  for (const [i, y] of [box.y - reach.top, box.y + box.h + reach.bottom].entries()) {
    const sign = i === 0 ? 1 : -1;
    for (const [j, x] of [box.x + box.w * 0.2, box.x + box.w * 0.8].entries()) {
      const id = `venue-${i}-${j}`;
      const at = y + sign * (indoor ? 8 : 2);
      if (!indoor) planes.push(...pole(`${id}-mast`, "mast", x, at, 0, height, 2, "u-leg"));
      const light = wall(`${id}-${indoor ? "roof-light" : "floodlight"}`, "board", x - 6, at, x + 6, at, height - 6, height, lamps);
      planes.push({ ...light, shy: [0, -sign] });
    }
    for (let j = 0; j < 6; j += 1) {
      const x = box.x + (j + 0.5) * box.w / 6;
      const banner = `<path fill="${colors[j % 2]}" d="M0 0H6V7L3 9L0 7Z"/><path fill="#fff" fill-opacity=".8" d="M0 2H6V3H0Z"/>`;
      const p = wall(`venue-flag-${i}-${j}`, "flag", x - 3, y, x + 3, y, back, back + 9, banner);
      planes.push({ ...p, shy: [0, -sign] });
    }
  }
  return planes;
}

/** The stands of a surface as planes: `undefined`-free, an empty venue when the options have no crowd (or the crowd is a hall's gallery, which `venue.room.ts` raises). */
export function standsVenue(o: SurfaceOptions, v: VenueBuild, lift: number): Venue {
  const stands = crowdStands(o);
  const crowd = resolveCrowd(o.crowd);
  if (stands === undefined || crowd === undefined || stands.gallery === true) return NO_VENUE;
  return standsVenueOf(stands, crowd, { sport: o.sport, detail: o.detail, ground: o.ground, language: o.language }, { ...v, team: v.team ?? teamColors(o, crowd) }, lift);
}

/**
 * The stands the model says (`crowdStands`, or the stands of a tournament layout's hall) as planes: what `standsVenue` makes of a surface's, for stands that were worked out some other way. `o` is the little of the
 * drawing's options it reads: the sport (whether a roof is a lid), the detail (`simple` is the plain crowd) and the ground (whose capacity sets the density).
 */
export function standsVenueOf(stands: CrowdStands, crowd: Crowd, o: Pick<SurfaceOptions, "sport" | "detail" | "ground" | "language">, v: VenueBuild, lift: number): Venue {
  const cut: Cut = v.detail ?? "auto";
  const fine = crowd.detail !== "plain" && o.detail !== "simple";
  const density = densityOf(crowd, stands.seats, heldGround(o.ground)?.capacity);
  const tifo = { home: stands.sectors.some((s) => s.kind === "tifo-home"), away: stands.sectors.some((s) => s.kind === "tifo-away") };
  const pid = `${v.id}-v`;
  const defs = fine ? patterns(pid, crowd, density, tifo.home || tifo.away ? tifo : undefined, stands.real !== undefined, true, stands.rings.some((r) => r.closed === true) || stands.sectors.some((s) => s.kind === "closed")) : "";
  const centre: [number, number] = [stands.box.x + stands.box.w / 2, stands.box.y + stands.box.h / 2];
  const covers = stands.covers;
  const inCover = (p: Pt): boolean => covers.some(([x0, y0, x1, y1]) => p[0] >= x0 && p[0] <= x1 && p[1] >= y0 && p[1] <= y1);
  const pieces = (poly: Pt[]): Pt[][] => (covers.length === 0 ? [poly] : clipAround(poly, covers));

  const filled = v.fill ?? stands.real !== undefined;
  const seatPlanes: Plane[] = [];
  const labels = arenaLabels(stands, crowd, o.language);
  const showAisles = fine || labels.length > 0;
  const wallSeats: Plane[] = [];
  let count = 0;

  const paint = (ring: StandRing, piece: Pt[], q: [Pt, Pt, Pt, Pt]) => (corners: Pt[], local: (p: Pt) => Pt): string => {
    let svg = `<polygon class="u-bed" points="${pointList(corners)}"/>`;
    const people = ring.fill < 0.95 ? ` fill-opacity="${round(1 - Math.min(0.5, (1 - ring.fill) * 1.6))}"` : "";
    // Closed seats are the same seats, every one empty.
    if (ring.closed === true) svg += fine ? `<polygon fill="url(#${pid}-cr-e)" points="${pointList(corners)}"/><polygon class="ky-cr-shut-veil" points="${pointList(corners)}"/>` : `<polygon class="u-blk" fill-opacity="0.28" points="${pointList(corners)}"/>`;
    else svg += fine ? `<polygon fill="url(#${pid}-cr-h)"${people} points="${pointList(corners)}"/>` : `<polygon class="u-blk" fill-opacity="${round(0.28 + 0.6 * density * ring.fill)}" points="${pointList(corners)}"/>`;
    for (const s of stands.sectors) {
      if (s.ring !== ring.id) continue;
      const part = tidy(clipConvex(s.points, piece));
      if (part.length < 3 || Math.abs(areaOf(part)) < 0.05) continue;
      const points = pointList(part.map(local));
      if (s.kind === "closed") svg += fine ? `<polygon class="u-bed" points="${points}"/><polygon fill="url(#${pid}-cr-e)" points="${points}"/><polygon class="ky-cr-shut-veil" points="${points}"/>` : `<polygon class="u-blk" fill-opacity="0.28" points="${points}"/>`;
      else if (s.kind === "away") svg += fine ? `<polygon fill="url(#${pid}-cr-a)" points="${points}"/>` : `<polygon class="u-blk-a" fill-opacity="${round(0.3 + 0.6 * density)}" points="${points}"/>`;
      else svg += fine ? `<polygon fill="url(#${pid}-cr-${s.kind === "tifo-home" ? "th" : "ta"})" points="${points}"/>` : `<polygon class="${s.kind === "tifo-home" ? "u-th" : "u-ta"}" points="${points}"/>`;
    }
    if (light !== undefined) svg += `<polygon class="${light.house === "dark" ? "u-veil u-veil-down" : light.house === "half" ? "u-veil u-veil-half" : "u-veil"}" points="${pointList(corners)}"/>`;
    if (light?.preset === "celebration") {
      const style = chase(light, centre, (q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2);
      svg += `<polygon class="u-chase" style="${style}" fill="${light.wash}" fill-opacity=".45" points="${pointList(corners)}"/>`;
    }
    if (boards?.glow === true) {
      const ribbon = boards.ribbon && (links.length === 0 ? ring.height[0] >= 5 && ring.tier !== "wall" : chained.has(ring));
      const screen = hung && !chained.has(ring);
      if (ribbon || screen) {
        const [x1, y1] = local(q[0]);
        const [x2, y2] = local(q[3]);
        const id = `${pid}-spill-${count}`;
        const color = boards.colors[ribbon ? 0 : 1];
        svg += `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}"><stop stop-color="${color}" stop-opacity=".24"/><stop offset=".32" stop-color="${color}" stop-opacity="0"/></linearGradient></defs><polygon class="u-spill" fill="url(#${id})" points="${pointList(corners)}"/>`;
      }
    }
    // The lights down: the front of each step is edged with light, and each stair aisle is a beam from above with the rails beside it (the aisle lines the stands' dark ones are, are left out).
    if (down && light !== undefined) {
      if (corners.length === 4) svg += edgeSvg(corners[0], corners[1], light.beam, "u-edge");
      if (showAisles) {
        ring.aisles.forEach(([a, b], i) => {
          const seg = clipSegment(a, b, piece);
          if (seg === undefined || Math.hypot(seg[1][0] - seg[0][0], seg[1][1] - seg[0][1]) < 0.5) return;
          svg += beamSvg(local(seg[0]), local(seg[1]), light.beam, "u-beam", i % 4 === 0);
        });
      }
    } else if (showAisles) {
      let plain = "";
      let vomitory = "";
      ring.aisles.forEach(([a, b], i) => {
        const seg = clipSegment(a, b, piece);
        if (seg === undefined || Math.hypot(seg[1][0] - seg[0][0], seg[1][1] - seg[0][1]) < 0.5) return;
        const [p, q] = [local(seg[0]), local(seg[1])];
        const d = `M${n(p[0])} ${n(p[1])}L${n(q[0])} ${n(q[1])}`;
        if (i % 4 === 0) vomitory += d;
        else plain += d;
      });
      if (plain !== "") svg += `<path class="ky-cr-aisle" fill="none" stroke-width="1.1" d="${plain}"/>`;
      if (vomitory !== "") svg += `<path class="${night ? "ky-cr-aisle ky-cr-vom" : "ky-cr-aisle"}" fill="none" stroke-width="2.4" d="${vomitory}"/>`;
    }
    return svg;
  };

  // The tiers. A ring that no concourse leads to is the first of its chain: a low wall stands under its first row.
  const chained = new Set<StandRing>();
  const links = tierLinks(stands);
  for (const l of links) chained.add(l.after);
  const light = resolveLighting(v.lighting !== undefined ? v.lighting : crowd.lighting, v.team ?? teamColors({}, crowd));
  const night = light?.aisles === "dots";
  const down = light?.aisles === "beams";
  const boards = resolveBoards(v.boards !== undefined ? v.boards : crowd.boards, { home: crowd.home, away: crowd.away }, light !== undefined);
  const decorated = stands.real === undefined && "fittings" in v && v.fittings === true;
  const indoor = INDOOR.includes(String(o.sport)) && crowd.roof && v.roof !== false;
  const fittingsTop = decorated ? topRing(stands) : undefined;
  const showBoard = boards?.scoreboard === true && v.noCentre !== true;
  const outdoorBoard = showBoard && fittingsTop !== undefined && !indoor;
  const hung = showBoard && !outdoorBoard && hangsOver(String(o.sport));
  const ribbons: Plane[] = [];
  /** How far along the ribbon of one level the next piece of it starts, in feet, so that its panels carry on. */
  let run = 0;

  for (const ring of stands.rings) {
    const strips = stripsOf(ring.region, ring.hole, ring.more ?? [], cut);
    const into = ring.tier === "wall" ? wallSeats : seatPlanes;
    for (const q of quadsOf(strips)) {
      const slope = slopeOf(q, lift + ring.height[0], lift + ring.height[1]);
      if (slope === undefined) continue;
      for (const piece of pieces(tidy(q))) {
        count += 1;
        const p = raked(`${ring.id}-${count}`, "seats", piece, slope.slope, slope.along, paint(ring, piece, q));
        if (p !== undefined) into.push({ ...p, shy: slope.out });
      }
    }
    // The low wall under the first row of a tier the walks do not lead to (a ballpark's wall seats stand on the fence, which the fence's own planes make).
    if (ring.tier !== "wall" && !chained.has(ring) && ring.height[0] > 0.5) {
      strips.forEach((strip, si) => {
        for (let i = 0; i + 1 < strip.inner.length; i += 1) {
          const [a, b] = [strip.inner[i], strip.inner[i + 1]];
          if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.5 || inCover([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2])) continue;
          const h = lift + ring.height[0];
          const id = `${ring.id}-front-${si === 0 ? "" : `s${si}-`}${i}`;
          const long = Math.hypot(b[0] - a[0], b[1] - a[1]);
          // A venue with one level has its ribbon on the front of that level: the front is the wall below the ribbon, and the ribbon a wall of its own over it.
          const ribbon = boards?.ribbon === true && links.length === 0 && ring.height[0] >= 5 ? ribbonHigh(h) : 0;
          const w = wall(id, "fascia", a[0], a[1], b[0], b[1], 0, h - ribbon, `<rect class="u-fascia" width="${n(long)}" height="${n(h - ribbon)}"/>`);
          seatPlanes.push(shy(w, centre));
          if (ribbon > 0 && boards !== undefined) {
            ribbons.push(shy(fasciaRibbon(`${id}-ribbon`, a, b, h, boards, run), centre));
            run += long;
          }
        }
      });
    }
  }

  // The walks between the tiers: a plane from the outer edge of one tier up to the first row of the next.
  for (const { c, before, after } of links) {
    run = 0;
    const rise = after.height[0] - before.height[1];
    for (const q of quadsOf(stripsOf(c.region, c.hole, [], cut))) {
      const slope = slopeOf(q, lift + before.height[1], lift + after.height[0]);
      if (slope === undefined) continue;
      const share = boards?.ribbon === true ? ribbonShare(rise, Math.hypot(slope.slope.gx, slope.slope.gy)) : 0;
      for (const piece of pieces(tidy(q))) {
        count += 1;
        // A ribbon board is the top of the walk, a plane of its own over the same slope: the walk below it is the walk less that strip.
        let walk = piece;
        if (share > 0 && boards !== undefined && piece.length === 4) {
          const [a, b, c2, d] = piece;
          const cut1 = (p: Pt, q2: Pt): Pt => [p[0] + (q2[0] - p[0]) * (1 - share), p[1] + (q2[1] - p[1]) * (1 - share)];
          const [e, f] = [cut1(a, d), cut1(b, c2)];
          walk = [a, b, f, e];
          const rib = raked(`ribbon-${count}`, "ribbon", [e, f, c2, d], slope.slope, slope.along, (corners) => ledStrip(corners, boards, run));
          if (rib !== undefined) ribbons.push({ ...rib, shy: slope.out });
          run += Math.hypot(b[0] - a[0], b[1] - a[1]);
        }
        // Where the empty places are filled, the walk between two tiers is the suite level: a facing wall with a band of windows, not a bare shelf.
        const p = raked(`walk-${count}`, "concourse", walk, slope.slope, slope.along, (corners) => (filled ? suiteWall(corners) : `<polygon class="u-conc" points="${pointList(corners)}"/>`));
        if (p !== undefined) seatPlanes.push({ ...p, shy: slope.out });
      }
    }
  }

  // The empty places are filled (see `venue.fill.ts`): the apron round the surface and the back of each bowl, and, for a real venue's building, the concourse floor behind the bowl.
  if (filled) {
    const first = stands.rings.find((r) => r.tier !== "wall" && r.tier !== "bleachers") ?? stands.rings[0];
    if (first !== undefined) seatPlanes.push(...apronPlanes(stands, first, cut, lift));
    const real = stands.real;
    const middle: [number, number] = [centre[0], centre[1]];
    const behind = new Set(links.map((l) => l.before));
    for (const ring of stands.rings) {
      if (ring.tier === "wall" || behind.has(ring)) continue;
      backEdges(ring, cut).forEach((edge, k) => {
        seatPlanes.push(...backWall(`back-${ring.id}${k === 0 ? "" : `-s${k}`}`, edge, ring.height[1], lift, centre));
        if (real !== undefined && ring.region.kind !== "poly" && k === 0) seatPlanes.push(...concourseFloor(`floor-${ring.id}`, ring.region, middle, rimAt(real.hall, real.footprint, middle), (a) => firstHit(real.footprint, middle, a), ARC_STEPS[cut].oval, lift));
      });
    }
  }

  for (const label of labels) {
    const [x, y] = label.at;
    const half = label.width / 2;
    const z = lift + label.height + 2;
    const card = wall(`section-${label.number ?? "note"}`, "seats", x - half, y, x + half, y, z - 5, z + 5, sectionText(label, half, 5));
    seatPlanes.push({ ...card, billboard: true, lean: true, shy: label.outward });
  }

  // The surface is lit: a pool of light on the floor round it, under the seats.
  if (light?.pool === true) seatPlanes.push(lightPool("night-pool", stands.box, lift + APRON_RISE + 0.03, light?.wash));
  // A colour of light on the surface (a show's wash), over the markings, which stay visible through it.
  if (light?.wash !== undefined) seatPlanes.push(lightWash("light-wash", stands.box, lift + APRON_RISE + 0.06, light.wash, stands.sport === "nhl" ? NHL.cornerRadius : 0));
  const items: Upright[] = [];
  if (ribbons.length > 0) items.push({ id: "ribbon-boards", kind: "ribbon-boards", at: centre, height: topOf(ribbons), planes: ribbons });
  // The scoreboard hung over the middle of the surface (a ballpark has none, and a hall's own scoreboards stand in its place).
  if (fittingsTop !== undefined && boards !== undefined) {
    seatPlanes.push(...fittings(stands, fittingsTop, lift, indoor, boards.colors));
    if (outdoorBoard) {
      const x = stands.box.x + stands.box.w + stands.reach.right - 2;
      const z = lift + fittingsTop.height[1] + 4;
      const y = centre[1];
      const screen = wall("venue-screen", "board", x, y - 15, x, y + 15, z, z + 14, boardFace(30, 14, boards));
      seatPlanes.push({ ...screen, shy: [1, 0] });
      for (const offset of [-12, 12]) seatPlanes.push(...pole(`venue-screen-${offset}`, "post", x, y + offset, 0, z, 2, "u-leg"));
    }
  }
  if (seatPlanes.length > 0) items.unshift({ id: "stands", kind: "stands", at: centre, height: topOf(seatPlanes), planes: seatPlanes });
  if (hung && boards !== undefined) {
    const planes = centreBoard("centre-board", stands.box, lift, boards);
    items.push({ id: "centre-board", kind: "hung-board", at: centre, height: topOf(planes), planes, hung: { id: "centre-board", box: stands.box, lift, look: boards } });
  }
  if (wallSeats.length > 0) items.push({ id: "wall-seats", kind: "wall-seats", at: centre, height: topOf(wallSeats), planes: wallSeats });

  // The roof: a canopy over the back of the top tier, or a lid over it in a hall. A real venue has its own: the walls of its building and a roof of its kind over them.
  const [walls, roof] = [v.walls ?? v.roof === true, v.roof === true];
  if (stands.real !== undefined && (walls || roof)) items.push(...realBuilding(stands.real, topRing(stands), centre, lift, ARC_STEPS[cut].oval * 2, v.roofOpen === true, { walls, roof }));
  const top = v.roof === true && crowd.roof && stands.real === undefined ? topRing(stands) : indoor ? fittingsTop : undefined;
  if (top !== undefined) {
    const lid = INDOOR.includes(String(o.sport));
    const reach = lid ? 1 : ROOF.canopyReach;
    const zOut = lift + top.height[1] + ROOF.clearance;
    const zIn = lid ? zOut + ROOF.lidRise : zOut - ROOF.canopyDrop;
    const planes: Plane[] = [];
    for (const strip of stripsOf(top.region, top.hole, top.more ?? [], cut)) {
      // The roof's inner edge is part of the way in from the tier's outer edge to its inner.
      const inner = strip.outer.map((p, i): Pt => [p[0] + (strip.inner[i][0] - p[0]) * reach, p[1] + (strip.inner[i][1] - p[1]) * reach]);
      for (const q of quadsOf([{ inner, outer: strip.outer }])) {
        const slope = slopeOf(q, zIn, zOut);
        if (slope === undefined) continue;
        for (const piece of pieces(tidy(q))) {
          count += 1;
          const p = raked(`roof-${count}`, "roof", piece, slope.slope, slope.along, (corners) => `<polygon class="u-roof" points="${pointList(corners)}"/>`);
          if (p !== undefined) planes.push({ ...p, shy: slope.out });
        }
      }
    }
    if (planes.length > 0) items.push({ id: "roof", kind: "roof", at: centre, height: topOf(planes), planes });
  }
  const r = stands.reach;
  // Every roof is cut away from above and whole from the street (`Plane.cut`).
  const cutItems = items.map((item) => (item.kind === "roof" ? { ...item, planes: item.planes.map((p) => ({ ...p, cut: true })) } : item));
  return { items: cutItems, defs, reach: Math.max(r.left, r.right, r.top, r.bottom) + 6 };
}
