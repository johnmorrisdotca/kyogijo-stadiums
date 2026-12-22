// The search of the catalogue by name, place, team, sport and kind of venue, in English, Japanese and French.
import { CATALOGUE, CATALOGUE_COUNTRIES, CATALOGUE_SPORTS } from "./catalogue.ts";
import { CATALOGUE_TAGS, type CatalogueTag } from "./catalogue.tags.ts";
import type { CatalogueEntry, CatalogueSport, CatalogueStatus } from "./catalogue.types.ts";

/**
 * What `findCatalogue` narrows its answer by.
 * @example
 * ```ts
 * import { findCatalogue, type FindCatalogueOptions } from "@johnmorrisdotca/kyogijo-stadiums/catalogue";
 * const options: FindCatalogueOptions = { tag: "rink", status: "supported", limit: 3 };
 * console.log(findCatalogue("", options).length);
 * // 3
 * ```
 */
export interface FindCatalogueOptions {
  /** One kind, or several: a venue of any one of them is kept. */
  tag?: CatalogueTag | readonly CatalogueTag[];
  status?: CatalogueStatus;
  /** One of a venue's sports. */
  sport?: CatalogueSport;
  /** The most venues to return. */
  limit?: number;
}

// Accents are dropped from Latin letters only: the marks of kana are other code points and stay.
const fold = (text: string): string => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFKC").toLowerCase().replace(/[’']/g, "").replace(/[\s,.()/_-]+/g, " ").trim();
const JAPANESE = /[\u3040-\u30ff\u3400-\u9fff]/;

const TERMS: ReadonlyMap<string, readonly CatalogueTag[]> = (() => {
  const terms = new Map<string, CatalogueTag[]>();
  for (const tag of CATALOGUE_TAGS) {
    for (const term of new Set([tag.id, tag.en, tag.ja, tag.reading, tag.fr, ...tag.search.en, ...tag.search.ja, ...tag.search.fr].map(fold))) terms.set(term, [...(terms.get(term) ?? []), tag.id]);
  }
  return terms;
})();

/** Japanese is found inside a word, having no spaces. A short Latin word is a whole word or its plural; a longer one may be the start of a word. */
function inText(text: string, word: string): boolean {
  if (JAPANESE.test(word)) return text.includes(word);
  return text.split(" ").some((one) => (word.length > 3 ? one.startsWith(word) : one === word || one === `${word}s`));
}

/** The query as kinds and plain words: the longest run of words that names a kind is that kind, and each word left over is looked for in the venue's own words. */
function read(query: string): { kinds: (readonly CatalogueTag[])[]; words: string[] } {
  const parts = fold(query).split(" ").filter(Boolean);
  const kinds: (readonly CatalogueTag[])[] = [];
  const words: string[] = [];
  for (let from = 0; from < parts.length; ) {
    let to = parts.length;
    while (to > from && !TERMS.has(parts.slice(from, to).join(" "))) to -= 1;
    const kind = TERMS.get(parts.slice(from, to).join(" "));
    if (to === from || kind === undefined) {
      words.push(...parts.slice(from, from + 1));
      from += 1;
    } else {
      kinds.push(kind);
      from = to;
    }
  }
  return { kinds, words };
}

function textOf(entry: CatalogueEntry): string {
  const country = entry.country === undefined ? undefined : CATALOGUE_COUNTRIES[entry.country];
  return fold(
    [entry.id, entry.name, entry.nameJa, entry.city, entry.cityJa, entry.country, country?.en, country?.ja, ...entry.sports.flatMap((sport) => [CATALOGUE_SPORTS[sport].en, CATALOGUE_SPORTS[sport].ja]), ...(entry.teams ?? []).flatMap((team) => [team.name, team.nameJa])]
      .filter(Boolean)
      .join(" "),
  );
}

/**
 * The venues a search finds, by name, city, country, team or sport, or by kind, in English, Japanese or French. The name of a kind (`indoor ice rink`, `陸上競技場`) finds every venue of it, whatever its status; other words are looked for in the venue's own words; every part of the query must fit. A venue whose id or name is the whole query comes first, and the rest keep the catalogue's order.
 * @example
 * ```ts
 * import { findCatalogue } from "@johnmorrisdotca/kyogijo-stadiums/catalogue";
 * console.log(findCatalogue("outdoor motorsport circuit").every((entry) => entry.sports.includes("motor-racing")));
 * // true
 * ```
 */
export function findCatalogue(query: string, options: FindCatalogueOptions = {}): CatalogueEntry[] {
  const { kinds, words } = read(query);
  const only = typeof options.tag === "string" ? [options.tag] : (options.tag ?? []);
  const whole = fold(query);
  const first: CatalogueEntry[] = [];
  const rest: CatalogueEntry[] = [];
  for (const entry of CATALOGUE) {
    if (only.length > 0 && !only.some((tag) => entry.tags.includes(tag))) continue;
    if (options.status !== undefined && entry.status !== options.status) continue;
    if (options.sport !== undefined && !entry.sports.includes(options.sport)) continue;
    if ([entry.id, entry.name, entry.nameJa ?? ""].some((name) => fold(name) === whole)) first.push(entry);
    else if (kinds.every((any) => any.some((tag) => entry.tags.includes(tag)))) {
      const text = words.length === 0 ? "" : textOf(entry);
      if (words.every((word) => inText(text, word))) rest.push(entry);
    }
  }
  return [...first, ...rest].slice(0, options.limit);
}

/**
 * How many venues are of each kind, each venue counted once for a kind.
 * @example
 * ```ts
 * import { CATALOGUE, catalogueTagCounts } from "@johnmorrisdotca/kyogijo-stadiums/catalogue";
 * console.log(catalogueTagCounts().venue === CATALOGUE.length);
 * // true
 * ```
 */
export function catalogueTagCounts(entries: readonly CatalogueEntry[] = CATALOGUE): Record<CatalogueTag, number> {
  const counts = Object.fromEntries(CATALOGUE_TAGS.map((tag) => [tag.id, 0])) as Record<CatalogueTag, number>;
  for (const entry of new Set(entries)) for (const tag of entry.tags) counts[tag] += 1;
  return counts;
}
