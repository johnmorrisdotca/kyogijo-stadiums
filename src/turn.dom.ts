// The 3D view in a page: `mountKyogijoTurn` writes the scene (`turn.markup.ts`) into a container and makes it turn, as the cube of kyuubu turns: a drag turns and
// tips it, the wheel or a pinch zooms, the arrow keys step it, four viewpoints and a reset are a button or a number key away, a reader who prefers
// reduced motion gets jumps for glides, and where the browser cannot draw in 3D the flat drawing stays. Nothing is polled and nothing runs while the view is
// still: the elements' `transform`s are written when the view changes, and a glide between viewpoints is a short run of animation frames.
import { displayProbe, frameBatch, type DisplayProbe } from "./turn.frames.ts";
import { drawKyogijo } from "./draw.ts";
import { STEP, TURN_PRESET_NAMES, clampView, drag, nearest, nudge, presetOf, presetView, step, turnDirection, viewScale, wheelZoom, WHEEL_GESTURE_MS, ZOOM_MAX, ZOOM_MIN, type PresetTable, type TurnDirection, type TurnPreset, type TurnView } from "./turn.camera.ts";
import { buildTurn, floorOptions, openingView, turnWords, type TurnModel, type TurnSettings } from "./turn.model.ts";
import { skyMarkup, skyPosition } from "./turn.sky.ts";
import { controlsMarkup, layoutOf, turnMarkupOf, worldMarkup, type Layout, type Raster } from "./turn.markup.ts";
import { KYOGIJO_TURN_STYLE } from "./turn.style.ts";
import { esc } from "./format.ts";
import { turnBoardMarkup } from "./overlay.ts";
import type { ScoreOptions, SurfaceOptions } from "./types.ts";
import type { VenueSettings } from "./venue.ts";
import { atSeat, type ArenaSeat } from "./turn.seat.ts";
import { attachOutside3d, type OutsideLayer } from "./outside.dom.ts";
import { TIER_PROFILES, createGovernor, handheld, layerBudget, qualityOf, rasterOf, rasterShares, tierOf, viewShare, FLOOR_SHARE, type Governor, type Quality, type QualityTier } from "./quality.ts";
import { size } from "./turn.kit.ts";
import type { OutsideLevel } from "./outside.paint.ts";
import { withFeeds, type ReplayCall } from "./replay.feed.ts";
import type { ReplaySettings, ReplayTimeline } from "./replay.types.ts";
import type { KyogijoReplay } from "./mount.ts";
import type { TurnInternals } from "./turn.replay.dom.ts";
import type { ReplayView } from "./replay.dom.ts";

/**
 * The replay's own code, which `turn.replay.dom.ts` puts in when it is loaded (the `/turn` entry and the element load it): a page that only turns a view (a district, a tournament layout) carries none of the replay
 * and its layers.
 */
let replayKit: { attach(view: TurnInternals, timeline: ReplayTimeline, settings: ReplaySettings): KyogijoReplay; flat(host: HTMLElement, timeline: ReplayTimeline, settings: ReplaySettings, options: SurfaceOptions | ScoreOptions): ReplayView } | undefined;

/** Put the replay's code in: called once by `turn.replay.dom.ts`. */
export function useTurnReplay(kit: NonNullable<typeof replayKit>): void {
  replayKit = kit;
}

const kitOf = (): NonNullable<typeof replayKit> => {
  if (replayKit === undefined) throw new Error("the replay is not loaded: import mountKyogijoTurn from @johnmorrisdotca/kyogijo-stadiums/turn");
  return replayKit;
};

// The element reads all its attributes again, so a removed setting must clear the old value.
export const replaceVenue = Symbol("replaceVenue");

/** What `mountKyogijoTurn` gives back. `O` is what `update` takes: the options of a drawing, or (for `mountMultiTurn`) of a tournament layout. */
export interface KyogijoTurn<O = SurfaceOptions | ScoreOptions> {
  /** `3d`, or `flat` where the browser cannot draw the 3D view (or there is nothing to turn): the flat drawing is shown and the rest of this does nothing. */
  readonly mode: "3d" | "flat";
  /** The view now: where it is going if it is gliding. */
  view(): TurnView;
  /** Turn to a view (the parts of it given): it glides there unless `glide` is false or the reader prefers reduced motion. */
  set(view: Partial<TurnView>, glide?: boolean): void;
  /** Go to one of the four viewpoints: `overhead`, `broadcast`, `end` or `corner`. */
  preset(name: TurnPreset): void;
  /** Back to the opening view. */
  reset(): void;
  /**
   * Draw again with new options (a score that moved, a look that changed), keeping the view and the auto-turn: the view goes on turning. `change` alters what the venue's walls and roof stand on (the settings `venue` was
   * mounted with, the parts given), so that a page can switch them on and off without mounting the view again.
   * A new `seat` stops the turn and opens that view. `seat: false` takes the camera back to the opening viewpoint.
   */
  update(options: O, change?: { venue?: VenueSettings; seat?: ArenaSeat | false }): void;
  /** Whether the auto-turn is running. */
  readonly playing: boolean;
  /** Start the auto-turn, a slow turn of the whole view. It gives whether it is running (a surface that cannot turn gives `false`). Nothing turns by itself until this, the Play button or Space starts it, unless `autoPlay` asked. */
  play(): boolean;
  /** Stop the auto-turn. */
  pause(): void;
  /** Which way the auto-turn goes. */
  direction(): TurnDirection;
  /** Change which way the auto-turn goes, at once and without stopping it (the Reverse button does). */
  setDirection(direction: TurnDirection): void;
  /** Start the auto-turn if it is stopped and stop it if it is running; it gives whether it is running now. */
  togglePlay(): boolean;
  /** For a view with a crowd outside (a district asked for one): show another level at once, without drawing the view again, so that the turn goes on. */
  setOutside?(level: OutsideLevel): void;
  /** What the crowd outside's last paint cost, in milliseconds, how many people it drew and how (`dots` or `density`), or `undefined` where there is no crowd or it has not been drawn. */
  outsideCost?(): { ms: number; people: number; mode: string; pixels: number } | undefined;
  /** What the view was asked to draw: `auto`, or the tier it is held at. */
  readonly quality: Quality;
  /** The tier the view is drawn at now: what `quality` says, and for `auto` the one the frames have led it to (`high` at first). */
  readonly tier: QualityTier;
  /** Change what the view is asked to draw: a tier is taken at once, `auto` goes on from the tier it is at. The camera and the auto-turn are not touched. */
  setQuality(quality: Quality): void;
  /** The flat drawing that is the floor, or `null` after `destroy`. */
  svg(): SVGSVGElement | null;
  /**
   * Play tracking data on the view: the players stand up on the surface as discs that face the eye (home circles, away squares, numbers), the ball or the puck runs on the floor with its trail, and the passes, shots and
   * goals are drawn on the floor as in the flat replay. The replay's controls go under the view's; the view still turns, tips and zooms while it plays. Space on the view plays and pauses, comma and full stop step; the
   * arrow keys still turn the view. `destroy` on what it gives takes the replay away and leaves the view. A tournament layout has no replay. Where the browser cannot draw the 3D view, the flat replay plays instead.
   * `replay.fromUrl(url, options)` plays a feed from an address the reader gives, and `replay.follow(url, options)` follows one live, once the `/feeds` entry is loaded (see `docs/feeds.md`).
   */
  replay: ReplayCall;
  /** Stop listening and empty the container. */
  destroy(): void;
}

/** True where the page can draw a plane in 3D by one `matrix3d`: that is, nearly everywhere with a stylesheet. */
export function turnSupported(win: { CSS?: { supports?: (property: string, value: string) => boolean } | null } | undefined = typeof window === "undefined" ? undefined : window): boolean {
  const css = win?.CSS;
  if (css === undefined || css === null || typeof css.supports !== "function") return false;
  return css.supports("transform", "matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)");
}

const KEYS: Record<string, true> = { " ": true, ArrowLeft: true, ArrowRight: true, ArrowUp: true, ArrowDown: true, "+": true, "=": true, "-": true, _: true, "0": true, Home: true, "1": true, "2": true, "3": true, "4": true };

/** Where a camera that follows the play looks: a point of the floor, in the scene's pixels from its middle, and a zoom on top of the view's own. */
export interface Aim {
  focus: [number, number];
  zoom: number;
}

/** The point an aim looks at, brought toward the middle of the view as it closes in: not at all at its zoom of 1, so that turning it on does not move the view. */
const focusOf = (aim: Aim | undefined): [number, number, number] | undefined => (aim === undefined ? undefined : [aim.focus[0], aim.focus[1], 1 - 1 / Math.max(1, aim.zoom)]);

/** An aim part of the way from one to another (none is the middle at a zoom of 1). */
const aimBetween = (from: Aim | undefined, to: Aim | undefined, t: number): Aim => {
  const [a, b] = [from ?? { focus: [0, 0], zoom: 1 }, to ?? { focus: [0, 0], zoom: 1 }];
  return { focus: [a.focus[0] + (b.focus[0] - a.focus[0]) * t, a.focus[1] + (b.focus[1] - a.focus[1]) * t], zoom: a.zoom * Math.pow(b.zoom / a.zoom, t) };
};

/** The view part of the way from one to another, `t` from 0 to 1, the turn taken the short way round. */
const between = (from: TurnView, to: TurnView, t: number): TurnView => ({ yaw: from.yaw + (nearest(from.yaw, to.yaw) - from.yaw) * t, pitch: from.pitch + (to.pitch - from.pitch) * t, zoom: from.zoom * Math.pow(to.zoom / from.zoom, t) });

/**
 * Mount a surface as a 3D view in a container, over the static drawing it would otherwise hold: the drawing is the floor, tilted and turned by the pointer, the
 * touch, the wheel and the keys, with what stands on the surface (a net and its posts, a basket, a goal, the posts of a football field) standing on it.
 * @example
 * ```ts no-run
 * import { mountKyogijoTurn } from "@johnmorrisdotca/kyogijo-stadiums/turn";
 * const view = mountKyogijoTurn(document.querySelector("#court")!, { sport: "volleyball", home: { name: "Japan", score: 3 }, away: { name: "USA", score: 2 } }, { preset: "end" });
 * view.preset("corner");
 * view.set({ yaw: 60, pitch: 40 });
 * ```
 */
export function mountKyogijoTurn(host: HTMLElement, options: SurfaceOptions | ScoreOptions, settings: TurnSettings = {}): KyogijoTurn {
  return mountTurn(host, options, settings, buildTurn, true);
}

/**
 * Mount any 3D model (`mountKyogijoTurn` is this with the model of one surface; `mountMultiTurn` with a tournament layout's): `build` makes the model from what `update` is given, and the rest, the controls, the pointer, the keys
 * and the auto-turn, is the same.
 */
export function mountTurn<O>(
  host: HTMLElement,
  options: O,
  settings: TurnSettings,
  build: (options: O, settings: TurnSettings) => TurnModel,
  replayable = false,
  lend?: (internals: TurnInternals) => void,
): KyogijoTurn<O> {
  const doc = host.ownerDocument;
  const win = doc.defaultView;
  /** The venue's settings as they are now: the mounted ones, altered by `update`. */
  let venue: boolean | VenueSettings | undefined = settings.venue;
  const updateVenue = (change?: { venue?: VenueSettings; [replaceVenue]?: boolean }): void => {
    if (change?.[replaceVenue]) venue = change.venue;
    else if (change?.venue !== undefined) venue = { ...(typeof venue === "object" ? venue : {}), ...change.venue };
  };
  let seat = settings.seat;
  // How much is drawn: what was asked, and the tier it is drawn at (`auto` starts on `high` and is moved by the frames the view makes while it turns).
  let quality: Quality = qualityOf(settings.quality);
  let tier: QualityTier = tierOf(quality);
  // (Set again below, once the model is built, for a view that has no tiers.)
  const isHandheld = handheld(win);
  /**
   * The share of its size a layer needs to be as fine as this screen shows it (`viewShare`): a district on a phone is drawn at a sixth of the scene's own size, so its layers need a quarter as many pixels on a side. It is worked out from the container's
   * size and the zoom, and held while they are as they are: `settleRaster` draws the layers again when they change enough to need another.
   */
  let ceiling = 1;
  const ceilingFor = (of: TurnModel, width: number, height: number, zoom: number): number => (of.tiered === true ? viewShare(viewScale(of.box, width, height, settings.lens ?? of.lens), zoom) : 1);
  /** The share of its size each layer is made at for a model, now: one number when they all are, one each when the biggest are held to a budget of pixels. */
  const rasterFor = (of: TurnModel): Raster => {
    // (Only a model that has tiers is made smaller: a surface on its own is small, and nothing of it would be left out.)
    if (of.tiered !== true) return 1;
    const dpr = win?.devicePixelRatio ?? 1;
    const share = rasterOf(quality, tier, dpr, isHandheld);
    const budget = layerBudget(tier, isHandheld);
    if (share === 1 && budget === Infinity && ceiling === 1) return 1;
    const boxes: (readonly [number, number])[] = [[of.viewBox.w * of.scale, of.viewBox.h * of.scale], ...of.planes.map((p): readonly [number, number] => { const [w, h] = size(p); return [w * of.scale, h * of.scale]; })];
    return rasterShares(boxes, share, dpr, budget, ceiling, FLOOR_SHARE);
  };
  const sameRaster = (a: Raster, b: Raster): boolean => (typeof a === "number" || typeof b === "number" ? a === b : a.length === b.length && a.every((x, i) => x === b[i]));
  let current = options;
  /** What a replay lays on a model (its floor at the replay's time, and the players standing on it), and what it does once the world is drawn again: both unset without a replay. */
  let decorate: ((model: TurnModel) => TurnModel) | undefined;
  let rendered: (() => void) | undefined;
  let replaying: KyogijoReplay | undefined;
  let model: TurnModel = build(options, { ...settings, quality: tier });
  if (model.tiered !== true) tier = "high";
  // (The container is not written yet: its width is the host's and its height the one the stylesheet gives it, 16 by 10 or 5 by 4 on a phone; `settleRaster` corrects it once the view is in the page.)
  {
    const width = host.clientWidth > 0 ? host.clientWidth : (settings.size?.width ?? 960);
    ceiling = ceilingFor(model, width, Math.max(260, width * (width <= 560 ? 0.8 : 0.625)), model.view.zoom);
  }
  let raster: Raster = rasterFor(model);
  /** The models built at each tier for the options now, so that a step back to a tier is not built again. */
  let made = new Map<QualityTier, TurnModel>([[tier, model]]);
  const baseId = model.id;
  /** What names the four viewpoints: the model's own table (a tournament layout has one), else the sport's. */
  const sport = (): string | PresetTable | undefined => model.presets ?? (model.options as SurfaceOptions).sport;
  const supported = turnSupported(win ?? undefined) && model.turnable;
  let alive = true;

  if (!supported) {
    // The flat drawing, with a sentence that says why it does not turn when the browser is the reason.
    let flatReplay: { view: ReplayView; timeline: ReplayTimeline; settings: ReplaySettings } | undefined;
    const flat = (next: O): void => {
      if (flatReplay !== undefined) {
        flatReplay.view.draw(floorOptions(next as SurfaceOptions | ScoreOptions));
        return;
      }
      host.innerHTML = `<div class="ky-turn" data-mode="flat"><style>${KYOGIJO_TURN_STYLE}</style>${model.flat ?? drawKyogijo({ ...floorOptions(next as SurfaceOptions | ScoreOptions), board: (next as SurfaceOptions).board })}${model.turnable ? `<p class="ky-turn-flat">${esc(turnWords(model).flat)}</p>` : ""}</div>`;
    };
    flat(options);
    return {
      mode: "flat",
      view: () => model.view,
      set: () => undefined,
      preset: () => undefined,
      reset: () => undefined,
      playing: false,
      play: () => false,
      pause: () => undefined,
      direction: () => turnDirection(settings.direction),
      setDirection: () => undefined,
      togglePlay: () => false,
      quality: qualityOf(settings.quality),
      tier: tierOf(settings.quality),
      setQuality: () => undefined,
      update: (next, change) => {
        updateVenue(change);
        if (change?.seat !== undefined) seat = change.seat || undefined;
        current = next;
        model = build(next, { ...settings, id: settings.id ?? model.id, venue, seat });
        flat(next);
      },
      svg: () => (alive ? host.querySelector<SVGSVGElement>("svg.kyogijo") : null),
      // The flat replay, where the 3D view cannot be drawn.
      replay: withFeeds((timeline: ReplayTimeline, replaySettings: ReplaySettings = {}): KyogijoReplay => {
        if (!replayable) throw new Error("a replay plays on one surface, not on a layout");
        flatReplay?.view.destroy();
        const view = kitOf().flat(host, timeline, replaySettings, floorOptions(current as SurfaceOptions | ScoreOptions));
        const mine = { view, timeline, settings: replaySettings };
        flatReplay = mine;
        return {
          ...view.controller,
          destroy() {
            if (flatReplay !== mine) return;
            view.destroy();
            flatReplay = undefined;
            flat(current);
          },
        };
      }),
      destroy: () => {
        alive = false;
        flatReplay?.view.destroy();
        host.replaceChildren();
      },
    };
  }

  host.innerHTML = turnMarkupOf(model, settings, raster);
  const root = host.querySelector<HTMLElement>(".ky-turn")!;
  const stage = root.querySelector<HTMLElement>(".ky-turn-view")!;
  let sky = stage.querySelector<HTMLElement>(".ky-turn-sky");
  const drift = () => root.toggleAttribute("data-drift", sky !== null && settings.motion !== "none");
  drift();
  const live = root.querySelector<HTMLElement>(".ky-turn-live")!;
  const media = win?.matchMedia?.("(prefers-reduced-motion: reduce)");

  /** Where the view is going, and where it is on the screen now (the two differ while it glides). */
  let view = model.view;
  let shown = view;
  let opening = model.view;
  let flight: { from: TurnView; to: TurnView; start: number; ms: number; frame: number; aim?: { from: Aim | undefined; to: Aim | undefined } } | undefined;
  /** What a camera that follows the play looks at (a point of the floor, and a zoom on top of the view's), where it is going in a glide, and who is told when the reader takes the view over. */
  let aim: Aim | undefined;
  let aimTo: { to: Aim | undefined } | undefined;
  const users = new Set<(kind: "preset" | "turn") => void>();
  const took = (kind: "preset" | "turn"): void => {
    for (const user of [...users]) user(kind);
  };
  let spoken: ReturnType<typeof setTimeout> | undefined;
  // The auto-turn: whether it is on, the frame that will advance it, the time of the last one, and whether it has moved the view since the page was last told.
  let playing = false;
  let tickFrame: number | undefined;
  let lastTick: number | undefined;
  let advanced = false;
  const speed = typeof settings.speed === "number" && Number.isFinite(settings.speed) ? settings.speed : 12;
  let way: TurnDirection = turnDirection(settings.direction);

  const calm = (): boolean => settings.motion === "none" || (settings.motion !== "smooth" && media?.matches === true);

  // The elements, floor first, and what was written to each, so that only a change is written.
  let elements: HTMLElement[] = [];
  let written: string[] = [];
  let stacked: string[] = [];
  let faded: string[] = [];
  /** Which elements are left out of the view now (the faces of a solid that face away from the eye): they are not written to, and drawn at all, till the view turns them round. */
  let gone: boolean[] = [];
  const gather = (): void => {
    elements = [...stage.querySelectorAll<HTMLElement>(".ky-turn-floor, .ky-up")];
    written = elements.map((one) => one.style.transform);
    stacked = elements.map((one) => one.style.zIndex);
    faded = elements.map((one) => one.style.opacity);
    gone = elements.map(() => false);
  };
  gather();
  // The crowd outside, a canvas on the floor (the floor's matrix carries it), painted again only when its level, its detail or its colour changes.
  let outside: OutsideLayer | undefined;
  const crowd = (): void => {
    outside?.destroy();
    const floor = stage.querySelector<HTMLElement>(".ky-turn-floor");
    outside = model.outside === undefined || floor === null ? undefined : attachOutside3d(floor, model.outside);
    outside?.setDetail(TIER_PROFILES[tier].outside);
  };
  crowd();
  root.dataset.quality = quality;
  root.dataset.tier = tier;
  root.dataset.share = String(ceiling);

  // ---- One frame request a frame: the auto-turn, a replay or a race on the view, and the quality's timing of the frames ask through this, and share one animation frame when they run together. ----
  const frames = frameBatch(win);

  // ---- Quality: in `auto`, the frames the view makes while it turns decide the tier. ----
  let governor: Governor | undefined = quality === "auto" && win !== null && model.tiered === true ? createGovernor(tier, settings.qualityTuning) : undefined;
  let meterFrame: number | undefined;
  let lastStamp: number | undefined;
  let lastPaint = 0;
  /** The display's own interval, measured once with nothing else going on: an idle loop of frames a moment after the mount (the lower decile of their intervals, so that a busy moment does not count). */
  let probe: DisplayProbe | undefined;
  let displayMs: number | undefined;
  const probeDisplay = (): void => {
    if (win === null || probe !== undefined || displayMs !== undefined) return;
    probe = displayProbe(win, () => doc.hidden === true, (ms) => {
      displayMs = ms;
      governor?.display(ms);
    });
  };
  const stopMeter = (): void => {
    if (meterFrame !== undefined) frames.cancel(meterFrame);
    meterFrame = undefined;
    lastStamp = undefined;
  };
  if (governor !== undefined) probeDisplay();
  /** The loop that times the frames: it runs while the view is being painted and for a third of a second after, and does nothing while the view is still. */
  const meterTick = (stamp: number): void => {
    meterFrame = undefined;
    if (!alive || governor === undefined || win === null) return;
    if (doc.hidden === true || stamp - lastPaint > 300) {
      lastStamp = undefined;
      governor.pause();
      return;
    }
    const next = lastStamp === undefined ? undefined : governor.frame(stamp - lastStamp, stamp);
    lastStamp = next === undefined ? stamp : undefined;
    // (A step draws the view again, which asks for the loop itself: only one is ever running.)
    if (next !== undefined) retier(next);
    if (meterFrame === undefined) meterFrame = frames.request(meterTick);
  };
  /** The view was painted: the frames are timed from now until it is still. */
  const touched = (): void => {
    if (governor === undefined || win === null) return;
    lastPaint = win.performance.now();
    if (meterFrame === undefined) meterFrame = frames.request(meterTick);
  };
  /** Draw the world again, from the model of the tier and the options now: the camera, the auto-turn and the pointer are not touched (the elements are the only thing replaced). */
  const renderWorld = (): void => {
    // A model with a replay on it is made fresh each time, at the replay's time: only a plain one is kept.
    const known = decorate === undefined ? made.get(tier) : undefined;
    const plain = known ?? (decorate === undefined ? undefined : made.get(tier)) ?? build(current, { ...settings, quality: tier, id: settings.id ?? baseId, venue, seat, preset: undefined, view });
    made.set(tier, plain);
    model = decorate === undefined ? plain : decorate(plain);
    ceiling = ceilingFor(model, stage.clientWidth || 960, stage.clientHeight || 600, shown.zoom);
    raster = rasterFor(model);
    const layout = layoutOf(model, aim === undefined ? shown : { ...shown, zoom: shown.zoom * aim.zoom }, stage.clientWidth || 960, stage.clientHeight || 600, settings.lens, false, raster, focusOf(aim));
    const world = root.querySelector<HTMLElement>(".ky-turn-world")!;
    if (sky !== null || model.sky !== undefined) {
      sky?.remove();
      if (model.sky !== undefined) world.insertAdjacentHTML("beforebegin", skyMarkup(model.sky, shown, stage.clientWidth || 960, stage.clientHeight || 600));
      sky = stage.querySelector<HTMLElement>(".ky-turn-sky");
      drift();
    }
    world.innerHTML = worldMarkup(model, layout, raster);
    // The look the floor is painted in (and the theme) are attributes of the world.
    for (const name of ["data-sport", "data-look", "data-theme"]) world.removeAttribute(name);
    world.className = model.look === undefined ? "ky-turn-world" : "ky-turn-world kyogijo";
    if (model.look !== undefined) {
      world.setAttribute("data-sport", model.look.sport);
      world.setAttribute("data-look", model.look.look);
      const forced = (model.options as SurfaceOptions).theme;
      if (forced === "light" || forced === "dark") world.setAttribute("data-theme", forced);
    }
    gather();
    crowd();
    root.dataset.quality = quality;
    root.dataset.tier = tier;
    root.dataset.share = String(ceiling);
    rendered?.();
  };
  /** The governor stepped: draw at the new tier. */
  const retier = (next: QualityTier): void => {
    if (next === tier) return;
    tier = next;
    renderWorld();
    paint(shown);
    label();
    settings.onQualityChange?.(tier, quality);
  };

  const buttons = (): NodeListOf<HTMLButtonElement> => root.querySelectorAll<HTMLButtonElement>("button[data-preset]");
  /** The Play button says what it is and what it does: pressed while the view turns. */
  const syncPlay = (): void => {
    const button = root.querySelector<HTMLButtonElement>("button[data-act=play]");
    if (button === null) return;
    const words = turnWords(model);
    button.setAttribute("aria-pressed", String(playing));
    button.title = playing ? words.playOff : words.playOn;
    const glyph = button.querySelector("[data-glyph]");
    if (glyph !== null) glyph.textContent = playing ? "❚❚" : "▶";
  };
  // ---- The pixels of the layers follow the view: a zoom or a new size of the container may need a finer or allow a coarser share, and the layers are drawn again at it. ----
  let seenZoom = shown.zoom;
  let settling: ReturnType<typeof setTimeout> | undefined;
  /** Draw the layers again if the view needs another share than they were made at. */
  const settleRaster = (): void => {
    settling = undefined;
    if (!alive || model.tiered !== true) return;
    if (ceilingFor(model, stage.clientWidth || 960, stage.clientHeight || 600, shown.zoom) === ceiling) return;
    renderWorld();
    paint(shown);
  };
  /**
   * The view changed in a way that may change the share it needs. A finer share is drawn soon (a moment after the zoom has stopped, so that a pinch is not drawn again at every step), a coarser one only after a while at rest: until
   * then the layers are finer than needed, which costs memory and nothing to the eye.
   */
  const wantRaster = (): void => {
    if (!alive || model.tiered !== true || win === null) return;
    clearTimeout(settling);
    const next = ceilingFor(model, stage.clientWidth || 960, stage.clientHeight || 600, shown.zoom);
    settling = next === ceiling ? undefined : win.setTimeout(settleRaster, next > ceiling ? 160 : 1500);
  };
  /** Put a view on the screen. */
  const paint = (asked: TurnView): void => {
    const width = stage.clientWidth || 960;
    const height = stage.clientHeight || 600;
    const now = aim === undefined ? asked : { ...asked, zoom: asked.zoom * aim.zoom };
    if (sky !== null) {
      const at = skyPosition(now, width, height);
      sky.style.setProperty("--ky-horizon", at.horizon);
      sky.style.backgroundSize = at.size;
      sky.style.backgroundPosition = at.position;
    }
    const layout: Layout = layoutOf(model, now, width, height, settings.lens, true, raster, focusOf(aim));
    outside?.zoom(now.zoom);
    const culled = layout.culled;
    elements.forEach((one, i) => {
      // A face turned away from the eye is hidden by the solid it belongs to: it is taken out of the page's drawing, not written to.
      const away = culled?.[i] === true;
      if (away !== gone[i]) {
        one.style.display = away ? "none" : "";
        gone[i] = away;
      }
      if (away) return;
      if (written[i] !== layout.transforms[i]) one.style.transform = written[i] = layout.transforms[i];
      const z = String(layout.stack[i]);
      if (stacked[i] !== z) one.style.zIndex = stacked[i] = z;
      const o = layout.fade[i] < 1 ? String(layout.fade[i]) : "";
      if (faded[i] !== o) one.style.opacity = faded[i] = o;
    });
    if (now.zoom !== seenZoom) {
      seenZoom = now.zoom;
      wantRaster();
    }
    touched();
  };
  const label = (): void => {
    const seated = atSeat(model.seat, view);
    const here = seated ? undefined : presetOf(view, sport());
    root.dataset.preset = seated ? "seat" : here ?? "custom";
    for (const button of buttons()) button.setAttribute("aria-pressed", String(button.dataset.preset === here));
  };
  paint(shown);
  label();
  // The container is in the page now: the share its layers need, at its real size.
  settleRaster();

  const stop = (): void => {
    if (flight !== undefined) win?.cancelAnimationFrame(flight.frame);
    flight = undefined;
  };
  /** Go to a view: by a glide of `ms` milliseconds, or at once. */
  const show = (to: TurnView, ms: number): void => {
    // A camera that follows the play and is asked to let go glides back with the view (and goes on doing so when another glide takes over).
    const aiming = aimTo !== undefined ? { from: aim, to: aimTo.to } : flight?.aim === undefined ? undefined : { from: aim, to: flight.aim.to };
    aimTo = undefined;
    stop();
    view = to;
    label();
    if (ms <= 0 || calm() || win === null || atSeat(model.seat, shown) !== atSeat(model.seat, to)) {
      shown = to;
      if (aiming !== undefined) aim = aiming.to;
      paint(shown);
      return;
    }
    const from = shown;
    const run = (stamp: number): void => {
      if (flight === undefined) return;
      const t = Math.min(1, (stamp - flight.start) / flight.ms);
      const eased = 1 - Math.pow(1 - t, 3);
      shown = t >= 1 ? flight.to : between(flight.from, flight.to, eased);
      if (flight.aim !== undefined) aim = t >= 1 ? flight.aim.to : aimBetween(flight.aim.from, flight.aim.to, eased);
      paint(shown);
      if (t < 1) flight.frame = win.requestAnimationFrame(run);
      else flight = undefined;
    };
    flight = { from, to, start: win.performance.now(), ms, frame: 0, aim: aiming };
    flight.frame = win.requestAnimationFrame(run);
  };

  const say = (text: string, wait = 0): void => {
    clearTimeout(spoken);
    const write = (): void => {
      // A repeated sentence is cleared first, so that a screen reader says it again.
      if (live.textContent === text) live.textContent = "";
      live.textContent = text;
    };
    if (wait === 0) write();
    else spoken = setTimeout(write, wait);
  };
  const angles = (): string => turnWords(model).announceAngle.replace("{yaw}", String(Math.round(((view.yaw % 360) + 360) % 360))).replace("{pitch}", String(Math.round(90 - view.pitch)));

  const changed = (): void => settings.onChange?.(view, atSeat(model.seat, view) ? undefined : presetOf(view, sport()));
  /** Move to a view the controls asked for: glide, say where it is, tell the page. */
  const go = (next: TurnView, ms: number, speak: "preset" | "angle" | "none" = "angle", keepPlaying = false): void => {
    // Anything the reader (or the page) asks of the view takes it over from the auto-turn, but a zoom, which does not turn it.
    if (!keepPlaying) setPlaying(false, true);
    // A turn takes the short way round, even from 170 degrees to -170.
    show(clampView({ ...next, yaw: nearest(view.yaw, next.yaw) }), ms);
    if (speak === "preset") {
      const here = presetOf(view, sport());
      if (here !== undefined) say(turnWords(model).announce.replace("{name}", turnWords(model)[here]));
    } else if (speak === "angle") say(angles(), 450);
    changed();
  };
  const toPreset = (name: TurnPreset): void => go(presetView(name, sport()) ?? opening, 560, "preset");
  const toOpening = (): void => {
    go(opening, 560, "none");
    say(turnWords(model).reset);
  };

  const requestFrame = (callback: FrameRequestCallback): number => frames.request(callback);
  const cancelFrame = (id: number): void => frames.cancel(id);

  // ---- The auto-turn: a trophy case's slow turn. It runs only when asked, holds while the pointer holds the view, and does nothing while the page is hidden. ----
  const hidden = (): boolean => doc.hidden === true;
  const stopTick = (): void => {
    if (tickFrame !== undefined) cancelFrame(tickFrame);
    tickFrame = undefined;
    lastTick = undefined;
  };
  const tick = (stamp: number): void => {
    tickFrame = undefined;
    if (!playing || !alive) return;
    // Hidden, off the screen or held: the loop ends here, and the visibility change, the scroll back or the pointer's release starts it again.
    if (hidden() || !onScreen || down.size > 0) {
      lastTick = undefined;
      return;
    }
    // About thirty frames a second are plenty for a slow turn, and every plane is written at each.
    if (lastTick !== undefined && stamp - lastTick < 30) {
      loop();
      return;
    }
    const dt = lastTick === undefined ? 0 : Math.min(0.1, (stamp - lastTick) / 1000);
    lastTick = stamp;
    if (dt > 0) {
      stop();
      const leavingSeat = atSeat(model.seat, view);
      view = clampView({ ...view, yaw: view.yaw - (way === "clockwise" ? -1 : 1) * speed * dt });
      shown = view;
      advanced = true;
      paint(shown);
      label();
      if (leavingSeat) changed();
    }
    loop();
  };
  const loop = (): void => {
    if (tickFrame === undefined && playing && alive && win !== null) tickFrame = requestFrame(tick);
  };
  /** Start or stop the auto-turn. `quiet` leaves the live region alone (a key or a drag stopped it, and says its own thing). */
  const setPlaying = (next: boolean, quiet = false): void => {
    if (playing === next) return;
    playing = next;
    stopTick();
    syncPlay();
    if (next) loop();
    else if (advanced) {
      // The page is told where the view ended up, once, not at every frame.
      advanced = false;
      changed();
    }
    if (!quiet) say(next ? turnWords(model).announcePlay : turnWords(model).announcePause);
    settings.onPlayChange?.(next);
  };
  /** Change the direction; the Reverse button says which it is, and the page is told. */
  const setWay = (next: TurnDirection, quiet = false): void => {
    if (next === way) return;
    way = next;
    root.querySelector<HTMLButtonElement>("button[data-act=reverse]")?.setAttribute("aria-pressed", String(way === "clockwise"));
    if (!quiet) say(way === "clockwise" ? turnWords(model).announceClockwise : turnWords(model).announceCounterclockwise);
    settings.onDirectionChange?.(way);
  };
  // A view scrolled out of sight does not turn.
  let onScreen = true;
  let seen: IntersectionObserver | undefined;
  if (typeof IntersectionObserver === "function") {
    seen = new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1]?.isIntersecting !== false;
      if (onScreen && playing) {
        lastTick = undefined;
        loop();
      }
    });
    seen.observe(stage);
  }
  const onVisible = (): void => {
    if (playing && !hidden()) {
      lastTick = undefined;
      loop();
    }
  };
  doc.addEventListener("visibilitychange", onVisible);

  // ---- Buttons. ----
  const onClick = (event: Event): void => {
    const target = (event.target as Element | null)?.closest<HTMLButtonElement>("button");
    if (target === null || target === undefined || !root.contains(target)) return;
    const name = target.dataset.preset as TurnPreset | undefined;
    const act = target.dataset.act ?? "";
    if (name !== undefined || act === "reset") took("preset");
    // (The replay's own buttons are in the view too: only the view's turn it.)
    else if (act !== "" && act !== "play" && act !== "reverse" && act !== "follow") took("turn");
    if (name !== undefined) return toPreset(name);
    const big = (event as MouseEvent).shiftKey === true;
    switch (target.dataset.act) {
      // The buttons take the surface toward their side as a drag and the arrow keys do.
      case "turn-left": return go(nudge(view, "left", big ? STEP.yawBig : STEP.yaw * 2), 180);
      case "turn-right": return go(nudge(view, "right", big ? STEP.yawBig : STEP.yaw * 2), 180);
      case "raise": return go(nudge(view, "up", big ? STEP.pitchBig : STEP.pitch * 2), 180);
      case "lower": return go(nudge(view, "down", big ? STEP.pitchBig : STEP.pitch * 2), 180);
      case "zoom-in": return go(step(view, { zoom: STEP.zoom }), 180, "none", true);
      case "zoom-out": return go(step(view, { zoom: 1 / STEP.zoom }), 180, "none", true);
      case "play": return void setPlaying(!playing);
      case "reverse": return setWay(way === "clockwise" ? "counterclockwise" : "clockwise");
      case "reset": return toOpening();
      default:
    }
  };
  root.addEventListener("click", onClick);

  // ---- Keys. ----
  const onKey = (event: KeyboardEvent): void => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || KEYS[event.key] !== true) return;
    const big = event.shiftKey;
    const yaw = big ? STEP.yawBig : STEP.yaw;
    const pitch = big ? STEP.pitchBig : STEP.pitch;
    event.preventDefault();
    if (event.key !== " ") took(/^[0-4]$|^Home$/.test(event.key) ? "preset" : "turn");
    switch (event.key) {
      // A key takes the surface toward its side as a drag toward that side does: the side nearest the eye goes to the right on ArrowRight, and ArrowUp tips it as a drag up does.
      case "ArrowLeft": return go(nudge(view, "left", yaw), 120);
      case "ArrowRight": return go(nudge(view, "right", yaw), 120);
      case "ArrowUp": return go(nudge(view, "up", pitch), 120);
      case "ArrowDown": return go(nudge(view, "down", pitch), 120);
      case "+":
      case "=": return go(step(view, { zoom: STEP.zoom }), 120, "none", true);
      case "-":
      case "_": return go(step(view, { zoom: 1 / STEP.zoom }), 120, "none", true);
      case " ": return void setPlaying(!playing);
      case "0":
      case "Home": return toOpening();
      default: toPreset(TURN_PRESET_NAMES[Number(event.key) - 1]);
    }
  };
  stage.addEventListener("keydown", onKey);

  // ---- The pointer: one finger or the mouse turns and tips; two fingers pinch. ----
  const down = new Map<number, { x: number; y: number }>();
  let pinch: { distance: number; zoom: number } | undefined;
  let moved = false;
  const tilts = (type: string): boolean => type !== "touch" || settings.touch === "turn";
  /** The pointer takes the view over from a glide: from where it is on the screen. */
  const grab = (): void => {
    stop();
    view = shown;
  };
  const onDown = (event: PointerEvent): void => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    down.set(event.pointerId, { x: event.clientX, y: event.clientY });
    try {
      stage.setPointerCapture(event.pointerId);
    } catch {
      /* A pointer that is already gone. */
    }
    moved = false;
    grab();
    // The auto-turn holds while the pointer does.
    stopTick();
    if (down.size === 1) root.setAttribute("data-dragging", "");
    if (down.size === 2) {
      const [a, b] = [...down.values()];
      pinch = { distance: Math.hypot(a.x - b.x, a.y - b.y) || 1, zoom: view.zoom };
    }
  };
  const onMove = (event: PointerEvent): void => {
    const before = down.get(event.pointerId);
    if (before === undefined) return;
    const here = { x: event.clientX, y: event.clientY };
    down.set(event.pointerId, here);
    if (down.size >= 2 && pinch !== undefined) {
      const [a, b] = [...down.values()];
      view = clampView({ ...view, zoom: pinch.zoom * ((Math.hypot(a.x - b.x, a.y - b.y) || 1) / pinch.distance) });
    } else {
      view = drag(view, here.x - before.x, here.y - before.y, tilts(event.pointerType));
      if (Math.abs(here.x - before.x) + Math.abs(here.y - before.y) > 0 && !moved) {
        moved = true;
        took("turn");
      }
    }
    if (pinch !== undefined) took("turn");
    shown = view;
    paint(shown);
  };
  const onUp = (event: PointerEvent): void => {
    if (!down.delete(event.pointerId)) return;
    if (down.size < 2) pinch = undefined;
    if (down.size === 0) {
      root.removeAttribute("data-dragging");
      label();
      if (playing) loop();
      if (moved) {
        say(angles(), 450);
        changed();
      }
    }
  };
  stage.addEventListener("pointerdown", onDown);
  stage.addEventListener("pointermove", onMove);
  stage.addEventListener("pointerup", onUp);
  stage.addEventListener("pointercancel", onUp);
  const onDouble = (): void => {
    took("preset");
    toOpening();
  };
  stage.addEventListener("dblclick", onDouble);

  // ---- The wheel over the view zooms it, as a map does; with the pointer anywhere else the page scrolls. Ctrl or Command and the wheel (a pinch on a trackpad) zoom too. Shift and the
  // wheel, or a sideways swipe, turn it. Tipping is a drag, the keys and the buttons. A wheel that starts while the zoom is already at its end that way goes on to scroll the page, so the page is
  // never trapped; one that reaches the end part-way through stops there rather than flinging the page. ----
  let wheelTaken = Number.NEGATIVE_INFINITY;
  const onWheel = (event: WheelEvent): void => {
    const pinch = event.ctrlKey || event.metaKey;
    const now = Number.isFinite(event.timeStamp) ? event.timeStamp : 0;
    const continuing = now >= wheelTaken && now - wheelTaken < WHEEL_GESTURE_MS;
    if (!pinch && (event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY))) {
      event.preventDefault();
      wheelTaken = now;
      took("turn");
      grab();
      view = clampView({ ...view, yaw: view.yaw + (event.deltaX || event.deltaY) * 0.25 });
    } else {
      const next = wheelZoom(view, event.deltaY, event.deltaMode, pinch);
      const atEnd = event.deltaY <= 0 ? view.zoom >= ZOOM_MAX : view.zoom <= ZOOM_MIN;
      // Ctrl and the wheel is always the view's, or the browser would zoom the whole page.
      if (!pinch && atEnd && !continuing) return;
      event.preventDefault();
      wheelTaken = now;
      if (next.zoom === view.zoom) return;
      took("turn");
      grab();
      view = next;
    }
    shown = view;
    paint(shown);
    label();
  };
  stage.addEventListener("wheel", onWheel, { passive: false });

  // ---- The size of the box. ----
  let observer: ResizeObserver | undefined;
  if (typeof ResizeObserver === "function") {
    observer = new ResizeObserver(() => {
      if (!alive) return;
      paint(shown);
      wantRaster();
    });
    observer.observe(stage);
  }

  // Nothing moves until the reader asks, unless the page did: `autoPlay` starts it, but not for a reader who prefers reduced motion (`"force"` does).
  if (settings.autoPlay === "force" || (settings.autoPlay === true && !calm())) setPlaying(true, true);

  /** What the view lends a replay, or another moving layer of the package's own (a race on a circuit): its elements, its model, a way to lay planes on it, and its frames. */
  const internalsOf = (): TurnInternals => ({
    doc,
    root,
    stage,
    model: () => model,
    setDecorate(next, after) {
      decorate = next;
      rendered = after;
      // (A view that is going away is not drawn again.)
      if (!alive) return;
      renderWorld();
      paint(shown);
    },
    repaint: () => {
      if (alive) paint(shown);
    },
    aim(next, glide = false) {
      if (!alive) return;
      if (glide) {
        aimTo = { to: next };
        // (A glide of the view that is about to start carries it; otherwise it glides alone.)
        show(view, 560);
        return;
      }
      aim = next;
    },
    onUser(listener) {
      users.add(listener);
      return () => void users.delete(listener);
    },
    requestFrame,
    cancelFrame,
  });

  const mounted: KyogijoTurn<O> = {
    mode: "3d",
    view: () => ({ ...view }),
    set(next, glide = true) {
      go({ ...view, ...next }, glide ? 560 : 0, "angle");
    },
    preset: toPreset,
    reset: toOpening,
    update(next, change) {
      if (!alive) return;
      updateVenue(change);
      const seated = atSeat(model.seat, view);
      if (change?.seat !== undefined) {
        advanced = false;
        setPlaying(false, true);
        seat = change.seat || undefined;
      }
      current = next;
      made = new Map();
      view = clampView(view);
      renderWorld();
      opening = model.seat?.view ?? openingView(settings, sport());
      if (change?.seat !== undefined || seated) {
        stop();
        view = shown = change?.seat === undefined && model.seat !== undefined ? { ...opening, zoom: view.zoom } : opening;
      }
      // The board is a layer of its own over the view, after the scene: it is written again, and the view's turn is not touched.
      stage.querySelector(".ky-turn-board")?.remove();
      if (model.board !== undefined) stage.insertAdjacentHTML("beforeend", turnBoardMarkup(model.board));
      stage.setAttribute("aria-label", model.title);
      root.querySelector(".ky-turn-help")!.textContent = `${turnWords(model).keys}${model.standing === "" ? "" : ` ${model.standing}`}`;
      // The lighting is an attribute of the root, which the stylesheet reads: it changes with the scene, the view's turn is not touched.
      if (model.lighting === undefined) root.removeAttribute("data-lighting");
      else root.setAttribute("data-lighting", model.lighting);
      const theme = (model.options as SurfaceOptions).theme;
      if (theme === "light" || theme === "dark") root.dataset.theme = theme;
      else root.removeAttribute("data-theme");
      const controls = root.querySelector(".ky-turn-controls");
      if (controls !== null) controls.outerHTML = controlsMarkup(model, view, playing, way);
      paint(shown);
      label();
    },
    get playing() {
      return playing;
    },
    get quality() {
      return quality;
    },
    get tier() {
      return tier;
    },
    setQuality(asked) {
      if (!alive) return;
      quality = qualityOf(asked, quality);
      const was = tier;
      if (model.tiered !== true) {
        // A view that has no tiers draws as it does whatever is asked: the question is kept, and answered `high`.
        governor = undefined;
        stopMeter();
        tier = "high";
      } else if (quality === "auto") {
        stopMeter();
        governor = win === null ? undefined : createGovernor(tier, settings.qualityTuning);
        if (displayMs !== undefined) governor?.display(displayMs);
        else probeDisplay();
      } else {
        governor = undefined;
        stopMeter();
        tier = quality;
      }
      root.dataset.quality = quality;
      // The tier, or the share its layers are made at, has changed: the world is drawn again (the shares are worked out for the model of the tier, in `renderWorld`).
      if (tier !== was || !sameRaster(rasterFor(model), raster)) {
        renderWorld();
        paint(shown);
        label();
      }
      settings.onQualityChange?.(tier, quality);
    },
    play() {
      setPlaying(true);
      return playing;
    },
    pause() {
      setPlaying(false);
    },
    direction: () => way,
    setDirection(next) {
      setWay(turnDirection(next));
    },
    togglePlay() {
      setPlaying(!playing);
      return playing;
    },
    setOutside(level) {
      if (!alive) return;
      outside?.setLevel(level);
    },
    outsideCost() {
      const last = outside?.last;
      return last === undefined ? undefined : { ms: last.ms, people: last.stats.people, mode: last.stats.mode, pixels: last.pixels };
    },
    svg: () => (alive ? root.querySelector<SVGSVGElement>(".ky-turn-floor svg.kyogijo") : null),
    replay: withFeeds((timeline: ReplayTimeline, replaySettings: ReplaySettings = {}): KyogijoReplay => {
      if (!alive) throw new Error("this view was destroyed");
      if (!replayable) throw new Error("a replay plays on one surface, not on a layout");
      replaying?.destroy();
      const mine = kitOf().attach(internalsOf(), timeline, replaySettings);
      replaying = mine;
      return {
        ...mine,
        destroy() {
          if (replaying !== mine) return;
          replaying = undefined;
          mine.destroy();
        },
      };
    }),
    destroy() {
      if (!alive) return;
      alive = false;
      replaying?.destroy();
      replaying = undefined;
      clearTimeout(settling);
      outside?.destroy();
      stop();
      stopTick();
      stopMeter();
      // Nothing of the view asks for a frame once it is gone: the display's measure, and every callback of the shared frame (one asked for in this same tick too).
      probe?.stop();
      frames.clear();
      seen?.disconnect();
      users.clear();
      doc.removeEventListener("visibilitychange", onVisible);
      clearTimeout(spoken);
      observer?.disconnect();
      host.replaceChildren();
    },
  };
  lend?.(internalsOf());
  return mounted;
}
