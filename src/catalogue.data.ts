// Made by `pnpm catalogue` (scripts/build-catalogue.mjs) from the package's own data, scripts/catalogue.data.json and the raw answers in data-sources/catalogue/2026-11-03/; do not edit by hand.
// The facts are Wikidata's (CC0): items, names, coordinates, countries, capacities and places. Which venues a league plays in and which circuits a calendar races at were checked against the English Wikipedia articles and revisions in `source.articles` (CC BY-SA 4.0); no text of an article is copied. The supported venues' facts are the package's own (see its NOTICE.md). The catalogue itself is MIT, as the package is.
import type { CatalogueData } from "./catalogue.types.ts";

export const CATALOGUE_DATA: CatalogueData = {
 "schemaVersion": 1,
 "generatedAt": "2026-11-03",
 "package": {
  "name": "@johnmorrisdotca/kyogijo-stadiums",
  "version": "1.4.1"
 },
 "address": "https://johnmorrisdotca.github.io/kyogijo-stadiums/catalogue.json",
 "site": "https://johnmorrisdotca.github.io/kyogijo-stadiums/",
 "licence": "The facts are Wikidata's (CC0): items, names, coordinates, countries, capacities and places. Which venues a league plays in and which circuits a calendar races at were checked against the English Wikipedia articles and revisions in `source.articles` (CC BY-SA 4.0); no text of an article is copied. The supported venues' facts are the package's own (see its NOTICE.md). The catalogue itself is MIT, as the package is.",
 "source": {
  "read": "2026-11-03",
  "rawAnswers": "data-sources/catalogue/2026-11-03/",
  "articles": {
   "List of current National Football League stadiums": 1382562348,
   "List of Canadian Football League stadiums": 1383444131,
   "2026 Formula One World Championship": 1383447981,
   "2026 MotoGP World Championship": 1383460791
  }
 },
 "counts": {
  "supported": 332,
  "outline": 43,
  "surface": 288,
  "circuit": 1,
  "workingOn": 10,
  "wanted": 132,
  "outlineWanted": 80
 },
 "sports": {
  "baseball": {
   "en": "Baseball",
   "ja": "野球",
   "surface": "mlb"
  },
  "basketball": {
   "en": "Basketball",
   "ja": "バスケットボール",
   "surface": "nba"
  },
  "hockey": {
   "en": "Ice hockey",
   "ja": "アイスホッケー",
   "surface": "nhl"
  },
  "american-football": {
   "en": "American football",
   "ja": "アメリカンフットボール",
   "surface": "nfl"
  },
  "canadian-football": {
   "en": "Canadian football",
   "ja": "カナディアンフットボール",
   "surface": "cfl"
  },
  "soccer": {
   "en": "Soccer",
   "ja": "サッカー",
   "surface": "soccer"
  },
  "cricket": {
   "en": "Cricket",
   "ja": "クリケット",
   "surface": "cricket"
  },
  "rugby": {
   "en": "Rugby",
   "ja": "ラグビー",
   "surface": "rugby"
  },
  "australian-football": {
   "en": "Australian football",
   "ja": "オーストラリアンフットボール",
   "surface": "afl"
  },
  "gaelic-games": {
   "en": "Gaelic games",
   "ja": "ゲーリック・ゲームズ",
   "surface": "gaelic"
  },
  "tennis": {
   "en": "Tennis",
   "ja": "テニス",
   "surface": "tennis"
  },
  "budo": {
   "en": "Budō and sumo",
   "ja": "相撲・武道",
   "surface": "judo"
  },
  "athletics": {
   "en": "Athletics",
   "ja": "陸上競技",
   "surface": "athletics"
  },
  "swimming": {
   "en": "Swimming",
   "ja": "水泳",
   "surface": "swimming"
  },
  "skating": {
   "en": "Speed skating",
   "ja": "スピードスケート",
   "surface": "skating"
  },
  "curling": {
   "en": "Curling",
   "ja": "カーリング",
   "surface": "curling"
  },
  "volleyball": {
   "en": "Volleyball",
   "ja": "バレーボール",
   "surface": "volleyball"
  },
  "badminton": {
   "en": "Badminton",
   "ja": "バドミントン",
   "surface": "badminton"
  },
  "handball": {
   "en": "Handball",
   "ja": "ハンドボール",
   "surface": "handball"
  },
  "boxing": {
   "en": "Boxing",
   "ja": "ボクシング",
   "surface": "boxing"
  },
  "motor-racing": {
   "en": "Motor racing",
   "ja": "モータースポーツ",
   "surface": null
  }
 },
 "groups": [
  {
   "id": "nba",
   "kind": "league",
   "sport": "basketball",
   "season": "2026-27",
   "ids": [
    "american-airlines-center",
    "ball-arena",
    "barclays-center",
    "capital-one-arena",
    "crypto-com-arena",
    "delta-center",
    "little-caesars-arena",
    "madison-square-garden",
    "scotiabank-arena",
    "td-garden",
    "united-center",
    "xfinity-mobile-arena",
    "chase-center",
    "fedexforum",
    "fiserv-forum",
    "frost-bank-center",
    "gainbridge-fieldhouse",
    "golden-1-center",
    "intuit-dome",
    "kaseya-center",
    "kia-center",
    "moda-center",
    "mortgage-matchup-center",
    "paycom-center",
    "rocket-arena",
    "smoothie-king-center",
    "spectrum-center",
    "state-farm-arena",
    "target-center",
    "toyota-center"
   ],
   "en": "NBA arenas",
   "ja": "NBAのアリーナ"
  },
  {
   "id": "mlb",
   "kind": "league",
   "sport": "baseball",
   "season": "2026",
   "ids": [
    "citi-field",
    "t-mobile-park",
    "yankee-stadium",
    "american-family-field",
    "angel-stadium",
    "busch-stadium",
    "chase-field",
    "citizens-bank-park",
    "comerica-park",
    "coors-field",
    "daikin-park",
    "dodger-stadium",
    "fenway-park",
    "globe-life-field",
    "great-american-ball-park",
    "kauffman-stadium",
    "loandepot-park",
    "nationals-park",
    "oracle-park",
    "oriole-park-at-camden-yards",
    "petco-park",
    "pnc-park",
    "progressive-field",
    "rate-field",
    "rogers-centre",
    "sutter-health-park",
    "target-field",
    "tropicana-field",
    "truist-park",
    "wrigley-field"
   ],
   "en": "MLB ballparks",
   "ja": "MLBの球場"
  },
  {
   "id": "npb",
   "kind": "league",
   "sport": "baseball",
   "season": "2026",
   "ids": [
    "hanshin-koshien-stadium",
    "tokyo-dome",
    "belluna-dome",
    "es-con-field-hokkaido",
    "hotto-motto-field-kobe",
    "kyocera-dome-osaka",
    "mazda-stadium-hiroshima",
    "meiji-jingu-stadium",
    "mizuho-paypay-dome-fukuoka",
    "rakuten-mobile-park-miyagi",
    "vantelin-dome-nagoya",
    "yokohama-stadium",
    "zozo-marine-stadium"
   ],
   "en": "NPB ballparks",
   "ja": "NPBの球場"
  },
  {
   "id": "nfl",
   "kind": "league",
   "sport": "american-football",
   "season": "2026",
   "ids": [
    "lumen-field",
    "metlife-stadium",
    "arrowhead-stadium",
    "att-stadium",
    "gillette-stadium",
    "hard-rock-stadium",
    "levis-stadium",
    "lincoln-financial-field",
    "mercedes-benz-stadium",
    "nrg-stadium",
    "sofi-stadium",
    "acrisure-stadium",
    "allegiant-stadium",
    "bank-of-america-stadium",
    "caesars-superdome",
    "empower-field-at-mile-high",
    "everbank-stadium",
    "ford-field",
    "highmark-stadium",
    "huntington-bank-field",
    "lambeau-field",
    "lucas-oil-stadium",
    "mt-bank-stadium",
    "nissan-stadium-nashville",
    "northwest-stadium",
    "paycor-stadium",
    "raymond-james-stadium",
    "soldier-field",
    "state-farm-stadium",
    "us-bank-stadium"
   ],
   "en": "NFL stadiums",
   "ja": "NFLのスタジアム"
  },
  {
   "id": "cfl",
   "kind": "league",
   "sport": "canadian-football",
   "season": "2026",
   "ids": [
    "bc-place",
    "bmo-field",
    "commonwealth-stadium",
    "hamilton-stadium",
    "mcmahon-stadium",
    "mosaic-stadium",
    "percival-molson-memorial-stadium",
    "princess-auto-stadium",
    "td-place-stadium"
   ],
   "en": "CFL stadiums",
   "ja": "CFLのスタジアム"
  },
  {
   "id": "nhl",
   "kind": "league",
   "sport": "hockey",
   "season": "2026-27",
   "ids": [
    "amerant-bank-arena",
    "american-airlines-center",
    "ball-arena",
    "bell-centre",
    "benchmark-international-arena",
    "bridgestone-arena",
    "canada-life-centre",
    "canadian-tire-centre",
    "capital-one-arena",
    "climate-pledge-arena",
    "crypto-com-arena",
    "delta-center",
    "enterprise-center",
    "grand-casino-arena",
    "honda-center",
    "keybank-center",
    "lenovo-center",
    "little-caesars-arena",
    "madison-square-garden",
    "nationwide-arena",
    "ppg-paints-arena",
    "prudential-center",
    "rogers-arena",
    "rogers-place",
    "sap-center",
    "scotiabank-arena",
    "scotiabank-saddledome",
    "t-mobile-arena",
    "td-garden",
    "ubs-arena",
    "united-center",
    "xfinity-mobile-arena"
   ],
   "en": "NHL arenas",
   "ja": "NHLのアリーナ"
  },
  {
   "id": "tennis",
   "kind": "collection",
   "status": "working-on",
   "ids": [
    "arthur-ashe-stadium",
    "louis-armstrong-stadium",
    "rod-laver-arena",
    "margaret-court-arena",
    "john-cain-arena",
    "court-philippe-chatrier",
    "court-suzanne-lenglen",
    "centre-court",
    "no-1-court",
    "ariake-coliseum"
   ],
   "en": "Grand Slam and Tokyo show courts",
   "ja": "四大大会と東京の主要コート"
  },
  {
   "id": "soccer",
   "kind": "collection",
   "ids": [
    "camp-nou",
    "santiago-bernabeu",
    "maracana",
    "wembley",
    "old-trafford",
    "san-siro",
    "anfield",
    "estadio-azteca",
    "signal-iduna-park",
    "la-bombonera"
   ],
   "en": "World soccer",
   "ja": "世界のサッカー場"
  },
  {
   "id": "cricket",
   "kind": "collection",
   "ids": [
    "lords",
    "melbourne-cricket-ground",
    "eden-gardens",
    "narendra-modi-stadium",
    "the-oval",
    "wankhede-stadium",
    "sydney-cricket-ground",
    "adelaide-oval",
    "newlands-cricket-ground",
    "old-trafford-cricket-ground"
   ],
   "en": "Cricket grounds",
   "ja": "クリケット場"
  },
  {
   "id": "rugby",
   "kind": "collection",
   "ids": [
    "twickenham-stadium",
    "eden-park",
    "millennium-stadium",
    "murrayfield-stadium",
    "aviva-stadium",
    "ellis-park-stadium",
    "hanazono-rugby-stadium",
    "chichibunomiya-rugby-stadium"
   ],
   "en": "Rugby",
   "ja": "ラグビー場"
  },
  {
   "id": "football-codes",
   "kind": "collection",
   "ids": [
    "croke-park",
    "optus-stadium",
    "marvel-stadium",
    "the-gabba"
   ],
   "en": "Gaelic and Australian football",
   "ja": "ゲーリックフットボールとオーストラリアンフットボール"
  },
  {
   "id": "budo-halls",
   "kind": "collection",
   "ids": [
    "ryogoku-kokugikan",
    "nippon-budokan",
    "kodokan",
    "osaka-prefectural-gymnasium",
    "aichi-international-arena",
    "fukuoka-kokusai-center"
   ],
   "en": "Sumo and budō halls of Japan",
   "ja": "日本の相撲・武道の会場"
  },
  {
   "id": "olympic",
   "kind": "collection",
   "ids": [
    "beijing-national-stadium",
    "london-stadium",
    "los-angeles-memorial-coliseum",
    "athens-olympic-stadium",
    "estadi-olimpic-lluis-companys",
    "hayward-field",
    "letzigrund",
    "bislett-stadium"
   ],
   "en": "Olympic stadiums and athletics",
   "ja": "オリンピックスタジアムと陸上競技場"
  },
  {
   "id": "college-football",
   "kind": "collection",
   "ids": [
    "michigan-stadium",
    "beaver-stadium",
    "ohio-stadium",
    "kyle-field",
    "neyland-stadium",
    "tiger-stadium-lsu",
    "rose-bowl"
   ],
   "en": "College football",
   "ja": "カレッジフットボール"
  },
  {
   "id": "baseball-world",
   "kind": "collection",
   "ids": [
    "jamsil-baseball-stadium",
    "gocheok-sky-dome",
    "taipei-dome",
    "estadio-latinoamericano"
   ],
   "en": "Baseball around the world",
   "ja": "世界の野球場"
  },
  {
   "id": "ice-and-water",
   "kind": "collection",
   "ids": [
    "thialf",
    "olympic-oval-calgary",
    "utah-olympic-oval",
    "london-aquatics-centre",
    "beijing-national-aquatics-center",
    "tokyo-aquatics-centre",
    "duna-arena"
   ],
   "en": "Ovals and pools",
   "ja": "スケートリンクとプール"
  },
  {
   "id": "indoor",
   "kind": "collection",
   "ids": [
    "mgm-grand-garden-arena",
    "maracanazinho",
    "istora-gelora-bung-karno",
    "lanxess-arena",
    "ariake-arena"
   ],
   "en": "Great indoor halls",
   "ja": "名だたる屋内会場"
  },
  {
   "id": "f1",
   "kind": "collection",
   "needs": "circuit-surface",
   "ids": [
    "albert-park-circuit",
    "shanghai-international-circuit",
    "suzuka-circuit",
    "miami-international-autodrome",
    "circuit-gilles-villeneuve",
    "circuit-de-monaco",
    "circuit-de-barcelona-catalunya",
    "red-bull-ring",
    "silverstone-circuit",
    "circuit-de-spa-francorchamps",
    "hungaroring",
    "circuit-zandvoort",
    "monza-circuit",
    "madring",
    "baku-city-circuit",
    "sepang-international-circuit",
    "marina-bay-street-circuit",
    "circuit-of-the-americas",
    "autodromo-hermanos-rodriguez",
    "interlagos-circuit",
    "las-vegas",
    "lusail-international-circuit",
    "yas-marina-circuit"
   ],
   "en": "Formula One, the 2026 calendar",
   "ja": "F1 2026年カレンダー"
  },
  {
   "id": "motor-racing",
   "kind": "collection",
   "needs": "circuit-surface",
   "ids": [
    "indianapolis-motor-speedway",
    "circuit-de-la-sarthe",
    "daytona-international-speedway",
    "nurburgring",
    "mount-panorama-circuit",
    "talladega-superspeedway",
    "bristol-motor-speedway",
    "charlotte-motor-speedway",
    "darlington-raceway",
    "fuji-speedway",
    "sebring-international-raceway",
    "bahrain-international-circuit",
    "jeddah-corniche-circuit",
    "imola-circuit",
    "mugello-circuit",
    "misano-world-circuit",
    "phillip-island-grand-prix-circuit",
    "tt-circuit-assen",
    "sachsenring",
    "motegi-circuit",
    "circuito-de-jerez",
    "buriram-international-circuit",
    "circuit-ricardo-tormo",
    "motorland-aragon",
    "mandalika-international-street-circuit",
    "autodromo-internacional-do-algarve",
    "balaton-park-circuit",
    "brno-circuit",
    "autodromo-internacional-ayrton-senna-goiania"
   ],
   "en": "More great circuits",
   "ja": "ほかの名サーキット"
  }
 ],
 "tags": [
  {
   "id": "venue",
   "en": "Venue",
   "ja": "会場",
   "reading": "かいじょう",
   "fr": "Site sportif",
   "search": {
    "en": [
     "venues",
     "sports venue",
     "sports venues"
    ],
    "ja": [
     "施設",
     "しせつ"
    ],
    "fr": [
     "lieux",
     "enceinte"
    ]
   }
  },
  {
   "id": "stadium",
   "en": "Stadium",
   "ja": "スタジアム",
   "reading": "すたじあむ",
   "fr": "Stade",
   "parent": "venue",
   "search": {
    "en": [
     "stadiums"
    ],
    "ja": [
     "競技場",
     "きょうぎじょう"
    ],
    "fr": [
     "stades"
    ]
   }
  },
  {
   "id": "ballpark",
   "en": "Ballpark",
   "ja": "野球場",
   "reading": "やきゅうじょう",
   "fr": "Stade de baseball",
   "parent": "stadium",
   "search": {
    "en": [
     "ballparks",
     "baseball stadium",
     "baseball stadiums",
     "baseball park"
    ],
    "ja": [
     "球場",
     "きゅうじょう"
    ],
    "fr": [
     "stades de baseball"
    ]
   }
  },
  {
   "id": "athletics-track",
   "en": "Athletics track",
   "ja": "陸上競技場",
   "reading": "りくじょうきょうぎじょう",
   "fr": "Stade d’athlétisme",
   "parent": "stadium",
   "search": {
    "en": [
     "athletics tracks",
     "athletics stadium",
     "athletics stadiums",
     "running track"
    ],
    "ja": [
     "陸上トラック"
    ],
    "fr": [
     "piste d’athlétisme"
    ]
   }
  },
  {
   "id": "arena",
   "en": "Arena",
   "ja": "アリーナ",
   "reading": "ありーな",
   "fr": "Aréna",
   "parent": "venue",
   "search": {
    "en": [
     "arenas"
    ],
    "ja": [
     "屋内競技場"
    ],
    "fr": [
     "arénas"
    ]
   }
  },
  {
   "id": "hall",
   "en": "Hall",
   "ja": "ホール",
   "reading": "ほーる",
   "fr": "Salle",
   "parent": "venue",
   "search": {
    "en": [
     "halls",
     "budo hall",
     "budo halls"
    ],
    "ja": [
     "武道場",
     "ぶどうじょう",
     "体育館",
     "たいいくかん"
    ],
    "fr": [
     "salles"
    ]
   }
  },
  {
   "id": "rink",
   "en": "Ice rink",
   "ja": "アイスリンク",
   "reading": "あいすりんく",
   "fr": "Patinoire",
   "parent": "venue",
   "search": {
    "en": [
     "ice rinks",
     "rink",
     "rinks"
    ],
    "ja": [
     "スケートリンク"
    ],
    "fr": [
     "patinoires"
    ]
   }
  },
  {
   "id": "court",
   "en": "Court",
   "ja": "コート",
   "reading": "こーと",
   "fr": "Terrain de court",
   "parent": "venue",
   "search": {
    "en": [
     "courts"
    ],
    "ja": [
     "球技コート"
    ],
    "fr": [
     "court",
     "courts"
    ]
   }
  },
  {
   "id": "pitch",
   "en": "Pitch",
   "ja": "ピッチ",
   "reading": "ぴっち",
   "fr": "Terrain en herbe",
   "parent": "venue",
   "search": {
    "en": [
     "pitches"
    ],
    "ja": [
     "球技場",
     "きゅうぎじょう"
    ],
    "fr": [
     "pelouse"
    ]
   }
  },
  {
   "id": "oval",
   "en": "Oval",
   "ja": "楕円形の競技場",
   "reading": "だえんけいのきょうぎじょう",
   "fr": "Ovale",
   "parent": "venue",
   "search": {
    "en": [
     "ovals"
    ],
    "ja": [
     "オーバル"
    ],
    "fr": [
     "ovales"
    ]
   }
  },
  {
   "id": "swimming-pool",
   "en": "Swimming pool",
   "ja": "プール",
   "reading": "ぷーる",
   "fr": "Piscine",
   "parent": "venue",
   "search": {
    "en": [
     "swimming pools",
     "pool",
     "pools",
     "aquatics centre",
     "aquatics center"
    ],
    "ja": [
     "水泳場",
     "すいえいじょう"
    ],
    "fr": [
     "piscines"
    ]
   }
  },
  {
   "id": "race-circuit",
   "en": "Race circuit",
   "ja": "サーキット",
   "reading": "さーきっと",
   "fr": "Circuit automobile",
   "parent": "venue",
   "search": {
    "en": [
     "race circuits",
     "circuit",
     "circuits",
     "race track",
     "racetrack",
     "motorsport circuit",
     "motorsport circuits",
     "motor racing circuit"
    ],
    "ja": [
     "レース場",
     "れーすじょう"
    ],
    "fr": [
     "circuits"
    ]
   }
  },
  {
   "id": "indoor",
   "en": "Indoor",
   "ja": "屋内",
   "reading": "おくない",
   "fr": "Intérieur",
   "search": {
    "en": [
     "indoors"
    ],
    "ja": [
     "室内",
     "しつない"
    ],
    "fr": [
     "couvert"
    ]
   }
  },
  {
   "id": "outdoor",
   "en": "Outdoor",
   "ja": "屋外",
   "reading": "おくがい",
   "fr": "Extérieur",
   "search": {
    "en": [
     "outdoors",
     "open-air"
    ],
    "ja": [
     "野外",
     "やがい"
    ],
    "fr": [
     "en plein air"
    ]
   }
  },
  {
   "id": "multipurpose",
   "en": "Multipurpose",
   "ja": "多目的",
   "reading": "たもくてき",
   "fr": "Polyvalent",
   "search": {
    "en": [
     "multi-purpose",
     "multi-sport"
    ],
    "ja": [
     "兼用",
     "けんよう"
    ],
    "fr": [
     "multisport"
    ]
   }
  }
 ],
 "countries": {
  "AE": {
   "en": "United Arab Emirates",
   "ja": "アラブ首長国連邦"
  },
  "AR": {
   "en": "Argentina",
   "ja": "アルゼンチン"
  },
  "AT": {
   "en": "Austria",
   "ja": "オーストリア"
  },
  "AU": {
   "en": "Australia",
   "ja": "オーストラリア"
  },
  "AZ": {
   "en": "Azerbaijan",
   "ja": "アゼルバイジャン"
  },
  "BE": {
   "en": "Belgium",
   "ja": "ベルギー"
  },
  "BH": {
   "en": "Bahrain",
   "ja": "バーレーン"
  },
  "BR": {
   "en": "Brazil",
   "ja": "ブラジル"
  },
  "CA": {
   "en": "Canada",
   "ja": "カナダ"
  },
  "CH": {
   "en": "Switzerland",
   "ja": "スイス"
  },
  "CL": {
   "en": "Chile",
   "ja": "チリ"
  },
  "CN": {
   "en": "People's Republic of China",
   "ja": "中華人民共和国"
  },
  "CU": {
   "en": "Cuba",
   "ja": "キューバ"
  },
  "CZ": {
   "en": "Czech Republic",
   "ja": "チェコ共和国"
  },
  "DE": {
   "en": "Germany",
   "ja": "ドイツ"
  },
  "ES": {
   "en": "Spain",
   "ja": "スペイン王国"
  },
  "FR": {
   "en": "France",
   "ja": "フランス"
  },
  "GB": {
   "en": "United Kingdom",
   "ja": "イギリス"
  },
  "GR": {
   "en": "Greece",
   "ja": "ギリシャ"
  },
  "HU": {
   "en": "Hungary",
   "ja": "ハンガリー"
  },
  "ID": {
   "en": "Indonesia",
   "ja": "インドネシア"
  },
  "IE": {
   "en": "Ireland",
   "ja": "アイルランド"
  },
  "IN": {
   "en": "India",
   "ja": "インド"
  },
  "IT": {
   "en": "Italy",
   "ja": "イタリア"
  },
  "JP": {
   "en": "Japan",
   "ja": "日本"
  },
  "KR": {
   "en": "South Korea",
   "ja": "大韓民国"
  },
  "MC": {
   "en": "Monaco",
   "ja": "モナコ"
  },
  "MX": {
   "en": "Mexico",
   "ja": "メキシコ"
  },
  "MY": {
   "en": "Malaysia",
   "ja": "マレーシア"
  },
  "NL": {
   "en": "Kingdom of the Netherlands",
   "ja": "オランダ王国"
  },
  "NO": {
   "en": "Norway",
   "ja": "ノルウェー王国"
  },
  "NZ": {
   "en": "New Zealand",
   "ja": "ニュージーランド"
  },
  "PT": {
   "en": "Portugal",
   "ja": "ポルトガル"
  },
  "QA": {
   "en": "Qatar",
   "ja": "カタール"
  },
  "RU": {
   "en": "Russia",
   "ja": "ロシア"
  },
  "SA": {
   "en": "Saudi Arabia",
   "ja": "サウジアラビア"
  },
  "SE": {
   "en": "Sweden",
   "ja": "スウェーデン"
  },
  "SG": {
   "en": "Singapore",
   "ja": "シンガポール"
  },
  "TH": {
   "en": "Thailand",
   "ja": "タイ王国"
  },
  "TW": {
   "en": "Taiwan",
   "ja": "中華民国"
  },
  "US": {
   "en": "United States",
   "ja": "アメリカ合衆国"
  },
  "UY": {
   "en": "Uruguay",
   "ja": "ウルグアイ"
  },
  "ZA": {
   "en": "South Africa",
   "ja": "南アフリカ共和国"
  }
 },
 "venues": [
  {"id":"oriole-park-at-camden-yards","status":"supported","drawn":"surface","kind":"park","name":"Oriole Park at Camden Yards","nameJa":"オリオール・パーク・アット・カムデン・ヤーズ","nameJaFrom":"package","city":"Baltimore","cityJa":"ボルチモア","country":"US","lat":39.28389,"lon":-76.62167,"sports":["baseball"],"wikidata":"Q1141174","era":"current","leagues":["mlb"],"teams":[{"name":"Baltimore Orioles","nameJa":"ボルチモア・オリオールズ","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"oriole-park-at-camden-yards"},"demo":"?place=oriole-park-at-camden-yards#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"fenway-park","status":"supported","drawn":"surface","kind":"park","name":"Fenway Park","nameJa":"フェンウェイ・パーク","nameJaFrom":"package","city":"Boston","cityJa":"ボストン","country":"US","lat":42.34639,"lon":-71.0975,"sports":["baseball"],"wikidata":"Q49136","era":"current","leagues":["mlb"],"teams":[{"name":"Boston Red Sox","nameJa":"ボストン・レッドソックス","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"fenway-park"},"demo":"?place=fenway-park#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"yankee-stadium","status":"supported","drawn":"outline","kind":"stadium","name":"Yankee Stadium","nameJa":"ヤンキー・スタジアム","nameJaFrom":"package","city":"New York","cityJa":"ニューヨーク","country":"US","lat":40.82957,"lon":-73.92639,"sports":["baseball"],"wikidata":"Q753529","era":"current","leagues":["mlb"],"teams":[{"name":"New York Yankees","nameJa":"ニューヨーク・ヤンキース","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"yankee-stadium","crowd":{"real":true}},"demo":"stadiums.html?stadium=yankee-stadium","revision":1,"revisedIn":"1.0.0","tags":["ballpark","outdoor","stadium","venue"]},
  {"id":"tropicana-field","status":"supported","drawn":"surface","kind":"park","name":"Tropicana Field","nameJa":"トロピカーナ・フィールド","nameJaFrom":"package","city":"St. Petersburg","cityJa":"セントピーターズバーグ","country":"US","lat":27.76833,"lon":-82.65333,"sports":["baseball"],"wikidata":"Q1810119","era":"current","leagues":["mlb"],"teams":[{"name":"Tampa Bay Rays","nameJa":"タンパベイ・レイズ","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"tropicana-field"},"demo":"?place=tropicana-field#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"rogers-centre","status":"supported","drawn":"surface","kind":"park","name":"Rogers Centre","nameJa":"ロジャーズ・センター","nameJaFrom":"package","city":"Toronto","cityJa":"トロント","country":"CA","lat":43.64139,"lon":-79.38917,"sports":["baseball"],"wikidata":"Q76318","era":"current","leagues":["mlb"],"teams":[{"name":"Toronto Blue Jays","nameJa":"トロント・ブルージェイズ","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"rogers-centre"},"demo":"?place=rogers-centre#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"rate-field","status":"supported","drawn":"surface","kind":"park","name":"Rate Field","nameJa":"レート・フィールド","nameJaFrom":"package","city":"Chicago","cityJa":"シカゴ","country":"US","lat":41.83,"lon":-87.63389,"sports":["baseball"],"wikidata":"Q633613","era":"current","leagues":["mlb"],"teams":[{"name":"Chicago White Sox","nameJa":"シカゴ・ホワイトソックス","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"rate-field"},"demo":"?place=rate-field#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"progressive-field","status":"supported","drawn":"surface","kind":"park","name":"Progressive Field","nameJa":"プログレッシブ・フィールド","nameJaFrom":"package","city":"Cleveland","cityJa":"クリーブランド","country":"US","lat":41.49583,"lon":-81.68528,"sports":["baseball"],"wikidata":"Q1154053","era":"current","leagues":["mlb"],"teams":[{"name":"Cleveland Guardians","nameJa":"クリーブランド・ガーディアンズ","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"progressive-field"},"demo":"?place=progressive-field#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"comerica-park","status":"supported","drawn":"surface","kind":"park","name":"Comerica Park","nameJa":"コメリカ・パーク","nameJaFrom":"package","city":"Detroit","cityJa":"デトロイト","country":"US","lat":42.33917,"lon":-83.04861,"sports":["baseball"],"wikidata":"Q868482","era":"current","leagues":["mlb"],"teams":[{"name":"Detroit Tigers","nameJa":"デトロイト・タイガース","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"comerica-park"},"demo":"?place=comerica-park#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"kauffman-stadium","status":"supported","drawn":"surface","kind":"park","name":"Kauffman Stadium","nameJa":"カウフマン・スタジアム","nameJaFrom":"package","city":"Kansas City","cityJa":"カンザスシティ","country":"US","lat":39.05139,"lon":-94.48056,"sports":["baseball"],"wikidata":"Q1737017","era":"current","leagues":["mlb"],"teams":[{"name":"Kansas City Royals","nameJa":"カンザスシティ・ロイヤルズ","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"kauffman-stadium"},"demo":"?place=kauffman-stadium#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"target-field","status":"supported","drawn":"surface","kind":"park","name":"Target Field","nameJa":"ターゲット・フィールド","nameJaFrom":"package","city":"Minneapolis","cityJa":"ミネアポリス","country":"US","lat":44.98167,"lon":-93.27833,"sports":["baseball"],"wikidata":"Q1156635","era":"current","leagues":["mlb"],"teams":[{"name":"Minnesota Twins","nameJa":"ミネソタ・ツインズ","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"target-field"},"demo":"?place=target-field#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"daikin-park","status":"supported","drawn":"surface","kind":"park","name":"Daikin Park","nameJa":"ダイキン・パーク","nameJaFrom":"package","city":"Houston","cityJa":"ヒューストン","country":"US","lat":29.75694,"lon":-95.35556,"sports":["baseball"],"wikidata":"Q1193671","era":"current","leagues":["mlb"],"teams":[{"name":"Houston Astros","nameJa":"ヒューストン・アストロズ","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"daikin-park"},"demo":"?place=daikin-park#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"angel-stadium","status":"supported","drawn":"surface","kind":"park","name":"Angel Stadium","nameJa":"エンゼル・スタジアム・オブ・アナハイム","nameJaFrom":"package","city":"Anaheim","cityJa":"アナハイム","country":"US","lat":33.80028,"lon":-117.88278,"sports":["baseball"],"wikidata":"Q531897","era":"current","leagues":["mlb"],"teams":[{"name":"Los Angeles Angels","nameJa":"ロサンゼルス・エンゼルス","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"angel-stadium"},"demo":"?place=angel-stadium#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"sutter-health-park","status":"supported","drawn":"surface","kind":"park","name":"Sutter Health Park","nameJa":"サター・ヘルス・パーク","nameJaFrom":"package","city":"West Sacramento","cityJa":"ウェストサクラメント","country":"US","lat":38.58037,"lon":-121.5138,"sports":["baseball"],"wikidata":"Q3418115","era":"current","leagues":["mlb"],"teams":[{"name":"Athletics","nameJa":"アスレチックス","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"sutter-health-park"},"demo":"?place=sutter-health-park#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"t-mobile-park","status":"supported","drawn":"outline","kind":"stadium","name":"T-Mobile Park","nameJa":"T-モバイル・パーク","nameJaFrom":"package","city":"Seattle","cityJa":"シアトル","country":"US","lat":47.59139,"lon":-122.3325,"sports":["baseball"],"wikidata":"Q1193117","era":"current","leagues":["mlb"],"teams":[{"name":"Seattle Mariners","nameJa":"シアトル・マリナーズ","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"t-mobile-park","crowd":{"real":true}},"demo":"stadiums.html?stadium=t-mobile-park","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"globe-life-field","status":"supported","drawn":"surface","kind":"park","name":"Globe Life Field","nameJa":"グローブライフ・フィールド","nameJaFrom":"package","city":"Arlington","cityJa":"アーリントン","country":"US","lat":32.74736,"lon":-97.08417,"sports":["baseball"],"wikidata":"Q24284037","era":"current","leagues":["mlb"],"teams":[{"name":"Texas Rangers","nameJa":"テキサス・レンジャーズ","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"globe-life-field"},"demo":"?place=globe-life-field#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"truist-park","status":"supported","drawn":"surface","kind":"park","name":"Truist Park","nameJa":"トゥルーイスト・パーク","nameJaFrom":"package","city":"Cumberland","cityJa":"カンバーランド","country":"US","lat":33.8912,"lon":-84.4683,"sports":["baseball"],"wikidata":"Q17003430","era":"current","leagues":["mlb"],"teams":[{"name":"Atlanta Braves","nameJa":"アトランタ・ブレーブス","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"truist-park"},"demo":"?place=truist-park#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"loandepot-park","status":"supported","drawn":"surface","kind":"park","name":"loanDepot Park","nameJa":"ローンデポ・パーク","nameJaFrom":"package","city":"Miami","cityJa":"マイアミ","country":"US","lat":25.77806,"lon":-80.21972,"sports":["baseball"],"wikidata":"Q1368138","era":"current","leagues":["mlb"],"teams":[{"name":"Miami Marlins","nameJa":"マイアミ・マーリンズ","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"loandepot-park"},"demo":"?place=loandepot-park#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"citi-field","status":"supported","drawn":"outline","kind":"stadium","name":"Citi Field","nameJa":"シティ・フィールド","nameJaFrom":"package","city":"New York","cityJa":"ニューヨーク","country":"US","lat":40.75699,"lon":-73.84578,"sports":["baseball"],"wikidata":"Q1072882","era":"current","leagues":["mlb"],"teams":[{"name":"New York Mets","nameJa":"ニューヨーク・メッツ","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"citi-field","crowd":{"real":true}},"demo":"stadiums.html?stadium=citi-field","revision":1,"revisedIn":"1.0.0","tags":["ballpark","outdoor","stadium","venue"]},
  {"id":"citizens-bank-park","status":"supported","drawn":"surface","kind":"park","name":"Citizens Bank Park","nameJa":"シチズンズ・バンク・パーク","nameJaFrom":"package","city":"Philadelphia","cityJa":"フィラデルフィア","country":"US","lat":39.90583,"lon":-75.16667,"sports":["baseball"],"wikidata":"Q912770","era":"current","leagues":["mlb"],"teams":[{"name":"Philadelphia Phillies","nameJa":"フィラデルフィア・フィリーズ","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"citizens-bank-park"},"demo":"?place=citizens-bank-park#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"nationals-park","status":"supported","drawn":"surface","kind":"park","name":"Nationals Park","nameJa":"ナショナルズ・パーク","nameJaFrom":"package","city":"Washington","cityJa":"ワシントン","country":"US","lat":38.8725,"lon":-77.00778,"sports":["baseball"],"wikidata":"Q517545","era":"current","leagues":["mlb"],"teams":[{"name":"Washington Nationals","nameJa":"ワシントン・ナショナルズ","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"nationals-park"},"demo":"?place=nationals-park#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"wrigley-field","status":"supported","drawn":"surface","kind":"park","name":"Wrigley Field","nameJa":"リグレー・フィールド","nameJaFrom":"package","city":"Chicago","cityJa":"シカゴ","country":"US","lat":41.94806,"lon":-87.65556,"sports":["baseball"],"wikidata":"Q1052807","era":"current","leagues":["mlb"],"teams":[{"name":"Chicago Cubs","nameJa":"シカゴ・カブス","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"wrigley-field"},"demo":"?place=wrigley-field#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"great-american-ball-park","status":"supported","drawn":"surface","kind":"park","name":"Great American Ball Park","nameJa":"グレート・アメリカン・ボール・パーク","nameJaFrom":"package","city":"Cincinnati","cityJa":"シンシナティ","country":"US","lat":39.09722,"lon":-84.50694,"sports":["baseball"],"wikidata":"Q979975","era":"current","leagues":["mlb"],"teams":[{"name":"Cincinnati Reds","nameJa":"シンシナティ・レッズ","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"great-american-ball-park"},"demo":"?place=great-american-ball-park#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"american-family-field","status":"supported","drawn":"surface","kind":"park","name":"American Family Field","nameJa":"アメリカンファミリー・フィールド","nameJaFrom":"package","city":"Milwaukee","cityJa":"ミルウォーキー","country":"US","lat":43.02833,"lon":-87.97111,"sports":["baseball"],"wikidata":"Q1339293","era":"current","leagues":["mlb"],"teams":[{"name":"Milwaukee Brewers","nameJa":"ミルウォーキー・ブルワーズ","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"american-family-field"},"demo":"?place=american-family-field#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"pnc-park","status":"supported","drawn":"surface","kind":"park","name":"PNC Park","nameJa":"PNCパーク","nameJaFrom":"package","city":"Pittsburgh","cityJa":"ピッツバーグ","country":"US","lat":40.44694,"lon":-80.00583,"sports":["baseball"],"wikidata":"Q1151177","era":"current","leagues":["mlb"],"teams":[{"name":"Pittsburgh Pirates","nameJa":"ピッツバーグ・パイレーツ","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"pnc-park"},"demo":"?place=pnc-park#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"busch-stadium","status":"supported","drawn":"surface","kind":"park","name":"Busch Stadium","nameJa":"ブッシュ・スタジアム","nameJaFrom":"package","city":"St. Louis","cityJa":"セントルイス","country":"US","lat":38.6225,"lon":-90.19306,"sports":["baseball"],"wikidata":"Q253546","era":"current","leagues":["mlb"],"teams":[{"name":"St. Louis Cardinals","nameJa":"セントルイス・カージナルス","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"busch-stadium"},"demo":"?place=busch-stadium#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"chase-field","status":"supported","drawn":"surface","kind":"park","name":"Chase Field","nameJa":"チェイス・フィールド","nameJaFrom":"package","city":"Phoenix","cityJa":"フェニックス","country":"US","lat":33.44528,"lon":-112.06694,"sports":["baseball"],"wikidata":"Q1068011","era":"current","leagues":["mlb"],"teams":[{"name":"Arizona Diamondbacks","nameJa":"アリゾナ・ダイヤモンドバックス","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"chase-field"},"demo":"?place=chase-field#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"coors-field","status":"supported","drawn":"surface","kind":"park","name":"Coors Field","nameJa":"クアーズ・フィールド","nameJaFrom":"package","city":"Denver","cityJa":"デンバー","country":"US","lat":39.75611,"lon":-104.99417,"sports":["baseball"],"wikidata":"Q1129916","era":"current","leagues":["mlb"],"teams":[{"name":"Colorado Rockies","nameJa":"コロラド・ロッキーズ","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"coors-field"},"demo":"?place=coors-field#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"dodger-stadium","status":"supported","drawn":"surface","kind":"park","name":"Dodger Stadium","nameJa":"ドジャー・スタジアム","nameJaFrom":"package","city":"Los Angeles","cityJa":"ロサンゼルス","country":"US","lat":34.07361,"lon":-118.24,"sports":["baseball"],"wikidata":"Q247420","era":"current","leagues":["mlb"],"teams":[{"name":"Los Angeles Dodgers","nameJa":"ロサンゼルス・ドジャース","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"dodger-stadium"},"demo":"?place=dodger-stadium#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"petco-park","status":"supported","drawn":"surface","kind":"park","name":"Petco Park","nameJa":"ペトコ・パーク","nameJaFrom":"package","city":"San Diego","cityJa":"サンディエゴ","country":"US","lat":32.70733,"lon":-117.15694,"sports":["baseball"],"wikidata":"Q1194586","era":"current","leagues":["mlb"],"teams":[{"name":"San Diego Padres","nameJa":"サンディエゴ・パドレス","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"petco-park"},"demo":"?place=petco-park#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"oracle-park","status":"supported","drawn":"surface","kind":"park","name":"Oracle Park","nameJa":"オラクル・パーク","nameJaFrom":"package","city":"San Francisco","cityJa":"サンフランシスコ","country":"US","lat":37.77833,"lon":-122.38944,"sports":["baseball"],"wikidata":"Q298585","era":"current","leagues":["mlb"],"teams":[{"name":"San Francisco Giants","nameJa":"サンフランシスコ・ジャイアンツ","league":"mlb"}],"groups":["mlb"],"draw":{"sport":"mlb","park":"oracle-park"},"demo":"?place=oracle-park#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"baker-bowl","status":"supported","drawn":"surface","kind":"park","name":"Baker Bowl","nameJa":"ベイカー・ボウル","nameJaFrom":"package","city":"Philadelphia","cityJa":"フィラデルフィア","country":"US","lat":39.99306,"lon":-75.15583,"sports":["baseball"],"wikidata":"Q4849117","era":"past","groups":[],"draw":{"sport":"mlb","park":"baker-bowl"},"demo":"?place=baker-bowl#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"exposition-park-pittsburgh","status":"supported","drawn":"surface","kind":"park","name":"Exposition Park","nameJa":"エクスポジション・パーク (ピッツバーグ)","nameJaFrom":"package","city":"Pittsburgh","cityJa":"ピッツバーグ","country":"US","lat":40.44694,"lon":-80.01083,"sports":["baseball"],"wikidata":"Q5421611","era":"past","groups":[],"draw":{"sport":"mlb","park":"exposition-park-pittsburgh"},"demo":"?place=exposition-park-pittsburgh#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"polo-grounds","status":"supported","drawn":"surface","kind":"park","name":"Polo Grounds","nameJa":"ポロ・グラウンズ","nameJaFrom":"package","city":"New York","cityJa":"ニューヨーク","country":"US","lat":40.83083,"lon":-73.9375,"sports":["baseball"],"wikidata":"Q1276360","era":"past","groups":[],"draw":{"sport":"mlb","park":"polo-grounds"},"demo":"?place=polo-grounds#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"south-end-grounds","status":"supported","drawn":"surface","kind":"park","name":"South End Grounds","nameJa":"サウス・エンド・グラウンズ","nameJaFrom":"package","city":"Boston","cityJa":"ボストン","country":"US","lat":42.3375,"lon":-71.08694,"sports":["baseball"],"wikidata":"Q6646308","era":"past","groups":[],"draw":{"sport":"mlb","park":"south-end-grounds"},"demo":"?place=south-end-grounds#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"huntington-avenue-grounds","status":"supported","drawn":"surface","kind":"park","name":"Huntington Avenue Grounds","nameJa":"ハンティントン・アベニュー・グラウンズ","nameJaFrom":"package","city":"Boston","cityJa":"ボストン","country":"US","lat":42.33889,"lon":-71.08889,"sports":["baseball"],"wikidata":"Q1056422","era":"past","groups":[],"draw":{"sport":"mlb","park":"huntington-avenue-grounds"},"demo":"?place=huntington-avenue-grounds#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"league-park-cleveland","status":"supported","drawn":"surface","kind":"park","name":"League Park","nameJa":"リーグ・パーク (クリーブランド)","nameJaFrom":"package","city":"Cleveland","cityJa":"クリーブランド","country":"US","lat":41.51139,"lon":-81.64417,"sports":["baseball"],"wikidata":"Q870897","era":"past","groups":[],"draw":{"sport":"mlb","park":"league-park-cleveland"},"demo":"?place=league-park-cleveland#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"sportsmans-park","status":"supported","drawn":"surface","kind":"park","name":"Sportsman's Park","nameJa":"スポーツマンズ・パーク","nameJaFrom":"package","city":"St. Louis","cityJa":"セントルイス","country":"US","lat":38.65778,"lon":-90.22028,"sports":["baseball"],"wikidata":"Q7579980","era":"past","groups":[],"draw":{"sport":"mlb","park":"sportsmans-park"},"demo":"?place=sportsmans-park#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"hilltop-park","status":"supported","drawn":"surface","kind":"park","name":"Hilltop Park","nameJa":"ヒルトップ・パーク","nameJaFrom":"package","city":"New York","cityJa":"ニューヨーク","country":"US","lat":40.84056,"lon":-73.94222,"sports":["baseball"],"wikidata":"Q5764114","era":"past","groups":[],"draw":{"sport":"mlb","park":"hilltop-park"},"demo":"?place=hilltop-park#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"forbes-field","status":"supported","drawn":"surface","kind":"park","name":"Forbes Field","nameJa":"フォーブス・フィールド","nameJaFrom":"package","city":"Pittsburgh","cityJa":"ピッツバーグ","country":"US","lat":40.44118,"lon":-79.95255,"sports":["baseball"],"wikidata":"Q1963954","era":"past","groups":[],"draw":{"sport":"mlb","park":"forbes-field"},"demo":"?place=forbes-field#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"shibe-park","status":"supported","drawn":"surface","kind":"park","name":"Shibe Park","nameJa":"シャイブ・パーク","nameJaFrom":"package","city":"Philadelphia","cityJa":"フィラデルフィア","country":"US","lat":39.99611,"lon":-75.165,"sports":["baseball"],"wikidata":"Q7496044","era":"past","groups":[],"draw":{"sport":"mlb","park":"shibe-park"},"demo":"?place=shibe-park#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"comiskey-park","status":"supported","drawn":"surface","kind":"park","name":"Comiskey Park","nameJa":"コミスキー・パーク","nameJaFrom":"package","city":"Chicago","cityJa":"シカゴ","country":"US","lat":41.83167,"lon":-87.63417,"sports":["baseball"],"wikidata":"Q1114772","era":"past","groups":[],"draw":{"sport":"mlb","park":"comiskey-park"},"demo":"?place=comiskey-park#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"griffith-stadium","status":"supported","drawn":"surface","kind":"park","name":"Griffith Stadium","nameJa":"グリフィス・スタジアム","nameJaFrom":"package","city":"Washington","cityJa":"ワシントン","country":"US","lat":38.9175,"lon":-77.02028,"sports":["baseball"],"wikidata":"Q5608924","era":"past","groups":[],"draw":{"sport":"mlb","park":"griffith-stadium"},"demo":"?place=griffith-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"crosley-field","status":"supported","drawn":"surface","kind":"park","name":"Crosley Field","nameJa":"クロスリー・フィールド","nameJaFrom":"package","city":"Cincinnati","cityJa":"シンシナティ","country":"US","lat":39.11667,"lon":-84.53528,"sports":["baseball"],"wikidata":"Q3003747","era":"past","groups":[],"draw":{"sport":"mlb","park":"crosley-field"},"demo":"?place=crosley-field#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"tiger-stadium","status":"supported","drawn":"surface","kind":"park","name":"Tiger Stadium","nameJa":"タイガー・スタジアム","nameJaFrom":"package","city":"Detroit","cityJa":"デトロイト","country":"US","lat":42.33194,"lon":-83.06889,"sports":["baseball"],"wikidata":"Q1750255","era":"past","groups":[],"draw":{"sport":"mlb","park":"tiger-stadium"},"demo":"?place=tiger-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"ebbets-field","status":"supported","drawn":"surface","kind":"park","name":"Ebbets Field","nameJa":"エベッツ・フィールド","nameJaFrom":"package","city":"Brooklyn","cityJa":"ブルックリン","country":"US","lat":40.665,"lon":-73.95806,"sports":["baseball"],"wikidata":"Q1278537","era":"past","groups":[],"draw":{"sport":"mlb","park":"ebbets-field"},"demo":"?place=ebbets-field#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"braves-field","status":"supported","drawn":"surface","kind":"park","name":"Braves Field","nameJa":"ブレーブス・フィールド","nameJaFrom":"package","city":"Boston","cityJa":"ボストン","country":"US","lat":42.35333,"lon":-71.11917,"sports":["baseball"],"wikidata":"Q11335096","era":"past","groups":[],"draw":{"sport":"mlb","park":"braves-field"},"demo":"?place=braves-field#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"yankee-stadium-1923","status":"supported","drawn":"surface","kind":"park","name":"Yankee Stadium (1923)","nameJa":"ヤンキー・スタジアム (1923年)","nameJaFrom":"package","city":"New York","cityJa":"ニューヨーク","country":"US","lat":40.82694,"lon":-73.92806,"sports":["baseball"],"wikidata":"Q675214","era":"past","groups":[],"draw":{"sport":"mlb","park":"yankee-stadium-1923"},"demo":"?place=yankee-stadium-1923#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"cleveland-stadium","status":"supported","drawn":"surface","kind":"park","name":"Cleveland Stadium","nameJa":"クリーブランド・スタジアム","nameJaFrom":"package","city":"Cleveland","cityJa":"クリーブランド","country":"US","lat":41.50583,"lon":-81.69972,"sports":["baseball"],"wikidata":"Q2113078","era":"past","groups":[],"draw":{"sport":"mlb","park":"cleveland-stadium"},"demo":"?place=cleveland-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"milwaukee-county-stadium","status":"supported","drawn":"surface","kind":"park","name":"Milwaukee County Stadium","nameJa":"ミルウォーキー・カウンティ・スタジアム","nameJaFrom":"package","city":"Milwaukee","cityJa":"ミルウォーキー","country":"US","lat":43.03028,"lon":-87.97361,"sports":["baseball"],"wikidata":"Q3314569","era":"past","groups":[],"draw":{"sport":"mlb","park":"milwaukee-county-stadium"},"demo":"?place=milwaukee-county-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"baltimore-memorial-stadium","status":"supported","drawn":"surface","kind":"park","name":"Memorial Stadium (Baltimore)","nameJa":"メモリアル・スタジアム (ボルチモア)","nameJaFrom":"package","city":"Baltimore","cityJa":"ボルチモア","country":"US","lat":39.32944,"lon":-76.60139,"sports":["baseball"],"wikidata":"Q2748739","era":"past","groups":[],"draw":{"sport":"mlb","park":"baltimore-memorial-stadium"},"demo":"?place=baltimore-memorial-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"municipal-stadium-kansas-city","status":"supported","drawn":"surface","kind":"park","name":"Municipal Stadium","nameJa":"カンザスシティ・ミュニシパル・スタジアム","nameJaFrom":"package","city":"Kansas City","cityJa":"カンザスシティ","country":"US","lat":39.08583,"lon":-94.55694,"sports":["baseball"],"wikidata":"Q6936283","era":"past","groups":[],"draw":{"sport":"mlb","park":"municipal-stadium-kansas-city"},"demo":"?place=municipal-stadium-kansas-city#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"seals-stadium","status":"supported","drawn":"surface","kind":"park","name":"Seals Stadium","nameJa":"シールズ・スタジアム","nameJaFrom":"package","city":"San Francisco","cityJa":"サンフランシスコ","country":"US","lat":37.76667,"lon":-122.40917,"sports":["baseball"],"wikidata":"Q7440659","era":"past","groups":[],"draw":{"sport":"mlb","park":"seals-stadium"},"demo":"?place=seals-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"candlestick-park","status":"supported","drawn":"surface","kind":"park","name":"Candlestick Park","nameJa":"キャンドルスティック・パーク","nameJaFrom":"package","city":"San Francisco","cityJa":"サンフランシスコ","country":"US","lat":37.71361,"lon":-122.38611,"sports":["baseball"],"wikidata":"Q1033076","era":"past","groups":[],"draw":{"sport":"mlb","park":"candlestick-park"},"demo":"?place=candlestick-park#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"wrigley-field-los-angeles","status":"supported","drawn":"surface","kind":"park","name":"Wrigley Field (Los Angeles)","nameJa":"ロサンゼルス・リグレー・フィールド","nameJaFrom":"package","city":"Los Angeles","cityJa":"ロサンゼルス","country":"US","lat":34.0075,"lon":-118.26611,"sports":["baseball"],"wikidata":"Q3297716","era":"past","groups":[],"draw":{"sport":"mlb","park":"wrigley-field-los-angeles"},"demo":"?place=wrigley-field-los-angeles#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"metropolitan-stadium","status":"supported","drawn":"surface","kind":"park","name":"Metropolitan Stadium","nameJa":"メトロポリタン・スタジアム","nameJaFrom":"package","city":"Bloomington","cityJa":"ブルーミントン","country":"US","lat":44.85444,"lon":-93.24194,"sports":["baseball"],"wikidata":"Q1415967","era":"past","groups":[],"draw":{"sport":"mlb","park":"metropolitan-stadium"},"demo":"?place=metropolitan-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"colt-stadium","status":"supported","drawn":"surface","kind":"park","name":"Colt Stadium","nameJa":"コルト・スタジアム","nameJaFrom":"package","city":"Houston","cityJa":"ヒューストン","country":"US","lat":29.68833,"lon":-95.40861,"sports":["baseball"],"wikidata":"Q5149429","era":"past","groups":[],"draw":{"sport":"mlb","park":"colt-stadium"},"demo":"?place=colt-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"robert-f-kennedy-memorial-stadium","status":"supported","drawn":"surface","kind":"park","name":"Robert F. Kennedy Memorial Stadium","nameJa":"ロバート・F・ケネディ・メモリアル・スタジアム","nameJaFrom":"package","city":"Washington","cityJa":"ワシントン","country":"US","lat":38.89,"lon":-76.97194,"sports":["baseball"],"wikidata":"Q153312","era":"past","groups":[],"draw":{"sport":"mlb","park":"robert-f-kennedy-memorial-stadium"},"demo":"?place=robert-f-kennedy-memorial-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"shea-stadium","status":"supported","drawn":"surface","kind":"park","name":"Shea Stadium","nameJa":"シェイ・スタジアム","nameJaFrom":"package","city":"New York","cityJa":"ニューヨーク","country":"US","lat":40.75556,"lon":-73.84806,"sports":["baseball"],"wikidata":"Q1056326","era":"past","groups":[],"draw":{"sport":"mlb","park":"shea-stadium"},"demo":"?place=shea-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"astrodome","status":"supported","drawn":"surface","kind":"park","name":"Astrodome","nameJa":"アストロドーム","nameJaFrom":"package","city":"Houston","cityJa":"ヒューストン","country":"US","lat":29.685,"lon":-95.40778,"sports":["baseball"],"wikidata":"Q1025406","era":"past","groups":[],"draw":{"sport":"mlb","park":"astrodome"},"demo":"?place=astrodome#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"atlanta-fulton-county-stadium","status":"supported","drawn":"surface","kind":"park","name":"Atlanta–Fulton County Stadium","nameJa":"アトランタ・フルトン・カウンティ・スタジアム","nameJaFrom":"package","city":"Atlanta","cityJa":"アトランタ","country":"US","lat":33.73944,"lon":-84.38944,"sports":["baseball"],"wikidata":"Q641243","era":"past","groups":[],"draw":{"sport":"mlb","park":"atlanta-fulton-county-stadium"},"demo":"?place=atlanta-fulton-county-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"busch-memorial-stadium","status":"supported","drawn":"surface","kind":"park","name":"Busch Memorial Stadium","nameJa":"ブッシュ・メモリアル・スタジアム","nameJaFrom":"package","city":"St. Louis","cityJa":"セントルイス","country":"US","lat":38.62389,"lon":-90.1925,"sports":["baseball"],"wikidata":"Q1017286","era":"past","groups":[],"draw":{"sport":"mlb","park":"busch-memorial-stadium"},"demo":"?place=busch-memorial-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"oakland-coliseum","status":"supported","drawn":"surface","kind":"park","name":"Oakland Coliseum","nameJa":"オークランド・アラメダ・カウンティ・コロシアム","nameJaFrom":"package","city":"Oakland","cityJa":"オークランド","country":"US","lat":37.75167,"lon":-122.20056,"sports":["baseball"],"wikidata":"Q1147732","era":"past","groups":[],"draw":{"sport":"mlb","park":"oakland-coliseum"},"demo":"?place=oakland-coliseum#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"sicks-stadium","status":"supported","drawn":"surface","kind":"park","name":"Sick's Stadium","nameJa":"シックズ・スタジアム","nameJaFrom":"package","city":"Seattle","cityJa":"シアトル","country":"US","lat":47.57944,"lon":-122.29778,"sports":["baseball"],"wikidata":"Q6127401","era":"past","groups":[],"draw":{"sport":"mlb","park":"sicks-stadium"},"demo":"?place=sicks-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"jarry-park-stadium","status":"supported","drawn":"surface","kind":"park","name":"Jarry Park Stadium","nameJa":"ジェリー・パーク","nameJaFrom":"package","city":"Montreal","cityJa":"モントリオール","country":"CA","lat":45.53278,"lon":-73.62694,"sports":["baseball"],"wikidata":"Q3495641","era":"past","groups":[],"draw":{"sport":"mlb","park":"jarry-park-stadium"},"demo":"?place=jarry-park-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"three-rivers-stadium","status":"supported","drawn":"surface","kind":"park","name":"Three Rivers Stadium","nameJa":"スリー・リバース・スタジアム","nameJaFrom":"package","city":"Pittsburgh","cityJa":"ピッツバーグ","country":"US","lat":40.44667,"lon":-80.01278,"sports":["baseball"],"wikidata":"Q1189339","era":"past","groups":[],"draw":{"sport":"mlb","park":"three-rivers-stadium"},"demo":"?place=three-rivers-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"riverfront-stadium","status":"supported","drawn":"surface","kind":"park","name":"Riverfront Stadium","nameJa":"リバーフロント・スタジアム","nameJaFrom":"package","city":"Cincinnati","cityJa":"シンシナティ","country":"US","lat":39.09667,"lon":-84.50833,"sports":["baseball"],"wikidata":"Q153824","era":"past","groups":[],"draw":{"sport":"mlb","park":"riverfront-stadium"},"demo":"?place=riverfront-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"veterans-stadium","status":"supported","drawn":"surface","kind":"park","name":"Veterans Stadium","nameJa":"ベテランズ・スタジアム","nameJaFrom":"package","city":"Philadelphia","cityJa":"フィラデルフィア","country":"US","lat":39.90667,"lon":-75.17111,"sports":["baseball"],"wikidata":"Q1545870","era":"past","groups":[],"draw":{"sport":"mlb","park":"veterans-stadium"},"demo":"?place=veterans-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"arlington-stadium","status":"supported","drawn":"surface","kind":"park","name":"Arlington Stadium","nameJa":"アーリントン・スタジアム","nameJaFrom":"package","city":"Arlington","cityJa":"アーリントン","country":"US","lat":32.75639,"lon":-97.08472,"sports":["baseball"],"wikidata":"Q2861657","era":"past","groups":[],"draw":{"sport":"mlb","park":"arlington-stadium"},"demo":"?place=arlington-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"exhibition-stadium","status":"supported","drawn":"surface","kind":"park","name":"Exhibition Stadium","nameJa":"エキシビション・スタジアム","nameJaFrom":"package","city":"Toronto","cityJa":"トロント","country":"CA","lat":43.63194,"lon":-79.41778,"sports":["baseball"],"wikidata":"Q1383747","era":"past","groups":[],"draw":{"sport":"mlb","park":"exhibition-stadium"},"demo":"?place=exhibition-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"olympic-stadium-montreal","status":"supported","drawn":"outline","kind":"stadium","name":"Olympic Stadium","nameJa":"オリンピック・スタジアム (モントリオール)","nameJaFrom":"package","city":"Montreal","cityJa":"モントリオール","country":"CA","lat":45.55781,"lon":-73.55164,"sports":["baseball"],"wikidata":"Q285467","era":"past","groups":[],"draw":{"sport":"mlb","park":"olympic-stadium-montreal","crowd":{"real":true}},"demo":"stadiums.html?stadium=olympic-stadium-montreal","revision":1,"revisedIn":"1.0.0","tags":["ballpark","indoor","stadium","venue"]},
  {"id":"metrodome","status":"supported","drawn":"surface","kind":"park","name":"Hubert H. Humphrey Metrodome","nameJa":"ヒューバート・H・ハンフリー・メトロドーム","nameJaFrom":"package","city":"Minneapolis","cityJa":"ミネアポリス","country":"US","lat":44.97389,"lon":-93.25806,"sports":["baseball"],"wikidata":"Q1072186","era":"past","groups":[],"draw":{"sport":"mlb","park":"metrodome"},"demo":"?place=metrodome#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"mile-high-stadium","status":"supported","drawn":"surface","kind":"park","name":"Mile High Stadium","nameJa":"マイル・ハイ・スタジアム","nameJaFrom":"package","city":"Denver","cityJa":"デンバー","country":"US","lat":39.74611,"lon":-105.02167,"sports":["baseball"],"wikidata":"Q1934586","era":"past","groups":[],"draw":{"sport":"mlb","park":"mile-high-stadium"},"demo":"?place=mile-high-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"globe-life-park-in-arlington","status":"supported","drawn":"surface","kind":"park","name":"Choctaw Stadium","nameJa":"チョクトー・スタジアム","nameJaFrom":"package","city":"Arlington","cityJa":"アーリントン","country":"US","lat":32.75139,"lon":-97.08278,"sports":["baseball"],"wikidata":"Q1634492","era":"past","groups":[],"draw":{"sport":"mlb","park":"globe-life-park-in-arlington"},"demo":"?place=globe-life-park-in-arlington#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"turner-field","status":"supported","drawn":"surface","kind":"park","name":"Turner Field","nameJa":"ターナー・フィールド","nameJaFrom":"package","city":"Atlanta","cityJa":"アトランタ","country":"US","lat":33.73528,"lon":-84.38944,"sports":["baseball"],"wikidata":"Q1150936","era":"past","groups":[],"draw":{"sport":"mlb","park":"turner-field"},"demo":"?place=turner-field#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"tokyo-dome","status":"supported","drawn":"outline","kind":"stadium","name":"Tokyo Dome","nameJa":"東京ドーム","nameJaFrom":"package","city":"Tokyo","cityJa":"東京","country":"JP","lat":35.70556,"lon":139.75194,"sports":["baseball"],"wikidata":"Q733748","era":"current","leagues":["npb"],"teams":[{"name":"Yomiuri Giants","nameJa":"読売ジャイアンツ","league":"npb"}],"groups":["npb"],"draw":{"sport":"mlb","park":"tokyo-dome","crowd":{"real":true}},"demo":"stadiums.html?stadium=tokyo-dome","revision":1,"revisedIn":"1.0.0","tags":["ballpark","indoor","stadium","venue"]},
  {"id":"hanshin-koshien-stadium","status":"supported","drawn":"outline","kind":"stadium","name":"Koshien Stadium","nameJa":"甲子園球場","nameJaFrom":"package","city":"Nishinomiya","cityJa":"西宮","country":"JP","lat":34.72139,"lon":135.36167,"sports":["baseball"],"wikidata":"Q959811","era":"current","leagues":["npb"],"teams":[{"name":"Hanshin Tigers","nameJa":"阪神タイガース","league":"npb"}],"groups":["npb"],"draw":{"sport":"mlb","park":"hanshin-koshien-stadium","crowd":{"real":true}},"demo":"stadiums.html?stadium=hanshin-koshien-stadium","revision":1,"revisedIn":"1.0.0","tags":["ballpark","outdoor","stadium","venue"]},
  {"id":"meiji-jingu-stadium","status":"supported","drawn":"surface","kind":"park","name":"Meiji Jingu Stadium","nameJa":"神宮球場","nameJaFrom":"package","city":"Tokyo","cityJa":"東京","country":"JP","lat":35.67457,"lon":139.71714,"sports":["baseball"],"wikidata":"Q944559","era":"current","leagues":["npb"],"teams":[{"name":"Tokyo Yakult Swallows","nameJa":"東京ヤクルトスワローズ","league":"npb"}],"groups":["npb"],"draw":{"sport":"mlb","park":"meiji-jingu-stadium"},"demo":"?place=meiji-jingu-stadium#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"yokohama-stadium","status":"supported","drawn":"surface","kind":"park","name":"Yokohama Stadium","nameJa":"横浜スタジアム","nameJaFrom":"package","city":"Yokohama","cityJa":"横浜","country":"JP","lat":35.44343,"lon":139.6401,"sports":["baseball"],"wikidata":"Q1148681","era":"current","leagues":["npb"],"teams":[{"name":"Yokohama DeNA BayStars","nameJa":"横浜DeNAベイスターズ","league":"npb"}],"groups":["npb"],"draw":{"sport":"mlb","park":"yokohama-stadium"},"demo":"?place=yokohama-stadium#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"vantelin-dome-nagoya","status":"supported","drawn":"surface","kind":"park","name":"Vantelin Dome Nagoya","nameJa":"バンテリンドーム ナゴヤ","nameJaFrom":"package","city":"Nagoya","cityJa":"名古屋","country":"JP","lat":35.18598,"lon":136.94731,"sports":["baseball"],"wikidata":"Q929524","era":"current","leagues":["npb"],"teams":[{"name":"Chunichi Dragons","nameJa":"中日ドラゴンズ","league":"npb"}],"groups":["npb"],"draw":{"sport":"mlb","park":"vantelin-dome-nagoya"},"demo":"?place=vantelin-dome-nagoya#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"mazda-stadium-hiroshima","status":"supported","drawn":"surface","kind":"park","name":"Mazda Stadium","nameJa":"マツダスタジアム","nameJaFrom":"package","city":"Hiroshima","cityJa":"広島","country":"JP","lat":34.3925,"lon":132.484,"sports":["baseball"],"wikidata":"Q1038647","era":"current","leagues":["npb"],"teams":[{"name":"Hiroshima Toyo Carp","nameJa":"広島東洋カープ","league":"npb"}],"groups":["npb"],"draw":{"sport":"mlb","park":"mazda-stadium-hiroshima"},"demo":"?place=mazda-stadium-hiroshima#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"es-con-field-hokkaido","status":"supported","drawn":"surface","kind":"park","name":"ES CON Field Hokkaido","nameJa":"エスコンフィールド北海道","nameJaFrom":"package","city":"Kitahiroshima","cityJa":"北広島","country":"JP","lat":42.99179,"lon":141.5502,"sports":["baseball"],"wikidata":"Q96395338","era":"current","leagues":["npb"],"teams":[{"name":"Hokkaido Nippon-Ham Fighters","nameJa":"北海道日本ハムファイターズ","league":"npb"}],"groups":["npb"],"draw":{"sport":"mlb","park":"es-con-field-hokkaido"},"demo":"?place=es-con-field-hokkaido#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"rakuten-mobile-park-miyagi","status":"supported","drawn":"surface","kind":"park","name":"Rakuten Mobile Saikyo Park Miyagi","nameJa":"楽天モバイル 最強パーク宮城","nameJaFrom":"package","city":"Sendai","cityJa":"仙台","country":"JP","lat":38.25621,"lon":140.9025,"sports":["baseball"],"wikidata":"Q489699","era":"current","leagues":["npb"],"teams":[{"name":"Tohoku Rakuten Golden Eagles","nameJa":"東北楽天ゴールデンイーグルス","league":"npb"}],"groups":["npb"],"draw":{"sport":"mlb","park":"rakuten-mobile-park-miyagi"},"demo":"?place=rakuten-mobile-park-miyagi#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"belluna-dome","status":"supported","drawn":"surface","kind":"park","name":"Belluna Dome","nameJa":"ベルーナドーム","nameJaFrom":"package","city":"Tokorozawa","cityJa":"所沢","country":"JP","lat":35.7685,"lon":139.4205,"sports":["baseball"],"wikidata":"Q1194822","era":"current","leagues":["npb"],"teams":[{"name":"Saitama Seibu Lions","nameJa":"埼玉西武ライオンズ","league":"npb"}],"groups":["npb"],"draw":{"sport":"mlb","park":"belluna-dome"},"demo":"?place=belluna-dome#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"zozo-marine-stadium","status":"supported","drawn":"surface","kind":"park","name":"ZOZO Marine Stadium","nameJa":"ZOZOマリンスタジアム","nameJaFrom":"package","city":"Chiba","cityJa":"千葉","country":"JP","lat":35.64524,"lon":140.03092,"sports":["baseball"],"wikidata":"Q486192","era":"current","leagues":["npb"],"teams":[{"name":"Chiba Lotte Marines","nameJa":"千葉ロッテマリーンズ","league":"npb"}],"groups":["npb"],"draw":{"sport":"mlb","park":"zozo-marine-stadium"},"demo":"?place=zozo-marine-stadium#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"kyocera-dome-osaka","status":"supported","drawn":"surface","kind":"park","name":"Kyocera Dome Osaka","nameJa":"京セラドーム大阪","nameJaFrom":"package","city":"Osaka","cityJa":"大阪","country":"JP","lat":34.6693,"lon":135.4761,"sports":["baseball"],"wikidata":"Q128836","era":"current","leagues":["npb"],"teams":[{"name":"Orix Buffaloes","nameJa":"オリックス・バファローズ","league":"npb"}],"groups":["npb"],"draw":{"sport":"mlb","park":"kyocera-dome-osaka"},"demo":"?place=kyocera-dome-osaka#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"mizuho-paypay-dome-fukuoka","status":"supported","drawn":"surface","kind":"park","name":"Mizuho PayPay Dome Fukuoka","nameJa":"みずほPayPayドーム福岡","nameJaFrom":"package","city":"Fukuoka","cityJa":"福岡","country":"JP","lat":33.59528,"lon":130.36222,"sports":["baseball"],"wikidata":"Q1365961","era":"current","leagues":["npb"],"teams":[{"name":"Fukuoka SoftBank Hawks","nameJa":"福岡ソフトバンクホークス","league":"npb"}],"groups":["npb"],"draw":{"sport":"mlb","park":"mizuho-paypay-dome-fukuoka"},"demo":"?place=mizuho-paypay-dome-fukuoka#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"sapporo-dome","status":"supported","drawn":"surface","kind":"park","name":"Sapporo Dome","nameJa":"札幌ドーム","nameJaFrom":"package","city":"Sapporo","cityJa":"札幌","country":"JP","lat":43.01517,"lon":141.40977,"sports":["baseball"],"wikidata":"Q494860","era":"current","groups":[],"draw":{"sport":"mlb","park":"sapporo-dome"},"demo":"?place=sapporo-dome#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"hotto-motto-field-kobe","status":"supported","drawn":"surface","kind":"park","name":"Hotto Motto Field Kobe","nameJa":"ほっともっとフィールド神戸","nameJaFrom":"package","city":"Kobe","cityJa":"神戸","country":"JP","lat":34.68066,"lon":135.07342,"sports":["baseball"],"wikidata":"Q849183","era":"current","leagues":["npb"],"teams":[{"name":"Orix Buffaloes","nameJa":"オリックス・バファローズ","league":"npb"}],"groups":["npb"],"draw":{"sport":"mlb","park":"hotto-motto-field-kobe"},"demo":"?place=hotto-motto-field-kobe#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"hiroshima-municipal-stadium","status":"supported","drawn":"surface","kind":"park","name":"Hiroshima Municipal Stadium (original)","nameJa":"旧広島市民球場","nameJaFrom":"package","city":"Hiroshima","cityJa":"広島","country":"JP","lat":34.39698,"lon":132.45496,"sports":["baseball"],"wikidata":"Q8012748","era":"past","groups":[],"draw":{"sport":"mlb","park":"hiroshima-municipal-stadium"},"demo":"?place=hiroshima-municipal-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"korakuen-stadium","status":"supported","drawn":"surface","kind":"park","name":"Korakuen Stadium","nameJa":"後楽園球場","nameJaFrom":"package","city":"Tokyo","cityJa":"東京","country":"JP","lat":35.70444,"lon":139.75333,"sports":["baseball"],"wikidata":"Q473519","era":"past","groups":[],"draw":{"sport":"mlb","park":"korakuen-stadium"},"demo":"?place=korakuen-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"osaka-stadium","status":"supported","drawn":"surface","kind":"park","name":"Osaka Stadium","nameJa":"大阪球場","nameJaFrom":"package","city":"Osaka","cityJa":"大阪","country":"JP","lat":34.66147,"lon":135.5018,"sports":["baseball"],"wikidata":"Q861117","era":"past","groups":[],"draw":{"sport":"mlb","park":"osaka-stadium"},"demo":"?place=osaka-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"heiwadai-stadium","status":"supported","drawn":"surface","kind":"park","name":"Heiwadai Stadium","nameJa":"平和台野球場","nameJaFrom":"package","city":"Fukuoka","cityJa":"福岡","country":"JP","lat":33.58692,"lon":130.38579,"sports":["baseball"],"wikidata":"Q5365631","era":"past","groups":[],"draw":{"sport":"mlb","park":"heiwadai-stadium"},"demo":"?place=heiwadai-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"kawasaki-stadium","status":"supported","drawn":"surface","kind":"park","name":"Kawasaki Stadium","nameJa":"川崎球場","nameJaFrom":"package","city":"Kawasaki","cityJa":"川崎","country":"JP","lat":35.52708,"lon":139.70972,"sports":["baseball"],"wikidata":"Q6379828","era":"past","groups":[],"draw":{"sport":"mlb","park":"kawasaki-stadium"},"demo":"?place=kawasaki-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"nagoya-stadium","status":"supported","drawn":"surface","kind":"park","name":"Nagoya Stadium","nameJa":"ナゴヤ球場","nameJaFrom":"package","city":"Nagoya","cityJa":"名古屋","country":"JP","lat":35.14735,"lon":136.88673,"sports":["baseball"],"wikidata":"Q5369853","era":"past","groups":[],"draw":{"sport":"mlb","park":"nagoya-stadium"},"demo":"?place=nagoya-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["ballpark","stadium","venue"]},
  {"id":"estadio-centenario","status":"supported","drawn":"surface","kind":"ground","name":"Estadio Centenario","nameJa":"エスタディオ・センテナリオ","nameJaFrom":"package","city":"Montevideo","cityJa":"モンテビデオ","country":"UY","lat":-34.89444,"lon":-56.15278,"sports":["soccer"],"wikidata":"Q498245","era":"current","groups":[],"draw":{"sport":"soccer","ground":"estadio-centenario"},"demo":"?place=estadio-centenario#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"stadio-nazionale-pnf","status":"supported","drawn":"surface","kind":"ground","name":"Stadio Nazionale PNF","nameJa":"スタディオ・ナツィオナーレPNF","nameJaFrom":"package","city":"Rome","cityJa":"ローマ","country":"IT","lat":41.92722,"lon":12.47222,"sports":["soccer"],"wikidata":"Q642958","era":"past","groups":[],"draw":{"sport":"soccer","ground":"stadio-nazionale-pnf"},"demo":"?place=stadio-nazionale-pnf#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"stade-yves-du-manoir","status":"supported","drawn":"surface","kind":"ground","name":"Stade Yves-du-Manoir","nameJa":"スタッド・デパルトモンタル・イヴ＝デュ＝マノワール","nameJaFrom":"package","city":"Colombes","cityJa":"コロンブ","country":"FR","lat":48.93145,"lon":2.24961,"sports":["soccer"],"wikidata":"Q754502","era":"current","groups":[],"draw":{"sport":"soccer","ground":"stade-yves-du-manoir"},"demo":"?place=stade-yves-du-manoir#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"maracana","status":"supported","drawn":"surface","kind":"ground","name":"Maracanã Stadium","nameJa":"マラカナン","nameJaFrom":"package","city":"Rio de Janeiro","cityJa":"リオデジャネイロ","country":"BR","lat":-22.91222,"lon":-43.23028,"sports":["soccer"],"wikidata":"Q155174","era":"current","groups":["soccer"],"draw":{"sport":"soccer","ground":"maracana"},"demo":"?place=maracana#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"wankdorf","status":"supported","drawn":"surface","kind":"ground","name":"Wankdorf Stadium","nameJa":"シュタディオン・ヴァンクドルフ","nameJaFrom":"package","city":"Bern","cityJa":"ベルン","country":"CH","lat":46.96278,"lon":7.465,"sports":["soccer"],"wikidata":"Q676004","era":"past","groups":[],"draw":{"sport":"soccer","ground":"wankdorf"},"demo":"?place=wankdorf#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"rasunda","status":"supported","drawn":"surface","kind":"ground","name":"Råsunda Stadium","nameJa":"ロースンダ・スタディオン","nameJaFrom":"package","city":"Solna","cityJa":"ソルナ","country":"SE","lat":59.36278,"lon":17.99639,"sports":["soccer"],"wikidata":"Q725623","era":"past","groups":[],"draw":{"sport":"soccer","ground":"rasunda"},"demo":"?place=rasunda#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"estadio-nacional-santiago","status":"supported","drawn":"surface","kind":"ground","name":"Julio Martínez Prádanos National Stadium","nameJa":"エスタディオ・ナシオナル・デ・チリ","nameJaFrom":"package","city":"Santiago","cityJa":"サンティアゴ","country":"CL","lat":-33.46444,"lon":-70.61056,"sports":["soccer"],"wikidata":"Q594994","era":"current","groups":[],"draw":{"sport":"soccer","ground":"estadio-nacional-santiago"},"demo":"?place=estadio-nacional-santiago#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"wembley-1923","status":"supported","drawn":"surface","kind":"ground","name":"Wembley Stadium (1923)","nameJa":"旧ウェンブリー・スタジアム","nameJaFrom":"package","city":"London","cityJa":"ロンドン","country":"GB","lat":51.55556,"lon":-0.27972,"sports":["soccer"],"wikidata":"Q43279","era":"past","groups":[],"draw":{"sport":"soccer","ground":"wembley-1923"},"demo":"?place=wembley-1923#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"wembley","status":"supported","drawn":"surface","kind":"ground","name":"Wembley Stadium","nameJa":"ウェンブリー・スタジアム","nameJaFrom":"package","city":"London","cityJa":"ロンドン","country":"GB","lat":51.55556,"lon":-0.27944,"sports":["soccer"],"wikidata":"Q128468","era":"current","groups":["soccer"],"draw":{"sport":"soccer","ground":"wembley"},"demo":"?place=wembley#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"estadio-azteca","status":"supported","drawn":"surface","kind":"ground","name":"Estadio Azteca","nameJa":"エスタディオ・アステカ","nameJaFrom":"package","city":"Mexico City","cityJa":"メキシコシティ","country":"MX","lat":19.30306,"lon":-99.15056,"sports":["soccer"],"wikidata":"Q320454","era":"current","groups":["soccer"],"draw":{"sport":"soccer","ground":"estadio-azteca"},"demo":"?place=estadio-azteca#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"olympiastadion-munich","status":"supported","drawn":"surface","kind":"ground","name":"Munich Olympic Stadium","nameJa":"ミュンヘン・オリンピアシュタディオン","nameJaFrom":"package","city":"Munich","cityJa":"ミュンヘン","country":"DE","lat":48.17306,"lon":11.54667,"sports":["soccer"],"wikidata":"Q131610","era":"current","groups":[],"draw":{"sport":"soccer","ground":"olympiastadion-munich"},"demo":"?place=olympiastadion-munich#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"monumental","status":"supported","drawn":"surface","kind":"ground","name":"Estadio Monumental","nameJa":"エスタディオ・モヌメンタル","nameJaFrom":"package","city":"Buenos Aires","cityJa":"ブエノスアイレス","country":"AR","lat":-34.54528,"lon":-58.44972,"sports":["soccer"],"wikidata":"Q276354","era":"current","groups":[],"draw":{"sport":"soccer","ground":"monumental"},"demo":"?place=monumental#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"santiago-bernabeu","status":"supported","drawn":"surface","kind":"ground","name":"Santiago Bernabéu Stadium","nameJa":"エスタディオ・サンティアゴ・ベルナベウ","nameJaFrom":"package","city":"Madrid","cityJa":"マドリード","country":"ES","lat":40.45306,"lon":-3.68835,"sports":["soccer"],"wikidata":"Q164027","era":"current","groups":["soccer"],"draw":{"sport":"soccer","ground":"santiago-bernabeu"},"demo":"?place=santiago-bernabeu#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"stadio-olimpico-rome","status":"supported","drawn":"surface","kind":"ground","name":"Stadio Olimpico","nameJa":"スタディオ・オリンピコ・ディ・ローマ","nameJaFrom":"package","city":"Rome","cityJa":"ローマ","country":"IT","lat":41.93389,"lon":12.45472,"sports":["soccer"],"wikidata":"Q159884","era":"current","groups":[],"draw":{"sport":"soccer","ground":"stadio-olimpico-rome"},"demo":"?place=stadio-olimpico-rome#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"rose-bowl","status":"supported","drawn":"surface","kind":"ground","name":"Rose Bowl","nameJa":"ローズボウル","nameJaFrom":"package","city":"Pasadena","cityJa":"パサデナ","country":"US","lat":34.1614,"lon":-118.1676,"sports":["soccer"],"wikidata":"Q582280","era":"current","groups":["college-football"],"draw":{"sport":"soccer","ground":"rose-bowl"},"demo":"?place=rose-bowl#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"stade-de-france","status":"supported","drawn":"surface","kind":"ground","name":"Stade de France","nameJa":"スタッド・ド・フランス","nameJaFrom":"package","city":"Saint-Denis","cityJa":"サン＝ドニ","country":"FR","lat":48.92444,"lon":2.36,"sports":["soccer"],"wikidata":"Q13205","era":"current","groups":[],"draw":{"sport":"soccer","ground":"stade-de-france"},"demo":"?place=stade-de-france#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"nissan-stadium-yokohama","status":"supported","drawn":"surface","kind":"ground","name":"Nissan Stadium","nameJa":"日産スタジアム","nameJaFrom":"package","city":"Yokohama","cityJa":"横浜","country":"JP","lat":35.51004,"lon":139.60625,"sports":["soccer"],"wikidata":"Q116601","era":"current","groups":[],"draw":{"sport":"soccer","ground":"nissan-stadium-yokohama"},"demo":"?place=nissan-stadium-yokohama#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"olympiastadion-berlin","status":"supported","drawn":"surface","kind":"ground","name":"Berlin Olympic Stadium","nameJa":"ベルリン・オリンピアシュタディオン","nameJaFrom":"package","city":"Berlin","cityJa":"ベルリン","country":"DE","lat":52.51472,"lon":13.23944,"sports":["soccer"],"wikidata":"Q151374","era":"current","groups":[],"draw":{"sport":"soccer","ground":"olympiastadion-berlin"},"demo":"?place=olympiastadion-berlin#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"soccer-city","status":"supported","drawn":"surface","kind":"ground","name":"FNB Stadium","nameJa":"FNBスタジアム","nameJaFrom":"package","city":"Johannesburg","cityJa":"ヨハネスブルク","country":"ZA","lat":-26.23481,"lon":27.98238,"sports":["soccer"],"wikidata":"Q163521","era":"current","groups":[],"draw":{"sport":"soccer","ground":"soccer-city"},"demo":"?place=soccer-city#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"luzhniki","status":"supported","drawn":"surface","kind":"ground","name":"Luzhniki Stadium","nameJa":"ルジニキ・スタジアム","nameJaFrom":"package","city":"Moscow","cityJa":"モスクワ","country":"RU","lat":55.71583,"lon":37.55361,"sports":["soccer"],"wikidata":"Q202163","era":"current","groups":[],"draw":{"sport":"soccer","ground":"luzhniki"},"demo":"?place=luzhniki#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"lusail","status":"supported","drawn":"surface","kind":"ground","name":"Lusail Stadium","nameJa":"ルサイル・アイコニック・スタジアム","nameJaFrom":"package","city":"Lusail","cityJa":"ルサイル","country":"QA","lat":25.42086,"lon":51.49039,"sports":["soccer"],"wikidata":"Q1186333","era":"current","groups":[],"draw":{"sport":"soccer","ground":"lusail"},"demo":"?place=lusail#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"metlife-stadium","status":"supported","drawn":"outline","kind":"stadium","name":"MetLife Stadium","nameJa":"メットライフ・スタジアム","nameJaFrom":"package","city":"East Rutherford","cityJa":"イーストラザフォード","country":"US","lat":40.81361,"lon":-74.07444,"sports":["soccer","american-football"],"wikidata":"Q10862290","era":"current","leagues":["nfl"],"teams":[{"name":"New York Giants","nameJa":"ニューヨーク・ジャイアンツ","league":"nfl"},{"name":"New York Jets","nameJa":"ニューヨーク・ジェッツ","league":"nfl"}],"groups":["nfl"],"draw":{"sport":"nfl","stadium":"metlife-stadium","crowd":{"real":true}},"demo":"stadiums.html?stadium=metlife-stadium","revision":1,"revisedIn":"1.0.0","tags":["multipurpose","outdoor","pitch","stadium","venue"]},
  {"id":"att-stadium","status":"supported","drawn":"surface","kind":"ground","name":"AT&T Stadium","nameJa":"AT&Tスタジアム","nameJaFrom":"package","city":"Arlington","cityJa":"アーリントン","country":"US","lat":32.74769,"lon":-97.09288,"sports":["soccer","american-football"],"wikidata":"Q838284","era":"current","leagues":["nfl"],"teams":[{"name":"Dallas Cowboys","nameJa":"ダラス・カウボーイズ","league":"nfl"}],"groups":["nfl"],"draw":{"sport":"soccer","ground":"att-stadium"},"demo":"?place=att-stadium#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["multipurpose","pitch","stadium","venue"]},
  {"id":"arrowhead-stadium","status":"supported","drawn":"surface","kind":"ground","name":"Arrowhead Stadium","nameJa":"アローヘッド・スタジアム","nameJaFrom":"package","city":"Kansas City","cityJa":"カンザスシティ","country":"US","lat":39.04889,"lon":-94.48389,"sports":["soccer","american-football"],"wikidata":"Q544553","era":"current","leagues":["nfl"],"teams":[{"name":"Kansas City Chiefs","nameJa":"カンザスシティ・チーフス","league":"nfl"}],"groups":["nfl"],"draw":{"sport":"soccer","ground":"arrowhead-stadium"},"demo":"?place=arrowhead-stadium#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["multipurpose","pitch","stadium","venue"]},
  {"id":"nrg-stadium","status":"supported","drawn":"surface","kind":"ground","name":"Reliant Stadium","nameJa":"リライアント・スタジアム","nameJaFrom":"package","city":"Houston","country":"US","lat":29.68472,"lon":-95.41083,"sports":["soccer","american-football"],"wikidata":"Q1058864","era":"current","leagues":["nfl"],"teams":[{"name":"Houston Texans","nameJa":"ヒューストン・テキサンズ","league":"nfl"}],"groups":["nfl"],"draw":{"sport":"soccer","ground":"nrg-stadium"},"demo":"?place=nrg-stadium#atlas","want":"outline","cityJa":"ヒューストン","revision":1,"revisedIn":"1.0.0","tags":["multipurpose","pitch","stadium","venue"]},
  {"id":"mercedes-benz-stadium","status":"supported","drawn":"surface","kind":"ground","name":"Mercedes-Benz Stadium","nameJa":"メルセデス・ベンツ・スタジアム","nameJaFrom":"package","city":"Atlanta","cityJa":"アトランタ","country":"US","lat":33.75528,"lon":-84.40083,"sports":["soccer","american-football"],"wikidata":"Q7007552","era":"current","leagues":["nfl"],"teams":[{"name":"Atlanta Falcons","nameJa":"アトランタ・ファルコンズ","league":"nfl"}],"groups":["nfl"],"draw":{"sport":"soccer","ground":"mercedes-benz-stadium"},"demo":"?place=mercedes-benz-stadium#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["multipurpose","pitch","stadium","venue"]},
  {"id":"hard-rock-stadium","status":"supported","drawn":"surface","kind":"ground","name":"Hard Rock Stadium","nameJa":"ハードロック・スタジアム","nameJaFrom":"package","city":"Miami Gardens","cityJa":"マイアミ・ガーデンズ","country":"US","lat":25.95806,"lon":-80.23889,"sports":["soccer","american-football"],"wikidata":"Q864339","era":"current","leagues":["nfl"],"teams":[{"name":"Miami Dolphins","nameJa":"マイアミ・ドルフィンズ","league":"nfl"}],"groups":["nfl"],"draw":{"sport":"soccer","ground":"hard-rock-stadium"},"demo":"?place=hard-rock-stadium#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["multipurpose","pitch","stadium","venue"]},
  {"id":"sofi-stadium","status":"supported","drawn":"surface","kind":"ground","name":"SoFi Stadium","nameJa":"SoFiスタジアム","nameJaFrom":"package","city":"Inglewood","cityJa":"イングルウッド","country":"US","lat":33.9504,"lon":-118.338,"sports":["soccer","american-football"],"wikidata":"Q19520501","era":"current","leagues":["nfl"],"teams":[{"name":"Los Angeles Chargers","nameJa":"ロサンゼルス・チャージャーズ","league":"nfl"},{"name":"Los Angeles Rams","nameJa":"ロサンゼルス・ラムズ","league":"nfl"}],"groups":["nfl"],"draw":{"sport":"soccer","ground":"sofi-stadium"},"demo":"?place=sofi-stadium#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["multipurpose","pitch","stadium","venue"]},
  {"id":"levis-stadium","status":"supported","drawn":"surface","kind":"ground","name":"Levi's Stadium","nameJa":"リーバイス・スタジアム","nameJaFrom":"package","city":"Santa Clara","cityJa":"サンタクララ","country":"US","lat":37.4034,"lon":-121.97,"sports":["soccer","american-football"],"wikidata":"Q7419343","era":"current","leagues":["nfl"],"teams":[{"name":"San Francisco 49ers","nameJa":"サンフランシスコ・フォーティナイナーズ","league":"nfl"}],"groups":["nfl"],"draw":{"sport":"soccer","ground":"levis-stadium"},"demo":"?place=levis-stadium#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["multipurpose","pitch","stadium","venue"]},
  {"id":"lumen-field","status":"supported","drawn":"outline","kind":"stadium","name":"Lumen Field","nameJa":"ルーメン・フィールド","nameJaFrom":"package","city":"Seattle","cityJa":"シアトル","country":"US","lat":47.59528,"lon":-122.33167,"sports":["soccer","american-football"],"wikidata":"Q612736","era":"current","leagues":["nfl"],"teams":[{"name":"Seattle Seahawks","nameJa":"シアトル・シーホークス","league":"nfl"}],"groups":["nfl"],"draw":{"sport":"nfl","stadium":"lumen-field","crowd":{"real":true}},"demo":"stadiums.html?stadium=lumen-field","revision":1,"revisedIn":"1.0.0","tags":["multipurpose","outdoor","pitch","stadium","venue"]},
  {"id":"gillette-stadium","status":"supported","drawn":"surface","kind":"ground","name":"Gillette Stadium","nameJa":"ジレット・スタジアム","nameJaFrom":"package","city":"Foxborough","cityJa":"フォックスボロ","country":"US","lat":42.09094,"lon":-71.26434,"sports":["soccer","american-football"],"wikidata":"Q373355","era":"current","leagues":["nfl"],"teams":[{"name":"New England Patriots","nameJa":"ニューイングランド・ペイトリオッツ","league":"nfl"}],"groups":["nfl"],"draw":{"sport":"soccer","ground":"gillette-stadium"},"demo":"?place=gillette-stadium#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["multipurpose","pitch","stadium","venue"]},
  {"id":"lincoln-financial-field","status":"supported","drawn":"surface","kind":"ground","name":"Lincoln Financial Field","nameJa":"リンカーン・フィナンシャル・フィールド","nameJaFrom":"package","city":"Philadelphia","cityJa":"フィラデルフィア","country":"US","lat":39.90089,"lon":-75.16776,"sports":["soccer","american-football"],"wikidata":"Q1052370","era":"current","leagues":["nfl"],"teams":[{"name":"Philadelphia Eagles","nameJa":"フィラデルフィア・イーグルス","league":"nfl"}],"groups":["nfl"],"draw":{"sport":"soccer","ground":"lincoln-financial-field"},"demo":"?place=lincoln-financial-field#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["multipurpose","pitch","stadium","venue"]},
  {"id":"bmo-field","status":"supported","drawn":"surface","kind":"ground","name":"BMO Field","nameJa":"BMOフィールド","nameJaFrom":"package","city":"Toronto","cityJa":"トロント","country":"CA","lat":43.63278,"lon":-79.41861,"sports":["soccer","canadian-football"],"wikidata":"Q796351","era":"current","leagues":["cfl"],"teams":[{"name":"Toronto Argonauts","nameJa":"トロント・アルゴノーツ","league":"cfl"}],"groups":["cfl"],"draw":{"sport":"soccer","ground":"bmo-field"},"demo":"?place=bmo-field#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["multipurpose","pitch","stadium","venue"]},
  {"id":"bc-place","status":"supported","drawn":"outline","kind":"stadium","name":"BC Place","nameJa":"BCプレイス","nameJaFrom":"package","city":"Vancouver","cityJa":"バンクーバー","country":"CA","lat":49.27667,"lon":-123.11194,"sports":["soccer","canadian-football"],"wikidata":"Q612227","era":"current","leagues":["cfl"],"teams":[{"name":"BC Lions","nameJa":"BCライオンズ","league":"cfl"}],"groups":["cfl"],"draw":{"sport":"cfl","stadium":"bc-place","crowd":{"real":true}},"demo":"stadiums.html?stadium=bc-place","revision":1,"revisedIn":"1.0.0","tags":["multipurpose","pitch","stadium","venue"]},
  {"id":"estadio-bbva","status":"supported","drawn":"surface","kind":"ground","name":"Estadio BBVA","nameJa":"エスタディオBBVA","nameJaFrom":"package","city":"Guadalupe","cityJa":"グアダルーペ","country":"MX","lat":25.67017,"lon":-100.2437,"sports":["soccer"],"wikidata":"Q3058827","era":"current","groups":[],"draw":{"sport":"soccer","ground":"estadio-bbva"},"demo":"?place=estadio-bbva#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"estadio-akron","status":"supported","drawn":"surface","kind":"ground","name":"Estadio Akron","nameJa":"エスタディオ・アクロン","nameJaFrom":"package","city":"Zapopan","cityJa":"サポパン","country":"MX","lat":20.68167,"lon":-103.46278,"sports":["soccer"],"wikidata":"Q666183","era":"current","groups":[],"draw":{"sport":"soccer","ground":"estadio-akron"},"demo":"?place=estadio-akron#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"tianhe-stadium","status":"supported","drawn":"surface","kind":"ground","name":"Tianhe Stadium","nameJa":"天河体育中心体育場","nameJaFrom":"package","city":"Guangzhou","cityJa":"広州","country":"CN","lat":23.14052,"lon":113.31934,"sports":["soccer"],"wikidata":"Q929126","era":"current","groups":[],"draw":{"sport":"soccer","ground":"tianhe-stadium"},"demo":"?place=tianhe-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"dignity-health-sports-park","status":"supported","drawn":"surface","kind":"ground","name":"Dignity Health Sports Park","nameJa":"ディグニティ・ヘルス・スポーツ・パーク","nameJaFrom":"package","city":"Carson","cityJa":"カーソン","country":"US","lat":33.86444,"lon":-118.26111,"sports":["soccer"],"wikidata":"Q200684","era":"current","groups":[],"draw":{"sport":"soccer","ground":"dignity-health-sports-park"},"demo":"?place=dignity-health-sports-park#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"hongkou-football-stadium","status":"supported","drawn":"surface","kind":"ground","name":"Hongkou Football Stadium","nameJa":"上海虹口足球場","nameJaFrom":"package","city":"Shanghai","cityJa":"上海","country":"CN","lat":31.2733,"lon":121.4762,"sports":["soccer"],"wikidata":"Q201773","era":"current","groups":[],"draw":{"sport":"soccer","ground":"hongkou-football-stadium"},"demo":"?place=hongkou-football-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"waldstadion-frankfurt","status":"supported","drawn":"surface","kind":"ground","name":"Deutsche Bank Park","nameJa":"ドイチェ・バンク・パルク","nameJaFrom":"package","city":"Frankfurt","cityJa":"フランクフルト","country":"DE","lat":50.06861,"lon":8.64528,"sports":["soccer"],"wikidata":"Q157273","era":"current","groups":[],"draw":{"sport":"soccer","ground":"waldstadion-frankfurt"},"demo":"?place=waldstadion-frankfurt#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"groupama-stadium","status":"supported","drawn":"surface","kind":"ground","name":"Groupama Stadium","nameJa":"グルパマ・スタジアム","nameJaFrom":"package","city":"Décines-Charpieu","cityJa":"デシーヌ＝シャルピュー","country":"FR","lat":45.76522,"lon":4.98213,"sports":["soccer"],"wikidata":"Q8507","era":"current","groups":[],"draw":{"sport":"soccer","ground":"groupama-stadium"},"demo":"?place=groupama-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"stadium-australia","status":"supported","drawn":"surface","kind":"ground","name":"Stadium Australia","nameJa":"スタジアム・オーストラリア","nameJaFrom":"package","city":"Sydney","cityJa":"シドニー","country":"AU","lat":-33.84722,"lon":151.06333,"sports":["soccer"],"wikidata":"Q295886","era":"current","groups":[],"draw":{"sport":"soccer","ground":"stadium-australia"},"demo":"?place=stadium-australia#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"camp-nou","status":"supported","drawn":"surface","kind":"ground","name":"Camp Nou","nameJa":"カンプ・ノウ","nameJaFrom":"package","city":"Barcelona","cityJa":"バルセロナ","country":"ES","lat":41.38083,"lon":2.12278,"sports":["soccer"],"wikidata":"Q159848","era":"current","groups":["soccer"],"draw":{"sport":"soccer","ground":"camp-nou"},"demo":"?place=camp-nou#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"san-siro","status":"supported","drawn":"surface","kind":"ground","name":"San Siro","nameJa":"サン・シーロ","nameJaFrom":"package","city":"Milan","cityJa":"ミラノ","country":"IT","lat":45.47806,"lon":9.12389,"sports":["soccer"],"wikidata":"Q133566","era":"current","groups":["soccer"],"draw":{"sport":"soccer","ground":"san-siro"},"demo":"?place=san-siro#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"old-trafford","status":"supported","drawn":"surface","kind":"ground","name":"Old Trafford","nameJa":"オールド・トラッフォード","nameJaFrom":"package","city":"Manchester","cityJa":"マンチェスター","country":"GB","lat":53.46306,"lon":-2.29139,"sports":["soccer"],"wikidata":"Q83457","era":"current","groups":["soccer"],"draw":{"sport":"soccer","ground":"old-trafford"},"demo":"?place=old-trafford#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"anfield","status":"supported","drawn":"surface","kind":"ground","name":"Anfield","nameJa":"アンフィールド","nameJaFrom":"package","city":"Liverpool","cityJa":"リバプール","country":"GB","lat":53.43083,"lon":-2.96083,"sports":["soccer"],"wikidata":"Q45671","era":"current","groups":["soccer"],"draw":{"sport":"soccer","ground":"anfield"},"demo":"?place=anfield#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"signal-iduna-park","status":"supported","drawn":"surface","kind":"ground","name":"Signal Iduna Park","nameJa":"ジグナル・イドゥナ・パルク","nameJaFrom":"package","city":"Dortmund","cityJa":"ドルトムント","country":"DE","lat":51.4925,"lon":7.45167,"sports":["soccer"],"wikidata":"Q150928","era":"current","groups":["soccer"],"draw":{"sport":"soccer","ground":"signal-iduna-park"},"demo":"?place=signal-iduna-park#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"allianz-arena","status":"supported","drawn":"surface","kind":"ground","name":"Allianz Arena","nameJa":"アリアンツ・アレーナ","nameJaFrom":"package","city":"Munich","cityJa":"ミュンヘン","country":"DE","lat":48.21878,"lon":11.62475,"sports":["soccer"],"wikidata":"Q127429","era":"current","groups":[],"draw":{"sport":"soccer","ground":"allianz-arena"},"demo":"?place=allianz-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"la-bombonera","status":"supported","drawn":"surface","kind":"ground","name":"La Bombonera","nameJa":"ラ・ボンボネーラ","nameJaFrom":"package","city":"Buenos Aires","cityJa":"ブエノスアイレス","country":"AR","lat":-34.63565,"lon":-58.36465,"sports":["soccer"],"wikidata":"Q499855","era":"current","groups":["soccer"],"draw":{"sport":"soccer","ground":"la-bombonera"},"demo":"?place=la-bombonera#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"hampden-park","status":"supported","drawn":"surface","kind":"ground","name":"Hampden Park","nameJa":"ハムデン・パーク","nameJaFrom":"package","city":"Glasgow","cityJa":"グラスゴー","country":"GB","lat":55.82586,"lon":-4.252,"sports":["soccer"],"wikidata":"Q193651","era":"current","groups":[],"draw":{"sport":"soccer","ground":"hampden-park"},"demo":"?place=hampden-park#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"celtic-park","status":"supported","drawn":"surface","kind":"ground","name":"Celtic Park","nameJa":"セルティック・パーク","nameJaFrom":"package","city":"Glasgow","cityJa":"グラスゴー","country":"GB","lat":55.84971,"lon":-4.20559,"sports":["soccer"],"wikidata":"Q216037","era":"current","groups":[],"draw":{"sport":"soccer","ground":"celtic-park"},"demo":"?place=celtic-park#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"estadio-da-luz","status":"supported","drawn":"surface","kind":"ground","name":"Estádio da Luz","nameJa":"エスタディオ・ダ・ルス","nameJaFrom":"package","city":"Lisbon","cityJa":"リスボン","country":"PT","lat":38.75278,"lon":-9.18472,"sports":["soccer"],"wikidata":"Q7875112","era":"current","groups":[],"draw":{"sport":"soccer","ground":"estadio-da-luz"},"demo":"?place=estadio-da-luz#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"parc-des-princes","status":"supported","drawn":"surface","kind":"ground","name":"Parc des Princes","nameJa":"パルク・デ・プランス","nameJaFrom":"package","city":"Paris","cityJa":"パリ","country":"FR","lat":48.84145,"lon":2.25305,"sports":["soccer"],"wikidata":"Q193431","era":"current","groups":[],"draw":{"sport":"soccer","ground":"parc-des-princes"},"demo":"?place=parc-des-princes#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"saitama-stadium-2002","status":"supported","drawn":"surface","kind":"ground","name":"Saitama Stadium 2002","nameJa":"埼玉スタジアム2002","nameJaFrom":"package","city":"Saitama","cityJa":"さいたま","country":"JP","lat":35.90314,"lon":139.71749,"sports":["soccer"],"wikidata":"Q482446","era":"current","groups":[],"draw":{"sport":"soccer","ground":"saitama-stadium-2002"},"demo":"?place=saitama-stadium-2002#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"seoul-world-cup-stadium","status":"supported","drawn":"surface","kind":"ground","name":"Seoul World Cup Stadium","nameJa":"ソウルワールドカップ競技場","nameJaFrom":"package","city":"Seoul","cityJa":"ソウル","country":"KR","lat":37.56823,"lon":126.89724,"sports":["soccer"],"wikidata":"Q175477","era":"current","groups":[],"draw":{"sport":"soccer","ground":"seoul-world-cup-stadium"},"demo":"?place=seoul-world-cup-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"emirates-stadium","status":"supported","drawn":"surface","kind":"ground","name":"Emirates Stadium","nameJa":"エミレーツ・スタジアム","nameJaFrom":"package","city":"London","cityJa":"ロンドン","country":"GB","lat":51.555,"lon":-0.10833,"sports":["soccer"],"wikidata":"Q163995","era":"current","groups":[],"draw":{"sport":"soccer","ground":"emirates-stadium"},"demo":"?place=emirates-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"etihad-stadium","status":"supported","drawn":"surface","kind":"ground","name":"Etihad Stadium","nameJa":"エティハド・スタジアム","nameJaFrom":"package","city":"Manchester","cityJa":"マンチェスター","country":"GB","lat":53.48306,"lon":-2.20028,"sports":["soccer"],"wikidata":"Q48159","era":"current","groups":[],"draw":{"sport":"soccer","ground":"etihad-stadium"},"demo":"?place=etihad-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"stamford-bridge","status":"supported","drawn":"surface","kind":"ground","name":"Stamford Bridge","nameJa":"スタンフォード・ブリッジ","nameJaFrom":"package","city":"London","cityJa":"カウンティ・オブ・ロンドン","country":"GB","lat":51.48167,"lon":-0.19111,"sports":["soccer"],"wikidata":"Q171458","era":"current","groups":[],"draw":{"sport":"soccer","ground":"stamford-bridge"},"demo":"?place=stamford-bridge#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"tottenham-hotspur-stadium","status":"supported","drawn":"surface","kind":"ground","name":"Tottenham Hotspur Stadium","nameJa":"トッテナム・ホットスパー・スタジアム","nameJaFrom":"package","city":"London","cityJa":"ロンドン","country":"GB","lat":51.60444,"lon":-0.06639,"sports":["soccer"],"wikidata":"Q55074091","era":"current","groups":[],"draw":{"sport":"soccer","ground":"tottenham-hotspur-stadium"},"demo":"?place=tottenham-hotspur-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"ibrox","status":"supported","drawn":"surface","kind":"ground","name":"Ibrox Stadium","nameJa":"アイブロックス・スタジアム","nameJaFrom":"package","city":"Glasgow","cityJa":"グラスゴー","country":"GB","lat":55.85306,"lon":-4.30917,"sports":["soccer"],"wikidata":"Q208709","era":"current","groups":[],"draw":{"sport":"soccer","ground":"ibrox"},"demo":"?place=ibrox#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"johan-cruyff-arena","status":"supported","drawn":"surface","kind":"ground","name":"Johan Cruyff Arena","nameJa":"ヨハン・クライフ・アレナ","nameJaFrom":"package","city":"Amsterdam","cityJa":"アムステルダム","country":"NL","lat":52.31417,"lon":4.94194,"sports":["soccer"],"wikidata":"Q207109","era":"current","groups":[],"draw":{"sport":"soccer","ground":"johan-cruyff-arena"},"demo":"?place=johan-cruyff-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"allianz-stadium-turin","status":"supported","drawn":"surface","kind":"ground","name":"Allianz Stadium","nameJa":"ユヴェントス・スタジアム","nameJaFrom":"package","city":"Turin","cityJa":"トリノ","country":"IT","lat":45.10959,"lon":7.64125,"sports":["soccer"],"wikidata":"Q62149","era":"current","groups":[],"draw":{"sport":"soccer","ground":"allianz-stadium-turin"},"demo":"?place=allianz-stadium-turin#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"japan-national-stadium","status":"supported","drawn":"surface","kind":"ground","name":"Japan National Stadium","nameJa":"国立競技場","nameJaFrom":"package","city":"Tokyo","cityJa":"東京","country":"JP","lat":35.6778,"lon":139.7145,"sports":["soccer"],"wikidata":"Q14862239","era":"current","groups":[],"draw":{"sport":"soccer","ground":"japan-national-stadium"},"demo":"?place=japan-national-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"kashima-soccer-stadium","status":"supported","drawn":"surface","kind":"ground","name":"Kashima Soccer Stadium","nameJa":"カシマサッカースタジアム","nameJaFrom":"package","city":"Kashima","cityJa":"鹿嶋","country":"JP","lat":35.99174,"lon":140.64053,"sports":["soccer"],"wikidata":"Q494769","era":"current","groups":[],"draw":{"sport":"soccer","ground":"kashima-soccer-stadium"},"demo":"?place=kashima-soccer-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["pitch","stadium","venue"]},
  {"id":"kodokan","status":"supported","drawn":"surface","kind":"hall","name":"Kodokan","nameJa":"講道館","nameJaFrom":"package","city":"Tokyo","cityJa":"東京","country":"JP","lat":35.708,"lon":139.75344,"sports":["budo"],"wikidata":"Q1165384","era":"current","groups":["budo-halls"],"draw":{"sport":"dojo","dojo":{"mats":{"width":26.4,"length":26.4},"surround":4,"areas":{"across":2,"down":2},"dais":true,"banner":true,"balcony":{"rows":3,"sections":[5,8,8,8,5]},"kamiza":"north","eras":[{"name":"earlier","nameJa":"以前","from":null,"to":null,"look":"green-orange","outline":true},{"name":"current","nameJa":"現在","from":null,"to":null,"look":"yellow-green"}]}},"demo":"?place=kodokan#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["hall","indoor","venue"]},
  {"id":"nippon-budokan","status":"supported","drawn":"surface","kind":"hall","name":"Nippon Budokan","nameJa":"日本武道館","nameJaFrom":"package","city":"Tokyo","cityJa":"東京","country":"JP","lat":35.693333,"lon":139.75,"sports":["budo"],"wikidata":"Q386246","era":"current","groups":["budo-halls"],"draw":{"sport":"judo","league":"ijf","budo":{"hall":"budokan","areas":2,"platform":true,"officials":true}},"demo":"?place=nippon-budokan#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["hall","indoor","venue"]},
  {"id":"ryogoku-kokugikan","status":"supported","drawn":"surface","kind":"hall","name":"Ryōgoku Kokugikan","nameJa":"両国国技館","nameJaFrom":"package","city":"Tokyo","cityJa":"東京","country":"JP","lat":35.696944,"lon":139.793333,"sports":["budo"],"wikidata":"Q176821","era":"current","groups":["budo-halls"],"draw":{"sport":"sumo","budo":{"tassels":true}},"demo":"?place=ryogoku-kokugikan#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["hall","indoor","venue"]},
  {"id":"kyu-butokuden","status":"supported","drawn":"surface","kind":"hall","name":"Kyū Butokuden","nameJa":"旧武徳殿","nameJaFrom":"package","city":"Kyoto","cityJa":"京都","country":"JP","lat":35.016389,"lon":135.780833,"sports":["budo"],"wikidata":"Q1017987","era":"current","groups":[],"draw":{"sport":"dojo","dojo":{"jo":100,"look":"green-beige","kamiza":"north","shinzen":true,"balcony":true}},"demo":"?place=kyu-butokuden#atlas","revision":1,"revisedIn":"1.0.0","tags":["hall","indoor","venue"]},
  {"id":"budokwai","status":"supported","drawn":"surface","kind":"hall","name":"The Budokwai","nameJa":"ブドクワイ","nameJaFrom":"package","city":"London","cityJa":"ロンドン","country":"GB","lat":51.4867,"lon":-0.180556,"sports":["budo"],"wikidata":"Q3646473","era":"current","groups":[],"draw":{"sport":"dojo","dojo":{"jo":50,"look":"green-beige"}},"demo":"?place=budokwai#atlas","revision":1,"revisedIn":"1.0.0","tags":["hall","indoor","venue"]},
  {"id":"amerant-bank-arena","status":"supported","drawn":"outline","kind":"venue","name":"Amerant Bank Arena","nameJa":"アメラント・バンク・アリーナ","nameJaFrom":"package","city":"Sunrise","cityJa":"サンライズ","country":"US","lat":26.15833,"lon":-80.32556,"sports":["hockey"],"wikidata":"Q795526","era":"current","leagues":["nhl"],"teams":[{"name":"Florida Panthers","nameJa":"フロリダ・パンサーズ","league":"nhl"}],"groups":["nhl"],"draw":{"sport":"nhl","arena":"amerant-bank-arena","crowd":{"real":true}},"demo":"venues.html?venue=amerant-bank-arena","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"american-airlines-center","status":"supported","drawn":"outline","kind":"venue","name":"American Airlines Center","nameJa":"アメリカン・エアラインズ・センター","nameJaFrom":"package","city":"Dallas","cityJa":"ダラス","country":"US","lat":32.79056,"lon":-96.81028,"sports":["hockey","basketball"],"wikidata":"Q463345","era":"current","leagues":["nba","nhl"],"teams":[{"name":"Dallas Mavericks","nameJa":"ダラス・マーベリックス","league":"nba"},{"name":"Dallas Stars","nameJa":"ダラス・スターズ","league":"nhl"}],"groups":["nba","nhl"],"draw":{"sport":"nhl","arena":"american-airlines-center","crowd":{"real":true}},"demo":"venues.html?venue=american-airlines-center","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"ball-arena","status":"supported","drawn":"outline","kind":"venue","name":"Ball Arena","nameJa":"ボール・アリーナ","nameJaFrom":"package","city":"Denver","cityJa":"デンバー","country":"US","lat":39.74861,"lon":-105.0075,"sports":["hockey","basketball"],"wikidata":"Q795470","era":"current","leagues":["nhl","nba"],"teams":[{"name":"Colorado Avalanche","nameJa":"コロラド・アバランチ","league":"nhl"},{"name":"Denver Nuggets","nameJa":"デンバー・ナゲッツ","league":"nba"}],"groups":["nba","nhl"],"draw":{"sport":"nhl","arena":"ball-arena","crowd":{"real":true}},"demo":"venues.html?venue=ball-arena","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"bell-centre","status":"supported","drawn":"outline","kind":"venue","name":"Bell Centre","nameJa":"ベル・センター","nameJaFrom":"package","city":"Montreal","cityJa":"モントリオール","country":"CA","lat":45.49611,"lon":-73.56944,"sports":["hockey"],"wikidata":"Q522282","era":"current","leagues":["nhl"],"teams":[{"name":"Montreal Canadiens","nameJa":"モントリオール・カナディアンズ","league":"nhl"}],"groups":["nhl"],"draw":{"sport":"nhl","arena":"bell-centre","crowd":{"real":true}},"demo":"venues.html?venue=bell-centre","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"benchmark-international-arena","status":"supported","drawn":"outline","kind":"venue","name":"Benchmark International Arena","nameJa":"ベンチマーク・インターナショナル・アリーナ","nameJaFrom":"package","city":"Tampa","cityJa":"タンパ","country":"US","lat":27.94278,"lon":-82.45194,"sports":["hockey","basketball"],"wikidata":"Q940199","era":"current","leagues":["nhl"],"teams":[{"name":"Tampa Bay Lightning","nameJa":"タンパベイ・ライトニング","league":"nhl"}],"groups":["nhl"],"draw":{"sport":"nhl","arena":"benchmark-international-arena","crowd":{"real":true}},"demo":"venues.html?venue=benchmark-international-arena","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"bridgestone-arena","status":"supported","drawn":"outline","kind":"venue","name":"Bridgestone Arena","nameJa":"ブリヂストン・アリーナ","nameJaFrom":"package","city":"Nashville","cityJa":"ナッシュビル","country":"US","lat":36.15917,"lon":-86.77861,"sports":["hockey"],"wikidata":"Q302869","era":"current","leagues":["nhl"],"teams":[{"name":"Nashville Predators","nameJa":"ナッシュビル・プレデターズ","league":"nhl"}],"groups":["nhl"],"draw":{"sport":"nhl","arena":"bridgestone-arena","crowd":{"real":true}},"demo":"venues.html?venue=bridgestone-arena","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"canada-life-centre","status":"supported","drawn":"outline","kind":"venue","name":"Canada Life Centre","nameJa":"カナダライフ・センター","nameJaFrom":"package","city":"Winnipeg","cityJa":"ウィニペグ","country":"CA","lat":49.89278,"lon":-97.14361,"sports":["hockey"],"wikidata":"Q656928","era":"current","leagues":["nhl"],"teams":[{"name":"Winnipeg Jets","nameJa":"ウィニペグ・ジェッツ","league":"nhl"}],"groups":["nhl"],"draw":{"sport":"nhl","arena":"canada-life-centre","crowd":{"real":true}},"demo":"venues.html?venue=canada-life-centre","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"canadian-tire-centre","status":"supported","drawn":"outline","kind":"venue","name":"Canadian Tire Centre","nameJa":"カナディアン・タイヤ・センター","nameJaFrom":"package","city":"Ottawa","cityJa":"オタワ","country":"CA","lat":45.29694,"lon":-75.92722,"sports":["hockey"],"wikidata":"Q1327290","era":"current","leagues":["nhl"],"teams":[{"name":"Ottawa Senators","nameJa":"オタワ・セネターズ","league":"nhl"}],"groups":["nhl"],"draw":{"sport":"nhl","arena":"canadian-tire-centre","crowd":{"real":true}},"demo":"venues.html?venue=canadian-tire-centre","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"capital-one-arena","status":"supported","drawn":"outline","kind":"venue","name":"Capital One Arena","nameJa":"キャピタル・ワン・アリーナ","nameJaFrom":"package","city":"Washington","cityJa":"ワシントン","country":"US","lat":38.89806,"lon":-77.02083,"sports":["hockey","basketball"],"wikidata":"Q223240","era":"current","leagues":["nhl","nba"],"teams":[{"name":"Washington Capitals","nameJa":"ワシントン・キャピタルズ","league":"nhl"},{"name":"Washington Wizards","nameJa":"ワシントン・ウィザーズ","league":"nba"}],"groups":["nba","nhl"],"draw":{"sport":"nhl","arena":"capital-one-arena","crowd":{"real":true}},"demo":"venues.html?venue=capital-one-arena","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"climate-pledge-arena","status":"supported","drawn":"outline","kind":"venue","name":"Climate Pledge Arena","nameJa":"クライメット・プレッジ・アリーナ","nameJaFrom":"package","city":"Seattle","cityJa":"シアトル","country":"US","lat":47.62222,"lon":-122.35417,"sports":["hockey","basketball"],"wikidata":"Q977529","era":"current","leagues":["nhl"],"teams":[{"name":"Seattle Kraken","nameJa":"シアトル・クラーケン","league":"nhl"}],"groups":["nhl"],"draw":{"sport":"nhl","arena":"climate-pledge-arena","crowd":{"real":true}},"demo":"venues.html?venue=climate-pledge-arena","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"crypto-com-arena","status":"supported","drawn":"outline","kind":"venue","name":"Crypto.com Arena","nameJa":"クリプト・ドットコム・アリーナ","nameJaFrom":"package","city":"Los Angeles","cityJa":"ロサンゼルス","country":"US","lat":34.04306,"lon":-118.26722,"sports":["hockey","basketball"],"wikidata":"Q186080","era":"current","leagues":["nhl","nba"],"teams":[{"name":"Los Angeles Kings","nameJa":"ロサンゼルス・キングス","league":"nhl"},{"name":"Los Angeles Lakers","nameJa":"ロサンゼルス・レイカーズ","league":"nba"}],"groups":["nba","nhl"],"draw":{"sport":"nhl","arena":"crypto-com-arena","crowd":{"real":true}},"demo":"venues.html?venue=crypto-com-arena","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"delta-center","status":"supported","drawn":"outline","kind":"venue","name":"Delta Center","nameJa":"デルタ・センター","nameJaFrom":"package","city":"Salt Lake City","cityJa":"ソルトレイクシティ","country":"US","lat":40.76833,"lon":-111.90111,"sports":["hockey","basketball"],"wikidata":"Q82294","era":"current","leagues":["nba","nhl"],"teams":[{"name":"Utah Jazz","nameJa":"ユタ・ジャズ","league":"nba"},{"name":"Utah Mammoth","nameJa":"ユタ・マンモス","league":"nhl"}],"groups":["nba","nhl"],"draw":{"sport":"nhl","arena":"delta-center","crowd":{"real":true}},"demo":"venues.html?venue=delta-center","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"enterprise-center","status":"supported","drawn":"outline","kind":"venue","name":"Enterprise Center","nameJa":"エンタープライズ・センター","nameJaFrom":"package","city":"St. Louis","cityJa":"セントルイス","country":"US","lat":38.62667,"lon":-90.2025,"sports":["hockey"],"wikidata":"Q1067700","era":"current","leagues":["nhl"],"teams":[{"name":"St. Louis Blues","nameJa":"セントルイス・ブルース","league":"nhl"}],"groups":["nhl"],"draw":{"sport":"nhl","arena":"enterprise-center","crowd":{"real":true}},"demo":"venues.html?venue=enterprise-center","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"grand-casino-arena","status":"supported","drawn":"outline","kind":"venue","name":"Grand Casino Arena","nameJa":"グランド・カジノ・アリーナ","nameJaFrom":"package","city":"Saint Paul","cityJa":"セントポール","country":"US","lat":44.94472,"lon":-93.10111,"sports":["hockey","basketball"],"wikidata":"Q1421388","era":"current","leagues":["nhl"],"teams":[{"name":"Minnesota Wild","nameJa":"ミネソタ・ワイルド","league":"nhl"}],"groups":["nhl"],"draw":{"sport":"nhl","arena":"grand-casino-arena","crowd":{"real":true}},"demo":"venues.html?venue=grand-casino-arena","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"honda-center","status":"supported","drawn":"outline","kind":"venue","name":"Honda Center","nameJa":"ホンダセンター","nameJaFrom":"package","city":"Anaheim","cityJa":"アナハイム","country":"US","lat":33.80778,"lon":-117.87667,"sports":["hockey","basketball"],"wikidata":"Q774138","era":"current","leagues":["nhl"],"teams":[{"name":"Anaheim Ducks","nameJa":"アナハイム・ダックス","league":"nhl"}],"groups":["nhl"],"draw":{"sport":"nhl","arena":"honda-center","crowd":{"real":true}},"demo":"venues.html?venue=honda-center","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"keybank-center","status":"supported","drawn":"outline","kind":"venue","name":"KeyBank Center","nameJa":"キーバンク・センター","nameJaFrom":"package","city":"Buffalo","cityJa":"バッファロー","country":"US","lat":42.875,"lon":-78.87639,"sports":["hockey"],"wikidata":"Q1110789","era":"current","leagues":["nhl"],"teams":[{"name":"Buffalo Sabres","nameJa":"バッファロー・セイバーズ","league":"nhl"}],"groups":["nhl"],"draw":{"sport":"nhl","arena":"keybank-center","crowd":{"real":true}},"demo":"venues.html?venue=keybank-center","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"lenovo-center","status":"supported","drawn":"outline","kind":"venue","name":"Lenovo Center","nameJa":"レノボ・センター","nameJaFrom":"package","city":"Raleigh","cityJa":"ローリー","country":"US","lat":35.80333,"lon":-78.72194,"sports":["hockey"],"wikidata":"Q39177","era":"current","leagues":["nhl"],"teams":[{"name":"Carolina Hurricanes","nameJa":"カロライナ・ハリケーンズ","league":"nhl"}],"groups":["nhl"],"draw":{"sport":"nhl","arena":"lenovo-center","crowd":{"real":true}},"demo":"venues.html?venue=lenovo-center","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"little-caesars-arena","status":"supported","drawn":"outline","kind":"venue","name":"Little Caesars Arena","nameJa":"リトル・シーザーズ・アリーナ","nameJaFrom":"package","city":"Detroit","cityJa":"デトロイト","country":"US","lat":42.3412,"lon":-83.0549,"sports":["hockey","basketball"],"wikidata":"Q18154984","era":"current","leagues":["nba","nhl"],"teams":[{"name":"Detroit Pistons","nameJa":"デトロイト・ピストンズ","league":"nba"},{"name":"Detroit Red Wings","nameJa":"デトロイト・レッドウィングス","league":"nhl"}],"groups":["nba","nhl"],"draw":{"sport":"nhl","arena":"little-caesars-arena","crowd":{"real":true}},"demo":"venues.html?venue=little-caesars-arena","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"madison-square-garden","status":"supported","drawn":"outline","kind":"venue","name":"Madison Square Garden","nameJa":"マディソン・スクエア・ガーデン","nameJaFrom":"package","city":"New York","cityJa":"ニューヨーク","country":"US","lat":40.7505,"lon":-73.99345,"sports":["hockey","basketball"],"wikidata":"Q186125","era":"current","leagues":["nba","nhl"],"teams":[{"name":"New York Knicks","nameJa":"ニューヨーク・ニックス","league":"nba"},{"name":"New York Rangers","nameJa":"ニューヨーク・レンジャース","league":"nhl"}],"groups":["nba","nhl"],"draw":{"sport":"nhl","arena":"madison-square-garden","crowd":{"real":true}},"demo":"venues.html?venue=madison-square-garden","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"nationwide-arena","status":"supported","drawn":"outline","kind":"venue","name":"Nationwide Arena","nameJa":"ネイションワイド・アリーナ","nameJaFrom":"package","city":"Columbus","cityJa":"コロンバス","country":"US","lat":39.96928,"lon":-83.00611,"sports":["hockey"],"wikidata":"Q166503","era":"current","leagues":["nhl"],"teams":[{"name":"Columbus Blue Jackets","nameJa":"コロンバス・ブルージャケッツ","league":"nhl"}],"groups":["nhl"],"draw":{"sport":"nhl","arena":"nationwide-arena","crowd":{"real":true}},"demo":"venues.html?venue=nationwide-arena","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"ppg-paints-arena","status":"supported","drawn":"outline","kind":"venue","name":"PPG Paints Arena","nameJa":"PPGペインツ・アリーナ","nameJaFrom":"package","city":"Pittsburgh","cityJa":"ピッツバーグ","country":"US","lat":40.4394,"lon":-79.9892,"sports":["hockey"],"wikidata":"Q595460","era":"current","leagues":["nhl"],"teams":[{"name":"Pittsburgh Penguins","nameJa":"ピッツバーグ・ペンギンズ","league":"nhl"}],"groups":["nhl"],"draw":{"sport":"nhl","arena":"ppg-paints-arena","crowd":{"real":true}},"demo":"venues.html?venue=ppg-paints-arena","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"prudential-center","status":"supported","drawn":"outline","kind":"venue","name":"Prudential Center","nameJa":"プルデンシャル・センター","nameJaFrom":"package","city":"Newark","cityJa":"ニューアーク","country":"US","lat":40.73361,"lon":-74.17111,"sports":["hockey","basketball"],"wikidata":"Q849027","era":"current","leagues":["nhl"],"teams":[{"name":"New Jersey Devils","nameJa":"ニュージャージー・デビルス","league":"nhl"}],"groups":["nhl"],"draw":{"sport":"nhl","arena":"prudential-center","crowd":{"real":true}},"demo":"venues.html?venue=prudential-center","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"rogers-arena","status":"supported","drawn":"outline","kind":"venue","name":"Rogers Arena","nameJa":"ロジャーズ・アリーナ","nameJaFrom":"package","city":"Vancouver","cityJa":"バンクーバー","country":"CA","lat":49.27778,"lon":-123.10889,"sports":["hockey","basketball"],"wikidata":"Q517318","era":"current","leagues":["nhl"],"teams":[{"name":"Vancouver Canucks","nameJa":"バンクーバー・カナックス","league":"nhl"}],"groups":["nhl"],"draw":{"sport":"nhl","arena":"rogers-arena","crowd":{"real":true}},"demo":"venues.html?venue=rogers-arena","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"rogers-place","status":"supported","drawn":"outline","kind":"venue","name":"Rogers Place","nameJa":"ロジャーズ・プレイス","nameJaFrom":"package","city":"Edmonton","cityJa":"エドモントン","country":"CA","lat":53.54694,"lon":-113.49778,"sports":["hockey"],"wikidata":"Q5339036","era":"current","leagues":["nhl"],"teams":[{"name":"Edmonton Oilers","nameJa":"エドモントン・オイラーズ","league":"nhl"}],"groups":["nhl"],"draw":{"sport":"nhl","arena":"rogers-place","crowd":{"real":true}},"demo":"venues.html?venue=rogers-place","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"sap-center","status":"supported","drawn":"outline","kind":"venue","name":"SAP Center","nameJa":"SAPセンター","nameJaFrom":"package","city":"San Jose","cityJa":"サンノゼ","country":"US","lat":37.33278,"lon":-121.90111,"sports":["hockey","basketball"],"wikidata":"Q261863","era":"current","leagues":["nhl"],"teams":[{"name":"San Jose Sharks","nameJa":"サンノゼ・シャークス","league":"nhl"}],"groups":["nhl"],"draw":{"sport":"nhl","arena":"sap-center","crowd":{"real":true}},"demo":"venues.html?venue=sap-center","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"scotiabank-arena","status":"supported","drawn":"outline","kind":"venue","name":"Scotiabank Arena","nameJa":"スコシアバンク・アリーナ","nameJaFrom":"package","city":"Toronto","cityJa":"トロント","country":"CA","lat":43.64333,"lon":-79.37917,"sports":["hockey","basketball"],"wikidata":"Q406972","era":"current","leagues":["nhl","nba"],"teams":[{"name":"Toronto Maple Leafs","nameJa":"トロント・メープルリーフス","league":"nhl"},{"name":"Toronto Raptors","nameJa":"トロント・ラプターズ","league":"nba"}],"groups":["nba","nhl"],"draw":{"sport":"nhl","arena":"scotiabank-arena","crowd":{"real":true}},"demo":"venues.html?venue=scotiabank-arena","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"scotiabank-saddledome","status":"supported","drawn":"outline","kind":"venue","name":"Scotiabank Saddledome","nameJa":"スコシアバンク・サドルドーム","nameJaFrom":"package","city":"Calgary","cityJa":"カルガリー","country":"CA","lat":51.0375,"lon":-114.05194,"sports":["hockey"],"wikidata":"Q1140083","era":"current","leagues":["nhl"],"teams":[{"name":"Calgary Flames","nameJa":"カルガリー・フレームス","league":"nhl"}],"groups":["nhl"],"draw":{"sport":"nhl","arena":"scotiabank-saddledome","crowd":{"real":true}},"demo":"venues.html?venue=scotiabank-saddledome","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"t-mobile-arena","status":"supported","drawn":"outline","kind":"venue","name":"T-Mobile Arena","nameJa":"T-モバイル・アリーナ","nameJaFrom":"package","city":"Las Vegas","cityJa":"ラスベガス","country":"US","lat":36.10292,"lon":-115.17836,"sports":["hockey"],"wikidata":"Q3338973","era":"current","leagues":["nhl"],"teams":[{"name":"Vegas Golden Knights","nameJa":"ベガス・ゴールデンナイツ","league":"nhl"}],"groups":["nhl"],"draw":{"sport":"nhl","arena":"t-mobile-arena","crowd":{"real":true}},"demo":"venues.html?venue=t-mobile-arena","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"td-garden","status":"supported","drawn":"outline","kind":"venue","name":"TD Garden","nameJa":"TDガーデン","nameJaFrom":"package","city":"Boston","cityJa":"ボストン","country":"US","lat":42.36639,"lon":-71.06222,"sports":["hockey","basketball"],"wikidata":"Q432105","era":"current","leagues":["nhl","nba"],"teams":[{"name":"Boston Bruins","nameJa":"ボストン・ブルーインズ","league":"nhl"},{"name":"Boston Celtics","nameJa":"ボストン・セルティックス","league":"nba"}],"groups":["nba","nhl"],"draw":{"sport":"nhl","arena":"td-garden","crowd":{"real":true}},"demo":"venues.html?venue=td-garden","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"ubs-arena","status":"supported","drawn":"outline","kind":"venue","name":"UBS Arena","nameJa":"UBSアリーナ","nameJaFrom":"package","city":"Elmont","cityJa":"エルモント","country":"US","lat":40.71209,"lon":-73.72716,"sports":["hockey"],"wikidata":"Q48742753","era":"current","leagues":["nhl"],"teams":[{"name":"New York Islanders","nameJa":"ニューヨーク・アイランダース","league":"nhl"}],"groups":["nhl"],"draw":{"sport":"nhl","arena":"ubs-arena","crowd":{"real":true}},"demo":"venues.html?venue=ubs-arena","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"united-center","status":"supported","drawn":"outline","kind":"venue","name":"United Center","nameJa":"ユナイテッド・センター","nameJaFrom":"package","city":"Chicago","country":"US","lat":41.88056,"lon":-87.67417,"sports":["hockey","basketball"],"wikidata":"Q639975","era":"current","leagues":["nhl","nba"],"teams":[{"name":"Chicago Blackhawks","nameJa":"シカゴ・ブラックホークス","league":"nhl"},{"name":"Chicago Bulls","nameJa":"シカゴ・ブルズ","league":"nba"}],"groups":["nba","nhl"],"draw":{"sport":"nhl","arena":"united-center","crowd":{"real":true}},"demo":"venues.html?venue=united-center","cityJa":"シカゴ","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"xfinity-mobile-arena","status":"supported","drawn":"outline","kind":"venue","name":"Xfinity Mobile Arena","nameJa":"エクスフィニティ・モバイル・アリーナ","nameJaFrom":"package","city":"Philadelphia","cityJa":"フィラデルフィア","country":"US","lat":39.90115,"lon":-75.17197,"sports":["hockey","basketball"],"wikidata":"Q818735","era":"current","leagues":["nba","nhl"],"teams":[{"name":"Philadelphia 76ers","nameJa":"フィラデルフィア・セブンティシクサーズ","league":"nba"},{"name":"Philadelphia Flyers","nameJa":"フィラデルフィア・フライヤーズ","league":"nhl"}],"groups":["nba","nhl"],"draw":{"sport":"nhl","arena":"xfinity-mobile-arena","crowd":{"real":true}},"demo":"venues.html?venue=xfinity-mobile-arena","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"barclays-center","status":"supported","drawn":"outline","kind":"stadium","name":"Barclays Center","nameJa":"バークレイズ・センター","nameJaFrom":"package","city":"Brooklyn","cityJa":"ブルックリン","country":"US","lat":40.68265,"lon":-73.97469,"sports":["hockey","basketball"],"wikidata":"Q807966","era":"current","leagues":["nba"],"teams":[{"name":"Brooklyn Nets","nameJa":"ブルックリン・ネッツ","league":"nba"}],"groups":["nba"],"draw":{"sport":"nba","stadium":"barclays-center","crowd":{"real":true}},"demo":"stadiums.html?stadium=barclays-center","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"mortgage-matchup-center","status":"supported","drawn":"surface","kind":"arena","name":"Mortgage Matchup Center","nameJa":"モーゲージ・マッチアップ・センター","nameJaFrom":"package","city":"Phoenix","cityJa":"フェニックス","country":"US","lat":33.44583,"lon":-112.07139,"sports":["hockey","basketball"],"wikidata":"Q1538690","era":"current","leagues":["nba"],"teams":[{"name":"Phoenix Suns","nameJa":"フェニックス・サンズ","league":"nba"}],"groups":["nba"],"draw":{"sport":"nhl","arena":"mortgage-matchup-center"},"demo":"?place=mortgage-matchup-center#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"pacific-coliseum","status":"supported","drawn":"surface","kind":"arena","name":"Pacific Coliseum","nameJa":"パシフィック・コロシアム","nameJaFrom":"package","city":"Vancouver","cityJa":"バンクーバー","country":"CA","lat":49.28583,"lon":-123.04278,"sports":["hockey"],"wikidata":"Q832644","era":"current","groups":[],"draw":{"sport":"nhl","arena":"pacific-coliseum"},"demo":"?place=pacific-coliseum#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"state-farm-arena","status":"supported","drawn":"surface","kind":"arena","name":"State Farm Arena","nameJa":"ステートファーム・アリーナ","nameJaFrom":"package","city":"Atlanta","country":"US","lat":33.75722,"lon":-84.39639,"sports":["hockey","basketball"],"wikidata":"Q1123297","era":"current","leagues":["nba"],"teams":[{"name":"Atlanta Hawks","nameJa":"アトランタ・ホークス","league":"nba"}],"groups":["nba"],"draw":{"sport":"nhl","arena":"state-farm-arena"},"demo":"?place=state-farm-arena#atlas","want":"outline","cityJa":"アトランタ","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"chase-center","status":"supported","drawn":"surface","kind":"arena","name":"Chase Center","nameJa":"チェイス・センター","nameJaFrom":"package","city":"San Francisco","cityJa":"サンフランシスコ","country":"US","lat":37.76783,"lon":-122.38739,"sports":["basketball"],"wikidata":"Q15262098","era":"current","leagues":["nba"],"teams":[{"name":"Golden State Warriors","nameJa":"ゴールデンステート・ウォリアーズ","league":"nba"}],"groups":["nba"],"draw":{"sport":"nba","arena":"chase-center"},"demo":"?place=chase-center#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"fedexforum","status":"supported","drawn":"surface","kind":"arena","name":"FedExForum","nameJa":"フェデックス・フォーラム","nameJaFrom":"package","city":"Memphis","country":"US","lat":35.13833,"lon":-90.05056,"sports":["basketball"],"wikidata":"Q641212","era":"current","leagues":["nba"],"teams":[{"name":"Memphis Grizzlies","nameJa":"メンフィス・グリズリーズ","league":"nba"}],"groups":["nba"],"draw":{"sport":"nba","arena":"fedexforum"},"demo":"?place=fedexforum#atlas","want":"outline","cityJa":"メンフィス","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"fiserv-forum","status":"supported","drawn":"surface","kind":"arena","name":"Fiserv Forum","nameJa":"ファイサーブ・フォーラム","nameJaFrom":"package","city":"Milwaukee","cityJa":"ミルウォーキー","country":"US","lat":43.0451,"lon":-87.9182,"sports":["basketball"],"wikidata":"Q20372160","era":"current","leagues":["nba"],"teams":[{"name":"Milwaukee Bucks","nameJa":"ミルウォーキー・バックス","league":"nba"}],"groups":["nba"],"draw":{"sport":"nba","arena":"fiserv-forum"},"demo":"?place=fiserv-forum#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"frost-bank-center","status":"supported","drawn":"surface","kind":"arena","name":"Frost Bank Center","nameJa":"フロスト・バンク・センター","nameJaFrom":"package","city":"San Antonio","cityJa":"サンアントニオ","country":"US","lat":29.42694,"lon":-98.4375,"sports":["basketball"],"wikidata":"Q298573","era":"current","leagues":["nba"],"teams":[{"name":"San Antonio Spurs","nameJa":"サンアントニオ・スパーズ","league":"nba"}],"groups":["nba"],"draw":{"sport":"nba","arena":"frost-bank-center"},"demo":"?place=frost-bank-center#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"gainbridge-fieldhouse","status":"supported","drawn":"surface","kind":"arena","name":"Gainbridge Fieldhouse","nameJa":"ゲインブリッジ・フィールドハウス","nameJaFrom":"package","city":"Indianapolis","cityJa":"インディアナポリス","country":"US","lat":39.76389,"lon":-86.15556,"sports":["basketball"],"wikidata":"Q545007","era":"current","leagues":["nba"],"teams":[{"name":"Indiana Pacers","nameJa":"インディアナ・ペイサーズ","league":"nba"}],"groups":["nba"],"draw":{"sport":"nba","arena":"gainbridge-fieldhouse"},"demo":"?place=gainbridge-fieldhouse#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"golden-1-center","status":"supported","drawn":"surface","kind":"arena","name":"Golden 1 Center","nameJa":"ゴールデン1センター","nameJaFrom":"package","city":"Sacramento","cityJa":"サクラメント","country":"US","lat":38.58,"lon":-121.5,"sports":["basketball"],"wikidata":"Q7011384","era":"current","leagues":["nba"],"teams":[{"name":"Sacramento Kings","nameJa":"サクラメント・キングス","league":"nba"}],"groups":["nba"],"draw":{"sport":"nba","arena":"golden-1-center"},"demo":"?place=golden-1-center#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"intuit-dome","status":"supported","drawn":"surface","kind":"arena","name":"Intuit Dome","nameJa":"インテュイット・ドーム","nameJaFrom":"package","city":"Inglewood","country":"US","lat":33.94513,"lon":-118.3431,"sports":["basketball"],"wikidata":"Q54958436","era":"current","leagues":["nba"],"teams":[{"name":"Los Angeles Clippers","nameJa":"ロサンゼルス・クリッパーズ","league":"nba"}],"groups":["nba"],"draw":{"sport":"nba","arena":"intuit-dome"},"demo":"?place=intuit-dome#atlas","want":"outline","cityJa":"イングルウッド","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"kaseya-center","status":"supported","drawn":"surface","kind":"arena","name":"Kaseya Center","nameJa":"カセヤ・センター","nameJaFrom":"package","city":"Miami","cityJa":"マイアミ","country":"US","lat":25.78139,"lon":-80.18806,"sports":["basketball"],"wikidata":"Q420129","era":"current","leagues":["nba"],"teams":[{"name":"Miami Heat","nameJa":"マイアミ・ヒート","league":"nba"}],"groups":["nba"],"draw":{"sport":"nba","arena":"kaseya-center"},"demo":"?place=kaseya-center#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"kia-center","status":"supported","drawn":"surface","kind":"arena","name":"Kia Center","nameJa":"キア・センター","nameJaFrom":"package","city":"Orlando","cityJa":"オーランド","country":"US","lat":28.53917,"lon":-81.38361,"sports":["basketball"],"wikidata":"Q481795","era":"current","leagues":["nba"],"teams":[{"name":"Orlando Magic","nameJa":"オーランド・マジック","league":"nba"}],"groups":["nba"],"draw":{"sport":"nba","arena":"kia-center"},"demo":"?place=kia-center#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"moda-center","status":"supported","drawn":"surface","kind":"arena","name":"Moda Center","nameJa":"モダ・センター","nameJaFrom":"package","city":"Portland","cityJa":"ポートランド","country":"US","lat":45.53167,"lon":-122.66667,"sports":["basketball"],"wikidata":"Q1347442","era":"current","leagues":["nba"],"teams":[{"name":"Portland Trail Blazers","nameJa":"ポートランド・トレイルブレイザーズ","league":"nba"}],"groups":["nba"],"draw":{"sport":"nba","arena":"moda-center"},"demo":"?place=moda-center#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"paycom-center","status":"supported","drawn":"surface","kind":"arena","name":"Paycom Center","nameJa":"ペイコム・センター","nameJaFrom":"package","city":"Oklahoma City","cityJa":"オクラホマシティ","country":"US","lat":35.46333,"lon":-97.515,"sports":["basketball"],"wikidata":"Q665434","era":"current","leagues":["nba"],"teams":[{"name":"Oklahoma City Thunder","nameJa":"オクラホマシティ・サンダー","league":"nba"}],"groups":["nba"],"draw":{"sport":"nba","arena":"paycom-center"},"demo":"?place=paycom-center#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"rocket-arena","status":"supported","drawn":"surface","kind":"arena","name":"Rocket Arena","nameJa":"ロケット・アリーナ","nameJaFrom":"package","city":"Cleveland","cityJa":"クリーブランド","country":"US","lat":41.49639,"lon":-81.68806,"sports":["basketball"],"wikidata":"Q387157","era":"current","leagues":["nba"],"teams":[{"name":"Cleveland Cavaliers","nameJa":"クリーブランド・キャバリアーズ","league":"nba"}],"groups":["nba"],"draw":{"sport":"nba","arena":"rocket-arena"},"demo":"?place=rocket-arena#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"smoothie-king-center","status":"supported","drawn":"surface","kind":"arena","name":"Smoothie King Center","nameJa":"スムージー・キング・センター","nameJaFrom":"package","city":"New Orleans","cityJa":"ニューオーリンズ","country":"US","lat":29.94889,"lon":-90.08194,"sports":["basketball"],"wikidata":"Q1515840","era":"current","leagues":["nba"],"teams":[{"name":"New Orleans Pelicans","nameJa":"ニューオーリンズ・ペリカンズ","league":"nba"}],"groups":["nba"],"draw":{"sport":"nba","arena":"smoothie-king-center"},"demo":"?place=smoothie-king-center#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"spectrum-center","status":"supported","drawn":"surface","kind":"arena","name":"Spectrum Center","nameJa":"スペクトラム・センター","nameJaFrom":"package","city":"Charlotte","cityJa":"シャーロット","country":"US","lat":35.225,"lon":-80.83917,"sports":["basketball"],"wikidata":"Q983870","era":"current","leagues":["nba"],"teams":[{"name":"Charlotte Hornets","nameJa":"シャーロット・ホーネッツ","league":"nba"}],"groups":["nba"],"draw":{"sport":"nba","arena":"spectrum-center"},"demo":"?place=spectrum-center#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"target-center","status":"supported","drawn":"surface","kind":"arena","name":"Target Center","nameJa":"ターゲット・センター","nameJaFrom":"package","city":"Minneapolis","cityJa":"ミネアポリス","country":"US","lat":44.97944,"lon":-93.27611,"sports":["basketball"],"wikidata":"Q282675","era":"current","leagues":["nba"],"teams":[{"name":"Minnesota Timberwolves","nameJa":"ミネソタ・ティンバーウルブズ","league":"nba"}],"groups":["nba"],"draw":{"sport":"nba","arena":"target-center"},"demo":"?place=target-center#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"toyota-center","status":"supported","drawn":"surface","kind":"arena","name":"Toyota Center","nameJa":"トヨタセンター","nameJaFrom":"package","city":"Houston","cityJa":"ヒューストン","country":"US","lat":29.75083,"lon":-95.36222,"sports":["basketball"],"wikidata":"Q1166157","era":"current","leagues":["nba"],"teams":[{"name":"Houston Rockets","nameJa":"ヒューストン・ロケッツ","league":"nba"}],"groups":["nba"],"draw":{"sport":"nba","arena":"toyota-center"},"demo":"?place=toyota-center#atlas","want":"outline","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"carefirst-arena","status":"supported","drawn":"surface","kind":"arena","name":"CareFirst Arena","nameJa":"ケアファースト・アリーナ","nameJaFrom":"package","city":"Washington","cityJa":"ワシントン","country":"US","lat":38.84684,"lon":-76.9913,"sports":["basketball"],"wikidata":"Q30488454","era":"current","groups":[],"draw":{"sport":"nba","arena":"carefirst-arena"},"demo":"?place=carefirst-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"coca-cola-coliseum","status":"supported","drawn":"surface","kind":"arena","name":"Coca-Cola Coliseum","nameJa":"コカ・コーラ・コロシアム","nameJaFrom":"package","city":"Toronto","cityJa":"トロント","country":"CA","lat":43.63583,"lon":-79.415,"sports":["hockey","basketball"],"wikidata":"Q541481","era":"current","groups":[],"draw":{"sport":"nhl","arena":"coca-cola-coliseum"},"demo":"?place=coca-cola-coliseum#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"michelob-ultra-arena","status":"supported","drawn":"surface","kind":"arena","name":"Michelob Ultra Arena","nameJa":"ミケロブ・ウルトラ・アリーナ","nameJaFrom":"package","city":"Las Vegas","cityJa":"ラスベガス","country":"US","lat":36.0907,"lon":-115.179,"sports":["basketball"],"wikidata":"Q1888848","era":"current","groups":[],"draw":{"sport":"nba","arena":"michelob-ultra-arena"},"demo":"?place=michelob-ultra-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"wintrust-arena","status":"supported","drawn":"surface","kind":"arena","name":"Wintrust Arena","nameJa":"ウィントラスト・アリーナ","nameJaFrom":"package","city":"Chicago","country":"US","lat":41.85361,"lon":-87.62139,"sports":["basketball"],"wikidata":"Q16991688","era":"current","groups":[],"draw":{"sport":"nba","arena":"wintrust-arena"},"demo":"?place=wintrust-arena#atlas","cityJa":"シカゴ","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"place-bell","status":"supported","drawn":"surface","kind":"arena","name":"Place Bell","nameJa":"プラス・ベル","nameJaFrom":"package","city":"Laval","cityJa":"ラヴァル","country":"CA","lat":45.5558,"lon":-73.7218,"sports":["hockey"],"wikidata":"Q3389723","era":"current","groups":[],"draw":{"sport":"nhl","arena":"place-bell"},"demo":"?place=place-bell#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"the-arena-ottawa","status":"supported","drawn":"surface","kind":"arena","name":"The Arena (Ottawa)","nameJa":"ジ・アリーナ（オタワ）","nameJaFrom":"package","city":"Ottawa","cityJa":"オタワ","country":"CA","lat":45.4222,"lon":-75.692,"sports":["hockey"],"wikidata":"Q7714219","era":"past","groups":[],"draw":{"sport":"nhl","arena":"the-arena-ottawa"},"demo":"?place=the-arena-ottawa#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"barton-street-arena","status":"supported","drawn":"surface","kind":"arena","name":"Barton Street Arena","nameJa":"バートン・ストリート・アリーナ","nameJaFrom":"package","city":"Hamilton","cityJa":"ハミルトン","country":"CA","lat":43.2569,"lon":-79.8464,"sports":["hockey"],"wikidata":"Q4865692","era":"past","groups":[],"draw":{"sport":"nhl","arena":"barton-street-arena"},"demo":"?place=barton-street-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"big-e-coliseum","status":"supported","drawn":"surface","kind":"arena","name":"The Big E Coliseum","nameJa":"ビッグE・コロシアム","nameJaFrom":"package","city":"West Springfield","cityJa":"ウェストスプリングフィールド","country":"US","lat":42.0913,"lon":-72.6165,"sports":["hockey"],"wikidata":"Q7717607","era":"past","groups":[],"draw":{"sport":"nhl","arena":"big-e-coliseum"},"demo":"?place=big-e-coliseum#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"boston-garden","status":"supported","drawn":"surface","kind":"arena","name":"Boston Garden","nameJa":"ボストン・ガーデン","nameJaFrom":"package","city":"Boston","cityJa":"ボストン","country":"US","lat":42.3657,"lon":-71.06172,"sports":["hockey","basketball"],"wikidata":"Q894567","era":"past","groups":[],"draw":{"sport":"nhl","arena":"boston-garden"},"demo":"?place=boston-garden#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"buffalo-memorial-auditorium","status":"supported","drawn":"surface","kind":"arena","name":"Buffalo Memorial Auditorium","nameJa":"バッファロー・メモリアル・オーディトリアム","nameJaFrom":"package","city":"Buffalo","cityJa":"バッファロー","country":"US","lat":42.87806,"lon":-78.8775,"sports":["hockey","basketball"],"wikidata":"Q2927640","era":"past","groups":[],"draw":{"sport":"nhl","arena":"buffalo-memorial-auditorium"},"demo":"?place=buffalo-memorial-auditorium#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"capital-centre","status":"supported","drawn":"surface","kind":"arena","name":"Capital Centre","nameJa":"キャピタル・センター","nameJaFrom":"package","city":"Landover","cityJa":"ランドーバー","country":"US","lat":38.9025,"lon":-76.84694,"sports":["hockey","basketball"],"wikidata":"Q3656844","era":"past","groups":[],"draw":{"sport":"nhl","arena":"capital-centre"},"demo":"?place=capital-centre#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"chicago-coliseum","status":"supported","drawn":"surface","kind":"arena","name":"Chicago Coliseum","nameJa":"シカゴ・コロシアム","nameJaFrom":"package","city":"Chicago","cityJa":"シカゴ","country":"US","lat":41.85944,"lon":-87.625,"sports":["hockey","basketball"],"wikidata":"Q2370898","era":"past","groups":[],"draw":{"sport":"nhl","arena":"chicago-coliseum"},"demo":"?place=chicago-coliseum#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"chicago-stadium","status":"supported","drawn":"surface","kind":"arena","name":"Chicago Stadium","nameJa":"シカゴ・スタジアム","nameJaFrom":"package","city":"Chicago","cityJa":"シカゴ","country":"US","lat":41.8817,"lon":-87.67283,"sports":["hockey","basketball"],"wikidata":"Q2703852","era":"past","groups":[],"draw":{"sport":"nhl","arena":"chicago-stadium"},"demo":"?place=chicago-stadium#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","stadium","venue"]},
  {"id":"civic-arena","status":"supported","drawn":"surface","kind":"arena","name":"Civic Arena","nameJa":"シビック・アリーナ","nameJaFrom":"package","city":"Pittsburgh","cityJa":"ピッツバーグ","country":"US","lat":40.44167,"lon":-79.99,"sports":["hockey"],"wikidata":"Q1237181","era":"past","groups":[],"draw":{"sport":"nhl","arena":"civic-arena"},"demo":"?place=civic-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"colisee-de-quebec","status":"supported","drawn":"surface","kind":"arena","name":"Colisée de Québec","nameJa":"コリゼ・ド・ケベック","nameJaFrom":"package","city":"Quebec City","cityJa":"ケベック","country":"CA","lat":46.83083,"lon":-71.24639,"sports":["hockey"],"wikidata":"Q600226","era":"past","groups":[],"draw":{"sport":"nhl","arena":"colisee-de-quebec"},"demo":"?place=colisee-de-quebec#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"cow-palace","status":"supported","drawn":"surface","kind":"arena","name":"Cow Palace","nameJa":"カウ・パレス","nameJaFrom":"package","city":"Daly City","cityJa":"デイリーシティ","country":"US","lat":37.70667,"lon":-122.41861,"sports":["hockey","basketball"],"wikidata":"Q604015","era":"past","groups":[],"draw":{"sport":"nhl","arena":"cow-palace"},"demo":"?place=cow-palace#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"desert-diamond-arena","status":"supported","drawn":"surface","kind":"arena","name":"Desert Diamond Arena","nameJa":"デザート・ダイヤモンド・アリーナ","nameJaFrom":"package","city":"Glendale","cityJa":"グレンデール","country":"US","lat":33.53194,"lon":-112.26111,"sports":["hockey"],"wikidata":"Q1421377","era":"past","groups":[],"draw":{"sport":"nhl","arena":"desert-diamond-arena"},"demo":"?place=desert-diamond-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"detroit-olympia","status":"supported","drawn":"surface","kind":"arena","name":"Detroit Olympia","nameJa":"デトロイト・オリンピア","nameJaFrom":"package","city":"Detroit","cityJa":"デトロイト","country":"US","lat":42.35444,"lon":-83.10056,"sports":["hockey","basketball"],"wikidata":"Q1201545","era":"past","groups":[],"draw":{"sport":"nhl","arena":"detroit-olympia"},"demo":"?place=detroit-olympia#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"duquesne-gardens","status":"supported","drawn":"surface","kind":"arena","name":"Duquesne Gardens","nameJa":"デュケイン・ガーデンズ","nameJaFrom":"package","city":"Pittsburgh","cityJa":"ピッツバーグ","country":"US","lat":40.448,"lon":-79.9486,"sports":["hockey","basketball"],"wikidata":"Q3041488","era":"past","groups":[],"draw":{"sport":"nhl","arena":"duquesne-gardens"},"demo":"?place=duquesne-gardens#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"expo-hall","status":"supported","drawn":"surface","kind":"arena","name":"Expo Hall","nameJa":"エキスポ・ホール","nameJaFrom":"package","city":"Tampa","cityJa":"タンパ","country":"US","lat":27.9907,"lon":-82.36255,"sports":["hockey"],"wikidata":"Q1384652","era":"past","groups":[],"draw":{"sport":"nhl","arena":"expo-hall"},"demo":"?place=expo-hall#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","hall","indoor","rink","venue"]},
  {"id":"first-horizon-coliseum","status":"supported","drawn":"surface","kind":"arena","name":"First Horizon Coliseum","nameJa":"ファースト・ホライズン・コロシアム","nameJaFrom":"package","city":"Greensboro","cityJa":"グリーンズボロ","country":"US","lat":36.0596,"lon":-79.8257,"sports":["hockey"],"wikidata":"Q133089582","era":"past","groups":[],"draw":{"sport":"nhl","arena":"first-horizon-coliseum"},"demo":"?place=first-horizon-coliseum#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"kemper-arena","status":"supported","drawn":"surface","kind":"arena","name":"Kemper Arena","nameJa":"ケンパー・アリーナ","nameJaFrom":"package","city":"Kansas City","cityJa":"カンザスシティ","country":"US","lat":39.09194,"lon":-94.60583,"sports":["basketball"],"wikidata":"Q1489399","era":"past","groups":[],"draw":{"sport":"nba","arena":"kemper-arena"},"demo":"?place=kemper-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"joe-louis-arena","status":"supported","drawn":"surface","kind":"arena","name":"Joe Louis Arena","nameJa":"ジョー・ルイス・アリーナ","nameJaFrom":"package","city":"Detroit","cityJa":"デトロイト","country":"US","lat":42.32528,"lon":-83.05139,"sports":["hockey","basketball"],"wikidata":"Q168579","era":"past","groups":[],"draw":{"sport":"nhl","arena":"joe-louis-arena"},"demo":"?place=joe-louis-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"jubilee-arena","status":"supported","drawn":"surface","kind":"arena","name":"Jubilee Arena","nameJa":"ジュビリー・アリーナ","nameJaFrom":"package","city":"Montreal","cityJa":"モントリオール","country":"CA","lat":45.5378,"lon":-73.54222,"sports":["hockey"],"wikidata":"Q599978","era":"past","groups":[],"draw":{"sport":"nhl","arena":"jubilee-arena"},"demo":"?place=jubilee-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"kia-forum","status":"supported","drawn":"surface","kind":"arena","name":"Kia Forum","nameJa":"キア・フォーラム","nameJaFrom":"package","city":"Inglewood","cityJa":"イングルウッド","country":"US","lat":33.95821,"lon":-118.342,"sports":["hockey","basketball"],"wikidata":"Q639129","era":"past","groups":[],"draw":{"sport":"nhl","arena":"kia-forum"},"demo":"?place=kia-forum#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"los-angeles-memorial-sports-arena","status":"supported","drawn":"surface","kind":"arena","name":"Los Angeles Memorial Sports Arena","nameJa":"ロサンゼルス・メモリアル・スポーツ・アリーナ","nameJaFrom":"package","city":"Los Angeles","cityJa":"ロサンゼルス","country":"US","lat":34.01306,"lon":-118.28444,"sports":["hockey","basketball"],"wikidata":"Q1571403","era":"past","groups":[],"draw":{"sport":"nhl","arena":"los-angeles-memorial-sports-arena"},"demo":"?place=los-angeles-memorial-sports-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"madison-square-garden-1925","status":"supported","drawn":"surface","kind":"arena","name":"Madison Square Garden (1925)","nameJa":"マディソン・スクエア・ガーデン（三代目）","nameJaFrom":"package","city":"New York","cityJa":"ニューヨーク","country":"US","lat":40.7624,"lon":-73.9877,"sports":["hockey","basketball"],"wikidata":"Q6728098","era":"past","groups":[],"draw":{"sport":"nhl","arena":"madison-square-garden-1925"},"demo":"?place=madison-square-garden-1925#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"maple-leaf-gardens","status":"supported","drawn":"surface","kind":"arena","name":"Maple Leaf Gardens","nameJa":"メープルリーフ・ガーデンズ","nameJaFrom":"package","city":"Toronto","cityJa":"トロント","country":"CA","lat":43.66222,"lon":-79.38028,"sports":["hockey","basketball"],"wikidata":"Q1814534","era":"past","groups":[],"draw":{"sport":"nhl","arena":"maple-leaf-gardens"},"demo":"?place=maple-leaf-gardens#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"massmutual-center","status":"supported","drawn":"surface","kind":"arena","name":"MassMutual Center","nameJa":"マスミューチュアル・センター","nameJaFrom":"package","city":"Springfield","cityJa":"スプリングフィールド","country":"US","lat":42.10222,"lon":-72.58694,"sports":["hockey"],"wikidata":"Q6783965","era":"past","groups":[],"draw":{"sport":"nhl","arena":"massmutual-center"},"demo":"?place=massmutual-center#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"matthews-arena","status":"supported","drawn":"surface","kind":"arena","name":"Matthews Arena","nameJa":"マシューズ・アリーナ","nameJaFrom":"package","city":"Boston","cityJa":"ボストン","country":"US","lat":42.3411,"lon":-71.0844,"sports":["hockey","basketball"],"wikidata":"Q919959","era":"past","groups":[],"draw":{"sport":"nhl","arena":"matthews-arena"},"demo":"?place=matthews-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"mcnichols-sports-arena","status":"supported","drawn":"surface","kind":"arena","name":"McNichols Sports Arena","nameJa":"マクニコルズ・スポーツ・アリーナ","nameJaFrom":"package","city":"Denver","cityJa":"デンバー","country":"US","lat":39.74278,"lon":-105.0225,"sports":["hockey","basketball"],"wikidata":"Q2081796","era":"past","groups":[],"draw":{"sport":"nhl","arena":"mcnichols-sports-arena"},"demo":"?place=mcnichols-sports-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"meadowlands-arena","status":"supported","drawn":"surface","kind":"arena","name":"Meadowlands Arena","nameJa":"メドウランズ・アリーナ","nameJaFrom":"package","city":"East Rutherford","cityJa":"イーストラザフォード","country":"US","lat":40.81167,"lon":-74.0675,"sports":["hockey","basketball"],"wikidata":"Q538218","era":"past","groups":[],"draw":{"sport":"nhl","arena":"meadowlands-arena"},"demo":"?place=meadowlands-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"met-center","status":"supported","drawn":"surface","kind":"arena","name":"Met Center","nameJa":"メット・センター","nameJaFrom":"package","city":"Bloomington","cityJa":"ブルーミントン","country":"US","lat":44.85833,"lon":-93.24,"sports":["hockey"],"wikidata":"Q3307175","era":"past","groups":[],"draw":{"sport":"nhl","arena":"met-center"},"demo":"?place=met-center#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"miami-arena","status":"supported","drawn":"surface","kind":"arena","name":"Miami Arena","nameJa":"マイアミ・アリーナ","nameJaFrom":"package","city":"Miami","cityJa":"マイアミ","country":"US","lat":25.78083,"lon":-80.19556,"sports":["hockey","basketball"],"wikidata":"Q1857422","era":"past","groups":[],"draw":{"sport":"nhl","arena":"miami-arena"},"demo":"?place=miami-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"montreal-arena","status":"supported","drawn":"surface","kind":"arena","name":"Montreal Arena","nameJa":"モントリオール・アリーナ","nameJaFrom":"package","city":"Westmount","cityJa":"ウェストマウント","country":"CA","lat":45.4876,"lon":-73.5867,"sports":["hockey"],"wikidata":"Q849938","era":"past","groups":[],"draw":{"sport":"nhl","arena":"montreal-arena"},"demo":"?place=montreal-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"montreal-forum","status":"supported","drawn":"surface","kind":"arena","name":"Montreal Forum","nameJa":"モントリオール・フォーラム","nameJaFrom":"package","city":"Montreal","cityJa":"モントリオール","country":"CA","lat":45.49028,"lon":-73.58472,"sports":["hockey"],"wikidata":"Q367272","era":"past","groups":[],"draw":{"sport":"nhl","arena":"montreal-forum"},"demo":"?place=montreal-forum#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"mount-royal-arena","status":"supported","drawn":"surface","kind":"arena","name":"Mount Royal Arena","nameJa":"マウント・ロイヤル・アリーナ","nameJaFrom":"package","city":"Montreal","cityJa":"モントリオール","country":"CA","lat":45.51889,"lon":-73.58667,"sports":["hockey"],"wikidata":"Q544559","era":"past","groups":[],"draw":{"sport":"nhl","arena":"mount-royal-arena"},"demo":"?place=mount-royal-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"mullett-arena","status":"supported","drawn":"surface","kind":"arena","name":"Mullett Arena","nameJa":"マレット・アリーナ","nameJaFrom":"package","city":"Tempe","cityJa":"テンピ","country":"US","lat":33.42667,"lon":-111.92861,"sports":["hockey"],"wikidata":"Q111169373","era":"past","groups":[],"draw":{"sport":"nhl","arena":"mullett-arena"},"demo":"?place=mullett-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"mutual-street-arena","status":"supported","drawn":"surface","kind":"arena","name":"Mutual Street Arena","nameJa":"ミューチュアル・ストリート・アリーナ","nameJaFrom":"package","city":"Toronto","cityJa":"トロント","country":"CA","lat":43.65583,"lon":-79.37556,"sports":["hockey"],"wikidata":"Q3331013","era":"past","groups":[],"draw":{"sport":"nhl","arena":"mutual-street-arena"},"demo":"?place=mutual-street-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"nassau-coliseum","status":"supported","drawn":"surface","kind":"arena","name":"Nassau Coliseum","nameJa":"ナッソー・コロシアム","nameJaFrom":"package","city":"Uniondale","cityJa":"ユニオンデール","country":"US","lat":40.72278,"lon":-73.59056,"sports":["hockey","basketball"],"wikidata":"Q1048921","era":"past","groups":[],"draw":{"sport":"nhl","arena":"nassau-coliseum"},"demo":"?place=nassau-coliseum#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"northlands-coliseum","status":"supported","drawn":"surface","kind":"arena","name":"Northlands Coliseum","nameJa":"ノースランズ・コロシアム","nameJaFrom":"package","city":"Edmonton","cityJa":"エドモントン","country":"CA","lat":53.57139,"lon":-113.45611,"sports":["hockey"],"wikidata":"Q1139489","era":"past","groups":[],"draw":{"sport":"nhl","arena":"northlands-coliseum"},"demo":"?place=northlands-coliseum#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"oakland-arena","status":"supported","drawn":"surface","kind":"arena","name":"Oakland Arena","nameJa":"オークランド・アリーナ","nameJaFrom":"package","city":"Oakland","cityJa":"オークランド","country":"US","lat":37.75028,"lon":-122.20306,"sports":["hockey","basketball"],"wikidata":"Q1139021","era":"past","groups":[],"draw":{"sport":"nhl","arena":"oakland-arena"},"demo":"?place=oakland-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"omni-coliseum","status":"supported","drawn":"surface","kind":"arena","name":"Omni Coliseum","nameJa":"オムニ・コロシアム","nameJaFrom":"package","city":"Atlanta","cityJa":"アトランタ","country":"US","lat":33.7575,"lon":-84.39667,"sports":["hockey","basketball"],"wikidata":"Q1970067","era":"past","groups":[],"draw":{"sport":"nhl","arena":"omni-coliseum"},"demo":"?place=omni-coliseum#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"ottawa-auditorium","status":"supported","drawn":"surface","kind":"arena","name":"Ottawa Auditorium","nameJa":"オタワ・オーディトリアム","nameJaFrom":"package","city":"Ottawa","cityJa":"オタワ","country":"CA","lat":45.41139,"lon":-75.68972,"sports":["hockey"],"wikidata":"Q7109141","era":"past","groups":[],"draw":{"sport":"nhl","arena":"ottawa-auditorium"},"demo":"?place=ottawa-auditorium#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"peoplesbank-arena","status":"supported","drawn":"surface","kind":"arena","name":"PeoplesBank Arena","nameJa":"ピープルズバンク・アリーナ","nameJaFrom":"package","city":"Hartford","cityJa":"ハートフォード","country":"US","lat":41.7683,"lon":-72.6769,"sports":["hockey","basketball"],"wikidata":"Q1783634","era":"past","groups":[],"draw":{"sport":"nhl","arena":"peoplesbank-arena"},"demo":"?place=peoplesbank-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"philadelphia-arena","status":"supported","drawn":"surface","kind":"arena","name":"Philadelphia Arena","nameJa":"フィラデルフィア・アリーナ","nameJaFrom":"package","city":"Philadelphia","country":"US","lat":39.958,"lon":-75.2117,"sports":["hockey","basketball"],"wikidata":"Q3378842","era":"past","groups":[],"draw":{"sport":"nhl","arena":"philadelphia-arena"},"demo":"?place=philadelphia-arena#atlas","cityJa":"フィラデルフィア","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"quebec-arena","status":"supported","drawn":"surface","kind":"arena","name":"Quebec Arena","nameJa":"ケベック・アリーナ","nameJaFrom":"package","city":"Quebec City","cityJa":"ケベック","country":"CA","lat":46.8167,"lon":-71.2308,"sports":["hockey"],"wikidata":"Q7269749","era":"past","groups":[],"draw":{"sport":"nhl","arena":"quebec-arena"},"demo":"?place=quebec-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"reunion-arena","status":"supported","drawn":"surface","kind":"arena","name":"Reunion Arena","nameJa":"リユニオン・アリーナ","nameJaFrom":"package","city":"Dallas","cityJa":"ダラス","country":"US","lat":32.77278,"lon":-96.80806,"sports":["hockey","basketball"],"wikidata":"Q1859962","era":"past","groups":[],"draw":{"sport":"nhl","arena":"reunion-arena"},"demo":"?place=reunion-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"richfield-coliseum","status":"supported","drawn":"surface","kind":"arena","name":"Richfield Coliseum","nameJa":"リッチフィールド・コロシアム","nameJaFrom":"package","city":"Richfield","cityJa":"リッチフィールド","country":"US","lat":41.24528,"lon":-81.59389,"sports":["hockey","basketball"],"wikidata":"Q2982682","era":"past","groups":[],"draw":{"sport":"nhl","arena":"richfield-coliseum"},"demo":"?place=richfield-coliseum#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"st-louis-arena","status":"supported","drawn":"surface","kind":"arena","name":"St. Louis Arena","nameJa":"セントルイス・アリーナ","nameJaFrom":"package","city":"St. Louis","cityJa":"セントルイス","country":"US","lat":38.62917,"lon":-90.28278,"sports":["hockey","basketball"],"wikidata":"Q3495282","era":"past","groups":[],"draw":{"sport":"nhl","arena":"st-louis-arena"},"demo":"?place=st-louis-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"spectrum","status":"supported","drawn":"surface","kind":"arena","name":"Spectrum","nameJa":"スペクトラム","nameJaFrom":"package","city":"Philadelphia","cityJa":"フィラデルフィア","country":"US","lat":39.90417,"lon":-75.17111,"sports":["hockey","basketball"],"wikidata":"Q2085822","era":"past","groups":[],"draw":{"sport":"nhl","arena":"spectrum"},"demo":"?place=spectrum#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"stampede-corral","status":"supported","drawn":"surface","kind":"arena","name":"Stampede Corral","nameJa":"スタンピード・コラル","nameJaFrom":"package","city":"Calgary","cityJa":"カルガリー","country":"CA","lat":51.0375,"lon":-114.055,"sports":["hockey"],"wikidata":"Q1147148","era":"past","groups":[],"draw":{"sport":"nhl","arena":"stampede-corral"},"demo":"?place=stampede-corral#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"td-place-arena","status":"supported","drawn":"surface","kind":"arena","name":"TD Place Arena","nameJa":"TDプレイス・アリーナ","nameJaFrom":"package","city":"Ottawa","cityJa":"オタワ","country":"CA","lat":45.3988,"lon":-75.685,"sports":["hockey"],"wikidata":"Q1143666","era":"past","groups":[],"draw":{"sport":"nhl","arena":"td-place-arena"},"demo":"?place=td-place-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"windsor-arena","status":"supported","drawn":"surface","kind":"arena","name":"Windsor Arena","nameJa":"ウィンザー・アリーナ","nameJaFrom":"package","city":"Windsor","cityJa":"ウィンザー","country":"CA","lat":42.31611,"lon":-83.03222,"sports":["hockey"],"wikidata":"Q8024565","era":"past","groups":[],"draw":{"sport":"nhl","arena":"windsor-arena"},"demo":"?place=windsor-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"winnipeg-arena","status":"supported","drawn":"surface","kind":"arena","name":"Winnipeg Arena","nameJa":"ウィニペグ・アリーナ","nameJaFrom":"package","city":"Winnipeg","cityJa":"ウィニペグ","country":"CA","lat":49.88694,"lon":-97.19778,"sports":["hockey"],"wikidata":"Q1165024","era":"past","groups":[],"draw":{"sport":"nhl","arena":"winnipeg-arena"},"demo":"?place=winnipeg-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"baltimore-civic-center","status":"supported","drawn":"surface","kind":"arena","name":"Baltimore Civic Center","nameJa":"ボルチモア・シビック・センター","nameJaFrom":"package","city":"Baltimore","cityJa":"ボルチモア","country":"US","lat":39.28861,"lon":-76.61889,"sports":["basketball"],"wikidata":"Q2739940","era":"past","groups":[],"draw":{"sport":"nba","arena":"baltimore-civic-center"},"demo":"?place=baltimore-civic-center#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"69th-regiment-armory","status":"supported","drawn":"surface","kind":"arena","name":"69th Regiment Armory","nameJa":"第69連隊アーモリー","nameJaFrom":"package","city":"New York","cityJa":"ニューヨーク","country":"US","lat":40.74139,"lon":-73.98417,"sports":["basketball"],"wikidata":"Q2781236","era":"past","groups":[],"draw":{"sport":"nba","arena":"69th-regiment-armory"},"demo":"?place=69th-regiment-armory#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"allen-county-war-memorial-coliseum","status":"supported","drawn":"surface","kind":"arena","name":"Allen County War Memorial Coliseum","nameJa":"アレン・カウンティ・ウォー・メモリアル・コロシアム","nameJaFrom":"package","city":"Fort Wayne","cityJa":"フォートウェイン","country":"US","lat":41.11556,"lon":-85.12444,"sports":["basketball"],"wikidata":"Q1144284","era":"past","groups":[],"draw":{"sport":"nba","arena":"allen-county-war-memorial-coliseum"},"demo":"?place=allen-county-war-memorial-coliseum#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"orlando-arena","status":"supported","drawn":"surface","kind":"arena","name":"Orlando Arena","nameJa":"オーランド・アリーナ","nameJaFrom":"package","city":"Orlando","cityJa":"オーランド","country":"US","lat":28.54889,"lon":-81.38667,"sports":["basketball"],"wikidata":"Q481794","era":"past","groups":[],"draw":{"sport":"nba","arena":"orlando-arena"},"demo":"?place=orlando-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"arco-arena","status":"supported","drawn":"surface","kind":"arena","name":"ARCO Arena","nameJa":"ARCOアリーナ","nameJaFrom":"package","city":"Sacramento","cityJa":"サクラメント","country":"US","lat":38.64917,"lon":-121.51806,"sports":["basketball"],"wikidata":"Q93831","era":"past","groups":[],"draw":{"sport":"nba","arena":"arco-arena"},"demo":"?place=arco-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"arco-arena-1985","status":"supported","drawn":"surface","kind":"arena","name":"ARCO Arena I","nameJa":"ARCOアリーナ（初代）","nameJaFrom":"package","city":"Sacramento","cityJa":"サクラメント","country":"US","lat":38.6473,"lon":-121.49853,"sports":["basketball"],"wikidata":"Q4653610","era":"past","groups":[],"draw":{"sport":"nba","arena":"arco-arena-1985"},"demo":"?place=arco-arena-1985#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"arizona-veterans-memorial-coliseum","status":"supported","drawn":"surface","kind":"arena","name":"Arizona Veterans Memorial Coliseum","nameJa":"アリゾナ・ベテランズ・メモリアル・コロシアム","nameJaFrom":"package","city":"Phoenix","cityJa":"フェニックス","country":"US","lat":33.46944,"lon":-112.09667,"sports":["basketball"],"wikidata":"Q670890","era":"past","groups":[],"draw":{"sport":"nba","arena":"arizona-veterans-memorial-coliseum"},"demo":"?place=arizona-veterans-memorial-coliseum#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"baltimore-coliseum","status":"supported","drawn":"surface","kind":"arena","name":"Baltimore Coliseum","nameJa":"ボルチモア・コロシアム","nameJaFrom":"package","city":"Baltimore","cityJa":"ボルチモア","country":"US","lat":39.3134,"lon":-76.6479,"sports":["basketball"],"wikidata":"Q4852825","era":"past","groups":[],"draw":{"sport":"nba","arena":"baltimore-coliseum"},"demo":"?place=baltimore-coliseum#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"bill-graham-civic-auditorium","status":"supported","drawn":"surface","kind":"arena","name":"Bill Graham Civic Auditorium","nameJa":"ビル・グラハム・シビック・オーディトリアム","nameJaFrom":"package","city":"San Francisco","cityJa":"サンフランシスコ","country":"US","lat":37.7785,"lon":-122.417,"sports":["basketball"],"wikidata":"Q4909197","era":"past","groups":[],"draw":{"sport":"nba","arena":"bill-graham-civic-auditorium"},"demo":"?place=bill-graham-civic-auditorium#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"rochester-community-war-memorial","status":"supported","drawn":"surface","kind":"arena","name":"Rochester Community War Memorial","nameJa":"ロチェスター・コミュニティ・ウォー・メモリアル","nameJaFrom":"package","city":"Rochester","cityJa":"ロチェスター","country":"US","lat":43.15389,"lon":-77.61083,"sports":["basketball"],"wikidata":"Q885674","era":"past","groups":[],"draw":{"sport":"nba","arena":"rochester-community-war-memorial"},"demo":"?place=rochester-community-war-memorial#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"bradley-center","status":"supported","drawn":"surface","kind":"arena","name":"Bradley Center","nameJa":"ブラッドリー・センター","nameJaFrom":"package","city":"Milwaukee","cityJa":"ミルウォーキー","country":"US","lat":43.04361,"lon":-87.91694,"sports":["basketball"],"wikidata":"Q737976","era":"past","groups":[],"draw":{"sport":"nba","arena":"bradley-center"},"demo":"?place=bradley-center#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"calihan-hall","status":"supported","drawn":"surface","kind":"arena","name":"Calihan Hall","nameJa":"カリハン・ホール","nameJaFrom":"package","city":"Detroit","cityJa":"デトロイト","country":"US","lat":42.41417,"lon":-83.13583,"sports":["basketball"],"wikidata":"Q5021351","era":"past","groups":[],"draw":{"sport":"nba","arena":"calihan-hall"},"demo":"?place=calihan-hall#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","hall","indoor","venue"]},
  {"id":"charlotte-coliseum","status":"supported","drawn":"surface","kind":"arena","name":"Charlotte Coliseum","nameJa":"シャーロット・コロシアム","nameJaFrom":"package","city":"Charlotte","cityJa":"シャーロット","country":"US","lat":35.18639,"lon":-80.91278,"sports":["basketball"],"wikidata":"Q632138","era":"past","groups":[],"draw":{"sport":"nba","arena":"charlotte-coliseum"},"demo":"?place=charlotte-coliseum#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"cincinnati-gardens","status":"supported","drawn":"surface","kind":"arena","name":"Cincinnati Gardens","nameJa":"シンシナティ・ガーデンズ","nameJaFrom":"package","city":"Cincinnati","cityJa":"シンシナティ","country":"US","lat":39.18111,"lon":-84.45528,"sports":["basketball"],"wikidata":"Q1092220","era":"past","groups":[],"draw":{"sport":"nba","arena":"cincinnati-gardens"},"demo":"?place=cincinnati-gardens#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"cleveland-arena","status":"supported","drawn":"surface","kind":"arena","name":"Cleveland Arena","nameJa":"クリーブランド・アリーナ","nameJaFrom":"package","city":"Cleveland","country":"US","lat":41.50389,"lon":-81.66111,"sports":["basketball"],"wikidata":"Q5132059","era":"past","groups":[],"draw":{"sport":"nba","arena":"cleveland-arena"},"demo":"?place=cleveland-arena#atlas","cityJa":"クリーブランド","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"cobo-arena","status":"supported","drawn":"surface","kind":"arena","name":"Cobo Arena","nameJa":"コボ・アリーナ","nameJaFrom":"package","city":"Detroit","cityJa":"デトロイト","country":"US","lat":42.3261,"lon":-83.0469,"sports":["basketball"],"wikidata":"Q1104711","era":"past","groups":[],"draw":{"sport":"nba","arena":"cobo-arena"},"demo":"?place=cobo-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"the-summit","status":"supported","drawn":"surface","kind":"arena","name":"The Summit","nameJa":"ザ・サミット","nameJaFrom":"package","city":"Houston","cityJa":"ヒューストン","country":"US","lat":29.73028,"lon":-95.435,"sports":["basketball"],"wikidata":"Q2435324","era":"past","groups":[],"draw":{"sport":"nba","arena":"the-summit"},"demo":"?place=the-summit#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"denver-auditorium-arena","status":"supported","drawn":"surface","kind":"arena","name":"Denver Auditorium Arena","nameJa":"デンバー・オーディトリアム・アリーナ","nameJaFrom":"package","city":"Denver","country":"US","lat":39.74444,"lon":-104.9975,"sports":["basketball"],"wikidata":"Q5259672","era":"past","groups":[],"draw":{"sport":"nba","arena":"denver-auditorium-arena"},"demo":"?place=denver-auditorium-arena#atlas","cityJa":"デンバー","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"edgerton-park-arena","status":"supported","drawn":"surface","kind":"arena","name":"Edgerton Park Arena","nameJa":"エッジャートン・パーク・アリーナ","nameJaFrom":"package","city":"Rochester","cityJa":"ロチェスター","country":"US","lat":43.1727,"lon":-77.6344,"sports":["basketball"],"wikidata":"Q5337822","era":"past","groups":[],"draw":{"sport":"nba","arena":"edgerton-park-arena"},"demo":"?place=edgerton-park-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"hofheinz-pavilion","status":"supported","drawn":"surface","kind":"arena","name":"Hofheinz Pavilion","nameJa":"ホフハインツ・パビリオン","nameJaFrom":"package","city":"Houston","cityJa":"ヒューストン","country":"US","lat":29.72472,"lon":-95.34694,"sports":["basketball"],"wikidata":"Q5876764","era":"past","groups":[],"draw":{"sport":"nba","arena":"hofheinz-pavilion"},"demo":"?place=hofheinz-pavilion#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"hemisfair-arena","status":"supported","drawn":"surface","kind":"arena","name":"HemisFair Arena","nameJa":"ヘミスフェア・アリーナ","nameJaFrom":"package","city":"San Antonio","cityJa":"サンアントニオ","country":"US","lat":29.42013,"lon":-98.4833,"sports":["basketball"],"wikidata":"Q1145169","era":"past","groups":[],"draw":{"sport":"nba","arena":"hemisfair-arena"},"demo":"?place=hemisfair-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"hinkle-fieldhouse","status":"supported","drawn":"surface","kind":"arena","name":"Hinkle Fieldhouse","nameJa":"ヒンクル・フィールドハウス","nameJaFrom":"package","city":"Indianapolis","cityJa":"インディアナポリス","country":"US","lat":39.84361,"lon":-86.1675,"sports":["basketball"],"wikidata":"Q3785713","era":"past","groups":[],"draw":{"sport":"nba","arena":"hinkle-fieldhouse"},"demo":"?place=hinkle-fieldhouse#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"international-amphitheatre","status":"supported","drawn":"surface","kind":"arena","name":"International Amphitheatre","nameJa":"インターナショナル・アンフィシアター","nameJaFrom":"package","city":"Chicago","cityJa":"シカゴ","country":"US","lat":41.81614,"lon":-87.64616,"sports":["basketball"],"wikidata":"Q1666325","era":"past","groups":[],"draw":{"sport":"nba","arena":"international-amphitheatre"},"demo":"?place=international-amphitheatre#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"rutgers-athletic-center","status":"supported","drawn":"surface","kind":"arena","name":"Rutgers Athletic Center","nameJa":"ラトガース・アスレチック・センター","nameJaFrom":"package","city":"Piscataway","cityJa":"ピスカタウェイ","country":"US","lat":40.52528,"lon":-74.44111,"sports":["basketball"],"wikidata":"Q6686804","era":"past","groups":[],"draw":{"sport":"nba","arena":"rutgers-athletic-center"},"demo":"?place=rutgers-athletic-center#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"kiel-auditorium","status":"supported","drawn":"surface","kind":"arena","name":"Kiel Auditorium","nameJa":"キール・オーディトリアム","nameJaFrom":"package","city":"St. Louis","cityJa":"セントルイス","country":"US","lat":38.62797,"lon":-90.20178,"sports":["basketball"],"wikidata":"Q3024991","era":"past","groups":[],"draw":{"sport":"nba","arena":"kiel-auditorium"},"demo":"?place=kiel-auditorium#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"loyola-field-house","status":"supported","drawn":"surface","kind":"arena","name":"Loyola Field House","nameJa":"ロヨラ・フィールドハウス","nameJaFrom":"package","city":"New Orleans","country":"US","lat":29.93756,"lon":-90.11994,"sports":["basketball"],"wikidata":"Q6694553","era":"past","groups":[],"draw":{"sport":"nba","arena":"loyola-field-house"},"demo":"?place=loyola-field-house#atlas","cityJa":"ニューオーリンズ","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"market-square-arena","status":"supported","drawn":"surface","kind":"arena","name":"Market Square Arena","nameJa":"マーケット・スクエア・アリーナ","nameJaFrom":"package","city":"Indianapolis","cityJa":"インディアナポリス","country":"US","lat":39.76833,"lon":-86.15194,"sports":["basketball"],"wikidata":"Q3294309","era":"past","groups":[],"draw":{"sport":"nba","arena":"market-square-arena"},"demo":"?place=market-square-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"alexander-memorial-coliseum","status":"supported","drawn":"surface","kind":"arena","name":"Alexander Memorial Coliseum","nameJa":"アレクサンダー・メモリアル・コロシアム","nameJaFrom":"package","city":"Atlanta","cityJa":"アトランタ","country":"US","lat":33.78083,"lon":-84.39278,"sports":["basketball"],"wikidata":"Q1492102","era":"past","groups":[],"draw":{"sport":"nba","arena":"alexander-memorial-coliseum"},"demo":"?place=alexander-memorial-coliseum#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"memphis-pyramid","status":"supported","drawn":"surface","kind":"arena","name":"Memphis Pyramid","nameJa":"ピラミッド・アリーナ","nameJaFrom":"package","city":"Memphis","cityJa":"メンフィス","country":"US","lat":35.15556,"lon":-90.05194,"sports":["basketball"],"wikidata":"Q2226897","era":"past","groups":[],"draw":{"sport":"nba","arena":"memphis-pyramid"},"demo":"?place=memphis-pyramid#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"minneapolis-armory","status":"supported","drawn":"surface","kind":"arena","name":"Minneapolis Armory","nameJa":"ミネアポリス・アーモリー","nameJaFrom":"package","city":"Minneapolis","cityJa":"ミネアポリス","country":"US","lat":44.97509,"lon":-93.26328,"sports":["basketball"],"wikidata":"Q745327","era":"past","groups":[],"draw":{"sport":"nba","arena":"minneapolis-armory"},"demo":"?place=minneapolis-armory#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"minneapolis-auditorium","status":"supported","drawn":"surface","kind":"arena","name":"Minneapolis Auditorium","nameJa":"ミネアポリス・オーディトリアム","nameJaFrom":"package","city":"Minneapolis","country":"US","lat":44.969,"lon":-93.274,"sports":["basketball"],"wikidata":"Q125537911","era":"past","groups":[],"draw":{"sport":"nba","arena":"minneapolis-auditorium"},"demo":"?place=minneapolis-auditorium#atlas","cityJa":"ミネアポリス","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"moody-coliseum","status":"supported","drawn":"surface","kind":"arena","name":"Moody Coliseum","nameJa":"ムーディー・コロシアム","nameJaFrom":"package","city":"University Park","cityJa":"ユニバーシティパーク","country":"US","lat":32.84043,"lon":-96.78066,"sports":["basketball"],"wikidata":"Q9035055","era":"past","groups":[],"draw":{"sport":"nba","arena":"moody-coliseum"},"demo":"?place=moody-coliseum#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"municipal-auditorium-kansas-city","status":"supported","drawn":"surface","kind":"arena","name":"Municipal Auditorium (Kansas City)","nameJa":"ミュニシパル・オーディトリアム（カンザスシティ）","nameJaFrom":"package","city":"Kansas City","cityJa":"カンザスシティ","country":"US","lat":39.0984,"lon":-94.5864,"sports":["basketball"],"wikidata":"Q14704450","era":"past","groups":[],"draw":{"sport":"nba","arena":"municipal-auditorium-kansas-city"},"demo":"?place=municipal-auditorium-kansas-city#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"municipal-auditorium-new-orleans","status":"supported","drawn":"surface","kind":"arena","name":"Municipal Auditorium (New Orleans)","nameJa":"ミュニシパル・オーディトリアム（ニューオーリンズ）","nameJaFrom":"package","city":"New Orleans","country":"US","lat":29.9614,"lon":-90.0692,"sports":["basketball"],"wikidata":"Q6936134","era":"past","groups":[],"draw":{"sport":"nba","arena":"municipal-auditorium-new-orleans"},"demo":"?place=municipal-auditorium-new-orleans#atlas","cityJa":"ニューオーリンズ","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"omaha-civic-auditorium","status":"supported","drawn":"surface","kind":"arena","name":"Omaha Civic Auditorium","nameJa":"オマハ・シビック・オーディトリアム","nameJaFrom":"package","city":"Omaha","cityJa":"オマハ","country":"US","lat":41.26167,"lon":-95.94,"sports":["basketball"],"wikidata":"Q7089414","era":"past","groups":[],"draw":{"sport":"nba","arena":"omaha-civic-auditorium"},"demo":"?place=omaha-civic-auditorium#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"palace-of-auburn-hills","status":"supported","drawn":"surface","kind":"arena","name":"The Palace of Auburn Hills","nameJa":"ザ・パレス・オブ・オーバーンヒルズ","nameJaFrom":"package","city":"Auburn Hills","cityJa":"オーバーンヒルズ","country":"US","lat":42.69694,"lon":-83.24556,"sports":["basketball"],"wikidata":"Q1327633","era":"past","groups":[],"draw":{"sport":"nba","arena":"palace-of-auburn-hills"},"demo":"?place=palace-of-auburn-hills#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"pechanga-arena","status":"supported","drawn":"surface","kind":"arena","name":"Pechanga Arena","nameJa":"ペチャンガ・アリーナ","nameJaFrom":"package","city":"San Diego","cityJa":"サンディエゴ","country":"US","lat":32.75528,"lon":-117.21222,"sports":["basketball"],"wikidata":"Q3106621","era":"past","groups":[],"draw":{"sport":"nba","arena":"pechanga-arena"},"demo":"?place=pechanga-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"philadelphia-convention-hall-and-civic-center","status":"supported","drawn":"surface","kind":"arena","name":"Philadelphia Convention Hall and Civic Center","nameJa":"フィラデルフィア・シビック・センター","nameJaFrom":"package","city":"Philadelphia","cityJa":"フィラデルフィア","country":"US","lat":39.9474,"lon":-75.195,"sports":["basketball"],"wikidata":"Q3378843","era":"past","groups":[],"draw":{"sport":"nba","arena":"philadelphia-convention-hall-and-civic-center"},"demo":"?place=philadelphia-convention-hall-and-civic-center#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"salt-palace","status":"supported","drawn":"surface","kind":"arena","name":"Salt Palace","nameJa":"ソルト・パレス","nameJaFrom":"package","city":"Salt Lake City","cityJa":"ソルトレイクシティ","country":"US","lat":40.766,"lon":-111.895,"sports":["basketball"],"wikidata":"Q17030210","era":"past","groups":[],"draw":{"sport":"nba","arena":"salt-palace"},"demo":"?place=salt-palace#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"sheboygan-armory","status":"supported","drawn":"surface","kind":"arena","name":"Sheboygan Municipal Auditorium and Armory","nameJa":"シェボイガン・アーモリー","nameJaFrom":"package","city":"Sheboygan","cityJa":"シボイガン","country":"US","lat":43.75028,"lon":-87.70528,"sports":["basketball"],"wikidata":"Q7492276","era":"past","groups":[],"draw":{"sport":"nba","arena":"sheboygan-armory"},"demo":"?place=sheboygan-armory#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"war-memorial-gymnasium","status":"supported","drawn":"surface","kind":"arena","name":"War Memorial Gymnasium","nameJa":"ウォー・メモリアル・ジムナジウム","nameJaFrom":"package","city":"San Francisco","cityJa":"サンフランシスコ","country":"US","lat":37.7769,"lon":-122.449,"sports":["basketball"],"wikidata":"Q781955","era":"past","groups":[],"draw":{"sport":"nba","arena":"war-memorial-gymnasium"},"demo":"?place=war-memorial-gymnasium#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"tacoma-dome","status":"supported","drawn":"surface","kind":"arena","name":"Tacoma Dome","nameJa":"タコマドーム","nameJaFrom":"package","city":"Tacoma","cityJa":"タコマ","country":"US","lat":47.23667,"lon":-122.42667,"sports":["basketball"],"wikidata":"Q1570942","era":"past","groups":[],"draw":{"sport":"nba","arena":"tacoma-dome"},"demo":"?place=tacoma-dome#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"the-hippodrome","status":"supported","drawn":"surface","kind":"arena","name":"The Hippodrome","nameJa":"ヒッポドローム（ウォータールー）","nameJaFrom":"package","city":"Waterloo","cityJa":"ウォータールー","country":"US","lat":42.5097,"lon":-92.3736,"sports":["basketball"],"wikidata":"Q6801072","era":"past","groups":[],"draw":{"sport":"nba","arena":"the-hippodrome"},"demo":"?place=the-hippodrome#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"toyota-coliseum","status":"supported","drawn":"surface","kind":"arena","name":"Toyota Coliseum","nameJa":"トヨタ・コロシアム","nameJaFrom":"package","city":"Syracuse","country":"US","lat":43.0744,"lon":-76.2186,"sports":["basketball"],"wikidata":"Q7603208","era":"past","groups":[],"draw":{"sport":"nba","arena":"toyota-coliseum"},"demo":"?place=toyota-coliseum#atlas","cityJa":"シラキュース","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"uline-arena","status":"supported","drawn":"surface","kind":"arena","name":"Uline Arena","nameJa":"ユーライン・アリーナ","nameJaFrom":"package","city":"Washington","cityJa":"ワシントン","country":"US","lat":38.905,"lon":-77.00306,"sports":["basketball"],"wikidata":"Q7971729","era":"past","groups":[],"draw":{"sport":"nba","arena":"uline-arena"},"demo":"?place=uline-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"onondaga-county-war-memorial","status":"supported","drawn":"surface","kind":"arena","name":"Onondaga County War Memorial","nameJa":"オノンダガ・カウンティ・ウォー・メモリアル","nameJaFrom":"package","city":"Syracuse","cityJa":"シラキュース","country":"US","lat":43.04472,"lon":-76.14833,"sports":["basketball"],"wikidata":"Q3566224","era":"past","groups":[],"draw":{"sport":"nba","arena":"onondaga-county-war-memorial"},"demo":"?place=onondaga-county-war-memorial#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"milwaukee-arena","status":"supported","drawn":"surface","kind":"arena","name":"Milwaukee Arena","nameJa":"ミルウォーキー・アリーナ","nameJaFrom":"package","city":"Milwaukee","cityJa":"ミルウォーキー","country":"US","lat":43.04222,"lon":-87.91694,"sports":["basketball"],"wikidata":"Q1142808","era":"past","groups":[],"draw":{"sport":"nba","arena":"milwaukee-arena"},"demo":"?place=milwaukee-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"veterans-memorial-coliseum","status":"supported","drawn":"surface","kind":"arena","name":"Veterans Memorial Coliseum","nameJa":"ベテランズ・メモリアル・コロシアム（ポートランド）","nameJaFrom":"package","city":"Portland","cityJa":"ポートランド","country":"US","lat":45.53222,"lon":-122.66944,"sports":["basketball"],"wikidata":"Q549437","era":"past","groups":[],"draw":{"sport":"nba","arena":"veterans-memorial-coliseum"},"demo":"?place=veterans-memorial-coliseum#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"wharton-field-house","status":"supported","drawn":"surface","kind":"arena","name":"Wharton Field House","nameJa":"ウォートン・フィールドハウス","nameJaFrom":"package","city":"Moline","cityJa":"モリーン","country":"US","lat":41.4918,"lon":-90.5106,"sports":["basketball"],"wikidata":"Q14688239","era":"past","groups":[],"draw":{"sport":"nba","arena":"wharton-field-house"},"demo":"?place=wharton-field-house#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"allstate-arena","status":"supported","drawn":"surface","kind":"arena","name":"Allstate Arena","nameJa":"オールステート・アリーナ","nameJaFrom":"package","city":"Rosemont","cityJa":"ローズモント","country":"US","lat":42.0053,"lon":-87.8878,"sports":["basketball"],"wikidata":"Q1336027","era":"past","groups":[],"draw":{"sport":"nba","arena":"allstate-arena"},"demo":"?place=allstate-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"bok-center","status":"supported","drawn":"surface","kind":"arena","name":"BOK Center","nameJa":"BOKセンター","nameJaFrom":"package","city":"Tulsa","cityJa":"タルサ","country":"US","lat":36.15268,"lon":-95.99611,"sports":["basketball"],"wikidata":"Q2877349","era":"past","groups":[],"draw":{"sport":"nba","arena":"bok-center"},"demo":"?place=bok-center#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"college-park-center","status":"supported","drawn":"surface","kind":"arena","name":"College Park Center","nameJa":"カレッジ・パーク・センター","nameJaFrom":"package","city":"Arlington","cityJa":"アーリントン","country":"US","lat":32.73041,"lon":-97.10818,"sports":["basketball"],"wikidata":"Q2982974","era":"past","groups":[],"draw":{"sport":"nba","arena":"college-park-center"},"demo":"?place=college-park-center#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"credit-union-1-arena","status":"supported","drawn":"surface","kind":"arena","name":"Credit Union 1 Arena","nameJa":"クレジット・ユニオン1アリーナ","nameJaFrom":"package","city":"Chicago","cityJa":"シカゴ","country":"US","lat":41.8747,"lon":-87.6561,"sports":["basketball"],"wikidata":"Q3547208","era":"past","groups":[],"draw":{"sport":"nba","arena":"credit-union-1-arena"},"demo":"?place=credit-union-1-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"mohegan-sun-arena","status":"supported","drawn":"surface","kind":"arena","name":"Mohegan Sun Arena","nameJa":"モヒガン・サン・アリーナ","nameJaFrom":"package","city":"Uncasville","cityJa":"アンカスビル","country":"US","lat":41.4911,"lon":-72.0897,"sports":["basketball"],"wikidata":"Q2056942","era":"past","groups":[],"draw":{"sport":"nba","arena":"mohegan-sun-arena"},"demo":"?place=mohegan-sun-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"reliant-arena","status":"supported","drawn":"surface","kind":"arena","name":"Reliant Arena","nameJa":"リライアント・アリーナ","nameJaFrom":"package","city":"Houston","cityJa":"ヒューストン","country":"US","lat":29.68111,"lon":-95.40556,"sports":["basketball"],"wikidata":"Q7311038","era":"past","groups":[],"draw":{"sport":"nba","arena":"reliant-arena"},"demo":"?place=reliant-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"westchester-county-center","status":"supported","drawn":"surface","kind":"arena","name":"Westchester County Center","nameJa":"ウェストチェスター・カウンティ・センター","nameJaFrom":"package","city":"White Plains","cityJa":"ホワイトプレーンズ","country":"US","lat":41.0369,"lon":-73.7786,"sports":["basketball"],"wikidata":"Q7987239","era":"past","groups":[],"draw":{"sport":"nba","arena":"westchester-county-center"},"demo":"?place=westchester-county-center#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"total-mortgage-arena","status":"supported","drawn":"surface","kind":"arena","name":"Total Mortgage Arena","nameJa":"トータル・モーゲージ・アリーナ","nameJaFrom":"package","city":"Bridgeport","cityJa":"ブリッジポート","country":"US","lat":41.1732,"lon":-73.187,"sports":["hockey"],"wikidata":"Q7978892","era":"past","groups":[],"draw":{"sport":"nhl","arena":"total-mortgage-arena"},"demo":"?place=total-mortgage-arena#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"tsongas-center","status":"supported","drawn":"surface","kind":"arena","name":"Tsongas Center","nameJa":"ツォンガス・センター","nameJaFrom":"package","city":"Lowell","cityJa":"ローウェル","country":"US","lat":42.6502,"lon":-71.3132,"sports":["hockey"],"wikidata":"Q2076478","era":"past","groups":[],"draw":{"sport":"nhl","arena":"tsongas-center"},"demo":"?place=tsongas-center#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"verdun-auditorium","status":"supported","drawn":"surface","kind":"arena","name":"Verdun Auditorium","nameJa":"ヴェルダン・オーディトリアム","nameJaFrom":"package","city":"Montreal","cityJa":"モントリオール","country":"CA","lat":45.4625,"lon":-73.56167,"sports":["hockey"],"wikidata":"Q2870805","era":"past","groups":[],"draw":{"sport":"nhl","arena":"verdun-auditorium"},"demo":"?place=verdun-auditorium#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","indoor","rink","venue"]},
  {"id":"rhode-island-auditorium","status":"supported","drawn":"surface","kind":"arena","name":"Rhode Island Auditorium","nameJa":"ロードアイランド・オーディトリアム","nameJaFrom":"package","city":"Providence","cityJa":"プロビデンス","country":"US","lat":41.8507,"lon":-71.4018,"sports":["basketball"],"wikidata":"Q7320897","era":"past","groups":[],"draw":{"sport":"nba","arena":"rhode-island-auditorium"},"demo":"?place=rhode-island-auditorium#atlas","revision":1,"revisedIn":"1.0.0","tags":["arena","court","indoor","venue"]},
  {"id":"korakuen-hall","status":"supported","drawn":"outline","kind":"stadium","name":"Korakuen Hall","nameJa":"後楽園ホール","nameJaFrom":"package","city":"Tokyo","cityJa":"東京","country":"JP","lat":35.70432,"lon":139.75194,"sports":["boxing"],"wikidata":"Q4389857","era":"current","groups":[],"draw":{"sport":"boxing","stadium":"korakuen-hall","crowd":{"real":true}},"demo":"stadiums.html?stadium=korakuen-hall","revision":1,"revisedIn":"1.0.0","tags":["hall","indoor","venue"]},
  {"id":"las-vegas","status":"supported","drawn":"circuit","kind":"circuit","name":"Las Vegas Strip Circuit","nameJa":"ラスベガス・ストリップ・サーキット","nameJaFrom":"package","city":"Paradise","cityJa":"パラダイス","country":"US","lat":36.11003,"lon":-115.16181,"sports":["motor-racing"],"wikidata":"Q113112116","era":"current","groups":["f1"],"demo":"circuits.html?circuit=las-vegas","revision":1,"revisedIn":"1.0.0","tags":["outdoor","race-circuit","venue"]},
  {"id":"arthur-ashe-stadium","status":"working-on","want":"venue","name":"Arthur Ashe Stadium","nameJa":"アーサー・アッシュ・スタジアム","nameJaFrom":"reviewed","city":"New York City","cityJa":"ニューヨーク","country":"US","lat":40.74989,"lon":-73.84703,"sports":["tennis"],"wikidata":"Q609551","capacity":22547,"groups":["tennis"],"ticket":"KYOGIJO-STADIUMS-22","tags":["court","stadium","venue"]},
  {"id":"louis-armstrong-stadium","status":"working-on","want":"venue","name":"Louis Armstrong Stadium","nameJa":"ルイ・アームストロング・スタジアム","nameJaFrom":"reviewed","city":"New York City","cityJa":"ニューヨーク","country":"US","lat":40.75094,"lon":-73.8455,"sports":["tennis"],"wikidata":"Q47487977","capacity":14053,"groups":["tennis"],"ticket":"KYOGIJO-STADIUMS-22","tags":["court","stadium","venue"]},
  {"id":"rod-laver-arena","status":"working-on","want":"venue","name":"Rod Laver Arena","nameJa":"ロッド・レーバー・アリーナ","nameJaFrom":"reviewed","city":"Melbourne","cityJa":"メルボルン","country":"AU","lat":-37.82157,"lon":144.97852,"sports":["tennis"],"wikidata":"Q222878","capacity":14820,"groups":["tennis"],"ticket":"KYOGIJO-STADIUMS-22","tags":["arena","court","venue"]},
  {"id":"margaret-court-arena","status":"working-on","want":"venue","name":"Margaret Court Arena","nameJa":"マーガレット・コート・アリーナ","nameJaFrom":"reviewed","city":"Melbourne","cityJa":"メルボルン","country":"AU","lat":-37.82114,"lon":144.97762,"sports":["tennis"],"wikidata":"Q732679","capacity":7500,"groups":["tennis"],"ticket":"KYOGIJO-STADIUMS-22","tags":["arena","court","venue"]},
  {"id":"john-cain-arena","status":"working-on","want":"venue","name":"John Cain Arena","nameJa":"ジョン・ケイン・アリーナ","nameJaFrom":"reviewed","city":"Melbourne","cityJa":"メルボルン","country":"AU","lat":-37.82278,"lon":144.98187,"sports":["tennis"],"wikidata":"Q1245311","capacity":10300,"groups":["tennis"],"ticket":"KYOGIJO-STADIUMS-22","tags":["arena","court","venue"]},
  {"id":"court-philippe-chatrier","status":"working-on","want":"venue","name":"Court Philippe-Chatrier","nameJa":"フィリップ・シャトリエ・コート","nameJaFrom":"reviewed","city":"Paris","cityJa":"パリ","country":"FR","lat":48.84713,"lon":2.2492,"sports":["tennis"],"wikidata":"Q3026397","capacity":14911,"groups":["tennis"],"ticket":"KYOGIJO-STADIUMS-22","tags":["court","venue"]},
  {"id":"court-suzanne-lenglen","status":"working-on","want":"venue","name":"Court Suzanne-Lenglen","nameJa":"スザンヌ・ランラン・コート","nameJaFrom":"reviewed","city":"Paris","cityJa":"パリ","country":"FR","lat":48.84732,"lon":2.24647,"sports":["tennis"],"wikidata":"Q547549","capacity":10056,"groups":["tennis"],"ticket":"KYOGIJO-STADIUMS-22","tags":["court","venue"]},
  {"id":"centre-court","status":"working-on","want":"venue","name":"Centre Court","nameJa":"センターコート","nameJaFrom":"reviewed","city":"London","cityJa":"ロンドン","country":"GB","lat":51.43372,"lon":-0.21406,"sports":["tennis"],"wikidata":"Q2603183","capacity":15000,"groups":["tennis"],"ticket":"KYOGIJO-STADIUMS-22","tags":["court","venue"]},
  {"id":"no-1-court","status":"working-on","want":"venue","name":"No. 1 Court","nameJa":"No.1コート","nameJaFrom":"reviewed","city":"London","cityJa":"ロンドン","country":"GB","lat":51.43528,"lon":-0.21481,"sports":["tennis"],"wikidata":"Q2306600","capacity":11430,"groups":["tennis"],"ticket":"KYOGIJO-STADIUMS-22","tags":["court","venue"]},
  {"id":"ariake-coliseum","status":"working-on","want":"venue","name":"Ariake Coliseum","nameJa":"有明コロシアム","nameJaFrom":"reviewed","city":"Tokyo","cityJa":"東京","country":"JP","lat":35.63639,"lon":139.79028,"sports":["tennis"],"wikidata":"Q3299452","capacity":10000,"groups":["tennis"],"ticket":"KYOGIJO-STADIUMS-22","tags":["arena","court","venue"]},
  {"id":"state-farm-stadium","status":"wanted","want":"venue","name":"State Farm Stadium","nameJa":"ステートファーム・スタジアム","nameJaFrom":"reviewed","city":"Glendale","cityJa":"グレンデール","country":"US","lat":33.5275,"lon":-112.2625,"sports":["american-football"],"wikidata":"Q756433","capacity":63400,"leagues":["nfl"],"teams":[{"name":"Arizona Cardinals","nameJa":"アリゾナ・カージナルス","league":"nfl"}],"groups":["nfl"],"tags":["stadium","venue"]},
  {"id":"mt-bank-stadium","status":"wanted","want":"venue","name":"M&T Bank Stadium","nameJa":"M&Tバンク・スタジアム","nameJaFrom":"reviewed","city":"Baltimore","cityJa":"ボルチモア","country":"US","lat":39.27806,"lon":-76.62278,"sports":["american-football"],"wikidata":"Q1141336","capacity":71008,"leagues":["nfl"],"teams":[{"name":"Baltimore Ravens","nameJa":"ボルチモア・レイブンズ","league":"nfl"}],"groups":["nfl"],"tags":["stadium","venue"]},
  {"id":"highmark-stadium","status":"wanted","want":"venue","name":"Highmark Stadium","nameJa":"ハイマーク・スタジアム","nameJaFrom":"reviewed","city":"Orchard Park","cityJa":"オーチャードパーク","country":"US","lat":42.77297,"lon":-78.79219,"sports":["american-football"],"wikidata":"Q16251517","leagues":["nfl"],"teams":[{"name":"Buffalo Bills","nameJa":"バッファロー・ビルズ","league":"nfl"}],"groups":["nfl"],"tags":["stadium","venue"]},
  {"id":"bank-of-america-stadium","status":"wanted","want":"venue","name":"Bank of America Stadium","nameJa":"バンク・オブ・アメリカ・スタジアム","nameJaFrom":"reviewed","city":"Charlotte","cityJa":"シャーロット","country":"US","lat":35.22583,"lon":-80.85278,"sports":["american-football"],"wikidata":"Q806673","capacity":73778,"leagues":["nfl"],"teams":[{"name":"Carolina Panthers","nameJa":"カロライナ・パンサーズ","league":"nfl"}],"groups":["nfl"],"tags":["stadium","venue"]},
  {"id":"soldier-field","status":"wanted","want":"venue","name":"Soldier Field","nameJa":"ソルジャー・フィールド","nameJaFrom":"reviewed","city":"Chicago","cityJa":"シカゴ","country":"US","lat":41.8625,"lon":-87.61667,"sports":["american-football"],"wikidata":"Q1132413","leagues":["nfl"],"teams":[{"name":"Chicago Bears","nameJa":"シカゴ・ベアーズ","league":"nfl"}],"groups":["nfl"],"tags":["stadium","venue"]},
  {"id":"paycor-stadium","status":"wanted","want":"venue","name":"Paycor Stadium","nameJa":"ペイコー・スタジアム","nameJaFrom":"reviewed","city":"Cincinnati","cityJa":"シンシナティ","country":"US","lat":39.09544,"lon":-84.51604,"sports":["american-football"],"wikidata":"Q1632294","capacity":65515,"leagues":["nfl"],"teams":[{"name":"Cincinnati Bengals","nameJa":"シンシナティ・ベンガルズ","league":"nfl"}],"groups":["nfl"],"tags":["stadium","venue"]},
  {"id":"huntington-bank-field","status":"wanted","want":"venue","name":"Huntington Bank Field","nameJa":"ハンティントン・バンク・フィールド","nameJaFrom":"reviewed","city":"Cleveland","cityJa":"クリーブランド","country":"US","lat":41.50611,"lon":-81.69944,"sports":["american-football"],"wikidata":"Q1100756","capacity":71516,"leagues":["nfl"],"teams":[{"name":"Cleveland Browns","nameJa":"クリーブランド・ブラウンズ","league":"nfl"}],"groups":["nfl"],"tags":["stadium","venue"]},
  {"id":"empower-field-at-mile-high","status":"wanted","want":"venue","name":"Empower Field at Mile High","nameJa":"エンパワー・フィールド・アット・マイル・ハイ","nameJaFrom":"reviewed","city":"Denver","cityJa":"デンバー","country":"US","lat":39.74389,"lon":-105.02,"sports":["american-football"],"wikidata":"Q1046135","capacity":76125,"leagues":["nfl"],"teams":[{"name":"Denver Broncos","nameJa":"デンバー・ブロンコス","league":"nfl"}],"groups":["nfl"],"tags":["stadium","venue"]},
  {"id":"ford-field","status":"wanted","want":"venue","name":"Ford Field","nameJa":"フォード・フィールド","nameJaFrom":"reviewed","city":"Detroit","cityJa":"デトロイト","country":"US","lat":42.34,"lon":-83.04556,"sports":["american-football"],"wikidata":"Q1142586","leagues":["nfl"],"teams":[{"name":"Detroit Lions","nameJa":"デトロイト・ライオンズ","league":"nfl"}],"groups":["nfl"],"tags":["stadium","venue"]},
  {"id":"lambeau-field","status":"wanted","want":"venue","name":"Lambeau Field","nameJa":"ランボー・フィールド","nameJaFrom":"reviewed","city":"Green Bay","cityJa":"グリーンベイ","country":"US","lat":44.50139,"lon":-88.06222,"sports":["american-football"],"wikidata":"Q860790","capacity":80750,"leagues":["nfl"],"teams":[{"name":"Green Bay Packers","nameJa":"グリーンベイ・パッカーズ","league":"nfl"}],"groups":["nfl"],"tags":["stadium","venue"]},
  {"id":"lucas-oil-stadium","status":"wanted","want":"venue","name":"Lucas Oil Stadium","nameJa":"ルーカス・オイル・スタジアム","nameJaFrom":"reviewed","city":"Indianapolis","cityJa":"インディアナポリス","country":"US","lat":39.76006,"lon":-86.16381,"sports":["american-football"],"wikidata":"Q867160","capacity":62421,"leagues":["nfl"],"teams":[{"name":"Indianapolis Colts","nameJa":"インディアナポリス・コルツ","league":"nfl"}],"groups":["nfl"],"tags":["stadium","venue"]},
  {"id":"everbank-stadium","status":"wanted","want":"venue","name":"EverBank Stadium","nameJa":"エバーバンク・スタジアム","nameJaFrom":"reviewed","city":"Jacksonville","cityJa":"ジャクソンビル","country":"US","lat":30.32389,"lon":-81.6375,"sports":["american-football"],"wikidata":"Q635117","capacity":67246,"leagues":["nfl"],"teams":[{"name":"Jacksonville Jaguars","nameJa":"ジャクソンビル・ジャガーズ","league":"nfl"}],"groups":["nfl"],"tags":["stadium","venue"]},
  {"id":"allegiant-stadium","status":"wanted","want":"venue","name":"Allegiant Stadium","nameJa":"アレジアント・スタジアム","nameJaFrom":"reviewed","city":"Paradise","country":"US","lat":36.09078,"lon":-115.183,"sports":["american-football"],"wikidata":"Q27768421","capacity":65000,"leagues":["nfl"],"teams":[{"name":"Las Vegas Raiders","nameJa":"ラスベガス・レイダース","league":"nfl"}],"groups":["nfl"],"cityJa":"パラダイス","tags":["stadium","venue"]},
  {"id":"us-bank-stadium","status":"wanted","want":"venue","name":"U.S. Bank Stadium","nameJa":"USバンク・スタジアム","nameJaFrom":"reviewed","city":"Minneapolis","cityJa":"ミネアポリス","country":"US","lat":44.97389,"lon":-93.25806,"sports":["american-football"],"wikidata":"Q7929512","capacity":70000,"leagues":["nfl"],"teams":[{"name":"Minnesota Vikings","nameJa":"ミネソタ・バイキングス","league":"nfl"}],"groups":["nfl"],"tags":["stadium","venue"]},
  {"id":"caesars-superdome","status":"wanted","want":"venue","name":"Caesars Superdome","nameJa":"シーザーズ・スーパードーム","nameJaFrom":"reviewed","city":"New Orleans","cityJa":"ニューオーリンズ","country":"US","lat":29.95083,"lon":-90.08111,"sports":["american-football"],"wikidata":"Q756452","capacity":75167,"leagues":["nfl"],"teams":[{"name":"New Orleans Saints","nameJa":"ニューオーリンズ・セインツ","league":"nfl"}],"groups":["nfl"],"tags":["stadium","venue"]},
  {"id":"acrisure-stadium","status":"wanted","want":"venue","name":"Acrisure Stadium","nameJa":"アクリシュア・スタジアム","nameJaFrom":"reviewed","city":"Pittsburgh","cityJa":"ピッツバーグ","country":"US","lat":40.44667,"lon":-80.01583,"sports":["american-football"],"wikidata":"Q1067148","capacity":65500,"leagues":["nfl"],"teams":[{"name":"Pittsburgh Steelers","nameJa":"ピッツバーグ・スティーラーズ","league":"nfl"}],"groups":["nfl"],"tags":["stadium","venue"]},
  {"id":"raymond-james-stadium","status":"wanted","want":"venue","name":"Raymond James Stadium","nameJa":"レイモンド・ジェームス・スタジアム","nameJaFrom":"reviewed","city":"Tampa","cityJa":"タンパ","country":"US","lat":27.97583,"lon":-82.50333,"sports":["american-football"],"wikidata":"Q1141343","capacity":65890,"leagues":["nfl"],"teams":[{"name":"Tampa Bay Buccaneers","nameJa":"タンパベイ・バッカニアーズ","league":"nfl"}],"groups":["nfl"],"tags":["stadium","venue"]},
  {"id":"nissan-stadium-nashville","status":"wanted","want":"venue","name":"Nissan Stadium","nameJa":"ニッサン・スタジアム","nameJaFrom":"reviewed","city":"Nashville","cityJa":"ナッシュビル","country":"US","lat":36.16639,"lon":-86.77139,"sports":["american-football"],"wikidata":"Q1142992","capacity":67700,"leagues":["nfl"],"teams":[{"name":"Tennessee Titans","nameJa":"テネシー・タイタンズ","league":"nfl"}],"groups":["nfl"],"tags":["stadium","venue"]},
  {"id":"northwest-stadium","status":"wanted","want":"venue","name":"Northwest Stadium","nameJa":"ノースウェスト・スタジアム","nameJaFrom":"reviewed","city":"Landover","cityJa":"ランドーバー","country":"US","lat":38.90778,"lon":-76.86444,"sports":["american-football"],"wikidata":"Q583085","capacity":64000,"leagues":["nfl"],"teams":[{"name":"Washington Commanders","nameJa":"ワシントン・コマンダーズ","league":"nfl"}],"groups":["nfl"],"tags":["stadium","venue"]},
  {"id":"mcmahon-stadium","status":"wanted","want":"venue","name":"McMahon Stadium","nameJa":"マクマーン・スタジアム","nameJaFrom":"reviewed","city":"Calgary","cityJa":"カルガリー","country":"CA","lat":51.07033,"lon":-114.12139,"sports":["canadian-football"],"wikidata":"Q1810204","capacity":37317,"leagues":["cfl"],"teams":[{"name":"Calgary Stampeders","nameJa":"カルガリー・スタンピーダーズ","league":"cfl"}],"groups":["cfl"],"tags":["stadium","venue"]},
  {"id":"commonwealth-stadium","status":"wanted","want":"venue","name":"Commonwealth Stadium","nameJa":"コモンウェルス・スタジアム","nameJaFrom":"reviewed","city":"Edmonton","cityJa":"エドモントン","country":"CA","lat":53.55972,"lon":-113.47611,"sports":["canadian-football"],"wikidata":"Q130381","capacity":56302,"leagues":["cfl"],"teams":[{"name":"Edmonton Elks","nameJa":"エドモントン・エルクス","league":"cfl"}],"groups":["cfl"],"tags":["stadium","venue"]},
  {"id":"mosaic-stadium","status":"wanted","want":"venue","name":"Mosaic Stadium","nameJa":"モザイク・スタジアム","nameJaFrom":"reviewed","city":"Regina","cityJa":"レジャイナ","country":"CA","lat":50.4505,"lon":-104.633,"sports":["canadian-football"],"wikidata":"Q7011148","capacity":33000,"leagues":["cfl"],"teams":[{"name":"Saskatchewan Roughriders","nameJa":"サスカチュワン・ラフライダーズ","league":"cfl"}],"groups":["cfl"],"tags":["stadium","venue"]},
  {"id":"princess-auto-stadium","status":"wanted","want":"venue","name":"Princess Auto Stadium","nameJa":"プリンセス・オート・スタジアム","nameJaFrom":"reviewed","city":"Winnipeg","cityJa":"ウィニペグ","country":"CA","lat":49.80778,"lon":-97.14306,"sports":["canadian-football"],"wikidata":"Q1671788","capacity":33422,"leagues":["cfl"],"teams":[{"name":"Winnipeg Blue Bombers","nameJa":"ウィニペグ・ブルーボマーズ","league":"cfl"}],"groups":["cfl"],"tags":["stadium","venue"]},
  {"id":"hamilton-stadium","status":"wanted","want":"venue","name":"Hamilton Stadium","nameJa":"ハミルトン・スタジアム","nameJaFrom":"reviewed","city":"Hamilton","cityJa":"ハミルトン","country":"CA","lat":43.2526,"lon":-79.8302,"sports":["canadian-football"],"wikidata":"Q7008048","capacity":22500,"leagues":["cfl"],"teams":[{"name":"Hamilton Tiger-Cats","nameJa":"ハミルトン・タイガーキャッツ","league":"cfl"}],"groups":["cfl"],"tags":["stadium","venue"]},
  {"id":"td-place-stadium","status":"wanted","want":"venue","name":"TD Place Stadium","nameJa":"TDプレイス・スタジアム","nameJaFrom":"reviewed","city":"Ottawa","cityJa":"オタワ","country":"CA","lat":45.39818,"lon":-75.68365,"sports":["canadian-football"],"wikidata":"Q1442809","capacity":24000,"leagues":["cfl"],"teams":[{"name":"Ottawa Redblacks","nameJa":"オタワ・レッドブラックス","league":"cfl"}],"groups":["cfl"],"tags":["stadium","venue"]},
  {"id":"percival-molson-memorial-stadium","status":"wanted","want":"venue","name":"Percival Molson Memorial Stadium","nameJa":"パーシバル・モルソン・メモリアル・スタジアム","nameJaFrom":"reviewed","city":"Montreal","cityJa":"モントリオール","country":"CA","lat":45.51008,"lon":-73.58067,"sports":["canadian-football"],"wikidata":"Q732147","capacity":25012,"leagues":["cfl"],"teams":[{"name":"Montreal Alouettes","nameJa":"モントリオール・アルエッツ","league":"cfl"}],"groups":["cfl"],"tags":["stadium","venue"]},
  {"id":"lords","status":"wanted","want":"venue","name":"Lord's","nameJa":"ローズ・クリケット・グラウンド","nameJaFrom":"reviewed","city":"London","cityJa":"ロンドン","country":"GB","lat":51.5294,"lon":-0.1727,"sports":["cricket"],"wikidata":"Q331613","capacity":31100,"groups":["cricket"],"tags":["oval","pitch","stadium","venue"]},
  {"id":"melbourne-cricket-ground","status":"wanted","want":"venue","name":"Melbourne Cricket Ground","nameJa":"メルボルン・クリケット・グラウンド","nameJaFrom":"reviewed","city":"Melbourne","cityJa":"メルボルン","country":"AU","lat":-37.81994,"lon":144.98345,"sports":["cricket","australian-football"],"wikidata":"Q330136","capacity":100024,"groups":["cricket"],"tags":["multipurpose","oval","pitch","stadium","venue"]},
  {"id":"eden-gardens","status":"wanted","want":"venue","name":"Eden Gardens","nameJa":"イーデン・ガーデンズ","nameJaFrom":"reviewed","city":"Kolkata","cityJa":"コルカタ","country":"IN","lat":22.56444,"lon":88.34333,"sports":["cricket"],"wikidata":"Q2035004","capacity":68000,"groups":["cricket"],"tags":["oval","pitch","stadium","venue"]},
  {"id":"narendra-modi-stadium","status":"wanted","want":"venue","name":"Narendra Modi Stadium","nameJa":"ナレンドラ・モディ・スタジアム","nameJaFrom":"reviewed","country":"IN","lat":23.09167,"lon":72.5975,"sports":["cricket"],"wikidata":"Q3531421","capacity":132000,"groups":["cricket"],"missing":{"city":"Ahmedabad is neither among the places Wikidata says the venue is in (P131) nor in the venue's row of a list article"},"tags":["oval","pitch","stadium","venue"]},
  {"id":"the-oval","status":"wanted","want":"venue","name":"The Oval","nameJa":"ジ・オーバル","nameJaFrom":"reviewed","city":"London","cityJa":"ロンドン","country":"GB","lat":51.48372,"lon":-0.11498,"sports":["cricket"],"wikidata":"Q1155836","capacity":23500,"groups":["cricket"],"tags":["oval","pitch","stadium","venue"]},
  {"id":"wankhede-stadium","status":"wanted","want":"venue","name":"Wankhede Stadium","nameJa":"ワンケデ・スタジアム","nameJaFrom":"reviewed","city":"Mumbai","cityJa":"ムンバイ","country":"IN","lat":18.93892,"lon":72.82572,"sports":["cricket"],"wikidata":"Q177067","capacity":33108,"groups":["cricket"],"tags":["oval","pitch","stadium","venue"]},
  {"id":"sydney-cricket-ground","status":"wanted","want":"venue","name":"Sydney Cricket Ground","nameJa":"シドニー・クリケット・グラウンド","nameJaFrom":"reviewed","city":"Sydney","cityJa":"シドニー","country":"AU","lat":-33.89167,"lon":151.22472,"sports":["cricket","australian-football"],"wikidata":"Q856393","capacity":43649,"groups":["cricket"],"tags":["multipurpose","oval","pitch","stadium","venue"]},
  {"id":"adelaide-oval","status":"wanted","want":"venue","name":"Adelaide Oval","nameJa":"アデレード・オーバル","nameJaFrom":"reviewed","city":"Adelaide","cityFrom":"https://www.adelaideoval.com.au/contact-us","country":"AU","lat":-34.91556,"lon":138.59611,"sports":["cricket","australian-football"],"wikidata":"Q2462430","capacity":53500,"groups":["cricket"],"tags":["multipurpose","oval","pitch","stadium","venue"]},
  {"id":"newlands-cricket-ground","status":"wanted","want":"venue","name":"Newlands Cricket Ground","nameJa":"ニューランズ・クリケット・グラウンド","nameJaFrom":"reviewed","city":"Cape Town","cityJa":"ケープタウン","country":"ZA","lat":-33.9737,"lon":18.46893,"sports":["cricket"],"wikidata":"Q3045283","capacity":25000,"groups":["cricket"],"tags":["oval","pitch","stadium","venue"]},
  {"id":"old-trafford-cricket-ground","status":"wanted","want":"venue","name":"Old Trafford Cricket Ground","nameJa":"オールド・トラッフォード・クリケット・グラウンド","nameJaFrom":"reviewed","city":"Manchester","cityFrom":"https://cricket.lancashirecricket.co.uk/club/find-us/","country":"GB","lat":53.45639,"lon":-2.28667,"sports":["cricket"],"wikidata":"Q1572215","capacity":19000,"groups":["cricket"],"cityJa":"マンチェスター","tags":["oval","pitch","stadium","venue"]},
  {"id":"twickenham-stadium","status":"wanted","want":"venue","name":"Twickenham Stadium","nameJa":"トゥイッケナム・スタジアム","nameJaFrom":"reviewed","city":"London","cityJa":"ロンドン","country":"GB","lat":51.45611,"lon":-0.34167,"sports":["rugby"],"wikidata":"Q209725","capacity":82000,"groups":["rugby"],"tags":["pitch","stadium","venue"]},
  {"id":"eden-park","status":"wanted","want":"venue","name":"Eden Park","nameJa":"イーデン・パーク","nameJaFrom":"reviewed","city":"Auckland","cityFrom":"https://www.edenpark.co.nz/","country":"NZ","lat":-36.87528,"lon":174.745,"sports":["rugby","cricket"],"wikidata":"Q312411","capacity":50000,"groups":["rugby"],"tags":["multipurpose","oval","pitch","stadium","venue"]},
  {"id":"millennium-stadium","status":"wanted","want":"venue","name":"Millennium Stadium","nameJa":"ミレニアム・スタジアム","nameJaFrom":"wikidata","city":"Cardiff","cityJa":"カーディフ","country":"GB","lat":51.47806,"lon":-3.1825,"sports":["rugby"],"wikidata":"Q204496","capacity":73931,"groups":["rugby"],"tags":["pitch","stadium","venue"]},
  {"id":"murrayfield-stadium","status":"wanted","want":"venue","name":"Murrayfield Stadium","nameJa":"マレーフィールド・スタジアム","nameJaFrom":"reviewed","city":"Edinburgh","cityJa":"エディンバラ","country":"GB","lat":55.94223,"lon":-3.24092,"sports":["rugby"],"wikidata":"Q1024926","capacity":67144,"groups":["rugby"],"tags":["pitch","stadium","venue"]},
  {"id":"aviva-stadium","status":"wanted","want":"venue","name":"Aviva Stadium","nameJa":"アビバ・スタジアム","nameJaFrom":"reviewed","city":"Dublin","cityJa":"ダブリン","country":"IE","lat":53.33496,"lon":-6.22825,"sports":["rugby","soccer"],"wikidata":"Q244402","capacity":51700,"groups":["rugby"],"tags":["multipurpose","pitch","stadium","venue"]},
  {"id":"ellis-park-stadium","status":"wanted","want":"venue","name":"Ellis Park Stadium","nameJa":"エリス・パーク・スタジアム","nameJaFrom":"reviewed","country":"ZA","lat":-26.1975,"lon":28.06083,"sports":["rugby"],"wikidata":"Q182081","capacity":62567,"groups":["rugby"],"missing":{"city":"Johannesburg is neither among the places Wikidata says the venue is in (P131) nor in the venue's row of a list article"},"tags":["pitch","stadium","venue"]},
  {"id":"hanazono-rugby-stadium","status":"wanted","want":"venue","name":"Hanazono Rugby Stadium","nameJa":"東大阪市花園ラグビー場","nameJaFrom":"reviewed","country":"JP","lat":34.66894,"lon":135.62639,"sports":["rugby"],"wikidata":"Q1267545","capacity":30000,"groups":["rugby"],"missing":{"city":"Higashiōsaka is neither among the places Wikidata says the venue is in (P131) nor in the venue's row of a list article"},"tags":["pitch","stadium","venue"]},
  {"id":"chichibunomiya-rugby-stadium","status":"wanted","want":"venue","name":"Chichibunomiya Rugby Stadium","nameJa":"秩父宮ラグビー場","nameJaFrom":"reviewed","city":"Tokyo","cityJa":"東京","country":"JP","lat":35.6726,"lon":139.71817,"sports":["rugby"],"wikidata":"Q631237","capacity":24871,"groups":["rugby"],"tags":["pitch","stadium","venue"]},
  {"id":"croke-park","status":"wanted","want":"venue","name":"Croke Park","nameJa":"クローク・パーク","nameJaFrom":"reviewed","city":"Dublin","cityJa":"ダブリン","country":"IE","lat":53.36083,"lon":-6.25111,"sports":["gaelic-games"],"wikidata":"Q478225","capacity":82300,"groups":["football-codes"],"tags":["pitch","stadium","venue"]},
  {"id":"optus-stadium","status":"wanted","want":"venue","name":"Perth Stadium","nameJa":"パース・スタジアム","nameJaFrom":"wikidata","country":"AU","lat":-31.9511,"lon":115.8891,"sports":["australian-football","cricket"],"wikidata":"Q7170896","capacity":60000,"groups":["football-codes"],"missing":{"city":"Perth is neither among the places Wikidata says the venue is in (P131) nor in the venue's row of a list article"},"tags":["multipurpose","oval","pitch","stadium","venue"]},
  {"id":"marvel-stadium","status":"wanted","want":"venue","name":"Docklands Stadium","nameJa":"ドックランズ・スタジアム","nameJaFrom":"wikidata","city":"Melbourne","cityJa":"メルボルン","country":"AU","lat":-37.81639,"lon":144.9475,"sports":["australian-football"],"wikidata":"Q917998","capacity":56771,"groups":["football-codes"],"tags":["oval","pitch","stadium","venue"]},
  {"id":"the-gabba","status":"wanted","want":"venue","name":"The Gabba","nameJa":"ザ・ガバ","nameJaFrom":"reviewed","city":"Brisbane","cityJa":"ブリスベン","country":"AU","lat":-27.48583,"lon":153.03806,"sports":["cricket","australian-football"],"wikidata":"Q2462392","capacity":42000,"groups":["football-codes"],"tags":["multipurpose","oval","pitch","stadium","venue"]},
  {"id":"osaka-prefectural-gymnasium","status":"wanted","want":"venue","name":"Osaka Prefectural Gymnasium","nameJa":"大阪府立体育会館","nameJaFrom":"reviewed","city":"Osaka","cityJa":"大阪","country":"JP","lat":34.66257,"lon":135.49917,"sports":["budo"],"wikidata":"Q7105594","capacity":8000,"groups":["budo-halls"],"tags":["hall","indoor","venue"]},
  {"id":"aichi-international-arena","status":"wanted","want":"venue","name":"Aichi International Arena","nameJa":"IGアリーナ","nameJaFrom":"wikidata","city":"Nagoya","cityJa":"名古屋","country":"JP","lat":35.19,"lon":136.9027,"sports":["budo"],"wikidata":"Q124460245","capacity":17000,"groups":["budo-halls"],"tags":["arena","hall","indoor","venue"]},
  {"id":"fukuoka-kokusai-center","status":"wanted","want":"venue","name":"Fukuoka Kokusai Center","nameJa":"福岡国際センター","nameJaFrom":"reviewed","city":"Fukuoka","cityJa":"福岡","country":"JP","lat":33.60317,"lon":130.40133,"sports":["budo"],"wikidata":"Q11592190","groups":["budo-halls"],"tags":["hall","indoor","venue"]},
  {"id":"beijing-national-stadium","status":"wanted","want":"venue","name":"Beijing National Stadium","nameJa":"北京国家体育場","nameJaFrom":"reviewed","city":"Beijing","cityJa":"北京","country":"CN","lat":39.99154,"lon":116.39048,"sports":["athletics","soccer"],"wikidata":"Q133525","capacity":80000,"groups":["olympic"],"tags":["athletics-track","multipurpose","pitch","stadium","venue"]},
  {"id":"london-stadium","status":"wanted","want":"venue","name":"London Stadium","nameJa":"ロンドン・スタジアム","nameJaFrom":"reviewed","city":"London","cityJa":"ロンドン","country":"GB","lat":51.53861,"lon":-0.01639,"sports":["athletics","soccer"],"wikidata":"Q172190","capacity":62500,"groups":["olympic"],"tags":["athletics-track","multipurpose","pitch","stadium","venue"]},
  {"id":"los-angeles-memorial-coliseum","status":"wanted","want":"venue","name":"Los Angeles Memorial Coliseum","nameJa":"ロサンゼルス・メモリアル・コロシアム","nameJaFrom":"reviewed","city":"Los Angeles","cityJa":"ロサンゼルス","country":"US","lat":34.01417,"lon":-118.28778,"sports":["athletics","american-football"],"wikidata":"Q849784","capacity":77500,"groups":["olympic"],"tags":["athletics-track","multipurpose","stadium","venue"]},
  {"id":"athens-olympic-stadium","status":"wanted","want":"venue","name":"Athens Olympic Stadium","nameJa":"アテネ・オリンピック・スタジアム","nameJaFrom":"reviewed","city":"Marousi","cityFrom":"https://www.oaka.com.gr/","country":"GR","lat":38.03611,"lon":23.7875,"sports":["athletics","soccer"],"wikidata":"Q189663","capacity":69618,"groups":["olympic"],"tags":["athletics-track","multipurpose","pitch","stadium","venue"]},
  {"id":"estadi-olimpic-lluis-companys","status":"wanted","want":"venue","name":"Estadi Olímpic Lluís Companys","nameJa":"エスタディ・オリンピック・リュイス・コンパニス","nameJaFrom":"reviewed","city":"Barcelona","cityJa":"バルセロナ","country":"ES","lat":41.36472,"lon":2.15556,"sports":["athletics","soccer"],"wikidata":"Q275715","capacity":55926,"groups":["olympic"],"tags":["athletics-track","multipurpose","pitch","stadium","venue"]},
  {"id":"hayward-field","status":"wanted","want":"venue","name":"Hayward Field","nameJa":"ヘイワード・フィールド","nameJaFrom":"reviewed","city":"Eugene","cityJa":"ユージーン","country":"US","lat":44.0423,"lon":-123.071,"sports":["athletics"],"wikidata":"Q1568417","capacity":10500,"groups":["olympic"],"tags":["athletics-track","stadium","venue"]},
  {"id":"letzigrund","status":"wanted","want":"venue","name":"Letzigrund","nameJa":"レッツィグルント","nameJaFrom":"reviewed","country":"CH","lat":47.38279,"lon":8.5038,"sports":["athletics","soccer"],"wikidata":"Q207623","capacity":25000,"groups":["olympic"],"missing":{"city":"Zürich is neither among the places Wikidata says the venue is in (P131) nor in the venue's row of a list article"},"tags":["athletics-track","multipurpose","pitch","stadium","venue"]},
  {"id":"bislett-stadium","status":"wanted","want":"venue","name":"Bislett Stadium","nameJa":"ビスレット・スタジアム","nameJaFrom":"reviewed","city":"Oslo","cityFrom":"https://www.oslo.kommune.no/natur-kultur-og-fritid/idrett/idrettsanlegg/bislett-stadion/","country":"NO","lat":59.92472,"lon":10.73333,"sports":["athletics"],"wikidata":"Q866409","capacity":15400,"groups":["olympic"],"tags":["athletics-track","stadium","venue"]},
  {"id":"michigan-stadium","status":"wanted","want":"venue","name":"Michigan Stadium","nameJa":"ミシガン・スタジアム","nameJaFrom":"reviewed","city":"Ann Arbor","cityJa":"アナーバー","country":"US","lat":42.26583,"lon":-83.74861,"sports":["american-football"],"wikidata":"Q1640118","capacity":107601,"groups":["college-football"],"tags":["stadium","venue"]},
  {"id":"beaver-stadium","status":"wanted","want":"venue","name":"Beaver Stadium","nameJa":"ビーバー・スタジアム","nameJaFrom":"reviewed","country":"US","lat":40.81222,"lon":-77.85611,"sports":["american-football"],"wikidata":"Q692816","capacity":106572,"groups":["college-football"],"missing":{"city":"State College is neither among the places Wikidata says the venue is in (P131) nor in the venue's row of a list article"},"tags":["stadium","venue"]},
  {"id":"ohio-stadium","status":"wanted","want":"venue","name":"Ohio Stadium","nameJa":"オハイオ・スタジアム","nameJaFrom":"reviewed","city":"Columbus","cityJa":"コロンバス","country":"US","lat":40.00167,"lon":-83.01972,"sports":["american-football"],"wikidata":"Q774694","capacity":102780,"groups":["college-football"],"tags":["stadium","venue"]},
  {"id":"kyle-field","status":"wanted","want":"venue","name":"Kyle Field","nameJa":"カイル・フィールド","nameJaFrom":"reviewed","city":"College Station","cityFrom":"https://12thman.com/facilities/kyle-field/","country":"US","lat":30.60992,"lon":-96.34052,"sports":["american-football"],"wikidata":"Q945223","capacity":102733,"groups":["college-football"],"tags":["stadium","venue"]},
  {"id":"neyland-stadium","status":"wanted","want":"venue","name":"Neyland Stadium","nameJa":"ニーランド・スタジアム","nameJaFrom":"reviewed","city":"Knoxville","cityJa":"ノックスビル","country":"US","lat":35.955,"lon":-83.925,"sports":["american-football"],"wikidata":"Q1984022","capacity":102455,"groups":["college-football"],"tags":["stadium","venue"]},
  {"id":"tiger-stadium-lsu","status":"wanted","want":"venue","name":"Tiger Stadium (LSU)","nameJa":"タイガー・スタジアム（LSU）","nameJaFrom":"reviewed","city":"Baton Rouge","cityJa":"バトンルージュ","country":"US","lat":30.41194,"lon":-91.18556,"sports":["american-football"],"wikidata":"Q1594708","capacity":102321,"groups":["college-football"],"tags":["stadium","venue"]},
  {"id":"jamsil-baseball-stadium","status":"wanted","want":"venue","name":"Jamsil Baseball Stadium","nameJa":"蚕室野球場","nameJaFrom":"reviewed","city":"Seoul","cityJa":"ソウル","country":"KR","lat":37.51239,"lon":127.07197,"sports":["baseball"],"wikidata":"Q490616","capacity":30265,"groups":["baseball-world"],"tags":["ballpark","stadium","venue"]},
  {"id":"gocheok-sky-dome","status":"wanted","want":"venue","name":"Gocheok Sky Dome","nameJa":"高尺スカイドーム","nameJaFrom":"reviewed","city":"Seoul","cityJa":"ソウル","country":"KR","lat":37.49833,"lon":126.86667,"sports":["baseball"],"wikidata":"Q10855359","groups":["baseball-world"],"tags":["ballpark","stadium","venue"]},
  {"id":"taipei-dome","status":"wanted","want":"venue","name":"Taipei Dome","nameJa":"台北ドーム","nameJaFrom":"reviewed","city":"Taipei","cityJa":"台北","country":"TW","lat":25.04233,"lon":121.5601,"sports":["baseball"],"wikidata":"Q858333","capacity":40000,"groups":["baseball-world"],"tags":["ballpark","stadium","venue"]},
  {"id":"estadio-latinoamericano","status":"wanted","want":"venue","name":"Estadio Latinoamericano","nameJa":"エスタディオ・ラティーノアメリカーノ","nameJaFrom":"reviewed","city":"Havana","cityJa":"ハバナ","country":"CU","lat":23.11833,"lon":-82.37611,"sports":["baseball"],"wikidata":"Q1369326","capacity":55000,"groups":["baseball-world"],"tags":["ballpark","stadium","venue"]},
  {"id":"thialf","status":"wanted","want":"venue","name":"Thialf","nameJa":"ティアルフ","nameJaFrom":"reviewed","city":"Heerenveen","cityJa":"ヘーレンフェーン","country":"NL","lat":52.93889,"lon":5.9425,"sports":["skating"],"wikidata":"Q1371953","capacity":12500,"groups":["ice-and-water"],"tags":["indoor","oval","rink","venue"]},
  {"id":"olympic-oval-calgary","status":"wanted","want":"venue","name":"Olympic Oval (Calgary)","nameJa":"オリンピック・オーバル","nameJaFrom":"reviewed","country":"CA","lat":51.07694,"lon":-114.13556,"sports":["skating"],"wikidata":"Q1341643","capacity":4000,"groups":["ice-and-water"],"missing":{"city":"Calgary is neither among the places Wikidata says the venue is in (P131) nor in the venue's row of a list article"},"tags":["indoor","oval","rink","venue"]},
  {"id":"utah-olympic-oval","status":"wanted","want":"venue","name":"Utah Olympic Oval","nameJa":"ユタ・オリンピック・オーバル","nameJaFrom":"reviewed","city":"Kearns","cityFrom":"https://utaholympiclegacy.org/","country":"US","lat":40.64778,"lon":-112.00889,"sports":["skating"],"wikidata":"Q1369595","capacity":3000,"groups":["ice-and-water"],"tags":["indoor","oval","rink","venue"]},
  {"id":"london-aquatics-centre","status":"wanted","want":"venue","name":"London Aquatics Centre","nameJa":"ロンドン・アクアティクス・センター","nameJaFrom":"reviewed","city":"London","cityJa":"ロンドン","country":"GB","lat":51.53972,"lon":-0.01056,"sports":["swimming"],"wikidata":"Q308874","capacity":17500,"groups":["ice-and-water"],"tags":["indoor","swimming-pool","venue"]},
  {"id":"beijing-national-aquatics-center","status":"wanted","want":"venue","name":"Water Cube","nameJa":"北京国家水泳センター","nameJaFrom":"reviewed","city":"Beijing","cityJa":"北京","country":"CN","lat":39.99167,"lon":116.38417,"sports":["swimming","curling"],"wikidata":"Q244877","capacity":17000,"groups":["ice-and-water"],"tags":["indoor","multipurpose","swimming-pool","venue"]},
  {"id":"tokyo-aquatics-centre","status":"wanted","want":"venue","name":"Tokyo Aquatics Centre","nameJa":"東京アクアティクスセンター","nameJaFrom":"reviewed","city":"Tokyo","cityJa":"東京","country":"JP","lat":35.6511,"lon":139.8151,"sports":["swimming"],"wikidata":"Q65038183","groups":["ice-and-water"],"tags":["indoor","swimming-pool","venue"]},
  {"id":"duna-arena","status":"wanted","want":"venue","name":"Danube Arena","nameJa":"ドナウ・アリーナ","nameJaFrom":"reviewed","city":"Budapest","cityJa":"ブダペスト","country":"HU","lat":47.54083,"lon":19.06222,"sports":["swimming"],"wikidata":"Q25454740","capacity":12880,"groups":["ice-and-water"],"tags":["indoor","swimming-pool","venue"]},
  {"id":"mgm-grand-garden-arena","status":"wanted","want":"venue","name":"MGM Grand Garden Arena","nameJa":"MGMグランド・ガーデン・アリーナ","nameJaFrom":"reviewed","country":"US","lat":36.10481,"lon":-115.16861,"sports":["boxing"],"wikidata":"Q717472","capacity":17157,"groups":["indoor"],"missing":{"city":"Paradise is neither among the places Wikidata says the venue is in (P131) nor in the venue's row of a list article"},"tags":["arena","indoor","venue"]},
  {"id":"maracanazinho","status":"wanted","want":"venue","name":"Ginásio do Maracanãzinho","nameJa":"マラカナンジーニョ","nameJaFrom":"reviewed","country":"BR","lat":-22.91391,"lon":-43.22933,"sports":["volleyball"],"wikidata":"Q1300456","capacity":11800,"groups":["indoor"],"missing":{"city":"Rio de Janeiro is neither among the places Wikidata says the venue is in (P131) nor in the venue's row of a list article"},"tags":["arena","court","indoor","venue"]},
  {"id":"istora-gelora-bung-karno","status":"wanted","want":"venue","name":"Istora Gelora Bung Karno","nameJa":"イストラ・ゲロラ・ブン・カルノ","nameJaFrom":"reviewed","country":"ID","lat":-6.22033,"lon":106.80625,"sports":["badminton"],"wikidata":"Q15108473","capacity":7166,"groups":["indoor"],"missing":{"city":"Jakarta is neither among the places Wikidata says the venue is in (P131) nor in the venue's row of a list article"},"tags":["arena","court","indoor","venue"]},
  {"id":"lanxess-arena","status":"wanted","want":"venue","name":"Lanxess Arena","nameJa":"ランクセス・アレーナ","nameJaFrom":"wikidata","city":"Cologne","cityJa":"ケルン","country":"DE","lat":50.93843,"lon":6.9829,"sports":["handball","hockey"],"wikidata":"Q310525","capacity":20000,"groups":["indoor"],"tags":["arena","court","indoor","multipurpose","rink","venue"]},
  {"id":"ariake-arena","status":"wanted","want":"venue","name":"Ariake Arena","nameJa":"有明アリーナ","nameJaFrom":"reviewed","city":"Tokyo","cityJa":"東京","country":"JP","lat":35.6434,"lon":139.7943,"sports":["volleyball"],"wikidata":"Q28068157","groups":["indoor"],"tags":["arena","court","indoor","venue"]},
  {"id":"albert-park-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Albert Park Circuit","nameJa":"アルバート・パーク・サーキット","nameJaFrom":"reviewed","city":"Melbourne","cityJa":"メルボルン","country":"AU","lat":-37.84972,"lon":144.96833,"sports":["motor-racing"],"wikidata":"Q171288","groups":["f1"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"shanghai-international-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Shanghai International Circuit","nameJa":"上海インターナショナル・サーキット","nameJaFrom":"reviewed","city":"Shanghai","cityJa":"上海","country":"CN","lat":31.33889,"lon":121.21972,"sports":["motor-racing"],"wikidata":"Q171358","groups":["f1"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"suzuka-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Suzuka Circuit","nameJa":"鈴鹿サーキット","nameJaFrom":"reviewed","city":"Suzuka","cityJa":"鈴鹿","country":"JP","lat":34.84167,"lon":136.53889,"sports":["motor-racing"],"wikidata":"Q174170","groups":["f1"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"bahrain-international-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Bahrain International Circuit","nameJa":"バーレーン・インターナショナル・サーキット","nameJaFrom":"reviewed","city":"Sakhir","cityJa":"サヒール","country":"BH","lat":26.0325,"lon":50.51056,"sports":["motor-racing"],"wikidata":"Q171332","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"jeddah-corniche-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Jeddah Corniche Circuit","nameJa":"ジェッダ・コーニッシュ・サーキット","nameJaFrom":"reviewed","country":"SA","lat":21.63194,"lon":39.10444,"sports":["motor-racing"],"wikidata":"Q102141307","groups":["motor-racing"],"missing":{"city":"Jeddah is neither among the places Wikidata says the venue is in (P131) nor in the venue's row of a list article"},"tags":["outdoor","race-circuit","venue"]},
  {"id":"miami-international-autodrome","status":"wanted","want":"venue","needs":"circuit-surface","name":"Miami International Autodrome","nameJa":"マイアミ・インターナショナル・オートドローム","nameJaFrom":"reviewed","city":"Miami Gardens","cityJa":"マイアミ・ガーデンズ","country":"US","lat":25.95806,"lon":-80.23889,"sports":["motor-racing"],"wikidata":"Q106544792","groups":["f1"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"circuit-gilles-villeneuve","status":"wanted","want":"venue","needs":"circuit-surface","name":"Circuit Gilles Villeneuve","nameJa":"ジル・ヴィルヌーヴ・サーキット","nameJaFrom":"reviewed","city":"Montreal","cityJa":"モントリオール","country":"CA","lat":45.50056,"lon":-73.5225,"sports":["motor-racing"],"wikidata":"Q172860","capacity":100000,"groups":["f1"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"circuit-de-monaco","status":"wanted","want":"venue","needs":"circuit-surface","name":"Circuit de Monaco","nameJa":"モンテカルロ市街地コース","nameJaFrom":"reviewed","city":"Monaco","cityJa":"モナコ","country":"MC","lat":43.73472,"lon":7.42056,"sports":["motor-racing"],"wikidata":"Q171400","groups":["f1"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"circuit-de-barcelona-catalunya","status":"wanted","want":"venue","needs":"circuit-surface","name":"Circuit de Barcelona-Catalunya","nameJa":"カタロニア・サーキット","nameJaFrom":"wikidata","city":"Montmeló","cityJa":"モンメロ","country":"ES","lat":41.57,"lon":2.26111,"sports":["motor-racing"],"wikidata":"Q171404","groups":["f1"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"red-bull-ring","status":"wanted","want":"venue","needs":"circuit-surface","name":"Red Bull Ring","nameJa":"レッドブル・リンク","nameJaFrom":"reviewed","city":"Spielberg","cityJa":"シュピールベルク","country":"AT","lat":47.21972,"lon":14.76472,"sports":["motor-racing"],"wikidata":"Q171566","groups":["f1"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"silverstone-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Silverstone Circuit","nameJa":"シルバーストン・サーキット","nameJaFrom":"reviewed","city":"Silverstone","cityJa":"シルバーストーン","country":"GB","lat":52.075,"lon":-1.01667,"sports":["motor-racing"],"wikidata":"Q171402","groups":["f1"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"circuit-de-spa-francorchamps","status":"wanted","want":"venue","needs":"circuit-surface","name":"Circuit de Spa-Francorchamps","nameJa":"スパ・フランコルシャン","nameJaFrom":"reviewed","city":"Stavelot","cityJa":"スタブロ","country":"BE","lat":50.43722,"lon":5.97139,"sports":["motor-racing"],"wikidata":"Q172851","groups":["f1"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"hungaroring","status":"wanted","want":"venue","needs":"circuit-surface","name":"Hungaroring","nameJa":"ハンガロリンク","nameJaFrom":"reviewed","city":"Mogyoród","cityJa":"モギョロード","country":"HU","lat":47.58222,"lon":19.25111,"sports":["motor-racing"],"wikidata":"Q171356","groups":["f1"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"circuit-zandvoort","status":"wanted","want":"venue","needs":"circuit-surface","name":"Circuit Zandvoort","nameJa":"ザントフォールト・サーキット","nameJaFrom":"reviewed","city":"Zandvoort","cityJa":"ザントフォールト","country":"NL","lat":52.38829,"lon":4.54301,"sports":["motor-racing"],"wikidata":"Q173083","groups":["f1"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"monza-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Monza Circuit","nameJa":"モンツァ・サーキット","nameJaFrom":"reviewed","city":"Monza","cityJa":"モンツァ","country":"IT","lat":45.62056,"lon":9.28944,"sports":["motor-racing"],"wikidata":"Q171417","groups":["f1"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"madring","status":"wanted","want":"venue","needs":"circuit-surface","name":"Madring","nameJa":"マドリンク","nameJaFrom":"wikidata","city":"Madrid","cityJa":"マドリード","country":"ES","lat":40.46361,"lon":-3.61778,"sports":["motor-racing"],"wikidata":"Q126193406","groups":["f1"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"baku-city-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Baku City Circuit","nameJa":"バクー市街地コース","nameJaFrom":"reviewed","city":"Baku","cityJa":"バクー","country":"AZ","lat":40.3725,"lon":49.8533,"sports":["motor-racing"],"wikidata":"Q17004958","groups":["f1"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"marina-bay-street-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Marina Bay Street Circuit","nameJa":"シンガポール市街地コース","nameJaFrom":"reviewed","city":"Singapore","cityJa":"シンガポール","country":"SG","lat":1.2914,"lon":103.86415,"sports":["motor-racing"],"wikidata":"Q171390","groups":["f1"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"circuit-of-the-americas","status":"wanted","want":"venue","needs":"circuit-surface","name":"Circuit of the Americas","nameJa":"サーキット・オブ・ジ・アメリカズ","nameJaFrom":"reviewed","city":"Austin","cityJa":"オースティン","country":"US","lat":30.1328,"lon":-97.6411,"sports":["motor-racing"],"wikidata":"Q59626","groups":["f1"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"autodromo-hermanos-rodriguez","status":"wanted","want":"venue","needs":"circuit-surface","name":"Autódromo Hermanos Rodríguez","nameJa":"エルマノス・ロドリゲス・サーキット","nameJaFrom":"reviewed","city":"Mexico City","cityJa":"メキシコシティ","country":"MX","lat":19.4042,"lon":-99.08875,"sports":["motor-racing"],"wikidata":"Q173099","groups":["f1"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"interlagos-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Interlagos Circuit","nameJa":"インテルラゴス・サーキット","nameJaFrom":"reviewed","city":"São Paulo","cityJa":"サンパウロ","country":"BR","lat":-23.70111,"lon":-46.69722,"sports":["motor-racing"],"wikidata":"Q171387","groups":["f1"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"lusail-international-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Lusail International Circuit","nameJa":"ルサイル・インターナショナル・サーキット","nameJaFrom":"reviewed","city":"Lusail","cityJa":"ルサイル","country":"QA","lat":25.49,"lon":51.45417,"sports":["motor-racing"],"wikidata":"Q547535","groups":["f1"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"sepang-international-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Sepang International Circuit","nameJa":"セパン・インターナショナル・サーキット","nameJaFrom":"reviewed","city":"Sepang","cityJa":"セパン","country":"MY","lat":2.76056,"lon":101.7375,"sports":["motor-racing"],"wikidata":"Q172738","groups":["f1"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"yas-marina-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Yas Marina Circuit","nameJa":"ヤス・マリーナ・サーキット","nameJaFrom":"reviewed","city":"Abu Dhabi","cityJa":"アブダビ","country":"AE","lat":24.47024,"lon":54.60608,"sports":["motor-racing"],"wikidata":"Q172869","groups":["f1"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"indianapolis-motor-speedway","status":"wanted","want":"venue","needs":"circuit-surface","name":"Indianapolis Motor Speedway","nameJa":"インディアナポリス・モーター・スピードウェイ","nameJaFrom":"reviewed","city":"Speedway","cityJa":"スピードウェイ","country":"US","lat":39.79485,"lon":-86.23482,"sports":["motor-racing"],"wikidata":"Q172732","capacity":257325,"groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"circuit-de-la-sarthe","status":"wanted","want":"venue","needs":"circuit-surface","name":"Circuit de la Sarthe","nameJa":"サルト・サーキット","nameJaFrom":"reviewed","city":"Le Mans","cityJa":"ル・マン","country":"FR","lat":47.94986,"lon":0.20753,"sports":["motor-racing"],"wikidata":"Q174090","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"daytona-international-speedway","status":"wanted","want":"venue","needs":"circuit-surface","name":"Daytona International Speedway","nameJa":"デイトナ・インターナショナル・スピードウェイ","nameJaFrom":"reviewed","city":"Daytona Beach","cityJa":"デイトナビーチ","country":"US","lat":29.18556,"lon":-81.06944,"sports":["motor-racing"],"wikidata":"Q1179250","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"nurburgring","status":"wanted","want":"venue","needs":"circuit-surface","name":"Nürburgring","nameJa":"ニュルブルクリンク","nameJaFrom":"reviewed","country":"DE","lat":50.33556,"lon":6.9475,"sports":["motor-racing"],"wikidata":"Q152207","groups":["motor-racing"],"missing":{"city":"Nürburg is neither among the places Wikidata says the venue is in (P131) nor in the venue's row of a list article"},"tags":["outdoor","race-circuit","venue"]},
  {"id":"mount-panorama-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Mount Panorama Circuit","nameJa":"マウント・パノラマ・サーキット","nameJaFrom":"reviewed","country":"AU","lat":-33.4475,"lon":149.556,"sports":["motor-racing"],"wikidata":"Q1950645","groups":["motor-racing"],"missing":{"city":"Bathurst is neither among the places Wikidata says the venue is in (P131) nor in the venue's row of a list article"},"tags":["outdoor","race-circuit","venue"]},
  {"id":"talladega-superspeedway","status":"wanted","want":"venue","needs":"circuit-surface","name":"Talladega Superspeedway","nameJa":"タラデガ・スーパースピードウェイ","nameJaFrom":"reviewed","city":"Lincoln","cityFrom":"https://www.talladegasuperspeedway.com/contact-us/","country":"US","lat":33.56611,"lon":-86.07,"sports":["motor-racing"],"wikidata":"Q1547320","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"bristol-motor-speedway","status":"wanted","want":"venue","needs":"circuit-surface","name":"Bristol Motor Speedway","nameJa":"ブリストル・モーター・スピードウェイ","nameJaFrom":"reviewed","city":"Bristol","cityJa":"ブリストル","country":"US","lat":36.5156,"lon":-82.2569,"sports":["motor-racing"],"wikidata":"Q383490","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"charlotte-motor-speedway","status":"wanted","want":"venue","needs":"circuit-surface","name":"Charlotte Motor Speedway","nameJa":"シャーロット・モーター・スピードウェイ","nameJaFrom":"reviewed","city":"Concord","cityFrom":"https://www.charlottemotorspeedway.com/","country":"US","lat":35.3525,"lon":-80.6825,"sports":["motor-racing"],"wikidata":"Q1067286","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"darlington-raceway","status":"wanted","want":"venue","needs":"circuit-surface","name":"Darlington Raceway","nameJa":"ダーリントン・レースウェイ","nameJaFrom":"reviewed","city":"Darlington","cityFrom":"https://www.darlingtonraceway.com/contact-us/","country":"US","lat":34.2956,"lon":-79.906,"sports":["motor-racing"],"wikidata":"Q1166378","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"fuji-speedway","status":"wanted","want":"venue","needs":"circuit-surface","name":"Fuji Speedway","nameJa":"富士スピードウェイ","nameJaFrom":"reviewed","city":"Oyama","cityJa":"小山町","country":"JP","lat":35.37167,"lon":138.92667,"sports":["motor-racing"],"wikidata":"Q171399","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"sebring-international-raceway","status":"wanted","want":"venue","needs":"circuit-surface","name":"Sebring International Raceway","nameJa":"セブリング・インターナショナル・レースウェイ","nameJaFrom":"reviewed","city":"Sebring","cityFrom":"https://www.sebringraceway.com/contact-us/","country":"US","lat":27.4547,"lon":-81.3483,"sports":["motor-racing"],"wikidata":"Q172883","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"imola-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Imola Circuit","nameJa":"イモラ・サーキット","nameJaFrom":"reviewed","city":"Imola","cityJa":"イモラ","country":"IT","lat":44.34111,"lon":11.71333,"sports":["motor-racing"],"wikidata":"Q171313","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"mugello-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Mugello Circuit","nameJa":"ムジェロ・サーキット","nameJaFrom":"reviewed","city":"Scarperia e San Piero","cityJa":"スカルペリーア・エ・サン・ピエロ","country":"IT","lat":43.9975,"lon":11.37194,"sports":["motor-racing"],"wikidata":"Q782455","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"phillip-island-grand-prix-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Phillip Island Grand Prix Circuit","nameJa":"フィリップ・アイランド・サーキット","nameJaFrom":"reviewed","city":"Phillip Island","cityJa":"フィリップ島","country":"AU","lat":-38.5031,"lon":145.236,"sports":["motor-racing"],"wikidata":"Q571271","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"tt-circuit-assen","status":"wanted","want":"venue","needs":"circuit-surface","name":"TT Circuit Assen","nameJa":"TTサーキット・アッセン","nameJaFrom":"reviewed","city":"Assen","cityJa":"アッセン","country":"NL","lat":52.96156,"lon":6.5233,"sports":["motor-racing"],"wikidata":"Q843925","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"sachsenring","status":"wanted","want":"venue","needs":"circuit-surface","name":"Sachsenring","nameJa":"ザクセンリンク","nameJaFrom":"reviewed","city":"Hohenstein-Ernstthal","cityJa":"ホーエンシュタイン＝エルンストタール","country":"DE","lat":50.7906,"lon":12.6878,"sports":["motor-racing"],"wikidata":"Q567770","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"motegi-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Motegi Circuit","nameJa":"モビリティリゾートもてぎ","nameJaFrom":"reviewed","city":"Motegi","cityJa":"茂木町","country":"JP","lat":36.53361,"lon":140.2275,"sports":["motor-racing"],"wikidata":"Q1420895","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"circuito-de-jerez","status":"wanted","want":"venue","needs":"circuit-surface","name":"Circuito de Jerez","nameJa":"ヘレス・サーキット","nameJaFrom":"reviewed","city":"Jerez de la Frontera","cityJa":"ヘレス・デ・ラ・フロンテーラ","country":"ES","lat":36.70833,"lon":-6.03417,"sports":["motor-racing"],"wikidata":"Q172884","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"buriram-international-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Buriram International Circuit","nameJa":"ブリーラム・インターナショナル・サーキット","nameJaFrom":"reviewed","city":"Buriram","cityJa":"ブリーラム","country":"TH","lat":14.96284,"lon":103.085,"sports":["motor-racing"],"wikidata":"Q16307503","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"circuit-ricardo-tormo","status":"wanted","want":"venue","needs":"circuit-surface","name":"Circuit Ricardo Tormo","nameJa":"リカルド・トルモ・サーキット","nameJaFrom":"reviewed","city":"Cheste","cityJa":"チェステ","country":"ES","lat":39.48583,"lon":-0.62806,"sports":["motor-racing"],"wikidata":"Q786577","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"motorland-aragon","status":"wanted","want":"venue","needs":"circuit-surface","name":"MotorLand Aragón","nameJa":"モーターランド・アラゴン","nameJaFrom":"reviewed","city":"Alcañiz","cityJa":"アルカニス","country":"ES","lat":41.07968,"lon":-0.18724,"sports":["motor-racing"],"wikidata":"Q1321650","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"mandalika-international-street-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Mandalika International Street Circuit","nameJa":"マンダリカ・インターナショナル・ストリート・サーキット","nameJaFrom":"reviewed","country":"ID","lat":-8.89542,"lon":116.30418,"sports":["motor-racing"],"wikidata":"Q105061873","groups":["motor-racing"],"missing":{"city":"Central Lombok is neither among the places Wikidata says the venue is in (P131) nor in the venue's row of a list article"},"tags":["outdoor","race-circuit","venue"]},
  {"id":"autodromo-internacional-do-algarve","status":"wanted","want":"venue","needs":"circuit-surface","name":"Algarve International Circuit","nameJa":"アルガルヴェ・インターナショナル・サーキット","nameJaFrom":"reviewed","city":"Portimão","cityJa":"ポルティマン","country":"PT","lat":37.2294,"lon":-8.63053,"sports":["motor-racing"],"wikidata":"Q789427","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"balaton-park-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Balaton Park Circuit","nameJa":"バラトン・パーク・サーキット","nameJaFrom":"reviewed","city":"Balatonfőkajár","cityJa":"バラトンフェーカヤール","country":"HU","lat":47.00806,"lon":18.19889,"sports":["motor-racing"],"wikidata":"Q118511681","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"brno-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Brno Circuit","nameJa":"ブルノ・サーキット","nameJaFrom":"reviewed","city":"Brno","cityJa":"ブルノ","country":"CZ","lat":49.20472,"lon":16.45056,"sports":["motor-racing"],"wikidata":"Q222686","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"misano-world-circuit","status":"wanted","want":"venue","needs":"circuit-surface","name":"Misano World Circuit","nameJa":"ミサノ・ワールド・サーキット","nameJaFrom":"reviewed","city":"Misano Adriatico","cityJa":"ミサノ・アドリアーティコ","country":"IT","lat":43.96138,"lon":12.68596,"sports":["motor-racing"],"wikidata":"Q1347804","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]},
  {"id":"autodromo-internacional-ayrton-senna-goiania","status":"wanted","want":"venue","needs":"circuit-surface","name":"Autódromo Internacional Ayrton Senna","nameJa":"アウトドローモ・インテルナシオナル・アイルトン・セナ","nameJaFrom":"wikidata","city":"Goiânia","cityJa":"ゴイアニア","country":"BR","lat":-16.71839,"lon":-49.19422,"sports":["motor-racing"],"wikidata":"Q789407","groups":["motor-racing"],"tags":["outdoor","race-circuit","venue"]}
 ]
};
