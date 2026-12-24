// The header line and the credit line of every page of the demo (kazoku-ui's page-frame part).
import { pageCreditsHtml, pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";

const names = { en: "Kyogijo Stadiums 競技場", ja: "競技場 Kyogijo Stadiums" };

/** What each page shows and one sentence about it: English, then Japanese. */
export const PAGE_HEADS: Record<string, readonly [string, string, string, string]> = {
  index: ["Sports surfaces", "競技場の図", "Fields, rinks, courts and ballparks to scale.", "フィールドや球場を縮尺どおりに描きます。"],
  boards: ["Boards over a surface", "競技面に重ねるボード", "Result boards laid over a pool, mat or track.", "プール、畳、トラックに成績ボードを重ねます。"],
  builder: ["Build a drawing", "図を作る", "Choose a surface and copy the code.", "競技場を選んで、コードをコピーします。"],
  catalogue: ["Catalogue of venues", "会場カタログ", "Every venue drawn, being built or wanted.", "描ける会場と、これから描く会場の一覧です。"],
  circuits: ["Circuits", "サーキット", "Race tracks drawn from their mapped outlines.", "地図上の輪郭から描いたコースです。"],
  district: ["A district of venues", "会場の地区", "Several real venues on one plan.", "実在の会場を1枚の図にまとめます。"],
  flythrough: ["Fly-through of an arena", "アリーナのフライスルー", "A camera flight through a real arena.", "実在のアリーナの中をカメラが飛びます。"],
  halls: ["Tournament layouts", "大会向けレイアウト", "Several surfaces on one floor, to scale.", "複数の競技面を1枚の床に並べます。"],
  judging: ["Judging assignments", "審判員の配置", "Who judges where on the mats.", "どの試合場を誰が担当するかを表示します。"],
  stadiums: ["Stadiums and ballparks", "スタジアムと球場", "Real stadiums and ballparks in 2D and 3D.", "実在の会場を2Dと3Dで表示します。"],
  venues: ["NHL arenas", "NHLのアリーナ", "The real arenas of the NHL in 2D and 3D.", "実在のアリーナを2Dと3Dで表示します。"],
};

// The line's height is kept from the first paint, so nothing moves when its element starts, and the taller language's in both.
const tall = (px: number): string => `kazoku-page-header { display: block; min-height: ${px}px; } kazoku-page-header:not(:defined) { height: ${px}px; overflow: hidden; }`;
const EVEN = `<style>${tall(36)} @media (max-width: 699px) { ${tall(60)} } @media (max-width: 399px) { ${tall(83)} }</style>`;

export const headerOf = (page: string): string => {
  const [en, ja, description, descriptionJa] = PAGE_HEADS[page];
  return `${EVEN}${pageHeaderHtml({ en: { name: names.en, what: en, description }, ja: { name: names.ja, what: ja, description: descriptionJa } })}`;
};

export const creditsOf = (embed = false): string =>
  pageCreditsHtml(
    {
      en: ["Drawings by Kyogijo Stadiums (MIT). Flags by Hata, emblems by Dougu Sports, map by Natural Earth, places from Wikidata. Venue outlines and streets © OpenStreetMap contributors (ODbL)."],
      ja: ["図は Kyogijo Stadiums（MIT）で描いています。旗は Hata、エンブレムは Dougu Sports、地図は Natural Earth、場所の情報は Wikidata です。会場の輪郭と道路は © OpenStreetMap contributors（ODbL）です。"],
    },
    { href: "https://github.com/johnmorrisdotca/kyogijo-stadiums/blob/main/NOTICE.md", embed },
  );
