// Which kinds a venue of the catalogue is, from what the entry already says (its sports, its kind, its name) and, for a venue drawn in its building, the kind of roof the package's data records.
import type { CatalogueEntry } from "../src/catalogue.types.ts";
import type { CatalogueTag } from "../src/catalogue.tags.ts";

const GRASS = ["soccer", "rugby", "cricket", "gaelic-games", "australian-football"];
const OUTDOOR_SPORTS = [...GRASS, "american-football", "canadian-football", "baseball", "athletics"];

/** `roof` is `stadium.roof.kind` of the package's record, where there is one. A roof that opens (`cable`, `panels`) makes a venue neither indoor nor outdoor, and so does no record at all. */
export function tagsOf(entry: CatalogueEntry, roof: string | undefined): CatalogueTag[] {
  const has = (...sports: string[]): boolean => entry.sports.some((sport) => sports.includes(sport));
  const found = new Set<CatalogueTag>(["venue"]);
  const inside = entry.kind === "arena" || entry.kind === "venue" || has("hockey", "basketball", "volleyball", "badminton", "handball");
  const arena = inside || /\b(Arena|Coliseum)\b/.test(entry.name) && has("tennis", "budo", "boxing");
  const hall = entry.kind === "hall" || has("budo") || /\bHall$/.test(entry.name);
  if (arena) found.add("arena");
  if (hall) found.add("hall");
  if (has("hockey", "skating")) found.add("rink");
  if (has("basketball", "tennis", "volleyball", "badminton", "handball")) found.add("court");
  if (has("swimming")) found.add("swimming-pool");
  if (has("motor-racing")) found.add("race-circuit");
  if (has("baseball")) found.add("stadium").add("ballpark");
  if (has("athletics")) found.add("stadium").add("athletics-track");
  if (has(...GRASS)) found.add("pitch");
  // The speed skating ovals are the only venues of skating.
  if (has("cricket", "australian-football", "skating")) found.add("oval");
  if ((!arena && !hall && has(...OUTDOOR_SPORTS)) || /\bStadium\b/.test(entry.name)) found.add("stadium");
  if (entry.sports.length > 1) found.add("multipurpose");
  if (roof === "dome" || roof === "fixed" || inside || hall || (arena && has("boxing")) || has("swimming", "skating")) found.add("indoor");
  if (roof === "open" || roof === "canopy" || has("motor-racing")) found.add("outdoor");
  return [...found].sort();
}
