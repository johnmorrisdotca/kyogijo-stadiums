// The gates of a real venue: where the crowd goes in. A gate is a point on the building's outline (OpenStreetMap's, ODbL 1.0) with the way it faces (the bearing of its outward normal, degrees clockwise from north), a name in English
// and Japanese, and how it is known: `documented` where a source cited with it says it, `plausible` where it is ours (a gate on each street side, put where a ray from the middle of the surface at the bearing meets the outline).
// The data is the gates' list of facts (`GATE_FACTS`, with what each cites); the positions are worked out from the outline, so a venue whose outline changes keeps its gates on it. This is the data the crowd's timelapse will use
// for queues and entrances: where people stand in a line, which way the line runs (away from the gate along its bearing) and where the walkable ground starts. Pure: ids in, gates out.
import { stadiumById } from "./stadiums.ts";
import { venueById } from "./venues.ts";
import { lonLatFrom, metresFrom, type LonLat } from "./venues.geo.ts";
import type { Pt } from "./crowd.ts";

/** How a gate is known: `documented` is what a source cited with it says; `plausible` is ours. */
export type GateBasis = "documented" | "plausible";

/** What is said of a venue's gate: the way it faces, and what is read from where. */
export interface GateFact {
  /** A key that is the same on every run: `south`, `south-west-corner`. */
  id: string;
  /** The bearing of the gate's outward normal, degrees clockwise from north, 0 to under 360. */
  bearing: number;
  /** The name where a source gives one (`Gate G`); a plain description of where it is otherwise. */
  name?: { en: string; ja: string };
  basis: GateBasis;
  read: string;
}

/** A gate, placed on a venue's outline. */
export interface Gate {
  /** `bc-place:south`: the venue's id and the gate's. */
  key: string;
  venue: string;
  id: string;
  name: { en: string; ja: string };
  /** Where it stands on the outline, `[longitude, latitude]`. */
  at: LonLat;
  /** The bearing of its outward normal, degrees clockwise from north: the way a queue at it runs. */
  bearing: number;
  basis: GateBasis;
  read: string;
}

const WIND = [
  { en: "north", ja: "北" },
  { en: "north-east", ja: "北東" },
  { en: "east", ja: "東" },
  { en: "south-east", ja: "南東" },
  { en: "south", ja: "南" },
  { en: "south-west", ja: "南西" },
  { en: "west", ja: "西" },
  { en: "north-west", ja: "北西" },
] as const;
const ours = (reason: string): string => `ours: ${reason}`;
/** A gate on each of the eight sides of a building: ours, the sources say that a stadium has gates and not where each is. */
const SIDES = (venue: string): GateFact[] => WIND.map((_, i) => ({ id: WIND[i].en, bearing: i * 45, basis: "plausible", read: ours(`one gate on each of the eight sides of ${venue}'s building: the sources say that it has gates round the bowl and not where each is`) }));

const SEAHAWKS_GATES = "the Seahawks' page 'A new wave of fanovation is coming to Lumen Field' (seahawks.com, read 2026-12-11): the gates are numbered, 'starting with Gate 1 (formerly NE Gate)' and 'proceeding counter-clockwise around the stadium'; where on the north-east side is ours";
const CITY_GATES = "the City of Seattle's Pioneer Square Preservation Board papers of 19 July 2023 (seattle.gov, as quoted by a web search on 2026-12-11; the file itself was not readable): the North Gate becomes Gate 2 and the Northwest Gate Gate 3 when the nine entry points are renamed to numbers; where on that side is ours";
const FAN_GUIDE_LUMEN = (what: string): string => `a fan's guide to Lumen Field's gates (sportsfanfocus.com, read 2026-12-11; not the venue's own page): ${what}; where on that side is ours, and the number the venue gives it, if any, is not read`;
const FAN_GUIDE_MARINERS = (what: string): string => `a fan's guide to T-Mobile Park's gates (sportsfanfocus.com, read 2026-12-11; not the club's own page, which names the four gates and gives no place): ${what}; the way it faces is ours, from the corner`;

/**
 * The facts of each venue's gates. BC Place: the English Wikipedia article (revision 1372065649) says a tear in the old roof was "close to Gate G on the south side where the roof meets the top of the concrete bowl", so there is a
 * Gate G on the south side (documented); the other seven are ours, one to each side of the building, on the street sides the brief names (Pacific Boulevard to the south, Robson and Beatty Streets). Rogers Arena: the brief's corner
 * entrance plazas on the Pat Quinn Way side, the south front and the two south corners, and one at the north-west, all ours. Lumen Field: six gates on the sides a source names (the Seahawks' page and the City of Seattle's papers give
 * the numbers of the north-east, north and north-west gates; a fan's guide names the west, south-west and south ones). T-Mobile Park: the four gates the Mariners name, put on the corners a fan's guide gives.
 */
export const GATE_FACTS: Readonly<Record<string, readonly GateFact[]>> = Object.freeze({
  "bc-place": SIDES("BC Place").map((g): GateFact => (g.id === "south" ? { ...g, name: { en: "Gate G", ja: "ゲートG" }, basis: "documented", read: "the English Wikipedia article on BC Place, revision 1372065649: a tear in the old roof 'close to Gate G on the south side'; where on the south side is ours" } : g)),
  "rogers-arena": [
    { id: "south", bearing: 180, basis: "plausible", read: ours("the main front of the building faces Pat Quinn Way to the south, as the brief says") },
    { id: "south-west", bearing: 225, basis: "plausible", read: ours("a corner entrance plaza on the Pat Quinn Way side, as the brief says") },
    { id: "south-east", bearing: 135, basis: "plausible", read: ours("a corner entrance plaza on the Pat Quinn Way side, as the brief says") },
    { id: "north-west", bearing: 315, basis: "plausible", read: ours("a gate on the side of the Georgia Viaduct and the towers, one of those the brief asks for at the corners") },
  ],
  "lumen-field": [
    { id: "north-east", bearing: 45, name: { en: "Gate 1 (Northeast Gate)", ja: "ゲート1（北東ゲート）" }, basis: "documented", read: SEAHAWKS_GATES },
    { id: "north", bearing: 0, name: { en: "Gate 2 (North Gate)", ja: "ゲート2（北ゲート）" }, basis: "documented", read: CITY_GATES },
    { id: "north-west", bearing: 315, name: { en: "Gate 3 (Northwest Gate)", ja: "ゲート3（北西ゲート）" }, basis: "documented", read: CITY_GATES },
    { id: "west", bearing: 270, basis: "documented", read: FAN_GUIDE_LUMEN("the West Gate, off Occidental Avenue South near Railroad Way") },
    { id: "south-west", bearing: 225, basis: "documented", read: FAN_GUIDE_LUMEN("the Southwest Gate, off Occidental Avenue South across from the team store") },
    { id: "south", bearing: 180, basis: "documented", read: FAN_GUIDE_LUMEN("the TDC Gate, also known as the South Gate, on the south side near the Event Center") },
  ],
  "t-mobile-park": [
    { id: "home-plate", bearing: 225, name: { en: "Home Plate Gate", ja: "ホームプレートゲート" }, basis: "documented", read: FAN_GUIDE_MARINERS("the Home Plate Gate, on the southwest corner near 1st Avenue South and Edgar Martinez Drive") },
    { id: "left-field", bearing: 315, name: { en: "Left Field Gate", ja: "レフトフィールドゲート" }, basis: "documented", read: FAN_GUIDE_MARINERS("the Left Field Gate, on the northwest corner near 1st Avenue South and South Royal Brougham Way") },
    { id: "center-field", bearing: 45, name: { en: "Center Field Gate", ja: "センターフィールドゲート" }, basis: "documented", read: FAN_GUIDE_MARINERS("the Center Field Gate, on the northeast corner near South Royal Brougham Way below the overpass") },
    { id: "right-field", bearing: 135, name: { en: "Right Field Gate", ja: "ライトフィールドゲート" }, basis: "documented", read: FAN_GUIDE_MARINERS("the Right Field Gate, on the southeast corner off Edgar Martinez Drive South") },
  ],
});

/** The ids of the venues that have gates. */
export const GATE_VENUES: readonly string[] = Object.freeze(Object.keys(GATE_FACTS));

/** The point where a ray from the origin at a compass bearing first meets a ring (both in metres east and north of the origin), or `undefined`. */
function hit(ring: readonly Pt[], bearing: number): Pt | undefined {
  const a = (bearing * Math.PI) / 180;
  const [dx, dy] = [Math.sin(a), Math.cos(a)];
  let best: number | undefined;
  ring.forEach(([ax, ay], i) => {
    const [bx, by] = ring[(i + 1) % ring.length];
    const [ex, ey] = [bx - ax, by - ay];
    const den = dx * ey - dy * ex;
    if (Math.abs(den) < 1e-12) return;
    const t = (ax * ey - ay * ex) / den;
    const u = (ax * dy - ay * dx) / den;
    if (t > 1e-6 && u >= 0 && u <= 1 && (best === undefined || t < best)) best = t;
  });
  return best === undefined ? undefined : [dx * best, dy * best];
}

/** The outline and the middle of a venue's surface that its gates are placed from, `[longitude, latitude]`: an arena's, or a stadium's. */
function outlineOf(id: string): { ring: readonly (readonly [number, number])[]; centre: LonLat } | undefined {
  const venue = venueById(id);
  if (venue !== undefined) return { ring: venue.osm.ring, centre: venue.osm.axis.centre as LonLat };
  const stadium = stadiumById(id);
  return stadium === undefined ? undefined : { ring: stadium.osm.ring, centre: stadium.osm.axis.centre as LonLat };
}

/** The name of a gate in a language: the source's where there is one, else its side (`South-west gate`). */
export function gateName(fact: GateFact, language: "en" | "ja"): string {
  if (fact.name !== undefined) return fact.name[language];
  const side = WIND.find((w) => w.en === fact.id.replace(/-corner$/, ""));
  return language === "ja" ? `${side?.ja ?? fact.id}ゲート` : `${(side?.en ?? fact.id).replace(/^./, (c) => c.toUpperCase())} gate`;
}

/**
 * The gates of a venue (`bc-place`, `rogers-arena`), each on the building's outline where a ray from the middle of the surface at its bearing meets it; empty for a venue with none. A gate whose ray misses the outline is left out
 * (none does for the venues here: a test holds it).
 * @example
 * ```ts
 * import { venueGates } from "@johnmorrisdotca/kyogijo-stadiums/district";
 * const gates = venueGates("bc-place");
 * console.log(gates.length, gates.filter((g) => g.basis === "documented").map((g) => g.name.en).join(", "));
 * // 8 Gate G
 * ```
 */
export function venueGates(id: string): Gate[] {
  const facts = GATE_FACTS[id];
  const outline = outlineOf(id);
  if (facts === undefined || outline === undefined) return [];
  const ring = metresFrom(outline.centre, outline.ring as LonLat[]);
  const gates: Gate[] = [];
  for (const fact of facts) {
    const p = hit(ring, fact.bearing);
    if (p === undefined) continue;
    gates.push({ key: `${id}:${fact.id}`, venue: id, id: fact.id, name: { en: gateName(fact, "en"), ja: gateName(fact, "ja") }, at: lonLatFrom(outline.centre, p).map((x) => Math.round(x * 1e6) / 1e6) as unknown as LonLat, bearing: fact.bearing, basis: fact.basis, read: fact.read });
  }
  return gates;
}
