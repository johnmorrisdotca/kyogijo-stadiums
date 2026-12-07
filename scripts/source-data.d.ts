export interface WikidataValue {
  id?: string;
  latitude?: number;
  longitude?: number;
  time?: string;
  precision?: number;
  amount?: string;
  text?: string;
  language?: string;
}

export interface WikidataStatement<T = WikidataValue> {
  rank?: string;
  mainsnak?: { snaktype?: string; datavalue?: { value: T } };
  qualifiers?: Record<string, { datavalue?: { value: WikidataValue } }[]>;
}

export interface WikidataEntity {
  id?: string;
  missing?: boolean;
  labels?: Record<string, { value: string }>;
  aliases?: Record<string, { value: string }[]>;
  sitelinks?: Record<string, { title: string }>;
  claims?: Record<string, WikidataStatement[]> & { P297?: WikidataStatement<string>[] };
}

export interface WikiPage {
  title: string;
  missing?: boolean;
  pageprops?: { wikibase_item?: string };
}

export interface WikiArticle {
  title: string;
  revision: number;
  infobox: string[];
  sentences: string[];
  linked?: string[];
}

export interface OsmPoint {
  lon: number;
  lat: number;
}

export interface OsmElement {
  id: number;
  type: "node" | "way" | "relation";
  lon?: number;
  lat?: number;
  tags?: Record<string, string>;
  geometry?: OsmPoint[];
  members?: { type: string; ref: number; role: string; geometry?: OsmPoint[] }[];
}
