import { familyFooter } from "@johnmorrisdotca/kazoku-ui/family-template";

export const NOTICE_URL = "https://github.com/johnmorrisdotca/kyogijo-stadiums/blob/main/NOTICE.md";
export const CREDITS = {
  en: "Drawings by Kyogijo Stadiums (MIT). Flags by Hata, emblems by Dougu Sports, map by Natural Earth, places from Wikidata. Venue outlines and streets © OpenStreetMap contributors (ODbL).",
  ja: "図は Kyogijo Stadiums（MIT）で描いています。旗は Hata、エンブレムは Dougu Sports、地図は Natural Earth、場所の情報は Wikidata です。会場の輪郭と道路は © OpenStreetMap contributors（ODbL）です。",
};

const footer = { id: "kyogijo-stadiums", credits: CREDITS.en, creditsJa: CREDITS.ja, creditsHref: NOTICE_URL };

// The shared family test reads the site footer at this path.
export const siteFooter = familyFooter(footer);
/** The site keeps its own copy of the family's picture cards, so its pages ask no other address for one. */
export const CARDS = "family/";
export const pageFooter = familyFooter({ ...footer, cards: CARDS });
