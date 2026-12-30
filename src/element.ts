import { SPORTS } from "./draw.ts";
import { leagueIds } from "./leagues.ts";
import { parseRange } from "./ranges.names.ts";
import { mountKyogijo, type KyogijoMount, type KyogijoReplay } from "./mount.ts";
import { TURN_PRESET_NAMES, type TurnPreset } from "./turn.camera.ts";
import { mountKyogijoTurn, type KyogijoTurn } from "./turn.dom.ts";
// A timeline on the element's 3D view plays with the replay's code for the view.
import "./turn.replay.dom.ts";
import type { TurnSettings } from "./turn.model.ts";
import type { ReplaySettings, ReplayTimeline } from "./replay.types.ts";
import type { ScoreOptions, Side, Size, Sport, StatusWord, SurfaceOptions, Team } from "./types.ts";

/** The tag of the element. */
export const KYOGIJO_TAG = "kyogijo-field";

/** The attributes the element reads. */
export const KYOGIJO_ATTRIBUTES = [
  "sport", "league", "size", "theme", "language", "orientation", "park", "ground", "arena", "year", "detail", "margin", "stripes", "exact-lines", "uppercase",
  "pitch", "pitch-type", "half", "range", "range-end", "goals", "stripe-pattern", "corner-flags", "look", "line-width", "line-dash", "line-opacity", "landmarks", "walls", "quirks",
  "home", "away", "home-abbr", "away-abbr", "home-score", "away-score", "home-penalties", "away-penalties", "score", "home-logo", "away-logo", "home-flag", "away-flag", "home-color", "away-color",
  "status", "competition", "date", "label", "winner", "home-side", "pageant", "description", "options",
  "loop", "speed", "autoplay", "controls", "trail", "follow",
  "turn", "turn-view", "turn-controls", "turn-uprights", "turn-score", "turn-touch", "turn-venue", "turn-roof", "turn-roof-open", "turn-sky", "turn-sky-folder", "turn-autoplay", "turn-speed", "turn-direction",
] as const;

/** The attributes that are about a replay and not about the drawing. */
const REPLAY_ATTRIBUTES: readonly string[] = ["loop", "speed", "autoplay", "controls", "trail", "follow"];

/** The settings of a 3D view an element's attributes make: `turn-view` names the viewpoint it opens on, `turn-controls="false"` and `turn-uprights="false"` leave the buttons and what stands on the surface out, `turn-score="floor"` leaves the score panel on the floor, `turn-touch="turn"` keeps every touch for the view, `turn-venue="false"` leaves out the stands and the room (they are raised for a drawing with a crowd and for a dojo), `turn-roof` puts a roof or canopy over the stands, `turn-autoplay` starts the auto-turn (`force` even for a reader who prefers reduced motion) and `turn-speed` is its degrees a second. */
export function turnSettingsFromAttributes(read: (name: string) => string | null, base: TurnSettings = {}): TurnSettings {
  const out: TurnSettings = { ...base };
  const view = read("turn-view");
  if (view !== null && (TURN_PRESET_NAMES as readonly string[]).includes(view)) out.preset = view as TurnPreset;
  if (read("turn-controls") === "false") out.controls = false;
  if (read("turn-uprights") === "false") out.uprights = false;
  if (read("turn-score") === "floor") out.score = "floor";
  if (read("turn-touch") === "turn") out.touch = "turn";
  // The venue: off with `false`; `turn-roof` (present, and not `false`) asks for the roof.
  const roof = read("turn-roof") !== null && read("turn-roof") !== "false";
  const roofOpen = read("turn-roof-open") !== null && read("turn-roof-open") !== "false";
  const sky = read("turn-sky");
  const folder = read("turn-sky-folder");
  if (read("turn-venue") === "false") out.venue = false;
  else if (roof || roofOpen || sky === "clear" || sky === "clouds" || sky === "overcast" || (sky === "off" && typeof out.venue === "object")) {
    const venue = typeof out.venue === "object" ? { ...out.venue } : {};
    if (roof || roofOpen) venue.roof = true;
    if (roofOpen) venue.roofOpen = true;
    if (sky === "off" || sky === "clear" || sky === "clouds" || sky === "overcast") venue.sky = sky;
    if (folder !== null) venue.skyFolder = folder;
    out.venue = venue;
  }
  const auto = read("turn-autoplay");
  if (auto === "force") out.autoPlay = "force";
  else if (auto !== null && auto !== "false") out.autoPlay = true;
  const speed = Number(read("turn-speed"));
  if (read("turn-speed") !== null && Number.isFinite(speed)) out.speed = speed;
  const direction = read("turn-direction");
  if (direction === "clockwise" || direction === "counterclockwise") out.direction = direction;
  return out;
}

/** Whether an element's `turn` attribute asks for the 3D view: present, and not `false`. */
export const turnWanted = (read: (name: string) => string | null): boolean => read("turn") !== null && read("turn") !== "false";

/** The settings of a replay an element's attributes make: `loop`, `autoplay` and `controls="false"` are switches, `speed` and `trail` numbers, `follow` what the camera follows (`action`, `puck` or `off`). */
export function replaySettingsFromAttributes(read: (name: string) => string | null, base: ReplaySettings = {}): ReplaySettings {
  const out: ReplaySettings = { ...base };
  const on = (name: string): boolean | undefined => (read(name) === null ? undefined : read(name) !== "false");
  const number = (name: string): number | undefined => {
    const text = read(name);
    return text !== null && /^\s*\d+(?:\.\d+)?\s*$/.test(text) ? Number(text) : undefined;
  };
  const loop = on("loop");
  if (loop !== undefined) out.loop = loop;
  const autoplay = on("autoplay");
  if (autoplay !== undefined) out.autoplay = autoplay;
  const controls = on("controls");
  if (controls !== undefined) out.controls = controls;
  const speed = number("speed");
  if (speed !== undefined) out.speed = speed;
  const trail = number("trail");
  if (trail !== undefined) out.trail = trail;
  const follow = read("follow");
  if (follow !== null) out.follow = follow === "action" || follow === "puck" ? follow : "off";
  return out;
}

/** `3-2`, `3–2` or `3:2` as home and away. */
function parseScore(text: string | null): [string, string] | undefined {
  const match = text === null ? null : /^\s*(\w+)\s*[-–—:]\s*(\w+)\s*$/.exec(text);
  return match === null ? undefined : [match[1], match[2]];
}

const asNumber = (text: string | null): number | string | undefined => {
  if (text === null || text === "") return undefined;
  return /^-?\d+(?:\.\d+)?$/.test(text.trim()) ? Number(text) : text;
};

/** The options an element's attributes (and its `options` attribute and property) make. */
export function optionsFromAttributes(read: (name: string) => string | null, base?: Partial<ScoreOptions>): SurfaceOptions | ScoreOptions {
  let json: Partial<ScoreOptions> = {};
  const raw = read("options");
  if (raw !== null && raw.trim() !== "") {
    try {
      const parsed: unknown = JSON.parse(raw);
      if (typeof parsed === "object" && parsed !== null) json = parsed as Partial<ScoreOptions>;
    } catch {
      /* Text that is not JSON is ignored. */
    }
  }
  const merged: Partial<ScoreOptions> = { ...base, ...json };
  const sport = read("sport") ?? merged.sport;
  const o: Record<string, unknown> = { ...merged, sport: (SPORTS as readonly string[]).includes(String(sport)) ? (sport as Sport) : "nhl" };
  const text = (name: string, key = name.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())): void => {
    const value = read(name);
    if (value !== null && value !== "") o[key] = value;
  };
  text("theme"); text("language"); text("orientation"); text("park"); text("ground"); text("arena"); text("detail"); text("pitch"); text("pitch-type"); text("half"); text("goals"); text("stripe-pattern"); text("look"); text("line-dash"); text("competition"); text("date"); text("label"); text("winner"); text("description");
  // A range is a name (at the end `range-end` says), or a box as JSON; one the sport does not have is left out, as a league is.
  const range = read("range");
  if (range !== null && range.trim() !== "") {
    const given = range.trim();
    const end = read("range-end");
    try {
      const asked: unknown = given.startsWith("{") ? JSON.parse(given) : end === "left" || end === "right" ? { name: given, end } : given;
      parseRange({ sport: o.sport as Sport, league: typeof o.league === "string" ? o.league : undefined, range: asked as SurfaceOptions["range"] });
      o.range = asked;
    } catch {
      delete o.range;
    }
  }
  // A league the sport does not have is left out, not an error: attributes come from a page's markup.
  const league = read("league") ?? merged.league;
  if (typeof league === "string" && leagueIds(o.sport as Sport).includes(league)) o.league = league;
  else delete o.league;
  const size = read("size");
  if (size !== null) o.size = size as Size;
  const status = read("status");
  if (status !== null && status !== "") o.status = status as StatusWord;
  // `pageant="carpet"` or `"stage"`, or `"true"` for a carpet; `"false"` leaves out what the `options` say.
  const pageant = read("pageant");
  if (pageant !== null) {
    if (pageant === "carpet" || pageant === "stage") o.pageant = pageant;
    else if (pageant === "true" || pageant === "") o.pageant = true;
    else if (pageant === "false") delete o.pageant;
  }
  const side = read("home-side");
  if (side === "left" || side === "right") o.homeSide = side as Side;
  const year = read("year");
  if (year !== null && /^\d{4}$/.test(year.trim())) o.year = Number(year);
  const margin = read("margin");
  if (margin !== null && margin !== "") o.margin = Number(margin);
  if (read("stripes") === "false") o.stripes = false;
  if (read("exact-lines") !== null) o.exactLines = read("exact-lines") !== "false";
  if (read("uppercase") === "false") o.uppercase = false;
  const lineWidth = read("line-width");
  if (lineWidth !== null && /^\s*\d+(?:\.\d+)?\s*$/.test(lineWidth)) o.lineWidth = Number(lineWidth);
  const lineOpacity = read("line-opacity");
  if (lineOpacity !== null && /^\s*\d*\.?\d+\s*$/.test(lineOpacity)) o.lineOpacity = Number(lineOpacity);
  if (read("landmarks") !== null) o.landmarks = read("landmarks") !== "false";
  // `walls="true"`, or words: `legend`, `labels`. `quirks="true"`, or words: `labels` and the names of the quirks to draw.
  const words = (name: string): string[] | undefined => {
    const text = read(name);
    return text === null || text.trim() === "false" ? undefined : text.split(/[\s,]+/).filter((word) => word !== "" && word !== "true");
  };
  const wallWords = words("walls");
  if (wallWords !== undefined) o.walls = wallWords.length === 0 ? true : { legend: wallWords.includes("legend"), labels: wallWords.includes("labels") };
  const quirkWords = words("quirks");
  if (quirkWords !== undefined) {
    const only = quirkWords.filter((word) => word !== "labels");
    o.quirks = quirkWords.length === 0 ? true : { labels: quirkWords.includes("labels"), ...(only.length === 0 ? {} : { only }) };
  }
  if (read("corner-flags") !== null) o.cornerFlags = read("corner-flags") !== "false";
  const scores = parseScore(read("score"));
  const team = (role: "home" | "away", given: Team | undefined): Team | undefined => {
    const name = read(role) ?? given?.name;
    if (name === null || name === undefined) return given;
    const out: Team = { ...given, name };
    const abbr = read(`${role}-abbr`);
    if (abbr !== null) out.abbr = abbr;
    const score = asNumber(read(`${role}-score`)) ?? asNumber(scores === undefined ? null : scores[role === "home" ? 0 : 1]);
    if (score !== undefined) out.score = score;
    const penalties = asNumber(read(`${role}-penalties`));
    if (penalties !== undefined) out.penalties = penalties;
    const logo = read(`${role}-logo`);
    if (logo !== null) out.logo = logo;
    const flag = read(`${role}-flag`);
    if (flag !== null) out.flag = flag;
    const color = read(`${role}-color`);
    if (color !== null) out.color = color;
    return out;
  };
  const home = team("home", merged.home);
  const away = team("away", merged.away);
  if (home !== undefined) o.home = home;
  if (away !== undefined) o.away = away;
  if (home === undefined || away === undefined) {
    delete o.home;
    delete o.away;
  }
  o.parts = true;
  return o as unknown as SurfaceOptions | ScoreOptions;
}

/**
 * `<kyogijo-field>`: a surface, or a score on one, as a standard custom element. The drawing is in an open shadow root,
 * its parts named (`svg`, `surface`, `plate`, `team`, `home`, `away`, `score`, `home-score`, `away-score`, `badge`), so that a page
 * styles them with `kyogijo-field::part(plate)` and sets the colours with custom properties (`--ky-left`, `--ky-plate`, ...)
 * on the element. With `orientation="auto"` it lies tall or wide with its box.
 */
// Importing the module in a server or a test with no DOM must not fail: the class stands on an empty base there.
const Base: typeof HTMLElement = typeof HTMLElement === "undefined" ? (class {} as unknown as typeof HTMLElement) : HTMLElement;

export class KyogijoField extends Base {
  static observedAttributes = KYOGIJO_ATTRIBUTES;
  #mount: KyogijoMount | undefined;
  #host: HTMLElement | undefined;
  #options: Partial<ScoreOptions> | undefined;
  #theme: MutationObserver | undefined;
  #timeline: ReplayTimeline | undefined;
  #replaySettings: ReplaySettings | undefined;
  #replay: KyogijoReplay | undefined;
  #replayOf: ReplayTimeline | undefined;
  #turn: KyogijoTurn | undefined;
  #turnSettings: TurnSettings | undefined;

  /** The options given as a property: an object, laid under the attributes. */
  get options(): Partial<ScoreOptions> | undefined {
    return this.#options;
  }

  set options(value: Partial<ScoreOptions> | undefined) {
    this.#options = value;
    this.#draw();
  }

  /** Tracking data to play on the surface, as a property (a timeline is too large for an attribute). Controls appear under the drawing. */
  get timeline(): ReplayTimeline | undefined {
    return this.#timeline;
  }

  set timeline(value: ReplayTimeline | undefined) {
    this.#timeline = value;
    this.#draw();
  }

  /** Settings of the replay beyond the attributes: `motion`, `hold`, `numbers`, `stepSeconds` and the rest of `ReplaySettings`. */
  get replaySettings(): ReplaySettings | undefined {
    return this.#replaySettings;
  }

  set replaySettings(value: ReplaySettings | undefined) {
    this.#replaySettings = value;
    this.#attach(true);
  }

  /** The controller of the replay while there is one: play, pause, seek, step, speed. */
  get replay(): KyogijoReplay | undefined {
    return this.#replay;
  }

  /** Settings of the 3D view beyond the attributes: `motion`, `lens`, `floor`, `onChange` and the rest of `TurnSettings`. */
  get turnSettings(): TurnSettings | undefined {
    return this.#turnSettings;
  }

  set turnSettings(value: TurnSettings | undefined) {
    this.#turnSettings = value;
    this.#turn?.destroy();
    this.#turn = undefined;
    this.#draw();
  }

  /** The 3D view while the element has the `turn` attribute: its viewpoints, `set`, `reset`. */
  get turn(): KyogijoTurn | undefined {
    return this.#turn;
  }

  connectedCallback(): void {
    if (this.#host === undefined) {
      const root = this.shadowRoot ?? this.attachShadow({ mode: "open" });
      root.innerHTML = `<style>:host{display:block;contain:content}:host([hidden]){display:none}.f{display:block;width:100%}</style><div class="f" part="figure"></div>`;
      this.#host = root.querySelector<HTMLElement>(".f") ?? undefined;
    }
    // A page that sets data-theme on its root sets the theme of every drawing in a shadow root too.
    this.#theme = new MutationObserver(() => this.#draw());
    this.#theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    this.#draw();
  }

  disconnectedCallback(): void {
    this.#theme?.disconnect();
    this.#mount?.destroy();
    this.#mount = undefined;
    this.#turn?.destroy();
    this.#turn = undefined;
    this.#replay = undefined;
    this.#replayOf = undefined;
  }

  attributeChangedCallback(name: string): void {
    if (!this.isConnected) return;
    if (name === "turn-venue" && this.#turn !== undefined) {
      this.#turn.destroy();
      this.#turn = undefined;
    }
    if (name === "turn-view" && this.#turn !== undefined) {
      const view = this.getAttribute("turn-view");
      if (view !== null && (TURN_PRESET_NAMES as readonly string[]).includes(view)) this.#turn.preset(view as TurnPreset);
      return;
    }
    if (name === "follow" && this.#replay !== undefined) this.#replay.setFollow(replaySettingsFromAttributes((key) => this.getAttribute(key)).follow ?? "off");
    else if (REPLAY_ATTRIBUTES.includes(name) && this.#replay !== undefined) this.#attach(name !== "speed" && name !== "loop");
    else this.#draw(name === "turn-sky" || name === "turn-sky-folder" || name === "turn-roof-open" || name === "turn-roof");
  }

  /** Put the replay on the mount: new when the timeline is new or `again` says its look changed (it goes on from where it was), else only the speed and the loop are changed (and what the camera follows, by its own attribute). */
  #attach(again: boolean): void {
    const on = this.#turn ?? this.#mount;
    if (on === undefined || this.#timeline === undefined) return;
    const settings = replaySettingsFromAttributes((name) => this.getAttribute(name), this.#replaySettings);
    if (this.#replay !== undefined && this.#replayOf === this.#timeline && !again) {
      if (settings.speed !== undefined) this.#replay.setSpeed(settings.speed);
      if (settings.loop !== undefined) this.#replay.setLoop(settings.loop);
      return;
    }
    const from = this.#replay === undefined || this.#replayOf !== this.#timeline ? undefined : this.#replay.state();
    this.#replay?.destroy();
    this.#replayOf = this.#timeline;
    this.#replay = on.replay(this.#timeline, from === undefined ? settings : { ...settings, start: from.t - from.start, follow: from.follow });
  }

  #draw(venueChanged = false): void {
    if (this.#host === undefined || !this.isConnected) return;
    const options = optionsFromAttributes((name) => this.getAttribute(name), this.#options);
    const page = document.documentElement.getAttribute("data-theme");
    if (options.theme === undefined && (page === "light" || page === "dark")) options.theme = page;
    if (turnWanted((name) => this.getAttribute(name))) {
      // The 3D view takes the container over from the flat drawing; a replay plays on it, the players standing up.
      if (this.#mount !== undefined) {
        this.#mount.destroy();
        this.#mount = undefined;
        this.#replay = undefined;
        this.#replayOf = undefined;
      }
      const settings = turnSettingsFromAttributes((name) => this.getAttribute(name), this.#turnSettings);
      if (this.#turn === undefined) {
        this.#turn = mountKyogijoTurn(this.#host, options, settings);
        this.#replay = undefined;
        this.#replayOf = undefined;
      } else if (venueChanged && settings.venue !== false) {
        const venue = typeof settings.venue === "object" ? settings.venue : {};
        this.#turn.update(options, { venue: { sky: "off", skyFolder: "", roof: false, roofOpen: false, ...venue } });
      } else this.#turn.update(options);
      this.#follow();
      return;
    }
    if (this.#turn !== undefined) {
      this.#turn.destroy();
      this.#turn = undefined;
      this.#replay = undefined;
      this.#replayOf = undefined;
    }
    if (this.#mount === undefined) this.#mount = mountKyogijo(this.#host, options);
    else this.#mount.update(options);
    this.#follow();
  }

  /** The replay follows the timeline: taken away when there is none, put on when it is new. */
  #follow(): void {
    if (this.#timeline === undefined) {
      this.#replay?.destroy();
      this.#replay = undefined;
      this.#replayOf = undefined;
    } else if (this.#replayOf !== this.#timeline) this.#attach(true);
  }
}

/** Register `<kyogijo-field>` (or the tag you give), once. Returns the class. */
export function defineKyogijoField(tag: string = KYOGIJO_TAG): typeof KyogijoField {
  if (typeof customElements !== "undefined" && customElements.get(tag) === undefined) customElements.define(tag, KyogijoField);
  return KyogijoField;
}
