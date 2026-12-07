// Writes src/venues.data.ts, src/venues.osm.data.ts (the tables of every venue), src/venues/<id>.data.ts and src/venues/<id>.osm.data.ts (a file of each kind for each venue), src/venues.index.ts, the tables of docs/venues.md and NOTICE.md from scripts/venues.data.json and the dated files under data-sources/venues/ (`pnpm venues`).
//
// The two data files are kept apart because their licences are: src/venues.data.ts holds facts (a number of seats, a number of seating levels, a kind of roof) with the Wikidata item or the English
// Wikipedia article and revision each was read from, and no text; src/venues.osm.data.ts holds what was read from OpenStreetMap (a building's outline, the ice where it is mapped, the building's height),
// which is ODbL 1.0 data, "(c) OpenStreetMap contributors", and says so at its head and on every entry. The outline is the way OpenStreetMap tags with the venue's Wikidata item, simplified to a metre
// and written to six decimals of a degree; nothing else is copied. The axis is worked out from it (`coreOf`, src/venues.geo.ts) and is a derived fact of the same data. See docs/venues.md and NOTICE.md.
//
// The raw responses (`pnpm venues:fetch <date> <division>`) stay in data-sources/venues/<date>/ as they were returned; each venue names the day it was read (`read`) and this script reads that day's files, the
// division's `wikidata-<division>.json` and `wikipedia-<division>.json` and the venue's own `osm-<id>.json`.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { URL } from "node:url";
import { areaOf, centroidOf, coreOf, inside, lonLatFrom, metresFrom, middleOf, outerRingOf, simplified, smallestBox } from "../src/venues.geo.ts";

import type { LonLat } from "../src/venues.geo.ts";

const read = (name: string) => JSON.parse(readFileSync(new URL(`./${name}`, import.meta.url), "utf8"));
const source = read("venues.data.json");
const arenas = read("arenas.data.json");
const root = new URL("../data-sources/venues/", import.meta.url);
const fail = (message) => {
  throw new Error(message);
};
const loadFrom = (day, name) => {
  const file = new URL(`${day}/${name}`, root);
  if (!existsSync(file)) fail(`${name} is not in data-sources/venues/${day}/: run \`pnpm venues:fetch ${day} <division>\``);
  return JSON.parse(readFileSync(file, "utf8"));
};
const days = new Set();

const DIVISIONS = ["pacific", "central", "atlantic", "metropolitan"];
const CONFERENCES = { pacific: "western", central: "western", atlantic: "eastern", metropolitan: "eastern" };
/** How much of a direction the building must have (the largest rectangle's area in its best direction over its smallest) and how much longer than wide its main hall must be, for its axis to be said. */
const STRENGTH = 1.25;
const ELONGATION = 1.1;
const BASES = ["documented", "plausible"];
const ROOFS = ["fixed", "saddle", "barrel"];
const SOURCES = ["wikipedia", "wikidata"];
const venues = source.venues;
for (const [name, division] of Object.entries<{ conference: string; venues: string[] }>(source.divisions)) {
  if (!DIVISIONS.includes(name) || CONFERENCES[name] !== division.conference) fail(`division ${name}`);
  const listed = venues.filter((v) => v.division === name).map((v) => v.id);
  if (JSON.stringify(listed) !== JSON.stringify(division.venues)) fail(`${name}: the venues are ${listed.join(", ")}, the division lists ${division.venues.join(", ")}`);
}
if (venues.some((v) => source.divisions[v.division] === undefined)) fail("a venue of a division the file does not list");

/** The capacities of an item as Wikidata gives them: the numbers of P1083, with the sport each applies to (P641) where it has one. */
const capacities = (entity) => (entity.claims?.P1083 ?? []).map((claim) => ({ amount: Number(claim.mainsnak?.datavalue?.value?.amount), sport: claim.qualifiers?.P641?.[0]?.datavalue?.value?.id, from: claim.qualifiers?.P580?.[0]?.datavalue?.value?.time ?? "" }));
const ICE_HOCKEY = "Q41466";

const ids = new Set();
for (const v of venues) {
  if (ids.has(v.id)) fail(`${v.id} is listed twice`);
  ids.add(v.id);
  const arena = arenas.find((a) => a.id === v.id);
  if (arena === undefined) fail(`${v.id} is not an arena of scripts/arenas.data.json`);
  if (arena.wikidata !== v.wikidata) fail(`${v.id}: ${v.wikidata} is not the arena's item (${arena.wikidata})`);
  if (arena.status !== "current") fail(`${v.id}: a venue is a current arena`);
  if (Math.abs(arena.lat - v.lat) > 1e-4 || Math.abs(arena.lon - v.lon) > 1e-4) fail(`${v.id}: the coordinates are not the arena's`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v.read)) fail(`${v.id}: read`);
  days.add(v.read);
  const wikidata = loadFrom(v.read, `wikidata-${v.division}.json`).entities;
  const wikipedia = loadFrom(v.read, `wikipedia-${v.division}.json`).articles;
  const item = wikidata[v.wikidata];
  if (item === undefined || item.missing !== undefined) fail(`${v.id}: Wikidata has no ${v.wikidata}`);
  if (item.sitelinks?.enwiki?.title !== v.en.title) fail(`${v.id}: the item's English article is ${item.sitelinks?.enwiki?.title}, not ${v.en.title}`);
  const article = wikipedia[v.id];
  if (article === undefined || article.title !== v.en.title) fail(`${v.id}: the archive has no article ${v.en.title}`);
  if (article.revision !== v.en.revision) fail(`${v.id}: the facts cite revision ${v.en.revision} but the archive read ${article.revision}`);
  const { seats, tiers, roof } = v;
  if (!(Number.isInteger(seats.hockey) && seats.hockey > 8000 && seats.hockey < 25000)) fail(`${v.id}: seats`);
  if (!SOURCES.includes(seats.source)) fail(`${v.id}: seats.source`);
  const given = capacities(item);
  // Wikidata's own capacity is kept beside the figure used; an item that gives none has `null`.
  if (given.length === 0 ? seats.wikidata !== null : !given.some((c) => c.amount === seats.wikidata)) fail(`${v.id}: Wikidata gives ${given.map((c) => c.amount).join(", ") || "no capacity"}, not ${seats.wikidata}`);
  // Wikidata's own figure for ice hockey wins where the item has one; else the figure is the article's.
  // Where it has several (a capacity changed in some year: P580 says from when), the latest is the present one.
  const hockey = given.filter((c) => c.sport === ICE_HOCKEY).sort((a, b) => b.from.localeCompare(a.from))[0];
  if (seats.source === "wikidata" ? hockey?.amount !== seats.hockey : hockey !== undefined) fail(`${v.id}: ${seats.source} is not where the hockey seats come from`);
  if (typeof seats.read !== "string" || seats.read === "") fail(`${v.id}: seats say what was read`);
  if (![1, 2, 3].includes(tiers.count) || !BASES.includes(tiers.basis) || typeof tiers.read !== "string") fail(`${v.id}: tiers`);
  if (tiers.lowerShare !== undefined && !(tiers.count > 1 && tiers.lowerShare > 0.3 && tiers.lowerShare < 0.8)) fail(`${v.id}: lowerShare`);
  if (!ROOFS.includes(roof.kind) || !BASES.includes(roof.basis) || typeof roof.read !== "string") fail(`${v.id}: roof`);
  // A saddle roof says which way it lies and how high it stands; no other roof has the measure. A bowl that is not the usual says why.
  const { saddle } = roof;
  if ((roof.kind === "saddle") !== (saddle !== undefined)) fail(`${v.id}: only a saddle roof has a saddle, and a saddle roof has one`);
  if (saddle !== undefined) {
    if (!(saddle.bearing >= 0 && saddle.bearing < 180) || !(saddle.low > 40 && saddle.high > saddle.low + 20 && saddle.high < 260) || typeof saddle.read !== "string" || saddle.read === "") fail(`${v.id}: saddle`);
  }
  if (v.bowl !== undefined && (typeof v.bowl.read !== "string" || v.bowl.read === "" || (v.bowl.rises !== undefined && !(v.bowl.rises.length === 2 && v.bowl.rises.every((r) => r >= 10 && r <= 60))))) fail(`${v.id}: bowl`);
}

// ---- What OpenStreetMap gave. ----
const osm = {};
for (const v of venues) {
  const file = `osm-${v.id}.json`;
  const raw = loadFrom(v.read, file);
  if (raw.wikidata !== v.wikidata) fail(`${v.id}: ${file} is for ${raw.wikidata}`);
  // A closed way, or a multipolygon relation whose outer ways join into one ring (a building drawn in two ways), is an outline.
  const closed = (e) => outerRingOf(e) !== undefined;
  const ringOf = (e): LonLat[] => outerRingOf(e).slice(0, -1).map((p) => [p.lon, p.lat]);
  // Where more than one outline carries the item (a building and a sports centre drawn over it), the one tagged `building` is the building.
  let building = raw.elements.filter((e) => e.tags?.wikidata === v.wikidata && closed(e));
  if (building.length > 1) building = building.filter((e) => e.tags.building !== undefined);
  if (building.length !== 1) fail(`${v.id}: ${building.length} outlines carry ${v.wikidata}; a split building needs a rule of its own`);
  const outline = building[0];
  const origin = middleOf(ringOf(outline));
  const metres = metresFrom(origin, ringOf(outline));
  const kept = simplified(metres, 1);
  const ring = ringOf(outline).filter((_, i) => kept.some((k) => k === metres[i])).map(([lon, lat]): LonLat => [Math.round(lon * 1e6) / 1e6, Math.round(lat * 1e6) / 1e6]);
  // The ice: a closed way tagged as a rink or a pitch of ice hockey, the size of a rink, with its middle inside the building.
  const ice = raw.elements.filter((e) => e !== outline && closed(e) && (e.tags?.leisure === "ice_rink" || e.tags?.sport === "ice_hockey")).flatMap((e) => {
    const m = metresFrom(origin, ringOf(e));
    const area = areaOf(m);
    return area > 1000 && area < 2600 && inside(metresFrom(origin, ringOf(outline)), centroidOf(m)) ? [{ id: `${e.type}/${e.id}`, ring: ringOf(e).map(([lon, lat]): LonLat => [Math.round(lon * 1e6) / 1e6, Math.round(lat * 1e6) / 1e6]), shape: smallestBox(m) }] : [];
  });
  if (ice.length > 1) fail(`${v.id}: ${ice.length} ice candidates inside the building`);
  const height = Number(outline.tags.height);
  // The axis: the ice where OpenStreetMap maps it; else the building's own, from its main hall (the largest rectangle inside the outline), if the hall has a direction and is longer than wide; else none.
  const round = (value, places) => Math.round(value * 10 ** places) / 10 ** places;
  const core = coreOf(metresFrom(origin, ring));
  let axis;
  if (ice.length === 1 && ice[0].shape.length / ice[0].shape.width >= 1.5) {
    const m = metresFrom(origin, ice[0].ring);
    axis = { heading: round(ice[0].shape.heading, 1), basis: "mapped", strength: round(core.strength, 2), elongation: round(ice[0].shape.length / ice[0].shape.width, 2), centre: lonLatFrom(origin, centroidOf(m)) };
  } else {
    const basis = core.strength >= STRENGTH && core.length / core.width >= ELONGATION ? "building" : "none";
    axis = { heading: basis === "none" ? 90 : round(core.heading, 1), basis, strength: round(core.strength, 2), elongation: round(core.length / core.width, 2), centre: lonLatFrom(origin, core.centre) };
  }
  axis.centre = axis.centre.map((v) => round(v, 6));
  osm[v.id] = { source: `${outline.type}/${outline.id}`, read: raw.read, base: raw.osmBase, ring, height: Number.isFinite(height) && height > 5 && height < 120 ? height : undefined, ice: ice.length === 1 ? { source: ice[0].id, ring: ice[0].ring } : undefined, axis };
}

// ---- How each rink's direction is known: what the sweep of 2026-10-30 found. ----
// `pnpm venues:rink` read, for each arena, every sports, indoor and building-part feature OpenStreetMap maps within 260 metres of it (`osm-evidence-<id>.json` of the day named in scripts/venues.rink.json). Here the same
// test as above is made on those answers, and a basketball court as well (a court lies as the rink does, on the one floor): an ice or a court inside the building that the first read does not hold is a failure, so that a
// rink that a map shows can never be left as inferred. The table of docs/venues.md says, for each arena, how its direction is known and what was looked at.
const rinkData = read("venues.rink.json");
const rinkRead = rinkData.read;
if (!/^\d{4}-\d{2}-\d{2}$/.test(rinkRead)) fail("venues.rink.json: read");
const evidence = {};
for (const v of venues) {
  const raw = loadFrom(rinkRead, `osm-evidence-${v.id}.json`);
  if (raw.wikidata !== v.wikidata) fail(`${v.id}: osm-evidence-${v.id}.json is for ${raw.wikidata}`);
  const origin = middleOf(osm[v.id].ring);
  const building = metresFrom(origin, osm[v.id].ring);
  const ringOf = (e) => metresFrom(origin, outerRingOf(e).slice(0, -1).map((p) => [p.lon, p.lat]));
  const within = (e) => outerRingOf(e) !== undefined && e.tags?.wikidata !== v.wikidata && inside(building, centroidOf(ringOf(e)));
  const ice = raw.elements.filter((e) => within(e) && (e.tags?.leisure === "ice_rink" || e.tags?.sport === "ice_hockey") && areaOf(ringOf(e)) > 1000 && areaOf(ringOf(e)) < 2600).map((e) => `${e.type}/${e.id}`);
  const courts = raw.elements.filter((e) => within(e) && e.tags?.sport === "basketball" && areaOf(ringOf(e)) > 250 && areaOf(ringOf(e)) < 900).map((e) => ({ id: `${e.type}/${e.id}`, heading: Math.round(smallestBox(ringOf(e)).heading * 10) / 10 }));
  const kept = osm[v.id].ice?.source;
  if (ice.length !== (kept === undefined ? 0 : 1) || (kept !== undefined && ice[0] !== kept)) fail(`${v.id}: the sweep finds ice ${ice.join(", ") || "none"} and the first read ${kept ?? "none"}: read the files again`);
  evidence[v.id] = { elements: raw.elements.length, ice, courts };
}
const rinkWords = (v) => {
  const o = osm[v.id];
  const basis = o.axis.basis === "mapped" ? `mapped: the ice, ${o.ice.source}, along ${o.axis.heading}°` : o.axis.basis === "building" ? `inferred: from the building's long axis, ${o.axis.heading}°` : "not known: drawn east-west, north at the top";
  const e = evidence[v.id];
  const extra = rinkData.venues[v.id] ?? {};
  const sweep = `${e.elements} feature${e.elements === 1 ? "" : "s"}; ${e.ice.length === 0 ? "no ice" : `ice ${e.ice[0]}`}${e.courts.length === 0 ? ", no court" : `, ${e.courts.map((c) => `court ${c.id} along ${c.heading}°`).join(", ")}`}`;
  const commons = extra.commons === undefined ? "" : `${extra.commons.files} files of "${extra.commons.category}"`;
  return `| \`${v.id}\` | ${basis} | ${sweep} | ${extra.wikipedia ?? "no direction given"} | ${commons}${extra.photographs === undefined ? "" : `; ${extra.photographs}`} | ${extra.changed ?? "no"} |`;
};
const rinkTable = `| Key | How the rink lies in the drawing | OpenStreetMap, read ${rinkRead} | English Wikipedia | Wikimedia Commons | Changed by this reading |
| --- | --- | --- | --- | --- | --- |
${venues.map(rinkWords).join("\n")}`;
{
  const page = new URL("../docs/venues.md", import.meta.url);
  const text = readFileSync(page, "utf8");
  const marked = /<!-- rink-table -->[\s\S]*?<!-- \/rink-table -->/;
  if (!marked.test(text)) fail("docs/venues.md has no <!-- rink-table --> markers");
  writeFileSync(page, text.replace(marked, () => `<!-- rink-table -->\n${rinkTable}\n<!-- /rink-table -->`));
}

// ---- The data files. ----
// Besides the two tables of every venue (src/venues.data.ts and src/venues.osm.data.ts, which the entries that hold every venue read), each venue is two files of its own, kept apart because their licences are: src/venues/<id>.data.ts
// (the facts) and src/venues/<id>.osm.data.ts (what OpenStreetMap gave), and src/venues.index.ts lists every key with the import() of its two files. A page that draws one arena reads that arena's two files and not the others'; the tables
// hold the same records again, as the arenas', parks' and grounds' tables do.
const q = (value) => JSON.stringify(value).replace(/":/g, '": ').replace(/,"/g, ', "');
const FACT_KEYS = ["id", "wikidata", "division", "en", "seats", "tiers", "roof", "facade", "bowl"];
const readDays = [...days].sort().join(", ");
const BY = `scripts/build-venues.mjs from scripts/venues.data.json`;
const BY_OSM = `scripts/build-venues.mjs from the files of data-sources/venues/ (read ${readDays})`;
/** A record as an object literal at the left margin. */
const factEntry = (v) => `{\n${FACT_KEYS.filter((key) => v[key] !== undefined).map((key) => `  "${key}": ${q(v[key])},`).join("\n")}\n}`;
const osmEntry = (v) => {
  const o = osm[v.id];
  const ring = `[\n${o.ring.map(([lon, lat]) => `    [${lon}, ${lat}]`).join(",\n")},\n  ]`;
  const ice = o.ice === undefined ? "" : `\n  "ice": { "source": ${q(o.ice.source)}, "ring": [${o.ice.ring.map(([lon, lat]) => `[${lon}, ${lat}]`).join(", ")}] },`;
  return `{\n  "source": ${q(o.source)},\n  "read": ${q(o.read)},\n  "base": ${q(o.base)},\n  "licence": "ODbL-1.0",\n  "attribution": "(c) OpenStreetMap contributors, ODbL 1.0, openstreetmap.org/copyright",\n${o.height === undefined ? "" : `  "height": ${o.height},\n`}  "axis": ${q(o.axis)},\n  "ring": ${ring},${ice}\n}`;
};
const FACTS_HEAD = `// The facts are those of the Wikidata items and the English Wikipedia articles (revisions) each entry cites, in our own words; see docs/venues.md and NOTICE.md. Wikidata is CC0; the facts read from
// English Wikipedia are numbers and words of ours, not its text (CC BY-SA 4.0). What OpenStreetMap gave is in venues.osm.data.ts and venues/<id>.osm.data.ts, apart, because it is ODbL.`;
const OSM_HEAD = `// THIS FILE IS ODbL 1.0 DATA FROM OPENSTREETMAP: "(c) OpenStreetMap contributors", https://www.openstreetmap.org/copyright. It holds each venue's building outline (the way OpenStreetMap tags with the
// venue's Wikidata item, simplified to a metre, longitude and latitude to six decimals), the building's height where OpenStreetMap maps one, and the ice where OpenStreetMap maps it. The package is MIT;
// this file is a derived database under the ODbL, offered under it with the credit above. The drawings made from it are produced works and need only the credit (\`VENUE_ATTRIBUTION\`). Nothing in a CC0
// or CC BY-SA file of the package is copied from here or into here. The raw responses are in data-sources/venues/.`;

const dir = new URL("../src/venues/", import.meta.url);
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
for (const v of venues) {
  writeFileSync(new URL(`${v.id}.data.ts`, dir), `// Made by ${BY}: do not edit by hand. One venue of src/venues.data.ts, for a page that draws it.\n${FACTS_HEAD}\nimport type { RealVenueData } from "../venues.ts";\n\nexport const VENUE: RealVenueData = ${factEntry(v)};\n`);
  writeFileSync(new URL(`${v.id}.osm.data.ts`, dir), `// Made by ${BY_OSM}: do not edit by hand. One venue of src/venues.osm.data.ts, for a page that draws it.\n//\n${OSM_HEAD}\nimport type { VenueOsm } from "../venues.ts";\n\nexport const OSM: VenueOsm = ${osmEntry(v)};\n`);
}
writeFileSync(
  new URL("../src/venues.index.ts", import.meta.url),
  `// Made by ${BY}: do not edit by hand.
// Every key of src/venues.data.ts with the import() of the two files that hold its record (\`venues/<key>.data.ts\`, the facts, and \`venues/<key>.osm.data.ts\`, what OpenStreetMap gave, kept apart for their licences), read with a dynamic import() when the venue is asked for (see \`loadVenue\` in venues.ts).
import type { RealVenueData, VenueOsm } from "./venues.ts";

export const VENUE_INDEX: Readonly<Record<string, { readonly load: () => Promise<readonly [{ readonly VENUE: RealVenueData }, { readonly OSM: VenueOsm }]> }>> = {
${venues.map((v) => `  ${JSON.stringify(v.id)}: { load: () => Promise.all([import(${JSON.stringify(`./venues/${v.id}.data.ts`)}), import(${JSON.stringify(`./venues/${v.id}.osm.data.ts`)})]) },`).join("\n")}
};
`,
);

// The two tables keep every venue's record as they always did (the entries that hold every venue read them and nothing else: one file of 25 KB and one of 55 KB, which gzip better than 64 small files do); the files of `venues/` hold each record again.
const inTable = (text) => text.split("\n").map((line) => `  ${line}`).join("\n");
const factsText = `// Made by ${BY}: do not edit by hand.
${FACTS_HEAD}
import type { RealVenueData } from "./venues.ts";

export const VENUE_DATA: RealVenueData[] = [
${venues.map((v) => `${inTable(factEntry(v))},`).join("\n")}
];
`;
writeFileSync(new URL("../src/venues.data.ts", import.meta.url), factsText);

const osmText = `// Made by ${BY_OSM}: do not edit by hand.
//
${OSM_HEAD}
import type { VenueOsm } from "./venues.ts";

export const VENUE_OSM: Record<string, VenueOsm> = {
${venues.map((v) => `  ${JSON.stringify(v.id)}: ${inTable(osmEntry(v)).trimStart()},`).join("\n")}
};
`;
writeFileSync(new URL("../src/venues.osm.data.ts", import.meta.url), osmText);

// docs/venues.md: the table of the venues between its markers; the rest of the page is written by hand.
const COUNTRY = { US: "United States", CA: "Canada" };
const m2 = (o) => Math.round(areaOf(metresFrom(middleOf(o.ring), o.ring)));
const how = (a) => (a.basis === "none" ? "not known" : `along ${a.heading}° (${a.basis === "mapped" ? "mapped" : "inferred"})`);
const table = `| Key | Arena | Division | City | Wikidata | Seats for hockey | Tiers | Roof | The rink | Outline |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
${venues.map((v) => {
  const arena = arenas.find((a) => a.id === v.id);
  const seats = `${v.seats.hockey.toLocaleString("en-US")} (${v.seats.source === "wikidata" ? "Wikidata" : "Wikipedia"}; Wikidata's capacity ${v.seats.wikidata === null ? "none" : v.seats.wikidata.toLocaleString("en-US")})`;
  return `| \`${v.id}\` | ${arena.name} | ${v.division[0].toUpperCase()}${v.division.slice(1)} | ${arena.city}, ${COUNTRY[arena.country] ?? arena.country} | ${v.wikidata} | ${seats} | ${v.tiers.count}, ${v.tiers.basis} | ${v.roof.kind}, ${v.roof.basis} | ${how(osm[v.id].axis)} | ${osm[v.id].source.replace("/", " ")}, ${m2(osm[v.id]).toLocaleString("en-US")} m² |`;
}).join("\n")}`;
const page = new URL("../docs/venues.md", import.meta.url);
const text = readFileSync(page, "utf8");
const marked = /<!-- venues-table -->[\s\S]*?<!-- \/venues-table -->/;
if (!marked.test(text)) fail("docs/venues.md has no <!-- venues-table --> markers");
writeFileSync(page, text.replace(marked, () => `<!-- venues-table -->\n${table}\n<!-- /venues-table -->`));
// NOTICE.md: the table of what each venue was read from, between its markers.
const notice = new URL("../NOTICE.md", import.meta.url);
const noticeText = readFileSync(notice, "utf8");
const noticeMarked = /<!-- venues-notice -->[\s\S]*?<!-- \/venues-notice -->/;
if (!noticeMarked.test(noticeText)) fail("NOTICE.md has no <!-- venues-notice --> markers");
const noticeTable = `| Arena | Wikidata item | OpenStreetMap element | English article and revision |
| --- | --- | --- | --- |
${venues.map((v) => `| ${arenas.find((a) => a.id === v.id).name} | ${v.wikidata} | ${osm[v.id].source} | ${v.en.title}, ${v.en.revision} |`).join("\n")}`;
writeFileSync(notice, noticeText.replace(noticeMarked, () => `<!-- venues-notice -->\n${noticeTable}\n<!-- /venues-notice -->`));
console.log(`src/venues.data.ts, src/venues.osm.data.ts, src/venues.index.ts and src/venues/ (two files for each venue): ${venues.length} venues of the ${Object.keys(source.divisions).join(", ")} divisions, read ${readDays}`);
