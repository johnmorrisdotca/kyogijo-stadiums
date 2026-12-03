// A venue renamed after it was released keeps its old id: the by-id lookups of parks, grounds, arenas, stadiums, venues, circuits, the atlas and the catalogue give the venue it became.

/**
 * The venues that were renamed, each old id with the id it became. An id is never removed: an old id keeps working in `parkById`, `groundById`, `arenaById`, `stadiumById`, `venueById`,
 * `circuitById`, `placeById` and `catalogueById`, and in the `park`, `ground`, `arena` and `stadium` options of `drawKyogijo`, which all give the venue under its new id. Empty until a venue is renamed.
 * @example
 * ```ts
 * import { RENAMED_IDS } from "@johnmorrisdotca/kyogijo-stadiums/catalogue";
 * const saved = "an-id-you-stored";
 * console.log(RENAMED_IDS[saved] ?? saved); // the venue's id now, however it was named when you stored it
 * // an-id-you-stored
 * ```
 */
export const RENAMED_IDS: Readonly<Record<string, string>> = {};

/** The id a venue has now: an id that was renamed gives the id it became, and any other id is returned as it is. */
export const currentId = <T extends string | undefined>(id: T): T => (id !== undefined && Object.prototype.hasOwnProperty.call(RENAMED_IDS, id) ? (RENAMED_IDS[id] as T) : id);
