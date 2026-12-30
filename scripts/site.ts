// Builds the static demo for GitHub Pages into ./site: the page, written here from the family's shared header and
// footer, with the family's stylesheet, Kyogijo's own, the page's scripts, the embeddable frame, the API reference and
// the compiled library beside them.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";

import { build } from "esbuild";

import { API_CSS, apiPage } from "./api.ts";
import { backgroundOptions, backgroundsModule } from "./backgrounds.ts";
import { atlasMapSvg } from "./atlas-map.ts";
import { buildDocs } from "./docs-pages.ts";
import { framesBlockHtml, framesFiles, galleryData, galleryPageHtml, libraryFrom } from "./docs-gallery.ts";
import { galleryIndexBlock, homeBlock } from "./docs-hub.ts";
import { FAMILY_SCRIPT, familyHead, familyHeader, familyUnreviewed, withFamilyTabs } from "@johnmorrisdotca/kazoku-ui/family-template";
import { CARDS, pageFooter } from "./site.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";
import { iconLinks } from "./icon-links.ts";
import { firstPaintHead, sayEnglish } from "./first-paint.ts";
import { addModulePreloads } from "./module-preload.ts";
import { WORDS } from "../demo/words.js";
import { embedCredits, headerOf, PAGE_HEADS } from "./page-frame.ts";

const id = "kyogijo-stadiums";

const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const help = (en, ja) => `data-help-en="${escapeHtml(en)}" data-help-ja="${escapeHtml(ja)}"`;
// The playground's controls, in their first state: a choice has its buttons with the one that is on pressed, a field has its value.
const seg = (name, label, en, ja) => {
  const { kind, values, get } = SEGS.find((one) => one.id === name);
  const buttons = values.map((value) => `<button type="button" data-value="${value}" aria-pressed="${get(first) === value}"${kind === "status" && model.hiddenStatus(first.sport, value) ? " hidden" : ""}>${escapeHtml(labels[kind](value))}</button>`).join("");
  return `<div class="setup fam-row" ${help(en, ja)}><span class="fam-label" data-say="${label}"></span><div class="fam-seg" role="group" data-say-label="${label}" id="${name}" data-testid="${name}">${buttons}</div></div>`;
};
/** The surface picker (demo/surface-kinds.js): a row of kinds, the sports of the kind, and a row of a sport's own surfaces, with the address's surface chosen by the first script. */
const surfacePicker = (en, ja) => `<div class="setup fam-row sk-setup" ${help(en, ja)}><span class="fam-label" data-say="sport"></span>${pickerHtml(SPORTS, first.sport, say, GAME_SURFACES)}</div>`;
const field = (name, label, attrs = "") => `<label class="setup fam-row"><span class="fam-label" data-say="${label}"></span><input class="fam-field" id="${name}" data-testid="${name}" data-say-label="${label}" autocomplete="off" ${attrs} value="${escapeAttr(fieldValue[name])}" /></label>`;
/** A picker of ready-made emblems: a grid of tiles, each the emblem itself in the style that is on, named for a screen reader. `rowId` is the row that hides it. */
const tiles = (name, rowId, label, en, ja) => {
  const { values, get } = SEGS.find((one) => one.id === name);
  const buttons = values.map((value) => `<button type="button" data-value="${value}" aria-pressed="${get(first) === value}" aria-label="${escapeHtml(emblemName(value, "en"))}" title="${escapeHtml(emblemName(value, "en"))}">${renderEmblem(first.emblemLine ? `${value}/line` : value, { size: 34 })}</button>`).join("");
  return `<div class="setup fam-row tiles-row" id="${rowId}"${hid(rowId)} ${help(en, ja)}><span class="fam-label" data-say="${label}"></span><div class="fam-seg emblem-tiles" role="group" data-say-label="${label}" id="${name}" data-testid="${name}">${buttons}</div></div>`;
};
const toggle = (name, label) => `<button type="button" class="fam-chip" id="${name}" data-testid="${name}" aria-pressed="${toggled[name]}" data-say="${label}"${name in hidden && hidden[name] ? " hidden" : ""}></button>`;

// ----- The site's files, and the first view of the playground: what its script would draw first, written into the HTML.
rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
cpSync("demo", "site", { recursive: true });
// The examples' files (a made-up game to replay), at the same path as in the repository: the demo loads it when asked, and a reader can fetch it.
for (const name of ["feeds", "games", "races"]) cpSync(join("examples", name), join("site/examples", name), { recursive: true });
// The declarations are for editors, not for a browser.
cpSync("dist", "site/dist", { recursive: true, filter: (from) => !/\.d\.ts$/.test(from) });
// The map of the Atlas is chizu's: the few files of its build that the page loads (the world and the mounted map, not the
// countries, regions or features it loads only on request), with its licence and notice, and the same world drawn as a
// picture of every place for docs/atlas.md.
const chizu = dirname(dirname(createRequire(import.meta.url).resolve("@johnmorrisdotca/chizu")));
cpSync(join(chizu, "dist"), "site/chizu", { recursive: true, filter: (from) => !/\.d\.ts$/.test(from) && !/[\\/]data[\\/](countries|divisions|features)(?:[\\/]|$)/.test(from) && !/world-detail/.test(from) && !/loaders/.test(from) });
cpSync(join(chizu, "LICENSE"), "site/chizu/LICENSE");
cpSync(join(chizu, "NOTICE.md"), "site/chizu/NOTICE.md");

// The ready-made emblems are Dougu Sports': the whole of its build (plain modules), with its licences and notice, beside the package, where the demo plugs it in.
const dougu = dirname(dirname(createRequire(import.meta.url).resolve("@johnmorrisdotca/dougu-sports/emblems")));
cpSync(join(dougu, "dist"), "site/dougu", { recursive: true, filter: (from) => !/\.d\.ts$/.test(from) });
for (const name of ["LICENSE", "LICENSES", "NOTICE.md"]) cpSync(join(dougu, name), join("site/dougu", name), { recursive: true });

// The country flags are Hata's. Its `flag()` is asynchronous and a drawing is not, so the build loads each flag the demo draws, in each shape the drawing asks for, and writes them into flags.data.js, a plain
// module that flags.js looks them up in (and plugs into the package with `useFlags`). Only the flags of nations.js are carried, with Hata's licence and notice.
const hata = dirname(dirname(createRequire(import.meta.url).resolve("@johnmorrisdotca/hata/load")));
const { flag } = await import("@johnmorrisdotca/hata/load");
const { FLAG_CODES } = await import(pathToFileURL(join(process.cwd(), "demo/nations.js")).href);
const framing = { round: "round", square: "1:1", rect: "flag" } as const;
const loaded = Object.fromEntries(await Promise.all(Object.entries(framing).map(async ([shape, as]) => [shape, Object.fromEntries(await Promise.all(FLAG_CODES.map(async (code) => [code, await flag(code, { shape: as })])))])));
writeFileSync("site/flags.data.js", `// The flags of the demo's countries, loaded from Hata (@johnmorrisdotca/hata) when the demo was built: by shape, then by code.\nexport const FLAGS = ${JSON.stringify(loaded)};\n`);
// The catalogue's page: the catalogue as JSON at the site's root (its published address), and the round flag of each of its countries, in a file of its own so that no other page carries them.
cpSync("catalogue.json", "site/catalogue.json");
{
  const { countries } = JSON.parse(readFileSync("catalogue.json", "utf8"));
  const round = Object.fromEntries((await Promise.all(Object.keys(countries).map(async (code) => [code, await flag(code, { shape: "round" }).catch(() => undefined)]))).filter(([, svg]) => typeof svg === "string"));
  writeFileSync("site/catalogue-flags.data.js", `// The round flags of the catalogue's countries, loaded from Hata (@johnmorrisdotca/hata) when the demo was built, by code.\nexport const FLAGS = ${JSON.stringify(round)};\n`);
}
mkdirSync("site/hata", { recursive: true });
for (const name of ["LICENSE", "NOTICE.md"]) cpSync(join(hata, name), join("site/hata", name));

const lib = await libraryFrom(join(process.cwd(), "dist"), ".js", (file) => import(pathToFileURL(file).href));
const style = `${lib["@johnmorrisdotca/kyogijo-stadiums"].KYOGIJO_STYLE}\n${lib["@johnmorrisdotca/kyogijo-stadiums/turn"].KYOGIJO_TURN_STYLE}`;
// The playground's own code, from the copy in site/ (which finds the package beside it), run here as the page runs it.
const here = (file) => import(pathToFileURL(join(process.cwd(), "site", file)).href);
const { SPORTS, LEAGUES, drawKyogijo } = await here("dist/index.js");
// Dougu Sports, plugged in by the demo's own module (`useEmblems`) before anything is drawn.
const { emblemName, renderEmblem } = await here("emblems.js");
// Hata's flags, plugged in by the demo's own module (`useFlags`) before anything is drawn.
await here("flags.js");
const model = await here("model.js");
const places = await here("place-grid.js");
const { pickerHtml } = await here("surface-kinds.js");
const { readIndex } = await here("game.js");
// The surfaces that have an example game, from the same index the page fetches: the picker's marks are in the first view, and the page's script only checks them.
const GAME_SURFACES = [...new Set(readIndex(JSON.parse(readFileSync("examples/games/index.json", "utf8"))).map((game) => game.sport))];
const { FIELDS, SEGS, TOGGLES, SIZES } = model;
const say = (key) => {
  if (!(key in WORDS.en)) throw new Error(`demo/words.js has no English word for "${key}"`);
  return WORDS.en[key];
};

/** A state for a sport: the address asks for nothing else, and the page speaks English. */
const stateFor = (sport) => {
  const one = model.makeState(new URLSearchParams(""), null);
  one.sport = sport;
  model.loadGame(one, sport, "en");
  return one;
};
const first = stateFor("nhl");
const hidden = model.hiddenRows(first);
const fieldValue = Object.fromEntries(FIELDS.map((one) => [one.id, one.get(first)]));
const toggled = Object.fromEntries(TOGGLES.map((one) => [one.id, one.get(first)]));
const labels = model.labelOf(say, first);

/** The drawing a state asks for at a width (the playground's "auto" turns tall below 560 px, wide above) or a way round. */
const drawn = (one, mode) => {
  const options = { ...model.optionsFor(one, "en"), style: "none" };
  if (mode === "wide") Object.assign(options, { orientation: "auto", aspect: 1.5 });
  else if (mode === "tall") Object.assign(options, { orientation: "auto", aspect: 0.75 });
  else options.orientation = mode;
  return drawKyogijo(options);
};
const WIDE = drawn(first, "wide");
const TALL = drawn(first, "tall");

/**
 * What the page needs to know before its script runs, to keep a box the right size for the address it was opened at: for each sport
 * and size, the shape of the drawing in each mode, and the rows that differ from the default sport's.
 */
const shape = (svg) => {
  const [, , width, height] = /viewBox="([^"]+)"/.exec(svg)[1].split(" ").map(Number);
  return [Math.round((width / height) * 10000) / 10000, /data-orientation="portrait"/.test(svg) ? 1 : 0];
};
const FIRST = { sport: first.sport, sports: SPORTS, sizes: SIZES, shapes: {}, rows: {}, leagues: {}, eras: {}, statuses: {}, use: {} };
const leagueButtons = (sport) => LEAGUES[sport].map((league) => `<button type="button" data-value="${escapeHtml(league.id)}" aria-pressed="${model.isOwnLeague(sport, league.id)}">${escapeHtml(league.name.en)}</button>`).join("");
const hiddenStatuses = (sport) => model.STATUSES.filter((value) => model.hiddenStatus(sport, value));
for (const sport of SPORTS) {
  const one = stateFor(sport);
  FIRST.shapes[sport] = {};
  for (const size of SIZES) {
    one.size = size;
    FIRST.shapes[sport][size] = Object.fromEntries(["wide", "tall", "landscape", "portrait"].map((mode) => [mode, shape(drawn(one, mode))]));
  }
  const rows = model.hiddenRows(one);
  FIRST.rows[sport] = Object.fromEntries(Object.entries(rows).filter(([id, value]) => value !== hidden[id]));
  if (sport !== first.sport) FIRST.leagues[sport] = leagueButtons(sport);
  // The rows that change with the league named: only the season rows, by whether the league has a history.
  FIRST.eras[sport] = {};
  for (const league of LEAGUES[sport]) {
    one.league = league.id;
    const off = model.hiddenRows(one)["era-group"];
    if (off !== rows["era-group"]) FIRST.eras[sport][league.id] = off;
  }
  if (Object.keys(FIRST.eras[sport]).length === 0) delete FIRST.eras[sport];
  if (hiddenStatuses(sport).join() !== hiddenStatuses(first.sport).join()) FIRST.statuses[sport] = hiddenStatuses(sport);
}
// Which of the two drawings in the page each mode of the default sport already is (null: neither, and the script draws it).
for (const mode of ["wide", "tall", "landscape", "portrait"]) {
  const svg = drawn(first, mode);
  FIRST.use[mode] = svg === WIDE ? "wide" : svg === TALL ? "tall" : null;
}

/** The filters and first cards of the Every sport, The soccer pitch, Ballparks and Soccer grounds sections, in their default view (demo/place-grid.js): what the script would draw first. */
const placeBody = (name) => {
  const { attributes, html } = places.prerender(name, say);
  return `<div class="pf-body" id="${name}-body" data-testid="${name}-body" ${attributes}>${html}</div>`;
};

const escapeAttr = (text) => String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const hid = (id) => {
  if (!(id in hidden)) throw new Error(`hiddenRows has no row "${id}"`);
  return hidden[id] ? " hidden" : "";
};

/**
 * The first thing the page does, as it is parsed and before anything is drawn: look at the address, and make the playground the shape it
 * will be (the rows it shows, the choices that are on, the box of the stage and the drawing in it) so that the module script, which comes
 * later, finds a page that is already right and moves nothing. The drawing in the page is the default sport's, wide; its tall twin waits
 * in a template for a narrow box; any other drawing waits for the script, the box kept for it and the wrong one hidden.
 */
const FIRST_SCRIPT = `(function () {
  var F = ${JSON.stringify(FIRST)};
  var $ = function (id) { return document.getElementById(id); };
  var q = new URLSearchParams(location.search);
  var stage = $("stage");
  var sport = F.sports.indexOf(q.get("sport")) >= 0 ? q.get("sport") : F.sport;
  var size = F.sizes.indexOf(q.get("size")) >= 0 ? q.get("size") : "full";
  var way = q.get("orientation");
  // The same rule as the stage's own: "auto" is tall in a box narrower than 560 pixels and wide in any other.
  var mode = way === "landscape" || way === "portrait" ? way : stage.clientWidth < 560 ? "tall" : "wide";
  var shape = F.shapes[sport][size][mode];
  var rows = F.rows[sport] || {};
  Object.keys(rows).forEach(function (id) { $(id).hidden = rows[id]; });
  var eras = F.eras[sport] || {};
  var league = q.get("league");
  var leagues = $("league");
  if (sport !== F.sport) leagues.innerHTML = F.leagues[sport];
  $("league-search").hidden = leagues.children.length <= 6;
  var press = function (row, value) {
    var buttons = Array.from(row.children);
    if (!buttons.some(function (button) { return button.dataset.value === value; })) return;
    buttons.forEach(function (button) { button.setAttribute("aria-pressed", String(button.dataset.value === value)); });
  };
  press(leagues, league);
  press($("background"), q.get("background") || "");
  press(document.querySelector('.page-choices [data-testid="theme"]'), document.documentElement.dataset.theme || "auto");
  if (league !== null && Object.prototype.hasOwnProperty.call(eras, league)) $("era-group").hidden = eras[league];
  var off = F.statuses[sport];
  if (off) Array.prototype.forEach.call($("status").children, function (button) { button.hidden = off.indexOf(button.dataset.value) >= 0; });
  var view = q.get("view") === "3d" ? "3d" : "flat";
  $("seat-row").hidden = view !== "3d" || size === "badge" || (sport !== "nhl" && sport !== "nba");
  // The surface picker: the kind of the address's surface, its sports, and its chip (and the surface's own, for a group) checked.
  var chip = $("surface-sports").querySelector('[data-surfaces~="' + sport + '"]');
  var kind = chip.dataset.kind;
  var group = chip.dataset.surfaces.indexOf(" ") >= 0 ? chip.dataset.chip : null;
  var check = function (row, on) {
    var stop = null;
    Array.prototype.forEach.call(row.children, function (b) { var yes = !b.hidden && on(b); b.setAttribute("aria-checked", String(yes)); if (yes) stop = b; });
    Array.prototype.forEach.call(row.children, function (b) { b.tabIndex = b === stop ? 0 : -1; });
  };
  Array.prototype.forEach.call($("surface-kinds").children, function (b) { b.dataset.current = String(b.dataset.kind === kind); });
  check($("surface-kinds"), function (b) { return b.dataset.kind === kind; });
  Array.prototype.forEach.call($("surface-sports").children, function (b) { b.hidden = b.dataset.kind !== kind; });
  check($("surface-sports"), function (b) { return b === chip; });
  Array.prototype.forEach.call($("surface-variants").children, function (b) { b.hidden = b.dataset.group !== group; });
  $("surface-variants").hidden = group === null;
  check($("surface-variants"), function (b) { return b.dataset.value === sport; });
  [["size", size], ["orientation", way === "landscape" || way === "portrait" ? way : "auto"], ["view", view]].forEach(function (one) {
    Array.prototype.forEach.call($(one[0]).children, function (button) { button.setAttribute("aria-pressed", String(button.dataset.value === one[1])); });
  });
  stage.dataset.orientation = shape[1] ? "portrait" : "landscape";
  stage.dataset.sport = sport;
  stage.dataset.size = size;
  stage.style.setProperty("--r", String(shape[0]));
  // The 3D view is made by the script: the box is kept for it, and the flat drawing in the page is hidden until it is replaced.
  stage.dataset.view = view;
  var use = view === "flat" && sport === F.sport && size === "full" ? F.use[mode] : null;
  if (use === "tall") stage.replaceChildren($("stage-tall").content.cloneNode(true));
  else if (use === null) stage.setAttribute("data-pending", "");
})();`;

const team = (role) => `<div class="team" data-role="${role}">
          <h3 data-say="${role}"></h3>
          <div class="team-grid">
            ${field(`${role}-name`, "teamName", 'maxlength="40"')}
            ${field(`${role}-abbr`, "teamAbbr", 'maxlength="5"')}
            ${field(`${role}-score`, "teamScore", 'type="text" inputmode="numeric" maxlength="3"')}
            <label class="setup fam-row" id="${role}-pens-row"${hid(`${role}-pens-row`)}><span class="fam-label" data-say="teamPens"></span><input class="fam-field" id="${role}-pens" data-testid="${role}-pens" data-say-label="teamPens" autocomplete="off" type="text" inputmode="numeric" maxlength="2" value="${escapeAttr(fieldValue[`${role}-pens`])}" /></label>
            <label class="setup fam-row"><span class="fam-label" data-say="teamColour"></span><input class="fam-field fam-colour" type="color" id="${role}-color" data-testid="${role}-color" data-say-label="teamColour" value="${escapeAttr(fieldValue[`${role}-color`])}" /></label>
          </div>
          ${seg(`${role}-logo`, "teamLogo", "Pick the country's flag (Hata's, drawn from its code through the flag plug-in), a logo of your own drawn in code, a ready-made emblem, or give the address of a logo. A logo may be an https address, a path, an image data address or the text of an SVG.", "国旗（Hataの国旗を国コードから描きます）、コードで描いた独自ロゴ、プリセットのエンブレムから選べます。お持ちのロゴのURLを入力することもできます。ロゴには、httpsのURL、パス、画像のデータURI、SVGのコードを使えます。")}
          ${tiles(`${role}-mark`, `${role}-mark-row`, "teamMark", "A ready-made emblem for this team's mark: a crest that takes the team's colour and initials, the icon of a sport, a trophy or a medal. In your own code it is only its id, such as crest:shield.", "このチームのマークに使うプリセットのエンブレムです。チームの色と頭文字が入るエンブレム、競技のアイコン、トロフィー、メダルから選べます。コードでは「crest:shield」のようなIDだけで指定します。")}
          <input class="fam-field logo-url" id="${role}-logo-url" data-testid="${role}-logo-url" data-say-label="logoUrl" data-say-placeholder="logoUrl" autocomplete="off" value="${escapeAttr(fieldValue[`${role}-logo-url`])}"${hid(`${role}-logo-url`)} />
        </div>`;

/** What the family's card shows, for a reader who cannot see it (the README's top picture says the same). */
const THUMBNAIL_ALT = "Kyogijo Stadiums: a ballpark, an NHL rink and an NBA court, each drawn to scale as SVG.";
// The family's head lines for the card (og:image, twitter:image). Every page here keeps its own apple-touch-icon.png (icon-links.ts, and the demo test holds
// each page to its two icon files), so the family's apple-touch-icon line is left out; icon.png is still published beside the demo.
const THUMBNAIL_HEAD = thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: THUMBNAIL_ALT })
  .split("\n")
  .filter((line) => !line.includes('rel="apple-touch-icon"'))
  .join("\n");

const HEAD = familyHead({
      id,
      title: "Kyogijo Stadiums · sports fields, rinks, courts and ballparks drawn to scale, with the score on them",
      description: "NFL, CFL and IFAF fields, an NHL rink, an NBA court, the soccer pitch and futsal court, a curling sheet, the courts of tennis, volleyball, badminton, pickleball, table tennis, padel, squash, racquetball, sepak takraw, teqball, roundnet and netball, and every MLB and NPB ballpark as SVG, drawn to scale from the rulebooks, with each team's name and logo and the score on them. Light and dark, tall or wide, with a compact badge for lists.",
      ogTitle: "Kyogijo Stadiums sports surfaces",
      ogDescription: "Fields, rinks, courts and ballparks drawn to scale as SVG, with the score on them: wide or tall, light or dark.",
    });
const PAGE_HEAD = `${iconLinks("")}
    ${THUMBNAIL_HEAD}
    <link rel="stylesheet" href="choice-buttons.css" />
    ${firstPaintHead(id, { theme: true })}`;

/** What each tab of the front page holds, by the tab's id: the playground first, then the real venues, the samples and the games. */
const TABS: Record<string, string> = {
  browse: `      <section class="try" id="try" aria-labelledby="try-title">
        <div class="try-head">
          <h2 id="try-title" data-say="tryTitle"></h2>
          <p data-say="tryText"></p>
        </div>
        <div class="try-grid">
          <div class="try-stage">
            <div class="rv-bar" id="stage-bar" data-testid="stage-bar" role="group" data-game-surfaces="${GAME_SURFACES.join(" ")}"></div>
            <div class="fam-felt stage-felt" id="felt"><div id="stage" data-testid="stage" data-ready="false" data-orientation="landscape" data-sport="${first.sport}" data-size="${first.size}" style="--r:${shape(WIDE)[0]}">${WIDE}</div></div>
            <p class="game-note" id="try-game-note" data-testid="try-game-note" hidden></p>
            <div class="rv-bar" id="try-sound" data-testid="try-sound"></div>
            <p class="hall-link" id="hall-link" hidden><a id="hall-link-a" data-testid="hall-link" href="halls.html" data-say="hallLink"></a></p>
            <template id="stage-tall">${TALL}</template>
          </div>
          <div class="try-controls">
            <section class="group">
              <h3 data-say="groupSurface"></h3>
              ${surfacePicker("Choose the kind of surface, then the sport. Field: gridiron football, baseball, soccer, lacrosse, rugby, Australian football, Gaelic games, cricket and field hockey. Court: basketball, tennis, volleyball, badminton, pickleball, table tennis, padel, squash, racquetball, sepak takraw, teqball, roundnet, netball and handball. Ice: the hockey rink, the curling sheet and ice skating. Pool: swimming, water polo, diving and artistic swimming. Track: the athletics stadium. Budō: judo, karate, kendo, sumo, kyudo and the dojo. Mat and ring: the cage of mixed martial arts, the boxing ring, the wrestling mat and the professional wrestling ring. The sports of each kind are in alphabetical order. Gridiron football has three football fields, the NFL's, the CFL's and the IFAF's, in the row under it. A play mark says the surface has a made-up game to play.", "競技場の種類を選び、続けて競技を選びます。フィールドは、アメリカンフットボール、野球、サッカー、ラクロス、ラグビー、オーストラリアンフットボール、ゲーリック・ゲームズ、クリケット、フィールドホッケーです。コートは、バスケットボール、テニス、バレーボール、バドミントン、ピックルボール、卓球、パデル、スカッシュ、ラケットボール、セパタクロー、テックボール、ラウンドネット、ネットボール、ハンドボールです。アイスリンクは、アイスホッケー、カーリング、スケートです。プールは、競泳、水球、飛込、アーティスティックスイミングです。陸上競技場は、陸上競技のスタジアムです。武道は、柔道、空手、剣道、相撲、弓道、道場です。マット・リングは、総合格闘技のケージ、ボクシングのリング、レスリングのマット、プロレスのリングです。競技は種類ごとに五十音順に並びます。アメリカンフットボールは、NFL・CFL・IFAFの3つのフィールドを、すぐ下の段から選べます。再生マークの付いた競技場には、再生できる架空の試合があります。")}
              <div class="setup fam-row" id="league-row"${hid("league-row")} ${help("Choose the league whose rulebook marks the surface: FIBA, the WNBA or the NCAA for the court; the IIHF, the NCAA, the AHL or the CHL for the rink; the NCAA, the high schools or arena football for the field; Little League, PONY or softball for the diamond; World Curling or Curling Canada for the sheet; beach volleyball for the volleyball court. Each is drawn from its own rulebook.", "どのリーグのルールブックに沿って描くかを選びます。コートならFIBA・WNBA・NCAA、リンクならIIHF・NCAA・AHL・CHL、フィールドならNCAA・全米高校連盟（NFHS）・インドアフットボール、野球場とソフトボール場ならリトルリーグ・PONY・USAソフトボール、カーリングのシートならワールドカーリングやカーリング・カナダ、バレーボールのコートならビーチバレーボールなど。どれもそのリーグ自身のルールブックに基づいて描きます。")}>
                <span class="fam-label" data-say="leagueLabel"></span>
                <input type="search" id="league-search" class="fam-field" data-say-label="leagueSearch" data-say-placeholder="leagueSearch" />
                <div class="fam-seg" role="group" id="league" data-testid="league" data-say-label="leagueLabel">${leagueButtons(first.sport)}</div>
              </div>
              <div class="setup fam-row" id="pitch-row"${hid("pitch-row")} ${help("Choose the pitch: the international 105 by 68 metres, the sizes UEFA, the MLS and the NCAA publish, the least and most the Laws allow, the FA's small-sided pitches or FIFA's futsal court.", "ピッチを選びます。国際標準の105×68m、UEFA・MLS・NCAAの公表する広さ、競技規則が認める最小と最大、FAの少人数制ピッチ、FIFAのフットサルのコートがあります。")}>
                <span class="fam-label" data-say="pitchLabel"></span>
                <select class="fam-field" id="pitch" data-testid="pitch" data-say-label="pitchLabel"></select>
              </div>
              <div class="setup fam-row" id="ground-row"${hid("ground-row")} ${help("Choose a famous ground: the pitch is drawn at the size its article publishes, or at the international 105 by 68 metres where none is. A pitch other than the international one, chosen above, wins over the ground's size.", "有名なスタジアムを選びます。ピッチは、そのスタジアムの記事で公表されている広さで描かれ、公表されていない場合は国際標準の105×68mで描かれます。上で国際標準以外のピッチを選んだ場合は、そちらが優先されます。")}>
                <span class="fam-label" data-say="groundLabel"></span>
                <select class="fam-field" id="ground" data-testid="ground" data-say-label="groundLabel"></select>
              </div>
              <div class="setup fam-row" id="pitch-type-row"${hid("pitch-type-row")} ${help("Draw the pitch in a data provider's own coordinates: the lines stand where the provider puts them, and an empty group in the drawing takes the provider's raw x and y.", "データ提供元の座標系でピッチを描きます。ラインは提供元が定める位置に引かれ、図の中の空のグループに、提供元の生のx・y座標をそのまま描き込めます。")}>
                <span class="fam-label" data-say="pitchTypeLabel"></span>
                <select class="fam-field" id="pitch-type" data-testid="pitch-type" data-say-label="pitchTypeLabel"></select>
              </div>
              <div class="setup fam-row" id="park-row"${hid("park-row")} ${help("Choose the ballpark: each MLB and NPB park has its own fence, drawn from the distances published for it.", "球場を選びます。MLBとNPBの各球場には、公表されている距離をもとに描いた、その球場固有のフェンスがあります。")}>
                <span class="fam-label" data-say="park"></span>
                <select class="fam-field" id="park" data-testid="park" data-say-label="park"></select>
              </div>
              <div id="era-group"${hid("era-group")}>
                ${seg("era", "era", "Draw the surface as it is today, or as the rules marked it in a past season: the NHL's centre line from 1943, the NBA's three-point line from 1979, the NFL's hash marks as they moved, and more. Each change is cited.", "競技場を現在の姿で描くか、過去のシーズンのルールに従った姿で描くかを選びます。例：NHLのセンターレッドライン（1943年から）、NBAのスリーポイントライン（1979年から）、何度も位置が変わったNFLのハッシュマークなど。どの変更にも出典があります。")}
                <div class="setup fam-row" id="era-year-row"${hid("era-year-row")} ${help("Slide to a season. A season is named by the year it starts in: 1979 is the 1979–80 season of the NHL and the NBA.", "スライダーでシーズンを選びます。シーズンは開幕する年で表します。NHLとNBAでは、「1979」は1979–80シーズンを指します。")}>
                  <label class="fam-label" for="era-year" data-say="eraYear"></label>
                  <input type="range" class="fam-field era-range" id="era-year" data-testid="era-year" step="1" />
                  <output class="era-season" id="era-season" data-testid="era-season" for="era-year"></output>
                </div>
                <ul class="era-notes" id="era-notes" data-testid="era-notes"${hid("era-notes")}></ul>
              </div>
              ${seg("size", "size", "On the surface puts the names and the score on the field; compact puts a strip under it; a badge is the strip alone, for lists.", "「競技場に重ねる」は名前と得点を競技場の上に表示し、「コンパクト」は下に帯を付け、「バッジ」は帯だけにします。一覧向けです。")}
              ${seg("orientation", "orientation", "Wide is the usual way round. Tall turns the surface a quarter, with the words upright and the teams top and bottom. Fit the box chooses by the shape of the space.", "「横」は通常の向きです。「縦」は競技場を90度回し、文字は水平のまま、チームを上下に並べます。「枠に合わせる」は表示領域の形に合わせて自動で選びます。")}
              ${seg("view", "view", "2D is the drawing seen from above. 3D lets you turn it: drag it, swipe sideways, use the arrow keys or the four viewpoints under it, and see the net, the basket, the goal or the posts stand up on the floor.", "「2D」は真上から見た図です。「3D」では図を回して見られ、ネットやバスケットのリング、ゴール、ポストが床の上に立って見えます。向きの変更は、ドラッグ、横方向のスワイプ、矢印キー、図の下の4つの視点ボタンでできます。")}
              <label class="setup fam-row" id="seat-row" hidden><span class="fam-label" data-say="seat"></span><select class="fam-field" id="seat" data-testid="seat" data-say-label="seat"></select></label>
              <div class="setup fam-row" ${help("A background behind the surface, for this page only: twenty-five drawn in code, in the page's light or dark. The surface the package draws is the same with or without one.", "競技場の後ろに表示する背景を選びます。このページだけの飾りで、コードで描いた25種類を用意しています。ページのライト／ダークに合わせて色合いが変わります。パッケージが描く競技場は、背景があってもなくても同じです。")}>
                <span class="fam-label" data-say="background"></span>
                <input type="search" id="background-search" class="fam-field" data-say-label="backgroundSearch" data-say-placeholder="backgroundSearch" />
                <div class="fam-seg" role="group" id="background" data-testid="background" data-say-label="background">${await backgroundOptions()}</div>
              </div>
            </section>
            <section class="group">
              <h3 data-say="groupTeams"></h3>
              ${team("away")}
              ${team("home")}
              <div class="fam-actions"><button type="button" class="fam-button" id="swap" data-testid="swap" data-say="swap"></button></div>
            </section>
            <section class="group">
              <h3 data-say="game"></h3>
              ${seg("status", "status", "The state of the game: a standard one is translated, or write your own, such as 2nd period or Bottom 9th.", "試合の状況です。標準のものは表示言語に合わせて表示され、「自由入力」では「第2ピリオド」「9回裏」などを自分で書けます。")}
              <input class="fam-field" id="status-text" data-testid="status-text" data-say-label="statusCustom" data-say-placeholder="statusCustom" autocomplete="off" maxlength="30" value="${escapeAttr(fieldValue["status-text"])}"${hid("status-text")} />
              ${field("competition", "competition", 'maxlength="50"')}
              ${field("date", "date", 'maxlength="24"')}
              ${field("label", "label", 'maxlength="60"')}
              ${seg("winner", "winner", "Who is emphasised: the winner once the game is final, the leader of any game, nobody, or one side.", "強調する側を選びます。試合終了後の勝者、試合中でもリードしている側、なし、または片方です。")}
            </section>
            <section class="group">
              <h3 data-say="look"></h3>
              ${seg("detail", "detail", "Simple leaves out the small markings, which helps at small sizes.", "「簡略」は小さなラインを省きます。小さく表示するときに役立ちます。")}
              ${seg("pageant", "pageant", "Lay each team's flag or logo large over its half of the surface, as a stadium does for a final's ceremony: as a carpet with a border, or on a round stage with a ring. The score stays on the surface, or goes to the strip when the pictures need the room.", "決勝前のセレモニーのように、各チームの旗やロゴを競技場のそれぞれのハーフに大きく広げます。縁取りのあるカーペットか、金色の輪のついた丸いステージを選べます。得点は競技場の上に残るか、旗やロゴに場所が要るときは下の帯に移ります。")}
              <div id="pageant-group"${hid("pageant-group")}>
                ${seg("pageant-lines", "pageantLines", "Where the surface's lines lie: over the pictures, under them (the pictures cover the lines), or through them (under, and the pictures a little see-through).", "競技場のラインの位置を選びます。「上」は旗やロゴの上、「下」は旗やロゴの下（ラインは隠れます）、「透過」は下に置いて旗やロゴを少し透かし、ラインをうっすら見せます。")}
                <div class="setup fam-row" ${help("A ready-made trophy or medal (picked below) in the centre circle, centre ice or centre court, and an entrance: the carpets roll out and the stages grow, for readers who have not asked for less motion.", "センターサークルやリンク中央、コート中央に、トロフィーやメダルのプリセットを置きます（種類は下で選びます）。「登場の動き」は、カーペットが広がり、ステージが現れる動きです。端末で動きを減らす設定にしている場合は、動きは再生されません。")}>
                  ${toggle("pageant-emblem", "pageantEmblem")}
                  ${toggle("pageant-entrance", "pageantEntrance")}
                </div>
                ${tiles("pageant-emblem-id", "pageant-emblem-row", "pageantEmblemPick", "The trophy or medal in the centre. Each is a ready-made emblem; in your own code it is only its id, such as trophy:soccer-globe.", "中央に置くトロフィーまたはメダルです。どれもプリセットのエンブレムで、コードでは「trophy:soccer-globe」のようなIDだけで指定します。")}
              </div>
              <div class="setup fam-row" id="emblem-line-row"${hid("emblem-line-row")} ${help("Draw the ready-made emblems as one outline in the page's colour instead of full-colour metal: it reads at 14 pixels, next to text. In code it is /line after the id.", "プリセットのエンブレムを、金属調のフルカラーではなく、ページの文字色の線画で描きます。14ピクセルほどの小ささでも、文字の横で見分けやすくなります。コードではIDの後ろに「/line」を付けます。")}>
                ${toggle("emblem-line", "emblemLine")}
              </div>
              <div class="setup fam-row" ${help("Mown stripes on the grass, and true line widths: lines are drawn thicker than painted so that they stay in view when small.", "芝の縞模様と、実寸どおりの線幅です。通常は、小さくても見えるよう線を実際より太く描きます。")}>
                ${toggle("stripes", "stripes")}
                ${toggle("exact", "exact")}
              </div>
              <div class="setup fam-row" ${help("Draw the stands round the surface and the people in them: a bowl, two sides, a horseshoe or a ballpark's grandstands, in the home colours with the visitors at an end. Every surface that has spectators takes it.", "競技場の周りにスタンドと観客を描きます。ボウル型、両サイド型、馬蹄形、球場型など、会場に合わせた形で、観客はホームチームの色、ビジターの観客は片方の端に集まります。スタンドのある競技場すべてで使えます。")}>
                ${toggle("crowd", "crowd")}${toggle("crowd-tifo", "crowdTifo")}
              </div>
              <div class="setup fam-row" id="venue-row"${hid("venue-row")} ${help("In the 3D view the stands rise round the surface, raked as the data gives them, and fade on the side nearest you so that the surface is never hidden. A roof or canopy goes over the top tier.", "3D表示では、スタンドがデータに基づく傾斜で競技面のまわりに立ち上がります。手前側は透けて見えるので、競技面が隠れることはありません。最上段の上に屋根（キャノピー）をかけることもできます。")}>
                ${toggle("venue-roof", "venueRoof")}
              </div>
              <div id="lineup-group"${hid("lineup-group")}>
                ${seg("lineup", "lineup", "Draw a made-up team on each side of the surface, placed by position code in a formation of the sport: the six on the ice and a second line for hockey, the nine fielders and the designated hitter for baseball, the fifteen for rugby, the eighteen of Australian football, and so on. A disc or a jersey holds the number, the name is under it.", "競技ごとのフォーメーションに従って、架空のチームを競技場の両側に配置します。ポジションのコードで位置が決まり、アイスホッケーは氷上の6人と第2ライン、野球は9人の野手と指名打者、ラグビーは15人、オーストラリアンフットボールは18人などです。円形またはユニフォームの中に番号、その下に名前が入ります。")}
              </div>
              <div class="setup fam-row" id="place-group"${hid("place-group")} ${help("Click the drawing to drop a point where you click, and read its coordinates: feet from the surface's top left as it is drawn wide. The points are in the address and in the code below.", "図をクリックした位置に点を置き、その座標を読み取ります。座標は、競技場を横長に描いたときの左上からの距離（フィート）です。点はURLと下のコードにも反映されます。")}>
                ${toggle("place", "place")}
                <button type="button" class="fam-chip" id="place-clear" data-testid="place-clear" data-say="placeClear"></button>
                <output class="era-season" id="place-out" data-testid="place-out" aria-live="polite"></output>
              </div>
              <div class="setup fam-row" id="crowd-row"${hid("crowd-row")} ${help("How full the stands are: the share of seats with someone in them. The empty seats show.", "スタンドの埋まり具合です。人が座っている席の割合で、空席もそのまま描かれます。")}>
                <label class="fam-label" for="crowd-density" data-say="crowdDensity"></label>
                <input type="range" class="fam-field era-range" id="crowd-density" data-testid="crowd-density" min="0" max="100" step="5" value="${first.crowdDensity}" />
                <output class="era-season" id="crowd-density-out" data-testid="crowd-density-out" for="crowd-density">${first.crowdDensity}%</output>
              </div>
              <div id="mow-group"${hid("mow-group")}>
                ${seg("pattern", "stripePattern", "How the grass is mown: bands across the field, wide or narrow, along it, in checks, on the diagonal or in diamonds (the crosshatch of a ballpark).", "芝の刈り方です。フィールドを横切る縞（標準・太い・細い）、長辺に沿った縞、市松模様、斜めの縞、菱形（球場の外野に見られる、斜めの縞を交差させた刈り方）から選べます。")}
              </div>
              <div id="soccer-group"${hid("soccer-group")}>
                ${seg("goals", "goalStyle", "How the goals are drawn from above: the net as a box, a line on the goal line, a solid strip or nothing.", "ゴールを真上から見た描き方です。ネットを四角で描く、ゴールライン上の線にする、塗りつぶした帯にする、描かない、の4つから選べます。")}
                ${seg("half", "half", "Show the whole pitch or one half. A drawing with teams always shows the whole pitch.", "ピッチ全体か、片側の半面を表示します。チームを載せた図では常にピッチ全体を表示します。")}
                <div class="setup fam-row">${toggle("flags", "cornerFlags")}</div>
              </div>
              <div id="curling-group"${hid("curling-group")}>
                ${seg("sheet", "sheet", "Show the whole sheet, only its top house or only its bottom house (the hog line to the back line), or fold it: the whole sheet as a strip with both houses enlarged beside it, so that the drawing fills a square. A drawing with teams always shows the whole sheet.", "シート全体、上のハウスだけ、下のハウスだけ（どちらもホッグラインからバックラインまで）、または折りたたみ表示を選びます。折りたたみ表示では、シート全体を細長い帯にして中央に置き、両端のハウスを拡大して並べるので、図がほぼ正方形に収まります。チームを載せた図では常にシート全体を表示します。")}
              </div>
              <div id="pool-group"${hid("pool-group")}>
                ${seg("pool-look", "poolLook", "How the water is painted: one flat colour, a faint net of light on the floor (the same light every time), or the light with the tiles of the floor.", "水面の描き方を、1色のフラット、床に映る光の網目（毎回同じ模様）、光に床のタイルを加えたものから選びます。")}
                ${seg("pool-deck", "poolDeck", "The deck round the pool, plain or tiled.", "プールの周りのデッキを、無地かタイル張りから選びます。")}
                <div id="swim-group"${hid("swim-group")}>
                  ${seg("pool-course", "poolCourse", "The long course of 50 metres or the short course of 25 metres.", "長水路（50m）か短水路（25m）を選びます。")}
                  ${seg("pool-lanes", "poolLanes", "How many lanes: six, eight (the Olympic Games) or ten (the World Championships, lanes 0 to 9).", "レーン数を選びます。6、8（オリンピック）、10（世界選手権。レーン0〜9）です。")}
                  ${seg("pool-race", "poolRace", "A made-up race on the pool: none, the results with places, times, reaction times and splits, or the split pace bars.", "プールに架空のレースを載せます。なし、順位・タイム・反応時間・途中時間を載せた結果、途中時間のペースの棒から選べます。")}
                  <div class="setup fam-row" ${help("A side section under the plan: the depth, the blocks, the flags and the false start rope.", "平面図の下に断面図を付けます。水深、スタート台、背泳ぎ用フラッグ、フォルススタートロープを示します。")}>${toggle("pool-section", "poolSection")}</div>
                </div>
              </div>
              <div id="athletics-group"${hid("athletics-group")}>
                ${seg("track", "track", "The colour of the track: Mondo red, Berlin's blue, a club's terracotta or green.", "トラックの色です。標準の赤、ベルリンの青、クラブのテラコッタ、緑から選べます。")}
                ${seg("infield", "infield", "What is inside the track: the soccer pitch, plain mown grass or nothing.", "トラックの内側です。サッカーのピッチ、芝だけ、何もなし、から選べます。")}
              </div>
              <div id="races-group"${hid("races-group")}>
                ${seg("races", "races", "Mark the starting and finishing lines of every race (an athletics track's relay zones and hurdles too), or none.", "すべての種目のスタートラインとフィニッシュライン（陸上競技ではリレーゾーンとハードルも）を描くか、描かないかを選びます。")}
              </div>
              <div id="budo-group"${hid("budo-group")}>
                <div id="budo-look-row"${hid("budo-look-row")}>
                  ${seg("budo-look", "budoLook", "The mats: the sport's own colours (the IJF's yellow and red for judo, the WKF's blue and red for karate, traditional green and beige for a dojo), the traditional green and beige tatami, a blue floor or a black one.", "畳の色を選びます。競技の標準（柔道は黄と赤、空手は青と赤、道場は伝統的な緑と薄茶）、伝統的な緑と薄茶の畳、青い床、黒い床から選べます。")}
                </div>
                <div id="cage-size-row"${hid("cage-size-row")}>
                  ${seg("cage-size", "cageSize", "The cage's width across the flats: the larger cage of 30 feet (9.1 m) or the smaller of 25 feet (7.6 m). The rules allow 20 to 32 feet.", "ケージの幅（対辺間の距離）を選びます。大きいほうは30フィート（約9.1m）、小さいほうは25フィート（約7.6m）です。ネバダ州の規則では、20〜32フィート（約6.1〜9.8m）が認められています。")}
                </div>
                <div id="budo-areas-row"${hid("budo-areas-row")}>
                  ${seg("budo-areas", "budoAreas", "How many contest areas lie side by side on the floor, with the common safe zone between them.", "床に並べる試合場の数を選びます。試合場の間には共通の安全地帯が入ります。")}
                </div>
                <div id="dojo-row"${hid("dojo-row")}>
                  ${seg("dojo-jo", "dojoJo", "The size of the floor in jo (one jo is one mat): the usual 8, 12, 20, 50, 100 and 200.", "床の広さを畳数で選びます。一般的な8畳、12畳、20畳、50畳、100畳、200畳から選べます。")}
                </div>
                <div class="setup fam-row" id="budo-chips"${hid("budo-chips")} ${help("Budokan floor: the contest area in the middle of the Nippon Budokan's octagonal hall. Officials: the technical table. Tassels: the four tassels of the dohyo's roof. Shinzen: the shrine on the dojo's wall of honour.", "武道館の床は、日本武道館の八角形のホールの中央に試合場を置きます。係員席は、競技の係員の席です。房は、土俵の屋根の四隅の房です。神棚は、道場の上座の壁の中央に置かれます。")}>${toggle("budo-hall", "budoHall")}${toggle("budo-officials", "budoOfficials")}${toggle("budo-tassels", "budoTassels")}${toggle("dojo-shinzen", "dojoShinzen")}</div>
              </div>
              <div id="court-group"${hid("court-group")}>
                ${seg("court", "court", "Five looks for the basketball court, in plain colours: the paint, the border, the wood and the words on the baselines.", "バスケットボールのコートの見た目を5種類から選べます。無地の色で、ペイント、縁取り、床の木目、ベースラインの文字を変えます。")}
                <div class="setup fam-row">${toggle("baseline", "baseline")}${toggle("centre-logo", "centreLogo")}${toggle("hardwood", "hardwood")}</div>
              </div>
            </section>
            <section class="group" id="situation-group"${hid("situation-group")}>
              <h3 data-say="groupSituation"></h3>
              <div class="setup fam-row" ${help("Show what is happening in the game: hockey's power play, empty net or shootout, baseball's runners, outs and count, football's down and distance. It is on the surface, in the badge and in the description.", "試合の状況を描きます。アイスホッケーはパワープレー・エンプティネット・シュートアウト、野球は走者・アウト・カウント、アメリカンフットボールはダウンと残りヤードです。競技場の上、バッジ、説明文に表示されます。")}>
                ${toggle("situation", "situation")}
              </div>
              <div id="sit-hockey-row"${hid("sit-hockey-row")}>
                ${seg("sit-hockey", "sitHockey", "A power play (5 against 4, with the clock), the goalkeeper pulled (6 against 5, the net ringed), a delayed penalty, or a shootout.", "パワープレー（5対4と残り時間）、ゴーリーを下げた状態（6対5でゴールを丸で囲む）、ディレードペナルティ、シュートアウトから選びます。")}
              </div>
              <div id="sit-baseball-row"${hid("sit-baseball-row")}>
                <div class="setup fam-row" ${help("Which bases have a runner on them: they are lit on the diamond.", "走者がいる塁を選びます。ダイヤモンド上でその塁が強調されます。")}>
                  ${toggle("sit-b1", "sitFirst")}${toggle("sit-b2", "sitSecond")}${toggle("sit-b3", "sitThird")}
                </div>
                ${seg("sit-outs", "sitOuts", "The outs, 0 to 2.", "アウトカウントです。0から2まで選べます。")}
                ${seg("sit-count", "sitCount", "The count, balls then strikes.", "カウントです。ボール、ストライクの順に表します。")}
              </div>
              <div id="sit-football-row"${hid("sit-football-row")}>
                ${seg("sit-down", "sitDown", "The down. The CFL has three.", "ダウンです。CFLは3ダウン制のため、4は表示されません。")}
                ${seg("sit-togo", "sitToGo", "The yards to a first down, or goal to go.", "ファーストダウンまでの残りヤード、またはゴール前（ゴール・トゥ・ゴー）を選びます。")}
                <div class="setup fam-row" ${help("Where the ball is, in yards from the offence's own goal line: 88 is the opponent's 12.", "ボールの位置です。攻撃側の自陣ゴールラインからのヤード数で表します。88なら敵陣12ヤードです。")}>
                  <label class="fam-label" for="sit-ballon" data-say="sitBallOn"></label>
                  <input type="range" class="fam-field era-range" id="sit-ballon" data-testid="sit-ballon" min="0" max="100" step="1" value="${first.sitBallOn}" />
                  <output class="era-season" id="sit-ballon-out" data-testid="sit-ballon-out" for="sit-ballon">${first.sitBallOn}</output>
                </div>
                <div class="setup fam-row" ${help("A drive chart: an arrow for each drive, with how it ended.", "ドライブチャートです。各ドライブを矢印で描き、その結果を添えます。")}>
                  ${toggle("sit-drive", "sitDrive")}
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>

      <script>${FIRST_SCRIPT}</script>

      <section class="more" id="gallery" aria-labelledby="gallery-title">
        <h2 id="gallery-title" data-say="galleryTitle"></h2>
        <p data-say="galleryText"></p>
        <p><a href="halls.html" data-say="hallsLink"></a></p>
        ${placeBody("gallery")}
      </section>
`,
  venues: `      <p class="fam-actions parts"><a class="fam-button" href="#feature" data-say="featureTitle"></a><a class="fam-button" href="#atlas" data-say="atlasTitle"></a><a class="fam-button" href="#parks" data-say="parksTitle"></a><a class="fam-button" href="#grounds" data-say="groundsTitle"></a></p>
      <section class="feature" id="feature" aria-labelledby="feature-title">
        <div class="try-head">
          <h2 id="feature-title" data-say="featureTitle"></h2>
          <p data-say="featureText"></p>
        </div>
        <div class="rv-bar" id="feature-bar" data-testid="feature-bar"></div>
        <div class="rv-bar" id="feature-pick"><select class="fam-field" id="feature-venue" data-testid="feature-venue"></select><button type="button" class="fam-chip" id="feature-game" data-testid="feature-game" aria-pressed="false" data-say="gamePlay"${GAME_SURFACES.includes("nhl") ? "" : " hidden"}></button><span id="feature-sound" data-testid="feature-sound"><button type="button" class="fam-chip" aria-pressed="false" data-say="soundButton"></button></span></div>
        <div id="feature-stage" data-testid="feature-stage"></div>
        <p class="game-note" id="feature-game-note" data-testid="feature-game-note" hidden></p>
        <p class="feature-links"><a href="venues.html" data-say="featureVenues"></a> · <a href="halls.html?preset=tabletennis-4&amp;view=3d" data-say="featureHalls"></a> · <a href="judging.html?mat=1&amp;view=broadcast" data-say="featureJudging"></a> · <a href="circuits.html" data-say="featureCircuits"></a> · <a href="circuits.html?race=1" data-say="featureRace"></a></p>
      </section>

      <section class="more atlas" id="atlas" aria-labelledby="atlas-title" data-testid="atlas">
        <h2 id="atlas-title" data-say="atlasTitle"></h2>
        <p class="atlas-text" data-say="atlasText"></p>
        <p class="atlas-catalogue"><a href="catalogue.html" data-testid="catalogue-link" data-say="atlasCatalogue"></a></p>
        <div class="atlas-filters">
          <div class="setup fam-row"><span class="fam-label" data-say="atlasSport"></span><div class="fam-seg" role="group" data-say-label="atlasSport" id="atlas-sport" data-testid="atlas-sport"></div></div>
          <div class="setup fam-row"><span class="fam-label" data-say="atlasStatus"></span><div class="fam-seg" role="group" data-say-label="atlasStatus" id="atlas-status" data-testid="atlas-status"></div></div>
          <label class="setup fam-row"><span class="fam-label" data-say="atlasLeague"></span><select class="fam-field" id="atlas-league" data-testid="atlas-league" data-say-label="atlasLeague"></select></label>
          <label class="setup fam-row"><span class="fam-label" data-say="atlasCountry"></span><select class="fam-field" id="atlas-country" data-testid="atlas-country" data-say-label="atlasCountry"></select></label>
          <label class="setup fam-row"><span class="fam-label" data-say="atlasSearch"></span><input class="fam-field" type="search" id="atlas-search" data-testid="atlas-search" data-say-label="atlasSearch" autocomplete="off" maxlength="60" /></label>
          <div class="setup fam-row atlas-year-row">
            <span class="fam-label" data-say="atlasYear"></span>
            <button type="button" class="fam-chip" id="atlas-year-on" data-testid="atlas-year-on" aria-pressed="false"></button>
            <input type="range" class="fam-field era-range" id="atlas-year" data-testid="atlas-year" step="1" data-say-label="atlasYear" disabled />
            <output class="era-season" id="atlas-year-out" data-testid="atlas-year-out" for="atlas-year"></output>
          </div>
          <div class="setup fam-row atlas-count-row">
            <output class="atlas-count" id="atlas-count" data-testid="atlas-count" aria-live="polite"></output>
            <button type="button" class="fam-button" id="atlas-reset" data-testid="atlas-reset" data-say="atlasReset"></button>
          </div>
        </div>
        <div class="atlas-grid">
          <div class="atlas-map-col">
            <div class="atlas-map" id="atlas-map" data-testid="atlas-map"></div>
            <ul class="atlas-key" id="atlas-key" data-testid="atlas-key"></ul>
            <p class="atlas-hint" id="atlas-hint"></p>
          </div>
          <div class="atlas-side">
            <div class="atlas-detail" id="atlas-detail" data-testid="atlas-detail" aria-live="polite"></div>
            <ul class="atlas-list" id="atlas-list" data-testid="atlas-list" tabindex="-1"></ul>
          </div>
        </div>
        <dl class="atlas-credits">
          <div><dt data-say="atlasCreditMap"></dt><dd><a href="https://www.naturalearthdata.com/">Natural Earth</a> · <a href="https://github.com/johnmorrisdotca/chizu">chizu 地図</a> <span class="fam-muted" data-say="atlasCreditMapNote"></span></dd></div>
          <div><dt data-say="atlasCreditPlaces"></dt><dd><a href="https://www.wikidata.org/">Wikidata</a> <span class="fam-muted" data-say="atlasCreditPlacesNote"></span></dd></div>
          <div><dt data-say="atlasCreditSurfaces"></dt><dd><a href="https://en.wikipedia.org/">Wikipedia</a> <span class="fam-muted" data-say="atlasCreditSurfacesNote"></span></dd></div>
        </dl>
      </section>

      <section class="more" id="parks" aria-labelledby="parks-title">
        <h2 id="parks-title" data-say="parksTitle"></h2>
        <p data-say="parksText"></p>
        ${placeBody("parks")}
      </section>

      <section class="more" id="grounds" aria-labelledby="grounds-title">
        <h2 id="grounds-title" data-say="groundsTitle"></h2>
        <p data-say="groundsText"></p>
        ${placeBody("grounds")}
      </section>
`,
  samples: `      <p class="fam-actions parts"><a class="fam-button" href="#sides" data-say="sideTitle"></a><a class="fam-button" href="#badges" data-say="badgeTitle"></a><a class="fam-button" href="#compact" data-say="compactTitle"></a><a class="fam-button" href="#courts" data-say="courtTitle"></a><a class="fam-button" href="#pitches" data-say="pitchesTitle"></a><a class="fam-button" href="#marks" data-say="marksTitle"></a><a class="fam-button" href="#pools" data-say="poolsTitle"></a><a class="fam-button" href="#data" data-say="dataTitle"></a><a class="fam-button" href="#charts" data-say="chartsTitle"></a><a class="fam-button" href="#providers" data-say="providersTitle"></a></p>
      <section class="more" id="sides" aria-labelledby="sides-title">
        <h2 id="sides-title" data-say="sideTitle"></h2>
        <p data-say="sideText"></p>
        <div class="cards cards-pair" id="side-cards" data-testid="side-cards"></div>
      </section>

      <section class="more" id="badges" aria-labelledby="badges-title">
        <h2 id="badges-title" data-say="badgeTitle"></h2>
        <p data-say="badgeText"></p>
        <ul class="badge-list" id="badge-list" data-testid="badge-list"></ul>
      </section>

      <section class="more" id="compact" aria-labelledby="compact-title">
        <h2 id="compact-title" data-say="compactTitle"></h2>
        <p data-say="compactText"></p>
        <div class="cards cards-small" id="compact-cards" data-testid="compact-cards"></div>
      </section>

      <section class="more" id="courts" aria-labelledby="courts-title">
        <h2 id="courts-title" data-say="courtTitle"></h2>
        <p data-say="courtText"></p>
        <div class="cards" id="court-cards" data-testid="court-cards"></div>
      </section>

      <section class="more" id="pitches" aria-labelledby="pitches-title">
        <h2 id="pitches-title" data-say="pitchesTitle"></h2>
        <p data-say="pitchesText"></p>
        ${placeBody("pitches")}
      </section>

      <section class="more" id="marks" aria-labelledby="marks-title">
        <h2 id="marks-title" data-say="marksTitle"></h2>
        <p data-say="marksText"></p>
        <div class="cards cards-pair" id="mark-cards" data-testid="mark-cards"></div>
      </section>

      <section class="more" id="pools" aria-labelledby="pools-title">
        <h2 id="pools-title" data-say="poolsTitle"></h2>
        <p data-say="poolsText"></p>
        <div class="cards cards-pair" id="pool-cards" data-testid="pool-cards"></div>
      </section>

      <section class="more" id="data" aria-labelledby="data-title">
        <h2 id="data-title" data-say="dataTitle"></h2>
        <p data-say="dataText"></p>
        <p class="table-switch"><button type="button" class="fam-chip" id="data-tables" data-testid="data-tables" aria-pressed="false" data-say="dataTable"></button></p>
        <div class="cards" id="data-cards" data-testid="data-cards"></div>
      </section>

      <section class="more" id="charts" aria-labelledby="charts-title">
        <h2 id="charts-title" data-say="chartsTitle"></h2>
        <p data-say="chartsText"></p>
        <p class="table-switch"><button type="button" class="fam-chip" id="chart-tables" data-testid="chart-tables" aria-pressed="false" data-say="dataTable"></button></p>
        <div class="cards" id="chart-cards" data-testid="chart-cards"></div>
      </section>

      <section class="more" id="providers" aria-labelledby="providers-title">
        <h2 id="providers-title" data-say="providersTitle"></h2>
        <p data-say="providersText"></p>
        <div class="cards cards-small" id="provider-grid" data-testid="provider-grid"></div>
        <h3 class="more-sub" data-say="convTitle"></h3>
        <p data-say="convText"></p>
        <div class="converter" data-testid="converter">
          <label class="setup fam-row"><span class="fam-label" data-say="convFrom"></span><select class="fam-field" id="conv-from" data-testid="conv-from" data-say-label="convFrom"></select></label>
          <label class="setup fam-row"><span class="fam-label" data-say="convTo"></span><select class="fam-field" id="conv-to" data-testid="conv-to" data-say-label="convTo"></select></label>
          <label class="setup fam-row"><span class="fam-label">x</span><input class="fam-field" id="conv-x" data-testid="conv-x" value="83" inputmode="decimal" autocomplete="off" aria-label="x" /></label>
          <label class="setup fam-row"><span class="fam-label">y</span><input class="fam-field" id="conv-y" data-testid="conv-y" value="50" inputmode="decimal" autocomplete="off" aria-label="y" /></label>
          <div class="fam-actions"><button type="button" class="fam-button" id="conv-spot" data-testid="conv-spot" data-say="convSpot"></button></div>
          <p class="conv-result"><span data-say="convResult"></span> <output id="conv-out" data-testid="conv-out"></output></p>
        </div>
        <h3 class="more-sub" data-say="pointTitle"></h3>
        <p data-say="pointText"></p>
        <div class="pointer" data-testid="pointer">
          <label class="setup fam-row"><span class="fam-label" data-say="pointSport"></span><select class="fam-field" id="point-sport" data-testid="point-sport" data-say-label="pointSport"></select></label>
          <div class="point-wrap">
            <div class="point-stage" id="point-stage" data-testid="point-stage" tabindex="0" role="group" data-say-label="pointStage"></div>
            <span class="point-marker" id="point-marker" data-testid="point-marker" aria-hidden="true" hidden></span>
          </div>
          <p class="point-zone" id="point-zone" data-testid="point-zone" aria-live="polite"></p>
          <table class="point-table" id="point-table" data-testid="point-table"><tbody></tbody></table>
        </div>
      </section>
`,
  games: `      <section class="more" id="game" aria-labelledby="game-title">
        <h2 id="game-title" data-say="gameTitle"></h2>
        <p data-say="gameText"></p>
        <div class="game-bar">
          <div class="game-row" id="game-views" role="group" data-say-label="gameViews">
            <button type="button" class="fam-chip" data-game-view="3d" data-testid="game-3d" aria-pressed="true" data-say="view_3d"></button>
            <button type="button" class="fam-chip" data-game-view="flat" data-testid="game-flat" aria-pressed="false" data-say="view_flat"></button>
          </div>
          <div class="game-row" id="game-periods" data-testid="game-periods" role="group" data-say-label="gamePeriods"></div>
          <p class="game-score" id="game-score" data-testid="game-score"></p>
          <div class="game-row" id="game-sound" data-testid="game-sound"></div>
        </div>
        <div class="game-stage" id="game-stage" data-testid="game-stage"><p class="game-wait" data-say="gameLoading"></p></div>
        <p class="game-note" id="game-note" data-testid="game-note" data-say="gameNote"></p>
        <div class="game-code">
          <pre><code id="game-code" data-testid="game-code" tabindex="0" data-say-label="gameCode"></code></pre>
          <div class="fam-actions"><button type="button" class="fam-button" id="game-copy" data-testid="game-copy" data-say="copy"></button><span id="game-status" role="status"></span></div>
        </div>
        <div class="feed" id="feed" data-testid="feed">
          <h3 data-say="feedTitle"></h3>
          <p data-say="feedText"></p>
          <div class="feed-row">
            <label class="feed-url"><span data-say="feedUrl"></span><input type="url" id="feed-url" data-testid="feed-url" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://"></label>
            <button type="button" class="fam-button" id="feed-load" data-testid="feed-load" data-primary="true" data-say="feedLoad"></button>
            <button type="button" class="fam-button" id="feed-live" data-testid="feed-live" aria-pressed="false" data-say="feedLive"></button>
          </div>
          <div class="feed-row">
            <button type="button" class="fam-button" id="feed-file-pick" data-testid="feed-file-pick" data-say="feedFile"></button><input type="file" id="feed-file" data-testid="feed-file" accept="application/json,.json" multiple hidden>
            <span class="feed-drop" data-say="feedDrop"></span>
          </div>
          <label class="feed-paste"><span data-say="feedPaste"></span><textarea id="feed-paste" data-testid="feed-paste" rows="3" spellcheck="false"></textarea></label>
          <div class="feed-row"><button type="button" class="fam-button" id="feed-paste-play" data-testid="feed-paste-play" data-say="feedPastePlay"></button></div>
          <p class="feed-status" id="feed-status" data-testid="feed-status" role="status"></p>
          <h4 data-say="feedKeptTitle"></h4>
          <p class="feed-note" id="feed-kept-note" data-testid="feed-kept-note"></p>
          <ul class="feed-sources" id="feed-kept" data-testid="feed-kept"></ul>
          <div class="feed-row"><button type="button" class="fam-button" id="feed-remove-all" data-testid="feed-remove-all" data-say="feedRemoveAll" hidden></button></div>
          <p class="feed-note" data-testid="feed-note" data-say="feedNote"></p>
          <h4 data-say="feedWhere"></h4>
          <ul class="feed-sources" id="feed-sources" data-testid="feed-sources"></ul>
          <p><a href="docs/where-to-find-a-feed.html" data-say="feedGuide"></a> · <a href="docs/feeds.html" data-say="feedDocs"></a></p>
        </div>
        <p><a href="examples/games/canada-japan.json" data-testid="game-file" data-say="gameFile"></a> · <a href="docs/example-games.html" data-say="gameDocs"></a></p>
      </section>

      <section class="more" id="replay" aria-labelledby="replay-title">
        <h2 id="replay-title" data-say="replayTitle"></h2>
        <p data-say="replayText"></p>
        <div class="replay-grid" data-testid="replay-cards">
          <figure class="card"><div class="card-stage" id="replay-rink" data-testid="replay-rink"></div><figcaption data-say="replayRink"></figcaption></figure>
          <figure class="card"><div class="card-stage" id="replay-pitch" data-testid="replay-pitch"></div><figcaption data-say="replayPitch"></figcaption></figure>
          <figure class="card"><div class="card-stage" id="replay-pool" data-testid="replay-pool"></div><figcaption data-say="replayPool"></figcaption></figure>
          <figure class="card"><kyogijo-field id="replay-element" data-testid="replay-element" sport="nhl" loop speed="2" language="en"></kyogijo-field><figcaption data-say="replayElement"></figcaption></figure>
        </div>
        <p><a href="#game" data-say="replayGame"></a></p>
        <div id="lane-player">
          <h3 data-say="laneTitle"></h3>
          <div class="game-bar">
            <div class="game-row" id="lane-samples">
              <button type="button" class="fam-chip" data-race="track-100m" aria-pressed="false" data-say="laneTrack"></button>
              <button type="button" class="fam-chip" data-race="pool-200m" aria-pressed="false" data-say="lanePool"></button>
            </div>
            <select class="fam-field" id="lane-round" data-say-label="laneRound" hidden></select>
            <div class="game-row" id="lane-views" role="group" data-say-label="view">
              <button type="button" class="fam-chip" data-view="2d" aria-pressed="true">2D</button>
              <button type="button" class="fam-chip" data-view="3d" aria-pressed="false">3D</button>
            </div>
            <label id="lane-slow"><input type="checkbox" checked> <span data-say="laneSlow"></span></label>
            <div id="lane-sound"></div>
          </div>
          <div class="game-bar">
            <span class="game-score" id="lane-clock"></span>
            <span id="lane-model"></span>
          </div>
          <div id="lane-stage" class="game-stage"></div>
          <div class="lane-table" tabindex="0" role="region" data-say-label="laneResults">
            <table>
              <thead><tr>
                <th scope="col" data-say="lanePlace"></th><th scope="col" data-say="laneNumber"></th>
                <th scope="col" data-say="laneAthlete"></th><th scope="col" data-say="laneNation"></th>
                <th scope="col" data-say="laneReaction"></th><th scope="col" data-say="laneSplits"></th>
                <th scope="col" data-say="laneTime"></th>
              </tr></thead>
              <tbody id="lane-rows"></tbody>
            </table>
          </div>
          <div class="feed-row">
            <label class="feed-url"><span data-say="feedUrl"></span><input type="url" id="lane-url" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://"></label>
            <button type="button" class="fam-button" id="lane-load" data-say="feedLoad"></button>
            <button type="button" class="fam-button" id="lane-pick" data-say="feedFile"></button>
            <input type="file" id="lane-file" accept="application/json,.json" hidden>
          </div>
          <p id="lane-status" role="status"></p>
          <p><a href="examples/races/track-100m-meeting.json" data-say="laneTrackFile"></a> · <a href="examples/races/pool-200m-meeting.json" data-say="lanePoolFile"></a> · <a href="docs/results.html" data-say="laneDocs"></a></p>
        </div>
      </section>

      <section class="more" id="live" aria-labelledby="live-title">
        <h2 id="live-title" data-say="liveTitle"></h2>
        <p data-say="liveText"></p>
        <div class="live-grid">
          <div id="live-stage" class="live-stage" data-testid="live-stage"></div>
          <div class="fam-actions">
            <button type="button" class="fam-button" id="live-step" data-testid="live-step" data-say="liveStep"></button>
            <button type="button" class="fam-button" id="live-play" data-testid="live-play" aria-pressed="false" data-say="livePlay"></button>
            <button type="button" class="fam-button" id="live-new" data-testid="live-new" data-say="liveNew"></button>
          </div>
          <div class="game-row" id="live-sound" data-testid="live-sound"></div>
        </div>
      </section>
`,
  use: `      <section class="more" id="elements" aria-labelledby="elements-title">
        <h2 id="elements-title" data-say="elementTitle"></h2>
        <p data-say="elementText"></p>
        <div class="cards cards-pair" data-testid="element-cards">
          <kyogijo-field data-testid="element-nhl" sport="nhl" orientation="auto" home="Canada" home-flag="CA" away="USA" away-flag="US" home-score="2" away-score="3" home-color="#d52b1e" away-color="#1c3f7a" status="final-ot" competition="Cup Final, Game 7"></kyogijo-field>
          <kyogijo-field data-testid="element-nba" sport="nba" orientation="auto" size="compact" home="Japan" home-flag="JP" away="Australia" away-flag="AU" score="112-108" home-color="#bc002d" away-color="#00843d" status="final"></kyogijo-field>
          <kyogijo-field data-testid="element-mlb" sport="mlb" park="fenway-park" size="badge" home="USA" home-flag="US" away="Japan" away-flag="JP" home-score="6" away-score="4" home-color="#1c3f7a" away-color="#bc002d" status="Bottom 9th"></kyogijo-field>
        </div>
      </section>

      <section class="more" aria-labelledby="more-title">
        <h2 id="more-title" data-say="usesTitle"></h2>
        <p data-say="moreText"></p>
        <ul class="uses">
          <li><code>drawKyogijo({ sport: "nhl", away: { name: "USA", flag: "US", score: 3 }, home: { name: "Canada", flag: "CA", score: 2 }, status: "final-ot" })</code></li>
          <li><code>drawKyogijo({ sport: "mlb", park: "tokyo-dome", orientation: "portrait" })</code></li>
          <li><code>drawKyogijo({ sport: "nba", size: "badge", away, home })</code></li>
          <li><code>drawKyogijo({ sport: "soccer", pitchType: "opta" })</code></li>
          <li><code>&lt;kyogijo-field sport="nfl" away="Mexico" home="USA" score="24-27"&gt;</code></li>
        </ul>
      </section>
`,
};

/** The front page's own tabs, between Browse and More drawings. */
const OWN_TABS = [
  { id: "venues", en: "Venues", ja: "会場" },
  { id: "samples", en: "Samples", ja: "見本" },
  { id: "games", en: "Games", ja: "試合" },
];

/** An address from before the tabs has no tab in it: one that chose a venue, a pitch or a provider's sport opens at that part of the page. */
const OPEN_SCRIPT = `(function () {
  if (location.hash !== "") return;
  var keys = Array.from(new URLSearchParams(location.search).keys());
  var parts = [["atlas", /^place$/], ["parks", /^park(league|status|era|q|all)$/], ["grounds", /^ground(group|status|country|q|all)$/], ["pitches", /^pitches/], ["providers", /^pointsport$/], ["venues", /^f(v|spin|game|roof|walls|boards|stands|labels|markings|building|lighting|wash|viewpoint|seat|yaw|pitch|zoom|sound|volume|level)$/]];
  var part = parts.find(function (one) { return keys.some(function (key) { return one[1].test(key); }); });
  if (part) history.replaceState(history.state, "", location.pathname + location.search + "#" + part[0]);
})();`;

const parts: Record<string, string> = {
  header: familyHeader({ id, links: [{ href: "docs/", say: "pageDocs" }, { href: "api.html", say: "pageApi" }, { href: "halls.html", say: "pageHalls" }] })
    .replace("<kazoku-language-picker ", "<kazoku-language-picker hidden ")
    .replace("</header>", `<div class="page-choices">
          <div class="fam-seg" role="group" data-testid="language" data-say-label="menu_language">
            <button type="button" data-value="en" lang="en" aria-pressed="true">English</button>
            <button type="button" data-value="ja" lang="ja" aria-pressed="false">日本語</button>
          </div>
          <div class="fam-seg" role="group" data-testid="theme" data-say-label="menu_theme" ${help("The page's light or dark. Drawings follow it unless they are told otherwise.", "ページのライト／ダークを選びます。特に指定しなければ、図もこれに従います。")}>
            <button type="button" data-value="auto" aria-pressed="true" data-say="theme_auto"></button>
            <button type="button" data-value="light" aria-pressed="false" data-say="theme_light"></button>
            <button type="button" data-value="dark" aria-pressed="false" data-say="theme_dark"></button>
          </div>
        </div>
      </header>`),
  footer: pageFooter,
  unreviewed: familyUnreviewed({ id }),
  script: `<script>${FAMILY_SCRIPT}</script>\n    <script type="module" src="kazoku-parts.js"></script>`,
};
const page = withFamilyTabs(
  readFileSync("demo/index.html", "utf8")
    .replace("<!--family:head-->", () => HEAD)
    .replace("<!--page:head-->", () => PAGE_HEAD)
    .replace("<!--page:style-->", () => `<style id="kyogijo-style">${style}</style>`)
    .replace("<!--page:open-->", () => `<script>${OPEN_SCRIPT}</script>`)
    .replace(/<!--page:([a-z]+)-->/g, (_match, tab) => TABS[tab].trim())
    .replace(/<!-- family:([a-z]+) -->/g, (_match, key) => parts[key]),
  { id, own: OWN_TABS, cards: CARDS, docs: "docs/", api: "api.html" },
);
// The other pages of the demo take the same header line.
const said = new Set<string>();
for (const name of Object.keys(PAGE_HEADS)) {
  const file = `site/${name}.html`;
  const html = readFileSync(file, "utf8")
    .replace("<!--page:head-->", () => PAGE_HEAD)
    .replace("<!--frame:header-->", () => headerOf(name))
    // The footer has the credits.
    .replace("<!--frame:credits-->", "")
    .replace(/<!-- family:([a-z]+) -->/g, (_match, key) => parts[key]);
  writeFileSync(file, sayEnglish(html, WORDS.en));
  for (const [, key] of html.matchAll(/data-say[\w-]*="([^"]+)"/g)) said.add(key);
}
const only = (words: Record<string, unknown>) => Object.fromEntries(Object.entries(words).filter(([key]) => said.has(key)));
writeFileSync("site/side-words.js", `export const WORDS = ${JSON.stringify({ en: only(WORDS.en), ja: only(WORDS.ja) })};\n`);
writeFileSync("site/embed.html", readFileSync("site/embed.html", "utf8").replace("<!--frame:credits-->", () => embedCredits()));
// The pages load each part's registration where they use it.
for (const [name, part] of [["page-frame", "page-frame"], ["embed-panel", "embed-panel"], ["choice-buttons", "choice-buttons"]]) {
  await build({ stdin: { contents: `import "@johnmorrisdotca/kazoku-ui/${part}/define";`, resolveDir: process.cwd() }, bundle: true, format: "esm", minify: true, legalComments: "none", outfile: `site/${name}.js` });
}

const load = (path) => import(pathToFileURL(join(chizu, "dist", path)).href);
const { PLACES } = await import(pathToFileURL(join(process.cwd(), "dist", "atlas-entry.js")).href);
const picture = atlasMapSvg({ places: PLACES, world: (await load("world-entry.js")).default, drawChizu: (await load("draw-entry.js")).drawChizu, projectPoint: (await load("index.js")).projectPoint });
writeFileSync("site/atlas-map.svg", picture);
writeFileSync("docs/atlas-map.svg", picture);
writeFileSync("site/index.html", sayEnglish(page, WORDS.en));
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
writeFileSync("site/family-backgrounds.js", backgroundsModule());
writeFileSync("site/api.css", API_CSS);
writeFileSync("site/api.html", apiPage({ id, name: "Kyogijo Stadiums" }));
// The documentation pages: docs/*.md as pages, and the gallery, drawn from code by the built package.
const gallery = galleryData(lib);
const made = buildDocs({
  root: process.cwd(),
  outDir: "site/docs",
  id,
  name: "Kyogijo Stadiums",
  extraPages: gallery.map((one) => galleryPageHtml(one)),
  siteBlocks: { frames: framesBlockHtml(lib), home: homeBlock({ gallery, root: process.cwd() }), "gallery-index": galleryIndexBlock({ gallery, root: process.cwd() }) },
  files: framesFiles(lib),
  // The drawings' stylesheet, once, for every page that draws; the one block a drawing carries of it is left out of each (docs.js).
  drawingsCss: style,
  drawingsBase: lib["@johnmorrisdotca/kyogijo-stadiums"].KYOGIJO_STYLE.slice(0, 60),
});
// Every page's modules are asked for together, from its head, not one file at a time as each is found (scripts/module-preload.ts).
const preloaded = addModulePreloads("site");
console.log(`site/ pages that preload their modules: ${Object.entries(preloaded).map(([page, count]) => `${page} ${count}`).join(", ")}.`);
console.log(`site/docs/ is ready: ${made.pages} pages, ${made.entries} titles and headings to search.`);
console.log("site/ is ready: serve it, or let the Pages workflow publish it.");
