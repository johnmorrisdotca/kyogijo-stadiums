// The demo page's own script: a surface to try (the package's own `mountKyogijo`), the code that draws it in four ways,
// and a page of examples: every sport, wide and tall, badges, compact cards, court looks, a live score, every ballpark,
// and the custom element. The words are in words.js, the made-up teams in examples.js.
import { COURT_THEMES, GROUNDS, GROUND_IDS, KYOGIJO_STYLE, LEAGUES, PARKS, PARK_IDS, SOCCER_PITCH_IDS, SOCCER_PROVIDERS, SOCCER_PROVIDER_IDS, VENUES, VENUE_IDS, VERSION, arenaById, arenaNameIn, drawKyogijo, fenceFor, rescale, layerTable, rulesFor, seasonLabel, leagueAt, leagueSeason } from "./dist/index.js";
import { emblemName, renderEmblem } from "./emblems.js";
import "./flags.js";
import { mountKyogijo } from "./dist/mount-entry.js";
import { clientPointToField, clientPointToFrames, fieldPointToClient } from "./dist/pointer-entry.js";
import { skyControl, skySettings, skyWords } from "./sky.js";
import { KYOGIJO_TURN_STYLE, mountKyogijoTurn, openToSky } from "./dist/turn-entry.js";
import "./dist/element-define.js";
import { choiceButton, mountChoice, mountPageChoices, searchChoices } from "./choice-buttons.js";
import { initAtlas } from "./atlas.js";
import { mountRealView } from "./real-view.js";
import { hoverOf, turnOnHover, wayOf, writeWay } from "./turn-way.js";
import { mountPlaceGrid } from "./place-grid.js";
import "./embed-panel.js";
import { toParams } from "./embed-params.js";
import { quiet, quietTitles } from "./quiet.js";
import { FAMILIES, TEAMS, TEAMS_JA } from "./examples.js";
import { gameOf as gameFor, teamOf } from "./games.js";
import { nbaZones, passMap, shotHeat, shotMap, sprayChart, sprayDensity, touchZones } from "./layers-data.js";
import { mlbBalls, nbaShots, nflPasses, nhlShots, soccerShots } from "./charts-data.js";
import { replayPlay } from "./replay-data.js";
import { playGame } from "./play-game.js";
import { followOfAddress, keepFollow } from "./follow.js";
import { gameFromFeed, gameOptions, gameTimeline, loadGame as loadExampleGame, periodAt, scoreAt } from "./game.js";
import { mountFeedControls } from "./feed.js";
import { mountSoundBar, venueSound } from "./sound-bar.js";
import { mountResults } from "./results.js";
import { poolRace, shortRace } from "./pool-data.js";
import { raceTimeline } from "./dist/replay-entry.js";
import { nation } from "./nations.js";
import { mlbSprayChart, nbaShotChart, nflPassChart, nhlShotMap, soccerShotMap } from "./dist/charts-entry.js";
import { fenceAt } from "./dist/geometry-entry.js";
import { FIELDS, MAX_SHOTS, SEGS, applyParams, budoFromSurface, chosenLeague, hasSeasons, hiddenRows, hiddenStatus, isPool, labelOf as labelsFor, loadGame as loadGameInto, makeState, optionsFor as optionsOf, seasonRange, seatLevels, urlPairs, usesEmblems, usesFlags, flagCodes } from "./model.js";
import { WORDS } from "./words.js";
import { seatOf, seatSettings, writeSeats } from "./seat.js";
import { replaceAddress } from "./address.js";
import { mountSurfacePicker } from "./surface-kinds.js";

// No box with the drawing's words over the mat when the pointer rests on it (the title stays, for screen readers).
quietTitles();

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const CANON = "https://johnmorrisdotca.github.io/kyogijo-stadiums/";
const CDN = "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kyogijo-stadiums@1";
const DOUGU = "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/dougu-sports@0";

/** The lines of a page that loads the flags it draws from Hata and plugs a lookup in with `useFlags`: Hata's `flag()` is asynchronous and a drawing is not, so the flags are loaded first, in the three shapes a drawing asks for. */
const flagPlug = (codes, use) => `import { flag } from "@johnmorrisdotca/hata/load";\n\n// Hata's flag() is asynchronous and a drawing is not: load each flag first, in the shapes a drawing asks for, then plug in a lookup.\nconst codes = ${JSON.stringify(codes)};\nconst loaded = {};\nfor (const [shape, framing] of [["round", "round"], ["square", "1:1"], ["rect", "flag"]]) {\n  loaded[shape] = Object.fromEntries(await Promise.all(codes.map(async (code) => [code, await flag(code, { shape: framing })])));\n}\n${use}((code, { shape }) => loaded[shape]?.[code.toUpperCase()]);\n`;

const language = familyLanguage({ id: "kyogijo-stadiums", words: WORDS, onChange: () => onLanguage() });
const say = (key) => WORDS[language.lang][key];

// The stylesheet once for the whole page: every drawing here is made with style: "none".
// The build wrote it into the page's head, so that the first view is drawn before this script runs; it is made here only when it is not there.
if (document.getElementById("kyogijo-style") === null) {
  const sheet = document.createElement("style");
  sheet.id = "kyogijo-style";
  sheet.textContent = `${KYOGIJO_STYLE}\n${KYOGIJO_TURN_STYLE}`;
  document.head.append(sheet);
}

const keep = {
  get(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(key, value); } catch { /* A browser that keeps nothing: the choice lasts the visit. */ }
  },
};

const state = makeState(params, keep.get("kyogijo-stadiums.theme"));
// The backgrounds the menu offers (None is the empty one); an address naming any other gets none.
const BACKGROUNDS = [...document.querySelectorAll("#background button")].map((o) => o.dataset.value);
if (!BACKGROUNDS.includes(state.background)) state.background = "";

/** The made-up game for a sport, laid into the state (names in the page's language until a name is typed). */
const loadGame = (sport) => loadGameInto(state, sport, language.lang);
loadGame(state.sport);
applyParams(state, params);
// A league of another sport in the address is left out before anything is drawn (the embed panel draws as soon as it is given its picture).
if (!(LEAGUES[state.sport] ?? []).some((l) => l.id === state.league)) state.league = null;

/** What the state asks the package to draw. */
const optionsFor = (s, forCode = false) => optionsOf(s, language.lang, forCode);

// ----- The controls.
const labelOf = labelsFor(say, state);
/** Show and hide the rows the state asks for (see `hiddenRows`). */
function applyRows() {
  for (const [id, hidden] of Object.entries(hiddenRows(state))) $(id).hidden = hidden;
}

const segs = {};
/**
 * Take over a segmented choice: its buttons are in the page already (the build wrote them), so each keeps its place and gets its press;
 * one that is not there (a page made another way) is made. `get` says which is on and `set` what a press does.
 */
function makeSeg(id, set) {
  const { kind, values, get } = SEGS.find((one) => one.id === id);
  const host = $(id);
  segs[id] = { host, kind, values, get: () => get(state) };
  const have = [...host.children].map((button) => button.dataset.value);
  if (have.join() !== values.join()) {
    host.replaceChildren();
    for (const value of values) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.value = value;
      host.append(button);
    }
  }
  for (const button of host.children) button.addEventListener("click", () => { set(button.dataset.value); refreshSegs(); change(); });
}
function refreshSegs() {
  for (const seg of Object.values(segs)) {
    for (const button of seg.host.children) {
      button.hidden = seg.kind === "status" && hiddenStatus(state.sport, button.dataset.value);
      if (seg.kind === "mark") {
        // A tile is the emblem drawn small, in the style that is on, and named for a screen reader in the page's language.
        const id = button.dataset.value;
        const svg = renderEmblem(state.emblemLine ? `${id}/line` : id, { size: 34 });
        if (button.dataset.drawn !== svg) { button.innerHTML = svg; button.dataset.drawn = svg; }
        const name = emblemName(id, language.lang);
        if (button.getAttribute("aria-label") !== name) { button.setAttribute("aria-label", name); button.title = name; }
        button.setAttribute("aria-pressed", String(seg.get() === id));
        continue;
      }
      const text = labelOf[seg.kind](button.dataset.value);
      if (button.textContent !== text) button.textContent = text;
      button.setAttribute("aria-pressed", String(seg.get() === button.dataset.value));
    }
  }
  surfacePicker.paint();
  // Baseball says ビジター for the away team in Japanese; the other sports say アウェイ.
  document.querySelector('.team[data-role="away"] h3').textContent = say(state.sport === "mlb" ? "awayBaseball" : "away");
  applyRows();
}

// The surface: a kind, then its sports, then a sport's own surfaces (demo/surface-kinds.js); the address names the surface.
const surfacePicker = mountSurfacePicker($("sport"), {
  get: () => state.sport,
  choose: (v) => { state.sport = v; state.league = null; state.budoBase = null; loadGame(v); fillFields(); fillLeagues(); refreshSegs(); change(); },
  say,
  lang: () => language.lang,
});
makeSeg("era", (v) => { state.year = v === "today" ? null : (state.year ?? clampYear(1975)); });
makeSeg("size", (v) => { state.size = v; });
makeSeg("orientation", (v) => { state.orientation = v; });
makeSeg("view", (v) => { state.view = v; });
$("seat").addEventListener("change", (event) => {
  // The last seat can still be the reset view after a switch to overhead.
  mountedSeat = undefined;
  state.seat = seatOf(event.target.value, seatLevels(state));
  if (state.seat !== null) state.crowd = true;
  change();
});
makeSeg("status", (v) => { state.status = v; });
makeSeg("winner", (v) => { state.winner = v; });
makeSeg("detail", (v) => { state.detail = v; });
makeSeg("pageant", (v) => { state.pageant = v; });
makeSeg("pageant-lines", (v) => { state.pageantLines = v; });
makeSeg("sit-hockey", (v) => { state.sitHockey = v; });
makeSeg("sit-outs", (v) => { state.sitOuts = v; });
makeSeg("sit-count", (v) => { state.sitCount = v; });
makeSeg("sit-down", (v) => { state.sitDown = v; });
makeSeg("sit-togo", (v) => { state.sitToGo = v; });
makeSeg("court", (v) => { state.court = v; });
makeSeg("pool-look", (v) => { state.poolLook = v; });
makeSeg("pool-deck", (v) => { state.poolDeck = v; });
makeSeg("pool-course", (v) => { state.poolCourse = v; });
makeSeg("pool-lanes", (v) => { state.poolLanes = v; });
makeSeg("pool-race", (v) => { state.poolRace = v; });
makeSeg("pattern", (v) => { state.pattern = v; });
makeSeg("goals", (v) => { state.goals = v; });
makeSeg("half", (v) => { state.half = v; });
// A part of the sheet or a folded one is a bare sheet: a score always shows the whole of it, so the choice turns the teams off, and says so in the Show row's help.
makeSeg("sheet", (v) => { state.sheet = v; if (v !== "sheet" && state.size !== "surface") state.size = "surface"; });
makeSeg("track", (v) => { state.track = v; });
makeSeg("infield", (v) => { state.infield = v; });
makeSeg("races", (v) => { state.races = v; });
makeSeg("lineup", (v) => { state.lineup = v; });
makeSeg("budo-look", (v) => { state.budoLook = v; });
makeSeg("budo-areas", (v) => { state.budoAreas = v; });
makeSeg("cage-size", (v) => { state.cageSize = v; });
makeSeg("dojo-jo", (v) => { state.dojoJo = v; });
for (const role of ["away", "home"]) makeSeg(`${role}-logo`, (v) => { state[role].logo = v; });
// The pickers of a ready-made emblem: a grid of tiles, each the emblem itself, for a team's mark and for the middle of a pageant.
for (const role of ["away", "home"]) makeSeg(`${role}-mark`, (v) => { state[role].mark = v; });
makeSeg("pageant-emblem-id", (v) => { state.pageantEmblemId = v; });

/** A season inside the range the surface's history covers. */
function clampYear(year) {
  if (!hasSeasons(state)) return year;
  const { from, to } = seasonRange(state);
  return Math.min(to, Math.max(from, year));
}
$("era-year").addEventListener("input", (event) => { state.year = Number(event.target.value); change(); });
$("sit-ballon").addEventListener("input", (event) => { state.sitBallOn = Number(event.target.value); $("sit-ballon-out").textContent = String(state.sitBallOn); change(); });
// A base is a character of the runners' string: 1 for a runner on it.
for (const [i, id] of ["sit-b1", "sit-b2", "sit-b3"].entries()) {
  $(id).addEventListener("click", () => {
    const bases = [...state.sitBases];
    bases[i] = bases[i] === "1" ? "0" : "1";
    state.sitBases = bases.join("");
    change();
  });
}
$("crowd-density").addEventListener("input", (event) => { state.crowdDensity = Number(event.target.value); $("crowd-density-out").textContent = `${state.crowdDensity}%`; change(); });

/** The season control's contents: the markings that differed from today's, for the sports that have a history (`hiddenRows` shows the rows). */
function renderEra() {
  if (!hasSeasons(state)) return;
  if (state.year !== null) state.year = clampYear(state.year);
  const past = state.year !== null;
  const notes = $("era-notes");
  if (!past) return;
  const { from, to } = seasonRange(state);
  const slider = $("era-year");
  slider.min = String(from);
  slider.max = String(to);
  slider.value = String(state.year);
  const league = chosenLeague(state);
  $("era-season").textContent = league === undefined ? seasonLabel(state.sport, state.year) : leagueSeason(league.family, state.year);
  const found = league === undefined ? rulesFor(state.sport, state.year) : leagueAt(state.sport, league.id, state.year);
  const items = found.differences.map((change) => (language.lang === "ja" ? change.ja : change.what));
  if (found.planned) items.push(say("eraPlanned"));
  if (items.length === 0) items.push(say("eraNone"));
  notes.replaceChildren(...items.map((text) => Object.assign(document.createElement("li"), { textContent: text })));
  notes.setAttribute("aria-label", say("eraNotes"));
}

function toggle(id, key) {
  $(id).addEventListener("click", () => { state[key] = !state[key]; $(id).setAttribute("aria-pressed", String(state[key])); change(); });
}
for (const [id, key] of [["stripes", "stripes"], ["exact", "exact"], ["baseline", "baseline"], ["centre-logo", "centreLogo"], ["hardwood", "hardwood"], ["crowd", "crowd"], ["crowd-tifo", "crowdTifo"], ["venue-roof", "venueRoof"], ["flags", "flags"], ["pageant-emblem", "pageantEmblem"], ["emblem-line", "emblemLine"], ["pageant-entrance", "pageantEntrance"], ["pool-section", "poolSection"], ["situation", "situation"], ["sit-drive", "sitDrive"], ["place", "place"], ["budo-hall", "budoHall"], ["budo-officials", "budoOfficials"], ["budo-tassels", "budoTassels"], ["dojo-shinzen", "budoShinzen"]]) toggle(id, key);
$("emblem-line").addEventListener("click", () => refreshSegs());
$("pageant-emblem").addEventListener("click", () => refreshSegs());

function fillFields() {
  for (const field of FIELDS) {
    const value = field.get(state);
    if ($(field.id).value !== value) $(field.id).value = value;
  }
}
for (const role of ["away", "home"]) {
  for (const [field, key] of [["name", "name"], ["abbr", "abbr"], ["score", "score"], ["color", "color"], ["logo-url", "url"], ["pens", "pens"]]) {
    $(`${role}-${field}`).addEventListener("input", (event) => { state[role][key] = event.target.value; state.touched.add(`${role}.${key}`); change(); });
  }
}
for (const [id, key] of [["status-text", "statusText"], ["competition", "competition"], ["date", "date"], ["label", "label"]]) $(id).addEventListener("input", (event) => { state[key] = event.target.value; change(); });
$("swap").addEventListener("click", () => {
  [state.away, state.home] = [state.home, state.away];
  fillFields();
  change();
});

// The league picker: the sport's own league first, then every variant, in the page's language.
function fillLeagues() {
  const leagues = LEAGUES[state.sport];
  const host = $("league");
  const search = $("league-search");
  search.value = "";
  search.hidden = leagues.length <= 6;
  host.replaceChildren(...leagues.map((league) => choiceButton(league.id, league.name[language.lang])));
  const own = leagues.find((l) => l.builtIn && (l.family !== "football" || l.id === state.sport));
  if (state.league !== null && !leagues.some((l) => l.id === state.league)) state.league = null;
  mountChoice(host, state.league ?? own?.id ?? "", (value) => {
    state.league = value;
    clampYearNow();
    change();
  });
}
searchChoices($("league-search"), $("league"));
function clampYearNow() { if (state.year !== null) state.year = hasSeasons(state) ? clampYear(state.year) : null; }

// The ballpark picker: every park by league, in the page's language.
function fillParks() {
  const select = $("park");
  select.replaceChildren();
  const add = (parent, value, text) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = text;
    parent.append(option);
  };
  add(select, "generic", say("parkGeneric"));
  const name = (p) => (language.lang === "ja" && p.nameJa ? p.nameJa : p.name);
  const groups = [
    ["parkGroupMlb", (p) => p.league === "MLB" && p.status === "current"],
    ["parkGroupMlbPast", (p) => p.league === "MLB" && p.status === "past"],
    ["parkGroupNpb", (p) => p.league === "NPB" && p.status === "current"],
    ["parkGroupOther", (p) => p.league === "NPB" && p.status !== "current"],
  ];
  for (const [group, keep_] of groups) {
    const optgroup = document.createElement("optgroup");
    optgroup.label = say(group);
    for (const id of PARK_IDS) if (keep_(PARKS[id])) add(optgroup, id, name(PARKS[id]));
    select.append(optgroup);
  }
  select.value = state.park;
}
$("park").addEventListener("change", (event) => { state.park = event.target.value; change(); });

/** An option of a select. */
function opt(value, text) {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = text;
  return option;
}

// The pitch pickers: the presets, and the data providers' frames.
function fillPitches() {
  const pitch = $("pitch");
  pitch.replaceChildren();
  for (const id of SOCCER_PITCH_IDS) pitch.append(opt(id, say(`pitch_${id.replace(/-/g, "_")}`)));
  pitch.value = state.pitch;
  const type = $("pitch-type");
  type.replaceChildren();
  type.append(opt("none", say("pitchTypeNone")));
  for (const id of SOCCER_PROVIDER_IDS) type.append(opt(id, SOCCER_PROVIDERS[id].name));
  type.value = state.pitchType;
}
$("pitch").addEventListener("change", (event) => { state.pitch = event.target.value; change(); });

// The ground picker: the grounds in three groups, in the page's language. A ground sets the pitch's size unless a preset other than the international one is chosen.
function fillGrounds() {
  const select = $("ground");
  select.replaceChildren(opt("none", say("groundNone")));
  const name = (g) => (language.lang === "ja" ? g.nameJa : g.name);
  const finals = (g) => g.tournaments.some((t) => t.final);
  const in2026 = (g) => g.tournaments.some((t) => t.competition === "world-cup" && t.year === 2026);
  const groups = [
    ["groundGroupFinals", finals],
    ["groundGroup2026", (g) => !finals(g) && in2026(g)],
    ["groundGroupClubs", (g) => !finals(g) && !in2026(g)],
  ];
  for (const [label, keep_] of groups) {
    const group = document.createElement("optgroup");
    group.label = say(label);
    for (const id of GROUND_IDS) if (keep_(GROUNDS[id])) group.append(opt(id, name(GROUNDS[id])));
    select.append(group);
  }
  select.value = state.ground;
}
$("ground").addEventListener("change", (event) => { state.ground = event.target.value; change(); });
$("pitch-type").addEventListener("change", (event) => { state.pitchType = event.target.value; change(); });

function applyTheme() {
  if (state.theme === "auto") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", state.theme);
  featured?.refresh();
  paintBackground();
}

// ----- The background: presentation only.
let backgrounds;
let painted = "";
const felt = $("felt");
const dark = matchMedia("(prefers-color-scheme: dark)");
/**
 * The optional background behind the stage: one of the family's twenty-five, drawn in code (family-backgrounds.js, loaded only when one is chosen), in the dark or the light variant of the page's look, at the
 * shape of the felt, and the stage's text takes the ink it returns. It is a picture behind the stage and nothing more: the surface the package draws is the same string with or without it.
 */
async function paintBackground() {
  const name = state.background;
  if (name === "") {
    painted = "";
    felt.style.backgroundImage = "";
    felt.style.color = "";
    delete felt.dataset.background;
    return;
  }
  try {
    backgrounds ??= await import("./family-backgrounds.js");
  } catch {
    return;
  }
  // The choice may have changed while the module loaded.
  if (state.background !== name) return;
  const forced = document.documentElement.dataset.theme;
  const theme = forced === "dark" || (forced !== "light" && dark.matches) ? "dark" : "light";
  const wide = 1200;
  const high = Math.max(300, Math.min(2400, Math.round(wide * (felt.clientHeight / Math.max(1, felt.clientWidth)))) || 675);
  // A new picture only when its choice, look or shape (to the nearest tenth) changed.
  const key = `${name}|${theme}|${Math.round((high / wide) * 10)}`;
  if (key === painted) return;
  painted = key;
  const { defs, body, ink } = backgrounds.backgroundSvg(name, { width: wide, height: high, theme, id: "stage-bg" });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${wide} ${high}" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs><rect width="${wide}" height="${high}" fill="${ink.base}"/>${body}</svg>`;
  felt.style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  felt.style.color = ink.text;
  felt.dataset.background = name;
}
dark.addEventListener("change", paintBackground);
new ResizeObserver(() => { if (state.background !== "") paintBackground(); }).observe(felt);
const filterBackgrounds = searchChoices($("background-search"), $("background"));
mountChoice($("background"), state.background, (value) => { state.background = value; paintBackground(); syncUrl(); });

// ----- The stage.
const stage = $("stage");
let mount;
/** The 3D view, while the playground is on it: it takes the stage over from the flat drawing, and gives it back. */
let turn;
let mountedSeat;
let stageHover;
/** Play a game on the Try it surface (`play-game.js`), and the game's sides laid over the reader's own while it plays: the reader's teams and score are never changed, so they come back when it stops. */
let tryGame;
let gameSides;
/** Whether `render` is running: the game's changes then wait for it, and the drawing is made once. */
let rendering = false;
let decorated = false;
let cutaway = false;
const canDecorate = () => isPool(state.sport) || ["soccer", "nfl", "cfl", "ifaf", "rugby", "fieldhockey", "lacrosse", "athletics", "cricket", "gaelic", "afl", "tennis", "volleyball", "nba", "nhl", "curling", "badminton", "handball", "tabletennis", "pickleball", "squash", "racquetball", "netball", "padel"].includes(state.sport);
// The view merges venue updates, so reset the previous choice when switching modes.
const venueNow = () => ({
  ...(decorated && canDecorate() ? { fittings: true, boards: true, roof: undefined } : { fittings: false, boards: undefined, roof: state.venueRoof }),
  ...skySettings(state.sky),
});

function turnOptions(o) {
  if (decorated && canDecorate()) {
    o.crowd = { ...o.crowd, home: state.home.color, away: state.away.color };
  }
  if (cutaway && isPool(state.sport)) o.pool = { ...o.pool, section: true };
  return o;
}

const withGame = (o) => (gameSides === undefined ? o : { ...o, ...gameSides });
/** The drawing again with the game's score, and nothing else of the page: a goal or a new period. */
function drawGameSides() {
  const o = withGame({ ...optionsFor(state), style: "none" });
  if (turn !== undefined) turn.update(turnOptions(o), { venue: venueNow() });
  else mount?.update(o);
}
function render() {
  rendering = true;
  state.seat = state.crowd ? seatOf(state.seat, seatLevels(state)) : null;
  // Another surface, or a badge, cannot play the game on show: it stops, and the reader's own sides are drawn.
  tryGame?.refresh();
  const o = withGame(optionsFor(state));
  o.style = "none";
  stage.dataset.view = state.view;
  if (state.view === "3d") {
    if (turn === undefined) {
      // The game keeps its moment, and plays on in 3D from it.
      tryGame?.hold();
      mount?.destroy();
      mount = undefined;
      stage.replaceChildren();
      // The page's own light or dark is the stylesheet's to follow; the turn's own rules are written once into the page, like the drawing's.
      mountedSeat = state.seat;
      turn = mountKyogijoTurn(stage, turnOptions(o), {
        preset: state.viewpoint,
        seat: seatSettings(mountedSeat),
        ...wayOf(syncUrl),
        venue: venueNow(),
        onChange: (_, preset) => {
          if (preset !== undefined) state.viewpoint = preset;
          const seat = stage.querySelector('.ky-turn[data-preset="seat"]') === null ? null : mountedSeat;
          if (state.seat !== seat) {
            state.seat = seat;
            $("seat").value = seat ?? "";
            updateEmbed();
          }
          syncUrl();
        },
      });
      stageHover = hoverOf(stage, turn);
    } else {
      const change = { venue: venueNow() };
      if (mountedSeat === undefined || (mountedSeat !== null && (!state.crowd || seatOf(mountedSeat, seatLevels(state)) === null))) {
        mountedSeat = state.seat;
        change.seat = seatSettings(mountedSeat) ?? false;
      }
      turn.update(turnOptions(o), change);
    }
    stage.dataset.orientation = "landscape";
    stage.dataset.sport = state.sport;
    stage.dataset.size = state.size;
    stage.dataset.ready = "true";
    stage.removeAttribute("data-pending");
  } else {
    if (turn !== undefined) {
      tryGame?.hold();
      turn.destroy();
      // The stage outlives the view: what the hover put on it goes with the view.
      stageHover?.release?.();
      stageHover = undefined;
      turn = undefined;
      mount = undefined;
    }
    if (mount === undefined) {
      // The first drawing is in the page already (the build drew it): when it is the one this state asks for, it stays, node for node.
      const drawn = stage.firstElementChild;
      mount = mountKyogijo(stage, o);
      const again = stage.firstElementChild;
      if (again !== null && again.matches("svg.kyogijo")) quiet(again);
      if (drawn !== null && again !== null && drawn !== again && drawn.outerHTML === again.outerHTML) stage.replaceChildren(drawn);
    } else mount.update(o);
    const svg = stage.querySelector("svg");
    const box = svg.viewBox.baseVal;
    stage.style.setProperty("--r", String(box.width / box.height));
    stage.dataset.orientation = mount.orientation();
    stage.dataset.sport = state.sport;
    stage.dataset.size = state.size;
    stage.dataset.ready = "true";
    stage.removeAttribute("data-pending");
  }
  renderEra();
  applyRows();
  writeSeats($("seat"), seatLevels(state), state.seat, language.lang);
  for (const toggleOf of [["flags", "flags"], ["stripes", "stripes"], ["exact", "exact"], ["baseline", "baseline"], ["centre-logo", "centreLogo"], ["hardwood", "hardwood"], ["crowd", "crowd"], ["crowd-tifo", "crowdTifo"], ["venue-roof", "venueRoof"], ["pageant-emblem", "pageantEmblem"], ["emblem-line", "emblemLine"], ["pageant-entrance", "pageantEntrance"], ["pool-section", "poolSection"], ["situation", "situation"], ["sit-drive", "sitDrive"], ["place", "place"], ["budo-hall", "budoHall"], ["budo-officials", "budoOfficials"], ["budo-tassels", "budoTassels"], ["dojo-shinzen", "budoShinzen"]]) $(toggleOf[0]).setAttribute("aria-pressed", String(state[toggleOf[1]]));
  for (const [i, id] of ["sit-b1", "sit-b2", "sit-b3"].entries()) $(id).setAttribute("aria-pressed", String(state.sitBases[i] === "1"));
  $("sit-ballon").value = String(state.sitBallOn);
  $("sit-ballon-out").textContent = String(state.sitBallOn);
  $("crowd-density").value = String(state.crowdDensity);
  $("crowd-density-out").textContent = `${state.crowdDensity}%`;
  rendering = false;
  // The game on the view just drawn: put back where it was, or started when it was asked for.
  tryGame?.refresh();
  updateEmbed();
  updateHallLink();
  paintStageBar();
  trySound?.update();
  syncUrl();
}

// ----- The choices a reader reaches for while the surface is in sight are buttons over it that press the panel's own (flat or 3D, the crowd, the roof over it, dark): nothing is drawn again by them but what the panel's would, so a turn goes on.
const stageBar = $("stage-bar");
const STAGE_BAR = [
  { id: "bar-flat", label: () => say("view_flat"), on: () => state.view === "flat", press: () => $("view").querySelector('[data-value="flat"]').click() },
  { id: "bar-3d", label: () => say("view_3d"), on: () => state.view === "3d", press: () => $("view").querySelector('[data-value="3d"]').click() },
  { id: "bar-crowd", label: () => say("crowd"), on: () => state.crowd, press: () => $("crowd").click() },
  { id: "bar-venue", label: () => say("venueDetails"), on: () => decorated, shown: () => state.view === "3d" && state.size !== "badge" && canDecorate(), press: () => { decorated = !decorated; render(); } },
  { id: "bar-cutaway", label: () => say("cutaway"), on: () => cutaway || (state.sport === "swimming" && state.poolSection), shown: () => state.view === "3d" && state.size !== "badge" && isPool(state.sport) && (state.sport !== "swimming" || state.poolRace !== "pace"), press: () => {
    if (state.sport === "swimming" && state.poolSection) { cutaway = false; $("pool-section").click(); }
    else { cutaway = !cutaway; render(); }
  } },
  { id: "bar-roof", label: () => say("venueRoof"), on: () => state.venueRoof, shown: () => state.view === "3d" && state.crowd && !(decorated && canDecorate()), press: () => $("venue-roof").click() },
  { id: "bar-dark", label: () => say("theme_dark"), on: () => state.theme === "dark", press: () => document.querySelector(`.page-choices [data-testid="theme"] button[data-value="${state.theme === "dark" ? "light" : "dark"}"]`).click() },
  // Play a game: its button is `play-game.js`'s to write and to answer.
  { id: "bar-game", own: true },
];
for (const item of STAGE_BAR) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "fam-chip";
  button.dataset.testid = item.id;
  button.dataset.bar = item.id;
  // Play a game waits for the index of the games; until then the surfaces the build read in it say whether it is shown, so that the row does not jump.
  if (item.own === true) button.hidden = !(stageBar.dataset.gameSurfaces ?? "").split(" ").includes(state.sport) || state.size === "badge";
  stageBar.append(button);
}
stageBar.append(skyControl());
$("sky").addEventListener("input", () => { state.sky = $("sky").value; change(); });
stageBar.addEventListener("click", (event) => STAGE_BAR.find((item) => item.id === event.target.closest("button")?.dataset.bar)?.press?.());
function paintStageBar() {
  stageBar.hidden = false;
  skyWords(language.lang);
  $("sky").value = state.sky;
  $("sky-row").hidden = state.view !== "3d" || state.size === "badge" || !openToSky(optionsFor(state));
  stageBar.setAttribute("aria-label", say("stageBar"));
  for (const [i, item] of STAGE_BAR.entries()) {
    const button = stageBar.children[i];
    if (item.own === true) continue;
    const text = item.label();
    if (button.textContent !== text) button.textContent = text;
    button.setAttribute("aria-pressed", String(item.on()));
    button.hidden = item.shown !== undefined && !item.shown();
  }
}

// Play a game on the Try it surface: shown while the surface on show has a game in the index (and is not a badge, which has no surface), flat or in 3D. Flat it is `mount.replay`, in 3D
// `view.replay`; changing the view, the crowd or the theme keeps its moment, and the game's sides and score are laid over the reader's own while it plays.
let tryUnfollow;
tryGame = playGame({
  button: stageBar.querySelector('[data-bar="bar-game"]'),
  note: $("try-game-note"),
  on: state.game,
  // The surface's sound follows the game while it plays: its cues, and Follow the game among the levels.
  onReplay: (replay, game) => {
    tryUnfollow?.();
    tryUnfollow = replay === undefined ? undefined : trySound.follow(replay, { periods: game.periods, scoreAt: (t) => scoreAt(game, t) });
  },
  lang: () => language.lang,
  say,
  host: {
    sport: () => state.sport,
    can: () => state.size !== "badge",
    view: () => turn ?? mount,
    follow: (game, t) => {
      const was = gameSides;
      gameSides = game === undefined ? undefined : sidesOf(gameOptions(game, language.lang, scoreAt(game, t), periodAt(game, t)));
      if (rendering) return;
      drawGameSides();
      // The code is the game's while it plays.
      if ((was === undefined) !== (gameSides === undefined)) updateEmbed();
    },
  },
  onChange: (on) => {
    state.game = on;
    if (!rendering) render();
  },
});
/** What a game lays over the reader's drawing: the two sides with the score, the state of play, and the end each side defends. */
function sidesOf(o) {
  return { home: o.home, away: o.away, status: o.status, homeSide: o.homeSide };
}

// ----- The surface's sound, under the buttons over it: the crowd bed of the surface's kind of venue (an arena, an open stadium, a ballpark, a court hall, a pool, a dojo, a ring, a track), as
// large as the crowd chosen, heard from the view chosen. A surface with no sound set shows none of it.
const trySound = mountSoundBar({
  bar: $("try-sound"),
  host: $("stage"),
  lang: () => language.lang,
  id: "try-sound",
  context: () => ({
    sport: state.sport,
    ...(Object.hasOwn(VENUES, state.arena) ? { venue: { roof: VENUES[state.arena].roof.kind, seats: VENUES[state.arena].seats.hockey } } : {}),
    crowd: state.crowd ? state.crowdDensity / 100 : 0,
    view: state.view === "3d" ? "3d" : "2d",
  }),
});

/** The sports that have a tournament layout, each with its first preset, read once from the layouts entry. */
let hallPresets;
import("./dist/multi-entry.js").then(({ MULTI_PRESETS }) => {
  hallPresets = new Map();
  for (const preset of MULTI_PRESETS) if (!hallPresets.has(preset.sport)) hallPresets.set(preset.sport, preset.id);
  updateHallLink();
}).catch(() => {
  // Without the layouts (the reader left the page, or is offline) there is no link to them.
});

/** Under the surface of a sport that has tournament layouts: a link to the layouts page, with that sport's first preset chosen and the page's language and theme. */
function updateHallLink() {
  const holder = $("hall-link");
  const preset = hallPresets?.get(state.sport);
  holder.hidden = preset === undefined;
  if (preset === undefined) return;
  const query = new URLSearchParams({ preset });
  if (language.lang === "ja") query.set("lang", "ja");
  if (state.theme === "light" || state.theme === "dark") query.set("theme", state.theme);
  $("hall-link-a").href = `halls.html?${query}`;
}

function syncUrl() {
  const q = new URLSearchParams(location.search);
  for (const [key, value] of urlPairs(state, language.lang)) {
    if (value === null) q.delete(key);
    else q.set(key, value);
  }
  writeWay(q);
  replaceAddress(`${location.pathname}?${q.toString()}${location.hash}`);
}

function change() {
  render();
}

// ----- The code.
const escapeAttr = (text) => String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const tidy = (value) => JSON.stringify(value, null, 2);

// A framework's component: the plugs a drawing needs are a file of their own, imported once, since a component cannot wait at its top.
function framework(kind, o, attrs) {
  const emblems = usesEmblems(state);
  const flagged = usesFlags(state);
  const named = [emblems ? "useEmblems" : "", flagged ? "useFlags" : ""].filter(Boolean).join(", ");
  const plugs = named === "" ? "" : `// plugs.js, a file of its own\nimport { ${named} } from "@johnmorrisdotca/kyogijo-stadiums";\n${emblems ? 'import { renderEmblem } from "@johnmorrisdotca/dougu-sports/emblems";\n\nuseEmblems(renderEmblem);\n' : ""}${flagged ? flagPlug(flagCodes(state), "useFlags") : ""}\n// the component\n`;
  const plug = named === "" ? "" : 'import "./plugs.js";\n';
  const element = 'import "@johnmorrisdotca/kyogijo-stadiums/element/define";\n';
  const tag = (list) => `<kyogijo-field\n  ${list.join("\n  ")}\n></kyogijo-field>`;
  if (kind === "react") {
    if (state.view === "3d") return `${plugs}${plug}${element}\nexport function Board() {\n  return (\n${tag(attrs.map((one) => (one.startsWith("options=") ? `options={${JSON.stringify(JSON.stringify(rest(o)))}}` : one))).replace(/^/gm, "    ")}\n  );\n}`;
    return `${plugs}import React from "react";\nimport { createKyogijo } from "@johnmorrisdotca/kyogijo-stadiums/react";\n${plug}\nconst Kyogijo = createKyogijo(React);\nconst options = ${tidy(o)};\n\nexport function Board() {\n  return <Kyogijo {...options} />;\n}`;
  }
  if (kind === "vue") return `${plugs}<!-- In vite.config: vue({ template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith("kyogijo-") } } }) -->\n<script setup>\n${plug}${element}</script>\n\n<template>\n${tag(attrs).replace(/^/gm, "  ")}\n</template>`;
  if (kind === "svelte") return `${plugs}<script>\n  ${plug === "" ? "" : `${plug}  `}${element}</script>\n\n${tag(attrs.map((one) => (one.startsWith("options=") ? `options={${JSON.stringify(JSON.stringify(rest(o)))}}` : one.replace(/\{/g, "&#123;"))))}`;
  const template = tag(attrs).replace(/`/g, "&#96;").replace(/\$/g, "&#36;");
  return `${plugs}import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";\n${plug}${element}\n@Component({\n  selector: "app-board",\n  schemas: [CUSTOM_ELEMENTS_SCHEMA],\n  template: \`\n${template.replace(/^/gm, "    ")}\n  \`,\n})\nexport class BoardComponent {}`;
}

/** What an element has no attribute for, to go in its `options` JSON. */
const rest = (o) => Object.fromEntries(["court", "sheet", "crowd", "pageant", "pool", "athletics", "situation", "budo", "dojo"].filter((key) => o[key]).map((key) => [key, o[key]]));

function code(kind, preview = false) {
  const o = optionsFor(state, true);
  const sky = state.sky !== "off" && openToSky(o);
  const roof = state.venueRoof && state.crowd;
  const venue = sky ? `, venue: { ${roof ? "roof: true, " : ""}sky: "${state.sky}", skyFolder: "${CANON}skies" }` : roof ? ", venue: { roof: true }" : "";
  const seat = state.seat === null ? "" : `, seat: ${JSON.stringify(seatSettings(state.seat))}`;
  // While a game plays, the module's code is the game's: the file fetched, its sides (at 0 and 0, as it begins) in the options, and the replay on the mount or the 3D view. The other tabs stay the drawing's.
  const playing = kind === "module" && gameSides !== undefined ? tryGame.entry() : undefined;
  if (playing !== undefined) {
    const sides = { ...o, home: { ...gameSides.home, score: 0 }, away: { ...gameSides.away, score: 0 }, status: "live" };
    delete sides.homeSide;
    const fetchLine = `const game = await (await fetch("${CANON}examples/games/${playing.file}")).json();`;
    if (state.view === "3d") return `import { mountKyogijoTurn } from "${CDN}/dist/turn-entry.js";\n// or, from npm: import { mountKyogijoTurn } from "@johnmorrisdotca/kyogijo-stadiums/turn";\n\n${fetchLine}\nconst view = mountKyogijoTurn(document.querySelector("#game"), ${tidy(sides)}, { preset: "${state.viewpoint}"${seat}${venue} });\nconst replay = view.replay(game.timeline);\nreplay.play();`;
    return `import { mountKyogijo } from "${CDN}/dist/mount-entry.js";\n// or, from npm: import { mountKyogijo } from "@johnmorrisdotca/kyogijo-stadiums/mount";\n\n${fetchLine}\nconst mount = mountKyogijo(document.querySelector("#game"), ${tidy(sides)});\nconst replay = mount.replay(game.timeline);\nreplay.play();`;
  }
  if (kind === "module" && state.view === "3d") {
    return `import { mountKyogijoTurn } from "${CDN}/dist/turn-entry.js";\n// or, from npm: import { mountKyogijoTurn } from "@johnmorrisdotca/kyogijo-stadiums/turn";\n\nmountKyogijoTurn(document.querySelector("#game"), ${tidy(o)}, { preset: "${state.viewpoint}"${seat}${venue} });`;
  }
  if (kind === "module") {
    // An emblem's id is drawn by Dougu Sports, which the page plugs in once.
    const plug = usesEmblems(state) ? `import { renderEmblem } from "${DOUGU}/dist/emblems-entry.js";\n// or, from npm: import { renderEmblem } from "@johnmorrisdotca/dougu-sports/emblems";\n` : "";
    const use = plug === "" ? "" : "\nuseEmblems(renderEmblem);\n";
    const names = [usesEmblems(state) ? "useEmblems" : "", usesFlags(state) ? "useFlags" : ""].filter(Boolean);
    const named = ["drawKyogijo", ...names].join(", ");
    const flags = usesFlags(state) ? `\n${flagPlug(flagCodes(state), "useFlags")}` : "";
    return `import { ${named} } from "${CDN}/+esm";\n// or, from npm: import { ${named} } from "@johnmorrisdotca/kyogijo-stadiums";\n${plug}${use}${flags}\ndocument.querySelector("#game").innerHTML = drawKyogijo(${tidy(o)});`;
  }
  if (kind !== "module" && kind !== "iframe" && kind !== "svg") {
    const attrs = [`sport="${o.sport}"`];
    if (o.league) attrs.push(`league="${o.league}"`);
    if (o.park) attrs.push(`park="${o.park}"`);
    if (o.size && o.size !== "full") attrs.push(`size="${o.size}"`);
    attrs.push(`orientation="${o.orientation}"`);
    if (state.view === "3d") attrs.push("turn", `turn-view="${state.viewpoint}"`);
    if (state.view === "3d" && roof) attrs.push("turn-roof");
    if (state.view === "3d" && sky) attrs.push(`turn-sky="${state.sky}"`, `turn-sky-folder="${CANON}skies"`);
    if (o.language !== "en") attrs.push(`language="${o.language}"`);
    if (o.detail) attrs.push(`detail="${o.detail}"`);
    for (const [key, attr] of [["pitch", "pitch"], ["ground", "ground"], ["pitchType", "pitch-type"], ["half", "half"], ["goals", "goals"], ["stripePattern", "stripe-pattern"]]) if (o[key]) attrs.push(`${attr}="${o[key]}"`);
    if (o.cornerFlags === false) attrs.push('corner-flags="false"');
    if (o.away) {
      for (const [role, t] of [["away", o.away], ["home", o.home]]) {
        attrs.push(`${role}="${escapeAttr(t.name)}"`, `${role}-abbr="${escapeAttr(t.abbr)}"`, `${role}-score="${escapeAttr(t.score)}"`, `${role}-color="${t.color}"`);
        if (t.logo) attrs.push(`${role}-logo="${escapeAttr(t.logo)}"`);
        if (t.flag) attrs.push(`${role}-flag="${escapeAttr(t.flag)}"`);
        if (t.penalties !== undefined) attrs.push(`${role}-penalties="${t.penalties}"`);
      }
      for (const [key, attr] of [["status", "status"], ["competition", "competition"], ["date", "date"], ["label", "label"], ["winner", "winner"]]) if (o[key]) attrs.push(`${attr}="${escapeAttr(o[key])}"`);
    }
    // What has no attribute of its own goes in the `options` JSON.
    const more = rest(o);
    if (Object.keys(more).length > 0) attrs.push(`options='${JSON.stringify(more).replace(/'/g, "&#39;")}'`);
    if (kind !== "element") return framework(kind, o, attrs);
    const plug = usesEmblems(state) ? `<script type="module">\n  import { useEmblems } from "${CDN}/dist/element-entry.js";\n  import { renderEmblem } from "${DOUGU}/dist/emblems-entry.js";\n  useEmblems(renderEmblem);\n</script>\n` : "";
    const flagScript = usesFlags(state) ? `<script type="module">\n  import { useFlags } from "${CDN}/dist/element-entry.js";\n${flagPlug(flagCodes(state), "useFlags").replace(/^/gm, "  ").trimEnd()}\n</script>\n` : "";
    return `<script type="module" src="${CDN}/dist/element-define.js"></script>\n${plug}${flagScript}\n<kyogijo-field\n  ${attrs.join("\n  ")}\n></kyogijo-field>`;
  }
  if (kind === "iframe") {
    const box = stage.querySelector("svg").viewBox.baseVal;
    const src = `${preview ? "" : CANON}embed.html?${toParams({ ...o, orientation: state.orientation === "auto" ? "auto" : state.orientation }).toString()}`;
    const ratio = `${Math.round(box.width)} / ${Math.round(box.height)}`;
    return `<iframe\n  src="${escapeAttr(src)}"\n  title="${escapeAttr(stage.querySelector("title").textContent)}"\n  loading="lazy"\n  style="width:100%;aspect-ratio:${ratio};border:0"\n></iframe>`;
  }
  const withStyle = { ...optionsFor(state) };
  return drawKyogijo(withStyle);
}

// kazoku-ui's embed panel: the tabs, the picture, the code and its Copy button. The page gives it the code and the words.
const panel = $("code-panel");
const creditLine = () => [say("embedCredit"), ...(usesFlags(state) ? [say("embedCreditFlags"), { text: "Hata", href: "https://github.com/johnmorrisdotca/hata" }] : []), ...(usesEmblems(state) ? [say("embedCreditEmblems"), { text: "Dougu Sports", href: "https://github.com/johnmorrisdotca/dougu-sports" }] : [])];
panel.generate = ({ kind, preview }) => code(kind, preview);
panel.preview = ({ kind, size }) => {
  if (kind === "iframe") return undefined;
  const holder = document.createElement("div");
  holder.style.width = `${size}px`;
  holder.innerHTML = drawKyogijo({ ...optionsFor(state), style: undefined, orientation: state.orientation === "auto" ? "landscape" : state.orientation });
  // The panel's own style sizes every svg in it as an icon.
  Object.assign(holder.querySelector("svg").style, { width: "100%", height: "auto" });
  return holder;
};
panel.note = ({ kind }) => say(`embed${kind[0].toUpperCase()}${kind.slice(1)}Note`);
panel.credits = creditLine;
panel.addEventListener("kazoku-embedchange", ({ detail }) => {
  if (detail.reason !== "kind") return;
  state.embed = detail.kind;
  $("embed-download").hidden = state.embed !== "svg";
  syncUrl();
});

function updateEmbed() {
  panel.setAttribute("lang", language.lang);
  // The documentation has a Japanese front page of its own.
  const docs = language.lang === "ja" ? "docs/ja/" : "docs/";
  panel.setAttribute("docs-href", docs);
  document.querySelector('header nav a[data-say="pageDocs"]')?.setAttribute("href", docs);
  if (state.theme === "light" || state.theme === "dark") panel.setAttribute("theme", state.theme);
  else panel.removeAttribute("theme");
  panel.labels = { element: say("embed_element"), module: say("embed_module"), svg: "SVG" };
  if (panel.kind !== state.embed) panel.kind = state.embed;
  const box = stage.querySelector("svg")?.viewBox.baseVal;
  // With the orientation left to the page, the panel's picture is drawn wide, whichever way the stage is.
  if (box !== undefined) {
    const tall = state.orientation === "auto" ? Math.min(box.height, box.width) / Math.max(box.height, box.width) : box.height / box.width;
    panel.setAttribute("aspect", String(Math.round(tall * 1000) / 1000));
  }
  panel.openHref = `embed.html?${toParams({ ...optionsFor(state, true), orientation: state.orientation })}`;
  panel.update();
  $("embed-download").hidden = state.embed !== "svg";
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
}
// The address of this exact view: every control is in it (syncUrl keeps it current), so a reader who opens it sees what this one sees.
$("embed-link").addEventListener("click", async () => {
  syncUrl();
  await copyText(location.href);
  $("embed-status").textContent = say("linkCopied");
  setTimeout(() => { $("embed-status").textContent = ""; }, 2400);
});
$("embed-download").addEventListener("click", () => {
  const blob = new Blob([code("svg")], { type: "image/svg+xml" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `kyogijo-${state.sport}.svg`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});

// ----- The examples.
const team = (sport, role, score) => teamOf(sport, role, score, language.lang);
const gameOf = (sport, extra = {}) => gameFor(sport, extra, language.lang);

const mounts = [];
function figure(host, options, caption) {
  const fig = document.createElement("figure");
  fig.className = "card";
  const box = document.createElement("div");
  box.className = "card-stage";
  const text = document.createElement("figcaption");
  text.textContent = caption;
  fig.append(box, text);
  host.append(fig);
  mounts.push({ box, options, make: () => mountKyogijo(box, options), caption: text });
  return fig;
}

const examples = {
  sides: () => [
    [gameOf("nhl", { orientation: "landscape" }), `${say("sport_nhl")} · ${say("orientation_landscape")}`],
    [gameOf("nhl", { orientation: "portrait" }), `${say("sport_nhl")} · ${say("orientation_portrait")}`],
    [gameOf("nfl", { orientation: "landscape" }), `${say("sport_nfl")} · ${say("orientation_landscape")}`],
    [gameOf("nfl", { orientation: "portrait" }), `${say("sport_nfl")} · ${say("orientation_portrait")}`],
  ],
  compact: () => ["nba", "nfl", "nhl"].map((sport) => [gameOf(sport, { size: "compact", orientation: "auto" }), say(`sport_${sport}`)]),
  courts: () => {
    const names = TEAMS.basketball;
    const themes = ["maple", "twoTone", "night", "sunburst", "tournament"].map((theme) => [gameOf("nba", { orientation: "auto", court: { ...COURT_THEMES[theme], baselineText: [names.away.name.toUpperCase(), names.home.name.toUpperCase()] } }), say(`court_${theme}`)]);
    // The real floors are bare, so that the boards show: no teams in the way, the teams' colours on the ends and the paint.
    const bare = { orientation: "auto", away: undefined, home: undefined, status: undefined, competition: undefined, date: undefined, leftColor: names.away.color, rightColor: names.home.color };
    const own = { border: "#16263f", key: names.away.color, keyLeft: names.away.color, keyRight: names.home.color, centreCircle: names.home.color, baselineText: [names.away.name.toUpperCase(), names.home.name.toUpperCase()] };
    return [...themes, [gameOf("nba", { ...bare, court: { ...own, hardwood: true } }), say("court_hardwood")], [gameOf("nba", { ...bare, court: { ...own, hardwood: { detail: "plain" } } }), say("court_hardwoodPlain")]];
  },
};

// The Data section: made-up shots, passes and balls in play (layers-data.js, from fixed seeds) on a bare surface each, with the
// table that stands for each drawing under it.
const DATA = [
  ["shots", () => ({ sport: "nhl", layers: shotMap() })],
  ["passes", () => ({ sport: "nfl", layers: passMap() })],
  ["spray", () => ({ sport: "mlb", layers: sprayChart() })],
  ["heat", () => ({ sport: "nhl", layers: shotHeat() })],
  ["zones", () => ({ sport: "nba", layers: nbaZones() })],
  ["positional", () => ({ sport: "soccer", layers: touchZones() })],
  ["density", () => ({ sport: "mlb", layers: sprayDensity() })],
];
/** One switch shows either the drawings or the tables for the whole set of cards, so there is no separate toggle on each card. */
function tableSwitch(button, host) {
  button.addEventListener("click", () => {
    const on = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(on));
    host.dataset.view = on ? "tables" : "drawings";
  });
}
function buildData() {
  const host = $("data-cards");
  host.replaceChildren();
  for (const [key, make] of DATA) {
    const options = { ...make(), orientation: "auto", language: language.lang, style: "none" };
    const fig = figure(host, options, say(`data_${key}`));
    const holder = document.createElement("div");
    holder.className = "data-table data-table-body";
    holder.dataset.testid = `data-table-${key}`;
    holder.innerHTML = layerTable(options.layers, { language: language.lang, maxRows: 60, surface: options });
    fig.append(holder);
  }
}

// The Charts section: a ready-made chart for each sport, from the made-up data of charts-data.js. A chart is drawn wide (its key runs along the top
// edge), with the table that stands for it under it.
const CHART_PARK = { park: "polo-grounds", year: 1915 };
function charts() {
  const lang = language.lang;
  const fence = fenceFor(PARKS[CHART_PARK.park], undefined, CHART_PARK.year);
  const soccer = soccerShotMap(soccerShots(), { provider: "statsbomb", half: true, goalUnit: "yd", language: lang });
  return [
    ["nba", nbaShotChart(nbaShots(260), { league: 46, language: lang })],
    ["nhl", nhlShotMap(nhlShots(), { fold: true, zones: true, statistic: "goals", language: lang })],
    ["mlb", mlbSprayChart(mlbBalls((angle) => fenceAt(fence, angle)), { ...CHART_PARK, bats: "R", zones: true, language: lang })],
    ["nfl", nflPassChart(nflPasses(), { los: 62, language: lang })],
    ["soccer", soccer],
    ["goal", soccer.goalMouth({ style: "none" })],
  ];
}
function buildCharts() {
  const host = $("chart-cards");
  host.replaceChildren();
  for (const [key, chart] of charts()) {
    let fig;
    if (key === "goal") {
      // The goal-mouth view is a drawing of its own, not a surface: written into its card as it is.
      fig = document.createElement("figure");
      fig.className = "card";
      const box = document.createElement("div");
      box.className = "card-stage";
      box.innerHTML = chart.svg;
      const text = document.createElement("figcaption");
      text.textContent = say(`chart_${key}`);
      fig.append(box, text);
      host.append(fig);
    } else fig = figure(host, { ...chart.options, orientation: "landscape", language: language.lang, style: "none" }, say(`chart_${key}`));
    fig.dataset.chart = key;
    const holder = document.createElement("div");
    holder.className = "data-table data-table-body";
    holder.dataset.testid = `chart-table-${key}`;
    holder.innerHTML = chart.table({ maxRows: 40 });
    fig.append(holder);
  }
}

// The round marks section: a country against a country (from nations.js, each flag Hata's, drawn through the flag plug-in), each flag in a circle with a ring on its side,
// on a pitch wide and tall and in a badge.
function buildMarks() {
  const host = $("mark-cards");
  host.replaceChildren();
  const lang = language.lang;
  const cup = lang === "ja" ? "ノーザンカップ決勝" : "Northern Cup final";
  const game = { sport: "soccer", markShape: "round", away: { ...nation("japan", lang), score: 2, penalties: 4 }, home: { ...nation("canada", lang), score: 2, penalties: 3 }, status: "final-pens", competition: cup, language: lang, style: "none" };
  for (const [key, extra] of [["mark_wide", { orientation: "landscape" }], ["mark_tall", { orientation: "portrait" }], ["mark_badge", { size: "badge" }]]) {
    const fig = figure(host, { ...game, ...extra, id: `marks-${key}` }, say(key));
    fig.dataset.mark = key;
  }
}

// The Pools section: the four pools, and a made-up race (swimmers who do not exist, each for a real country whose flag is drawn from its code, from pool-data.js) as results, as pace bars, as a start list and tall.
function pools() {
  const lang = language.lang;
  const race = poolRace(lang);
  const start = shortRace(lang);
  const startList = { ...start, swimmers: start.swimmers.filter((one) => one.lane <= 6).map(({ lane, name, abbr, country, seed }) => ({ lane, name, abbr, country, seed })) };
  const swim = (id, pool, extra = {}) => ({ sport: "swimming", orientation: "landscape", language: lang, style: "none", id: `pools-${id}`, pool, ...extra });
  return [
    ["results", swim("results", { look: "water", race })],
    ["pace", swim("pace", { look: "water", race: { ...race, pace: true } })],
    ["start", swim("start", { course: "short", lanes: 6, look: "water", race: startList })],
    ["tall", swim("tall", { race }, { orientation: "portrait" })],
    ["hall", swim("hall", { venue: "natatorium", look: "water" })],
    ["polo", { sport: "waterpolo", orientation: "landscape", language: lang, style: "none", id: "pools-polo", pool: { look: "water" } }],
    ["dive", { sport: "diving", orientation: "landscape", language: lang, style: "none", id: "pools-dive", pool: { look: "water" } }],
    ["art", { sport: "artisticswimming", orientation: "landscape", language: lang, style: "none", id: "pools-art", pool: { look: "water" } }],
  ];
}
function buildPools() {
  const host = $("pool-cards");
  host.replaceChildren();
  for (const [key, options] of pools()) {
    const fig = figure(host, options, say(`pools_${key}`));
    fig.dataset.pool = key;
    // The race and the hall are read across the whole row.
    if (key === "results" || key === "pace" || key === "hall") fig.style.gridColumn = "1 / -1";
  }
}

tableSwitch($("data-tables"), $("data-cards"));
tableSwitch($("chart-tables"), $("chart-cards"));

function buildExamples() {
  for (const m of mounts) m.handle?.destroy();
  mounts.length = 0;
  for (const [id, key] of [["side-cards", "sides"], ["compact-cards", "compact"], ["court-cards", "courts"]]) {
    const host = $(id);
    host.replaceChildren();
    for (const [options, caption] of examples[key]()) figure(host, options, caption);
  }
  buildData();
  buildCharts();
  buildMarks();
  buildPools();
  for (const m of mounts) m.handle = m.make();
  buildBadges();
}

const BADGES = [["nfl", 27, 24, "final"], ["nhl", 3, 2, "final-ot"], ["nba", 98, 104, "Q4 2:31"], ["mlb", 2, 2, "Top 7th"], ["cfl", 31, 34, "final-ot"], ["nba", 112, 108, "final"], ["nhl", 1, 4, "2nd period"], ["ifaf", 14, 17, "final"]];
function buildBadges() {
  const list = $("badge-list");
  list.replaceChildren();
  for (const [sport, away, home, status] of BADGES) {
    const li = document.createElement("li");
    li.innerHTML = drawKyogijo({ ...gameOf(sport, { size: "badge", status, winner: "leader" }), away: team(sport, "away", away), home: team(sport, "home", home) });
    list.append(li);
  }
}

// ----- A live score: a made-up game that moves when asked, or by itself every few seconds while the page is in view.
const PLAYS = [["away", 1], ["home", 1], ["home", 1], ["away", 1], ["away", 1], ["home", 1], ["away", 1], ["home", 1], ["home", 1]];
const live = { step: 0, timer: undefined, mount: undefined };
/** The live game's sound, pushed as the game goes: each goal's cues (the horn and the crowd's swell) and its state for Follow the game, three periods of three goals. */
const liveSound = mountSoundBar({ bar: $("live-sound"), host: $("live-stage"), lang: () => language.lang, prefix: "l", id: "live-sound", context: () => ({ sport: "nhl", view: "2d" }) });
const LIVE_PERIODS = [0, 1, 2].map((n) => ({ number: n + 1, start: n * 3, end: n * 3 + 3 }));
/** Tell the sound what just happened: a goal by the side that scored, and the game's end after the last. */
function liveHeard() {
  const scores = { away: 0, home: 0 };
  for (const [role, n] of PLAYS.slice(0, live.step)) scores[role] += n;
  liveSound.game({ t: live.step - 0.5, start: 0, end: PLAYS.length, periods: LIVE_PERIODS, score: scores });
  if (live.step > 0) liveSound.cue({ kind: "goal", team: PLAYS[live.step - 1][0] });
  if (live.step >= PLAYS.length) liveSound.cue({ kind: "game-end" });
}
function liveOptions() {
  const done = live.step >= PLAYS.length;
  const scores = { away: 0, home: 0 };
  for (const [role, n] of PLAYS.slice(0, live.step)) scores[role] += n;
  const period = Math.min(3, Math.floor(live.step / 3) + 1);
  const status = done ? "final" : live.step === 0 ? "live" : language.lang === "ja" ? `第${period}ピリオド` : `${["1st", "2nd", "3rd"][period - 1]} period`;
  return gameOf("nhl", { orientation: "auto", away: team("nhl", "away", scores.away), home: team("nhl", "home", scores.home), status, competition: say("liveTitle"), date: "", winner: done ? "auto" : "none" });
}
function drawLive() {
  const o = liveOptions();
  if (live.mount === undefined) live.mount = mountKyogijo($("live-stage"), o);
  else live.mount.update(o);
  $("live-stage").dataset.step = String(live.step);
  $("live-step").disabled = live.step >= PLAYS.length;
  const playing = live.timer !== undefined;
  $("live-play").setAttribute("aria-pressed", String(playing));
  $("live-play").textContent = playing ? say("livePause") : say("livePlay");
}
function liveStop() {
  clearInterval(live.timer);
  live.timer = undefined;
}
$("live-step").addEventListener("click", () => {
  if (live.step >= PLAYS.length) return;
  live.step += 1;
  drawLive();
  liveHeard();
});
$("live-new").addEventListener("click", () => { liveStop(); live.step = 0; drawLive(); liveHeard(); });
$("live-play").addEventListener("click", () => {
  if (live.timer !== undefined) liveStop();
  else {
    if (live.step >= PLAYS.length) live.step = 0;
    live.timer = setInterval(() => {
      // Only while the page is on screen: a hidden tab does no work.
      if (document.visibilityState !== "visible") return;
      live.step += 1;
      if (live.step >= PLAYS.length) liveStop();
      drawLive();
      liveHeard();
    }, 4000);
  }
  drawLive();
});

// ----- Replay: a made-up play on the rink and on the pitch, from seeded tracking data. Nothing plays by itself; the language changes the words and the clock goes on from where it was.
const REPLAY_PLAYS = { hockey: replayPlay("hockey", { seconds: 14 }), soccer: replayPlay("soccer", { seconds: 24 }) };
const replays = new Map();
const lanePlayer = mountResults({ say, lang: () => language.lang });
function drawReplays() {
  lanePlayer.update();
  const lang = language.lang;
  // The race: the splits of a made-up 200 m final played as swimmers going down their lanes and back, with a wake behind each.
  const swum = { look: "water", race: { ...poolRace(lang), show: { results: false, seeds: false, medals: false } } };
  const plays = { hockey: REPLAY_PLAYS.hockey, soccer: REPLAY_PLAYS.soccer, pool: raceTimeline({ pool: swum }, { language: lang }) };
  for (const [id, kind, sport] of [["replay-rink", "hockey", "nhl"], ["replay-pitch", "soccer", "soccer"], ["replay-pool", "pool", "swimming"]]) {
    const before = replays.get(id);
    const at = before?.handle.state();
    before?.mount.destroy();
    const mount = mountKyogijo($(id), { sport, orientation: "landscape", language: lang, style: "none", id: `replay-${kind}`, ...(kind === "pool" ? { pool: swum } : {}) });
    const handle = mount.replay(plays[kind], { ...(kind === "pool" ? { trail: 3, trailOf: ["home"] } : {}), ...(at === undefined ? {} : { start: at.t - at.start, speed: at.speed, loop: at.loop }) });
    replays.set(id, { mount, handle });
    // A replay waits still and plays while the pointer is over its stage (a tap on a phone starts it and a second tap holds it), as the 3D views turn.
    const stage = $(id).querySelector(".ky-stage");
    if (stage !== null) turnOnHover(stage, { get playing() { return handle.state().playing; }, play: () => { handle.play(); return handle.state().playing; }, pause: () => handle.pause(), togglePlay: () => { handle.toggle(); return handle.state().playing; } }, () => 0);
  }
  const element = $("replay-element");
  element.setAttribute("language", lang);
  element.timeline = REPLAY_PLAYS.hockey;
}

// ----- A game on the ice, in 3D: the examples' made-up game, loaded when the section comes near the screen (or when the hero's Play game is pressed), played by `view.replay` on the
// 3D rink or by `mount.replay` on the flat one. The score on the board follows the clock; the period buttons seek. Nothing plays by itself.
const gameView = { view: "3d", game: undefined, handle: undefined, holder: undefined, score: "", period: 0, stop: undefined };
/** The game's sound: the arena's crowd following the game, and its cues (the horn and the swell at a goal, the whistle at a stoppage, the buzzer at a period's end). */
const gameSound = mountSoundBar({
  bar: $("game-sound"),
  host: $("game-stage"),
  lang: () => language.lang,
  prefix: "g",
  id: "game-sound",
  context: () => ({ sport: gameView.game?.sport ?? "nhl", view: gameView.view === "3d" ? "3d" : "2d" }),
});
const goalWords = (values) => say("gameGoal").replace("{team}", values.team).replace("{name}", values.name);
/** The code for the view shown: what a page of a reader's own would run. */
function gameCode() {
  const three = gameView.view === "3d";
  const game = gameView.game;
  const team = (side) => (game === undefined ? "" : `{ name: "${game.teams[side].name[language.lang]}", abbr: "${game.teams[side].abbr}", color: "${game.teams[side].color}", score: 0 }`);
  const from = three ? `import { mountKyogijoTurn } from "${CDN}/dist/turn-entry.js";\n// or, from npm: import { mountKyogijoTurn } from "@johnmorrisdotca/kyogijo-stadiums/turn";` : `import { mountKyogijo } from "${CDN}/dist/mount-entry.js";\n// or, from npm: import { mountKyogijo } from "@johnmorrisdotca/kyogijo-stadiums/mount";`;
  const mount = three ? `const view = mountKyogijoTurn(document.querySelector("#rink"), options, { preset: "broadcast" });\nconst replay = view.replay(game.timeline);` : `const mount = mountKyogijo(document.querySelector("#rink"), options);\nconst replay = mount.replay(game.timeline);`;
  return `${from}\n\nconst game = await (await fetch("https://johnmorrisdotca.github.io/kyogijo-stadiums/examples/games/canada-japan.json")).json();\nconst options = { sport: "nhl", language: "${language.lang}", home: ${team("home")}, away: ${team("away")} };\n${mount}\nreplay.play();`;
}
/** The score line and the board: written only when the score changes. */
function gameFollow(t) {
  const game = gameView.game;
  const score = scoreAt(game, t);
  const period = periodAt(game, t);
  const said = `${score.home}-${score.away}`;
  if (said !== gameView.score || period !== gameView.period) {
    const first = gameView.score === "";
    gameView.score = said;
    gameView.period = period;
    $("game-score").textContent = `${game.teams.home.name[language.lang]} ${score.home} – ${score.away} ${game.teams.away.name[language.lang]}`;
    for (const button of $("game-periods").children) button.setAttribute("aria-pressed", String(Number(button.dataset.period) === period));
    // The board and the names on the ice follow the score and the ends the sides defend; the drawing made a moment ago is already right.
    if (!first) gameView.holder?.update(gameOptions(game, language.lang, score, period));
  }
}
function drawGame() {
  const game = gameView.game;
  if (game === undefined) return;
  const at = gameView.handle?.state();
  gameView.stop?.();
  gameView.unfollow?.();
  gameView.unfollow = undefined;
  gameView.handle?.destroy();
  gameView.holder?.destroy();
  const stage = $("game-stage");
  stage.replaceChildren();
  gameView.score = "";
  gameView.period = 0;
  const score = scoreAt(game, at?.t ?? 0);
  const options = gameOptions(game, language.lang, score, periodAt(game, at?.t ?? 0));
  // The camera follows the play when the address says so, and Action or Puck in the bar writes it there.
  const settings = { ...(at === undefined ? {} : { start: at.t - at.start, speed: at.speed, loop: at.loop }), follow: followOfAddress() };
  const timeline = gameTimeline(game, language.lang, goalWords);
  if (gameView.view === "3d") {
    const view = mountKyogijoTurn(stage, options, { preset: "broadcast", ...wayOf() });
    gameView.holder = view;
    gameView.handle = view.replay(timeline, settings);
  } else {
    const mount = mountKyogijo(stage, { ...options, orientation: "landscape" });
    gameView.holder = { update: (next) => mount.update({ ...next, orientation: "landscape" }), destroy: () => mount.destroy() };
    gameView.handle = mount.replay(timeline, settings);
  }
  const unscore = gameView.handle.subscribe((change) => gameFollow(change.state.t));
  const unkeep = keepFollow(gameView.handle);
  gameView.stop = () => {
    unscore();
    unkeep();
  };
  gameView.unfollow?.();
  gameSound.update();
  gameView.unfollow = gameSound.follow(gameView.handle, { periods: game.periods, scoreAt: (t) => scoreAt(game, t) });
  gameFollow(gameView.handle.state().t);
  for (const button of $("game-views").children) button.setAttribute("aria-pressed", String(button.dataset.gameView === gameView.view));
  $("game-periods").replaceChildren(
    ...game.periods.map((p) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "fam-chip";
      button.dataset.period = String(p.number);
      button.dataset.testid = `game-period-${p.number}`;
      button.textContent = say("gamePeriod").replace("{n}", String(p.number));
      button.setAttribute("aria-pressed", String(p.number === gameView.period));
      return button;
    }),
  );
  $("game-code").textContent = gameCode();
}
$("game-views").addEventListener("click", (event) => {
  const view = event.target.closest("button")?.dataset.gameView;
  if (view === undefined || view === gameView.view) return;
  gameView.view = view;
  drawGame();
});
$("game-periods").addEventListener("click", (event) => {
  const period = gameView.game?.periods.find((p) => String(p.number) === event.target.closest("button")?.dataset.period);
  if (period !== undefined) gameView.handle?.seek(period.start);
});
$("game-copy").addEventListener("click", async () => {
  await copyText($("game-code").textContent);
  $("game-status").textContent = say("copiedLine");
  setTimeout(() => { $("game-status").textContent = ""; }, 2400);
});
$("game-code").textContent = gameCode();
/** Load the game and play it in the section: once, when the section first comes near the screen. */
function startGame() {
  if (gameView.game !== undefined) return;
  feedControls.paint();
  loadExampleGame().then(
    (game) => {
      // A feed the reader chose in the meantime stays.
      if (gameView.game !== undefined) return;
      gameView.game = game;
      drawGame();
    },
    () => {
      $("game-stage").textContent = say("gameFailed");
    },
  );
}
new IntersectionObserver((entries, observer) => {
  if (entries.some((entry) => entry.isIntersecting)) {
    observer.disconnect();
    startGame();
  }
}, { rootMargin: "400px 0px" }).observe($("game"));

// ----- Bring your own feed (demo/feed.js): a feed the reader chose is the section's game, played by the same replay; a live one is played again at each answer that changed, at its newest moment while the reader is there.
const feedControls = mountFeedControls({
  say,
  lang: () => language.lang,
  sport: () => gameView.game?.sport ?? "nhl",
  play(feed, { live }) {
    const at = gameView.handle?.state();
    const edge = live && (at === undefined || at.t >= at.end - 0.5);
    if (!live) {
      gameView.handle?.destroy();
      gameView.handle = undefined;
    }
    gameView.game = gameFromFeed(feed, { home: say("feedHome"), away: say("feedAway") });
    $("game-note").dataset.say = "feedGameNote";
    $("game-note").textContent = say("feedGameNote");
    drawGame();
    if (edge) gameView.handle?.seek(Number.MAX_SAFE_INTEGER);
  },
});

// ----- The soccer providers: each pitch in its own frame, and a converter between any two.
const NUMBER = /^\s*-?\d+(?:\.\d+)?\s*$/;
function drawProviders() {
  const grid = $("provider-grid");
  grid.replaceChildren();
  for (const id of SOCCER_PROVIDER_IDS) {
    const p = SOCCER_PROVIDERS[id];
    const tile = document.createElement("figure");
    tile.className = "card provider";
    tile.dataset.provider = id;
    tile.innerHTML = `<div class="card-stage">${drawKyogijo({ sport: "soccer", pitchType: id, margin: 6, detail: "simple", style: "none", language: language.lang, title: p.name })}</div><figcaption><strong></strong> <span></span></figcaption>`;
    tile.querySelector("strong").textContent = p.name;
    tile.querySelector("span").textContent = `${p.unit} · ${say(p.sized ? "providerSized" : "providerFixed")}`;
    grid.append(tile);
  }
  for (const id of ["conv-from", "conv-to"]) {
    const select = $(id);
    const keep_ = select.value || (id === "conv-from" ? "opta" : "statsbomb");
    select.replaceChildren();
    for (const key of SOCCER_PROVIDER_IDS) select.append(opt(key, SOCCER_PROVIDERS[key].name));
    select.value = keep_;
  }
  convert();
}
function convert() {
  const out = $("conv-out");
  const x = $("conv-x").value;
  const y = $("conv-y").value;
  if (!NUMBER.test(x) || !NUMBER.test(y)) { out.textContent = say("convBad"); return; }
  const [a, b] = rescale($("conv-from").value, $("conv-to").value)(Number(x), Number(y));
  out.textContent = `${Math.round(a * 1000) / 1000}, ${Math.round(b * 1000) / 1000}`;
}
for (const id of ["conv-from", "conv-to", "conv-x", "conv-y"]) $(id).addEventListener(id.startsWith("conv-x") || id.startsWith("conv-y") ? "input" : "change", convert);
$("conv-spot").addEventListener("click", () => {
  // The penalty mark of the right end, in the first system's own numbers.
  const from = SOCCER_PROVIDERS[$("conv-from").value].frame(105, 68);
  const sx = from.xRight > from.xLeft ? 1 : -1;
  $("conv-x").value = String(Math.round((from.xRight - sx * from.spot) * 1000) / 1000);
  $("conv-y").value = String(Math.round(((from.yTop + from.yBottom) / 2) * 1000) / 1000);
  convert();
});

// ----- Point at the field: a click or a drag on a drawing (made with `pointer: true`) is written in every provider's numbers of the sport, with the zone the rules put it in.
const POINT_SPORTS = ["soccer", "nhl", "nba", "mlb", "nfl"];
const point = { sport: params.get("pointsport") && POINT_SPORTS.includes(params.get("pointsport")) ? params.get("pointsport") : "nhl", at: null, down: false };
const pointSvg = () => $("point-stage").querySelector("svg");
const round3 = (n) => Math.round(n * 1000) / 1000;
function pointMarker() {
  const marker = $("point-marker");
  const svg = pointSvg();
  const at = point.at === null || svg === null ? null : fieldPointToClient(svg, [point.at.x, point.at.y]);
  if (at === null) { marker.hidden = true; return; }
  const box = $("point-stage").getBoundingClientRect();
  marker.style.left = `${at.x - box.left}px`;
  marker.style.top = `${at.y - box.top}px`;
  marker.hidden = false;
}
function pointRead(x, y) {
  const svg = pointSvg();
  const out = svg === null ? null : clientPointToFrames(svg, x, y, { language: language.lang });
  if (out === null) return;
  point.at = { x: out.surface.x, y: out.surface.y };
  const rows = [[say("pointSurface"), `${round3(out.surface.x)}, ${round3(out.surface.y)}`], ...out.points.map((p) => [`${p.title} (${p.unit})`, `${round3(p.x)}, ${round3(p.y)}`])];
  $("point-table").tBodies[0].replaceChildren(...rows.map(([name, value]) => {
    const tr = document.createElement("tr");
    for (const text of [name, value]) { const td = document.createElement("td"); td.textContent = text; tr.append(td); }
    return tr;
  }));
  const names = out.names;
  $("point-zone").textContent = !out.inBounds && out.zone === undefined ? say("pointOff") : [out.zone === undefined ? "" : `${say("pointZone")}: ${names[out.zone]}`, out.subzone === undefined ? "" : `${say("pointArea")}: ${names[out.subzone]}`].filter(Boolean).join(" · ");
  $("point-zone").dataset.zone = out.zone ?? "";
  $("point-zone").dataset.subzone = out.subzone ?? "";
  $("point-zone").dataset.inBounds = String(out.inBounds);
  pointMarker();
}
function drawPoint() {
  const stage = $("point-stage");
  stage.innerHTML = drawKyogijo({ sport: point.sport, pointer: true, style: "none", orientation: "landscape", language: language.lang, margin: 4, id: "point" });
  stage.dataset.sport = point.sport;
  if (point.at === null) {
    $("point-zone").textContent = say("pointNone");
    $("point-table").tBodies[0].replaceChildren();
    $("point-marker").hidden = true;
  } else {
    const svg = pointSvg();
    const client = svg === null ? null : fieldPointToClient(svg, [point.at.x, point.at.y]);
    if (client !== null) pointRead(client.x, client.y);
  }
}
function fillPointSports() {
  const select = $("point-sport");
  select.replaceChildren(...POINT_SPORTS.map((id) => opt(id, say(`sport_${id}`))));
  select.value = point.sport;
}
$("point-sport").addEventListener("change", (event) => { point.sport = event.target.value; point.at = null; drawPoint(); });
$("point-stage").addEventListener("pointerdown", (event) => { point.down = true; $("point-stage").setPointerCapture?.(event.pointerId); pointRead(event.clientX, event.clientY); });
$("point-stage").addEventListener("pointermove", (event) => { if (point.down) pointRead(event.clientX, event.clientY); });
for (const name of ["pointerup", "pointercancel"]) $("point-stage").addEventListener(name, () => { point.down = false; });
$("point-stage").addEventListener("keydown", (event) => {
  const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
  if (step === undefined) return;
  event.preventDefault();
  const svg = pointSvg();
  if (svg === null) return;
  const from = point.at ?? { x: 0, y: 0 };
  const start = point.at === null ? svg.querySelector(".ky-surface-group").getAttribute("data-box").split(" ").map(Number) : null;
  const here = start === null ? from : { x: start[0] + start[2] / 2, y: start[1] + start[3] / 2 };
  const k = event.shiftKey ? 10 : 1;
  const next = { x: here.x + step[0] * k, y: here.y + step[1] * k };
  const client = fieldPointToClient(svg, [next.x, next.y]);
  if (client !== null) pointRead(client.x, client.y);
});
window.addEventListener("resize", pointMarker);

// ----- The Every sport, The soccer pitch, Ballparks and Soccer grounds sections (demo/place-grid.js: short, with filters) and the atlas's map of every park and ground. Their places open in the playground above.
function tryPlace(place, surface) {
  // A park's fence and a ground's pitch, or the surface of another sport that a club played in the place (a CFL field, an NFL field, a rugby league field).
  const sport = surface?.sport ?? (place.kind === "park" ? "mlb" : place.kind === "arena" ? "nhl" : "soccer");
  state.sport = sport;
  state.league = surface?.league ?? null;
  budoFromSurface(state, surface);
  if (sport === "mlb") state.park = place.id;
  else if (sport === "soccer") state.ground = surface?.ground ?? (surface === undefined && place.kind === "ground" ? place.id : "none");
  state.arena = (sport === "nhl" || sport === "nba") && surface?.arena !== undefined ? surface.arena : "none";
  loadGame(state.sport);
  fillFields();
  fillLeagues();
  $("park").value = state.park;
  $("ground").value = state.ground;
  refreshSegs();
  change();
  $("tab-browse").click();
  $("try").scrollIntoView({ behavior: "smooth", block: "start" });
}
let atlas = { relabel() { /* No view is mounted. */ } };
const pick = (kind, id) => tryPlace({ kind, id });
const grids = ["gallery", "pitches", "parks", "grounds"].map((name) => mountPlaceGrid(name, { say, lang: () => language.lang, onPick: pick }));

// ----- A change of language redraws the words that were drawn in it.
function onLanguage() {
  filterBackgrounds();
  atlas.relabel();
  fillFeatured();
  featured.refresh();
  drawGame();
  heroSound.update();
  gameSound.update();
  liveSound.update();
  if (gameView.game !== undefined) feedControls.paint();
  for (const grid of grids) grid.relabel();
  fillParks();
  fillGrounds();
  fillLeagues();
  fillPitches();
  drawProviders();
  fillPointSports();
  drawPoint();
  if (!state.touched.has("away.name") && !state.touched.has("home.name")) {
    const family = FAMILIES[state.sport];
    for (const role of ["away", "home"]) state[role].name = language.lang === "ja" ? TEAMS_JA[family][role] : TEAMS[family][role].name;
    fillFields();
  }
  refreshSegs();
  buildExamples();
  drawLive();
  drawReplays();
  render();
  tryGame.relabel();
}

// ----- Click to place: with the toggle on, a click on the drawing drops a point there and the readout follows the pointer, in the surface's own feet (from its top left, as drawn wide).
/** The surface's feet under a pointer event, or null when the pointer is not over a drawing that can be asked (the drawing is made with `pointer: true` while Click to place is on). */
function pointOnSurface(event) {
  const svg = stage.querySelector("svg");
  const at = svg === null ? null : clientPointToField(svg, event.clientX, event.clientY);
  return at === null ? null : [Math.round(at.surface.x * 10) / 10, Math.round(at.surface.y * 10) / 10];
}
const placeText = (at) => say("placeAt").replace("{x}", String(at[0])).replace("{y}", String(at[1])).replace("{xm}", (at[0] * 0.3048).toFixed(1)).replace("{ym}", (at[1] * 0.3048).toFixed(1));
function showPlace(at) {
  $("place-out").textContent = !state.place ? "" : at === null ? say("placeHint") : placeText(at);
}
stage.addEventListener("pointermove", (event) => { if (state.place) showPlace(pointOnSurface(event)); });
stage.addEventListener("pointerleave", () => showPlace(null));
stage.addEventListener("click", (event) => {
  if (!state.place) return;
  const at = pointOnSurface(event);
  if (at === null || state.shots.length >= MAX_SHOTS) return;
  state.shots.push(at);
  change();
  showPlace(at);
});
$("place-clear").addEventListener("click", () => { state.shots = []; change(); });
$("place").addEventListener("click", () => showPlace(null));

// ----- The featured real arena at the head of the page: it waits still and turns while the pointer is over it, and its buttons work while it turns.
const FEATURED = "climate-pledge-arena";
/** The featured arena's sound: its crowd on its own, and the game's cues while Play a game plays. */
let heroSound;
let heroUnfollow;
/** The hero's sound follows the game while Play a game plays it. */
function heroFollow(replay, game) {
  heroUnfollow?.();
  heroUnfollow = replay === undefined ? undefined : heroSound?.follow(replay, { periods: game.periods, scoreAt: (t) => scoreAt(game, t) });
}
const featuredKey = new URLSearchParams(location.search).get("fv");
const featured = mountRealView({
  stage: $("feature-stage"),
  bar: $("feature-bar"),
  venue: Object.hasOwn(VENUES, featuredKey) ? featuredKey : FEATURED,
  prefix: "f",
  flat: false,
  fit: false,
  // Play a game: the examples' game of the rink, in front of the arena's crowd, by the same `view.replay` as the game section and the Try it surface (`play-game.js`). Its button is the hero's own.
  game: { button: $("feature-game"), note: $("feature-game-note"), say, onReplay: (replay, game) => heroFollow(replay, game) },
  page: () => ({ lang: language.lang, words: { ...WORDS[language.lang], group: say("featureGroup") }, theme: state.theme === "light" || state.theme === "dark" ? state.theme : undefined }),
  onChange: (own) => {
    const next = new URLSearchParams(location.search);
    if (own.venue === FEATURED) next.delete("fv");
    else next.set("fv", own.venue);
    replaceAddress(`${location.pathname}${next.size === 0 ? "" : `?${next}`}${location.hash}`);
    heroSound?.update();
  },
});
heroSound = mountSoundBar({ bar: $("feature-sound"), host: $("feature-stage"), lang: () => language.lang, prefix: "f", id: "feature-sound", context: () => venueSound(VENUES[featured.state.venue], featured.state) });
/** The arenas to choose from, by name in the page's language. */
function fillFeatured() {
  const select = $("feature-venue");
  select.setAttribute("aria-label", say("featureArena"));
  select.replaceChildren(...VENUE_IDS.map((id) => Object.assign(document.createElement("option"), { value: id, textContent: arenaNameIn(arenaById(id), undefined, language.lang), selected: id === featured.state.venue })));
}
$("feature-venue").addEventListener("input", (event) => featured.setVenue(event.target.value));
fillFeatured();

// ----- Start.
mountPageChoices(language, state.theme, (value) => {
  state.theme = value;
  keep.set("kyogijo-stadiums.theme", value);
  applyTheme();
  change();
});
applyTheme();
fillFields();
fillParks();
fillLeagues();
fillPitches();
fillGrounds();
refreshSegs();
buildExamples();
drawProviders();
fillPointSports();
drawPoint();
drawLive();
drawReplays();
render();
document.documentElement.dataset.kyogijoVersion = VERSION;
// The page is its own words and its own drawing now; a page held back for a Japanese reader (see scripts/first-paint.mjs) shows.
document.documentElement.removeAttribute("data-first");
initAtlas({ say, lang: () => language.lang, onTry: tryPlace }).then((started) => { atlas = started; });
