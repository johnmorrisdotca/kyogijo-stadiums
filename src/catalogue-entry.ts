// The catalogue: every venue the package draws today, those being built and those wanted, with their ids, names in English and Japanese, places, sports and Wikidata items. Data only: it draws
// nothing and imports none of the drawing, so it is small. The same data is the static file `catalogue.json` (`./catalogue.json` of the package, and `CATALOGUE_ADDRESS` on the web).
export { CATALOGUE, CATALOGUE_ABOUT, CATALOGUE_ADDRESS, CATALOGUE_COUNTRIES, CATALOGUE_GROUPS, CATALOGUE_SITE, CATALOGUE_SPORTS, catalogueByGroup, catalogueById, catalogueBySport, catalogueByStatus, catalogueCoverage, catalogueWanted } from "./catalogue.ts";
export type { CatalogueCoverage, CatalogueData, CatalogueDraw, CatalogueDrawn, CatalogueEntry, CatalogueGroup, CatalogueLeague, CatalogueNeed, CatalogueSport, CatalogueStatus, CatalogueTeam, CatalogueWant, RevisionsFile, VenueRevision } from "./catalogue.types.ts";
export { RENAMED_IDS } from "./renamed.ts";
export { CATALOGUE_TAGS } from "./catalogue.tags.ts";
export type { CatalogueTag } from "./catalogue.tags.ts";
export { catalogueTagCounts, findCatalogue } from "./catalogue.find.ts";
export type { FindCatalogueOptions } from "./catalogue.find.ts";
