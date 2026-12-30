// The demo's sound controls, for any view of a surface: a Sound button, a volume slider and the crowd's levels as buttons, each kept in the address under the page's prefix (`sound=on`,
// `volume=40`, `level=loud`). They are built from what the surface's sound set offers: a surface with no set shows none, a still sport fewer levels, and "Follow the game" only while a game
// plays. Off, the bar is the Sound button alone; the volume and the levels come with the sound. The sound itself is the package's (`createKyogijoSound`), whose code is loaded the first time
// the sound is turned on; the recordings are the demo's own (`sounds/`, CC0 and public domain, docs/sound-credits.md), fetched then too. A browser lets audio start only after a press, so an
// address that says `sound=on` turns it on at the reader's first press anywhere on the page.
// The index of sound sets and the words are the two small modules of the entry the bar needs before then (whether a surface has a sound, and the button's name).
import { SOUND_OF_SPORT } from "./dist/sound.sets.js";
import { SOUND_WORDS } from "./dist/sound.words.js";
import { replaceAddress } from "./address.js";

/** The recordings the demo has, by name. */
export const SOUND_FILES = ["murmur", "applause", "water", "whistle", "bell", "ooh", "cheer"];

/** The demo's recordings in the format this browser decodes: Opus where it can, else AAC. */
export function soundFiles(probe = typeof document === "undefined" ? undefined : document.createElement("audio")) {
  const opus = probe?.canPlayType?.('audio/ogg; codecs="opus"') ?? "";
  const ext = opus === "" ? "m4a" : "ogg";
  return Object.fromEntries(SOUND_FILES.map((name) => [name, `sounds/${name}.${ext}`]));
}

const LEVELS = ["auto", "quiet", "murmur", "engaged", "loud", "roar"];

/** The controls' own layout: one row, the levels a row of buttons, the slider with its word; a page's buttons keep its own look. */
export const SOUND_CSS = `
.sound-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; }
.sound-bar[hidden], .sound-bar [hidden] { display: none; }
.sound-volume { display: inline-flex; align-items: center; gap: 6px; font-size: .9rem; font-weight: 700; min-height: 44px; }
.sound-volume input { width: 7rem; min-height: 44px; accent-color: currentColor; }
.sound-levels { display: flex; flex-wrap: wrap; gap: 6px; }
@media (max-width: 600px) { .sound-bar.rv-bar, .sound-bar .sound-levels { flex-wrap: wrap; overflow: visible; } .sound-volume input { width: 5.5rem; } }`;

/** A real NHL venue's sound context (its roof and seats), from the venue's facts and a real view's state: the crowd there when the stands are, and the view. */
export function venueSound(venue, viewState) {
  return { sport: "nhl", venue: { roof: venue.roof.kind, seats: venue.seats.hockey }, crowd: viewState.stands ? 1 : 0, view: viewState.view === "2d" ? "2d" : "3d" };
}

/** The sound's choices in an address, under a prefix: on or off, the volume (0 to 100) and the level. */
export function readSound(params, prefix = "", fallback = "auto") {
  const volume = Number(params.get(`${prefix}volume`));
  const level = params.get(`${prefix}level`);
  return {
    on: params.get(`${prefix}sound`) === "on",
    volume: params.has(`${prefix}volume`) && Number.isFinite(volume) ? Math.min(100, Math.max(0, Math.round(volume))) : 60,
    level: LEVELS.includes(level) ? level : fallback,
  };
}

/** The sound's choices written into an address, under a prefix: only what differs from the usual. */
export function writeSound(params, choice, prefix = "", fallback = "auto") {
  const set = (name, value) => (value === null ? params.delete(`${prefix}${name}`) : params.set(`${prefix}${name}`, value));
  set("sound", choice.on ? "on" : null);
  set("volume", choice.volume === 60 ? null : String(choice.volume));
  set("level", choice.level === fallback ? null : choice.level);
  return params;
}

/**
 * Mount the sound controls in `bar` for the surface drawn in `host`.
 * @param {object} options
 * @param {HTMLElement} options.bar where the controls go (hidden when the surface has no sound)
 * @param {HTMLElement} [options.host] the surface's view, when its clock does not report visibility
 * @param {() => "en" | "ja" | "fr"} options.lang the page's language
 * @param {() => import("./dist/sound-entry.js").SoundContext} options.context the surface, venue, crowd and view now
 * @param {string} [options.prefix] the prefix of the parameters in the address
 * @param {string} [options.id] the prefix of the controls' test ids
 * @param {string} [options.chipClass] the class of the buttons
 * @param {string} [options.level] the level when the address names none: `auto` (the game's when one plays, else engaged)
 * @param {object} [options.race] a mounted race to follow
 */
export function mountSoundBar({ bar, host, lang, context, prefix = "", id = "sound", chipClass = "fam-chip", level = "auto", race }) {
  const choice = readSound(new URLSearchParams(location.search), prefix, level);
  let following = race !== undefined;
  let destroyed = false;
  /** The package's sound, made the first time the sound is turned on; until then what a page asks of it is kept and given to it then. */
  let sound;
  let loading;
  let followed;
  let moment;
  const words = () => SOUND_WORDS[lang()] ?? SOUND_WORDS.en;
  const levelNow = () => (choice.level === "auto" && !following ? "engaged" : choice.level);
  const has = () => Object.hasOwn(SOUND_OF_SPORT, context().sport);

  /** The sound, loaded and made once. */
  function load() {
    loading ??= import("./dist/sound-entry.js").then(({ createKyogijoSound }) => {
      sound = createKyogijoSound({
        ...context(),
        level: levelNow(),
        volume: choice.volume / 100,
        files: race === undefined ? soundFiles() : {},
        host,
        // The last cue, on the bar: what a test (and a curious reader's inspector) can see played.
        onCue: (cue) => {
          bar.dataset.cue = cue.voice;
          bar.dataset.cues = String(Number(bar.dataset.cues ?? 0) + 1);
        },
      });
      if (destroyed) { sound.destroy(); return sound; }
      if (race !== undefined) sound.followRace(race);
      if (followed !== undefined) followed.stop = sound.follow(followed.controller, followed.game);
      if (moment !== undefined) sound.game(moment);
      return sound;
    });
    return loading;
  }
  /** Turn the sound on: loaded first, then on (from the press that asked, as a browser wants). */
  function turnOn() {
    if (sound !== undefined) return sound.enable().then(render);
    // The controls show as soon as the sound is loaded: where there is no audio device, `enable` can stay unanswered.
    return load().then((made) => { render(); return choice.on && !destroyed ? made.enable() : undefined; }).then(render);
  }

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = chipClass;
  toggle.dataset.testid = `${id}-toggle`;
  const volumeLabel = document.createElement("label");
  volumeLabel.className = "sound-volume";
  const volumeWord = document.createElement("span");
  const volume = document.createElement("input");
  volume.type = "range";
  volume.min = "0";
  volume.max = "100";
  volume.step = "5";
  volume.dataset.testid = `${id}-volume`;
  volumeLabel.append(volumeWord, volume);
  const levels = document.createElement("div");
  levels.className = "sound-levels";
  levels.setAttribute("role", "group");
  levels.dataset.testid = `${id}-levels`;
  if (document.getElementById("sound-style") === null) {
    const style = document.createElement("style");
    style.id = "sound-style";
    style.textContent = SOUND_CSS;
    document.head.append(style);
  }
  bar.classList.add("sound-bar");
  bar.replaceChildren(toggle, volumeLabel, levels);

  function sync() {
    const next = writeSound(new URLSearchParams(location.search), choice, prefix, level);
    replaceAddress(next.size === 0 ? `${location.pathname}${location.hash}` : `${location.pathname}?${next}${location.hash}`);
  }

  /** Write the controls as the surface and the choices say: the Sound button, and while the sound is on the volume and the levels the surface offers (Follow the game only while a game plays). */
  function render() {
    if (destroyed) return;
    const w = words();
    bar.hidden = !has();
    toggle.textContent = w.sound;
    toggle.title = w.soundTip;
    toggle.setAttribute("aria-pressed", String(choice.on));
    volumeWord.textContent = w.volume;
    volume.value = String(choice.volume);
    volume.setAttribute("aria-valuetext", `${choice.volume}%`);
    levels.setAttribute("aria-label", w.crowdLevel);
    const shown = choice.on && sound !== undefined;
    volumeLabel.hidden = !shown;
    // With no crowd (a page's Crowd off) there is only the building's air: no level to choose.
    levels.hidden = !shown || context().crowd === 0;
    bar.dataset.audible = String(sound?.state().audible ?? false);
    if (!shown) return;
    const state = sound.state();
    const offered = [...(following ? ["auto"] : []), ...state.levels];
    const want = levelNow();
    // A level the surface does not offer shows as the nearest it does (`heard`).
    const pressed = want === "auto" ? "auto" : state.levels.includes(want) ? want : state.heard;
    levels.replaceChildren(
      ...offered.map((one) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = chipClass;
        button.dataset.level = one;
        button.dataset.testid = `${id}-level-${one}`;
        button.textContent = one === "auto" ? w.auto : w.levels[one];
        button.setAttribute("aria-pressed", String(one === pressed));
        return button;
      }),
    );
  }

  toggle.addEventListener("click", () => {
    choice.on = !choice.on;
    if (choice.on) void turnOn();
    else sound?.disable();
    sync();
    render();
  });
  volume.addEventListener("input", () => {
    choice.volume = Number(volume.value);
    sound?.setVolume(choice.volume / 100);
    volume.setAttribute("aria-valuetext", `${choice.volume}%`);
    sync();
  });
  levels.addEventListener("click", (event) => {
    const chosen = event.target.closest("button")?.dataset.level;
    if (chosen === undefined) return;
    choice.level = chosen;
    sound?.setLevel(levelNow());
    sync();
    render();
  });

  // An address that says the sound is on: on at the first press anywhere, as a browser asks.
  const first = () => {
    document.removeEventListener("pointerdown", first, true);
    document.removeEventListener("keydown", first, true);
    if (choice.on && sound?.state().on !== true) void turnOn();
  };
  if (choice.on) {
    document.addEventListener("pointerdown", first, true);
    document.addEventListener("keydown", first, true);
  }
  render();

  return {
    write: (params) => writeSound(params, choice, prefix, level),
    /** The surface, its venue, its crowd or the view changed, or the language: the sound and the controls follow. */
    update() {
      sound?.setContext(context());
      render();
    },
    /** Follow a game's replay: its cues, and Follow the game among the levels. Returns a function that stops it. */
    follow(controller, game) {
      following = true;
      const mine = { controller, game, stop: undefined };
      followed = mine;
      sound?.setLevel(levelNow());
      if (sound !== undefined) mine.stop = sound.follow(controller, game);
      render();
      return () => {
        mine.stop?.();
        if (followed !== mine) return;
        followed = undefined;
        following = false;
        sound?.setLevel(levelNow());
        render();
      };
    },
    /** A live game's state as it comes, for Follow the game (which it offers from then on): `undefined` for none. */
    game(next) {
      moment = next;
      following = next !== undefined;
      sound?.setLevel(levelNow());
      sound?.game(next);
      render();
    },
    /** A live event as it happens: its cues now (nothing while the sound has never been on). */
    cue(event) {
      sound?.cue(event);
    },
    destroy() {
      destroyed = true;
      document.removeEventListener("pointerdown", first, true);
      document.removeEventListener("keydown", first, true);
      sound?.destroy();
      bar.replaceChildren();
    },
  };
}

export function mountRaceSound(race, lang) {
  return mountSoundBar({
    race,
    bar: race.slots.sound,
    lang,
    id: "race-sound",
    context: () => ({ sport: "racing", view: race.turn === undefined ? "2d" : "3d" }),
  });
}
