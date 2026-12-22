// The kinds of venue: one vocabulary, in English, Japanese and French. Which of it a venue carries is written on its entry by `pnpm catalogue` (scripts/catalogue-tags.ts).
/**
 * The kinds of venue, each with its name in English, Japanese and French, the Japanese name in kana, its broader kind if it has one, and the other words that find it.
 * @example
 * ```ts
 * import { CATALOGUE_TAGS } from "@johnmorrisdotca/kyogijo-stadiums/catalogue";
 * console.log(CATALOGUE_TAGS.find((tag) => tag.id === "rink")?.en);
 * // Ice rink
 * ```
 */
export const CATALOGUE_TAGS = [
  { id: "venue", en: "Venue", ja: "会場", reading: "かいじょう", fr: "Site sportif", search: { en: ["venues", "sports venue", "sports venues"], ja: ["施設", "しせつ"], fr: ["lieux", "enceinte"] } },
  { id: "stadium", en: "Stadium", ja: "スタジアム", reading: "すたじあむ", fr: "Stade", parent: "venue", search: { en: ["stadiums"], ja: ["競技場", "きょうぎじょう"], fr: ["stades"] } },
  { id: "ballpark", en: "Ballpark", ja: "野球場", reading: "やきゅうじょう", fr: "Stade de baseball", parent: "stadium", search: { en: ["ballparks", "baseball stadium", "baseball stadiums", "baseball park"], ja: ["球場", "きゅうじょう"], fr: ["stades de baseball"] } },
  { id: "athletics-track", en: "Athletics track", ja: "陸上競技場", reading: "りくじょうきょうぎじょう", fr: "Stade d’athlétisme", parent: "stadium", search: { en: ["athletics tracks", "athletics stadium", "athletics stadiums", "running track"], ja: ["陸上トラック"], fr: ["piste d’athlétisme"] } },
  { id: "arena", en: "Arena", ja: "アリーナ", reading: "ありーな", fr: "Aréna", parent: "venue", search: { en: ["arenas"], ja: ["屋内競技場"], fr: ["arénas"] } },
  { id: "hall", en: "Hall", ja: "ホール", reading: "ほーる", fr: "Salle", parent: "venue", search: { en: ["halls", "budo hall", "budo halls"], ja: ["武道場", "ぶどうじょう", "体育館", "たいいくかん"], fr: ["salles"] } },
  { id: "rink", en: "Ice rink", ja: "アイスリンク", reading: "あいすりんく", fr: "Patinoire", parent: "venue", search: { en: ["ice rinks", "rink", "rinks"], ja: ["スケートリンク"], fr: ["patinoires"] } },
  { id: "court", en: "Court", ja: "コート", reading: "こーと", fr: "Terrain de court", parent: "venue", search: { en: ["courts"], ja: ["球技コート"], fr: ["court", "courts"] } },
  { id: "pitch", en: "Pitch", ja: "ピッチ", reading: "ぴっち", fr: "Terrain en herbe", parent: "venue", search: { en: ["pitches"], ja: ["球技場", "きゅうぎじょう"], fr: ["pelouse"] } },
  { id: "oval", en: "Oval", ja: "楕円形の競技場", reading: "だえんけいのきょうぎじょう", fr: "Ovale", parent: "venue", search: { en: ["ovals"], ja: ["オーバル"], fr: ["ovales"] } },
  { id: "swimming-pool", en: "Swimming pool", ja: "プール", reading: "ぷーる", fr: "Piscine", parent: "venue", search: { en: ["swimming pools", "pool", "pools", "aquatics centre", "aquatics center"], ja: ["水泳場", "すいえいじょう"], fr: ["piscines"] } },
  { id: "race-circuit", en: "Race circuit", ja: "サーキット", reading: "さーきっと", fr: "Circuit automobile", parent: "venue", search: { en: ["race circuits", "circuit", "circuits", "race track", "racetrack", "motorsport circuit", "motorsport circuits", "motor racing circuit"], ja: ["レース場", "れーすじょう"], fr: ["circuits"] } },
  { id: "indoor", en: "Indoor", ja: "屋内", reading: "おくない", fr: "Intérieur", search: { en: ["indoors"], ja: ["室内", "しつない"], fr: ["couvert"] } },
  { id: "outdoor", en: "Outdoor", ja: "屋外", reading: "おくがい", fr: "Extérieur", search: { en: ["outdoors", "open-air"], ja: ["野外", "やがい"], fr: ["en plein air"] } },
  { id: "multipurpose", en: "Multipurpose", ja: "多目的", reading: "たもくてき", fr: "Polyvalent", search: { en: ["multi-purpose", "multi-sport"], ja: ["兼用", "けんよう"], fr: ["multisport"] } },
] as const;

/**
 * The id of a kind of venue.
 * @example
 * ```ts
 * import type { CatalogueTag } from "@johnmorrisdotca/kyogijo-stadiums/catalogue";
 * const tag: CatalogueTag = "ballpark";
 * console.log(tag);
 * ```
 */
export type CatalogueTag = (typeof CATALOGUE_TAGS)[number]["id"];
