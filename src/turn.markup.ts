// The 3D view as markup: a box, and in it the floor (the flat drawing) and every plane that stands on it. Nothing is nested in 3D (no `preserve-3d`, no
// `perspective` on a parent): every element carries its whole place on the screen in one `matrix3d`, worked out here from the way the scene is looked at, and
// the elements are stacked far to near by `z-index`. A browser that cannot keep nested 3D layers (Safari on a phone can lose them) draws it as it is meant.
// The same text is what a page is given from `turnMarkup` and what the mount writes; the mount then makes it turn.
import { TURN_PRESET_NAMES, cameraMatrix, depthOf, eyeDistance, fit, matrix3d, multiply, presetOf, project, turnDirection, type Placement, type TurnDirection, type TurnView } from "./turn.camera.ts";
import { APART, cross, facing, fadeOf, n, size, unit, type Plane } from "./turn.kit.ts";
import { buildTurn, turnWords, type TurnModel, type TurnSettings } from "./turn.model.ts";
import { atSeat, seatPlacement } from "./turn.seat.ts";
import { reflectionId, shadeField, skyMarkup, skyReflection } from "./turn.sky.ts";
import { KYOGIJO_TURN_STYLE } from "./turn.style.ts";
import { esc } from "./format.ts";
import { turnBoardMarkup } from "./overlay.ts";
import type { ScoreOptions, SurfaceOptions } from "./types.ts";

const px = (value: number): string => `${Math.round(value * 1000) / 1000}`;

/** The share of its size each layer is made at: one number for all, or one for each (the floor first, then the planes in the model's order). */
export type Raster = number | readonly number[];

/** The share of the layer at `index` (0 the floor, then the planes). */
const shareOf = (raster: Raster, index: number): number => (typeof raster === "number" ? raster : (raster[index] ?? 1));

/**
 * The matrix that stands a plane in the scene, before the camera: its x along `u`, its y along `v`, its corner `o`, in pixels from the middle of the scene
 * (`centre`, in feet).
 */
export function planeMatrix(p: Plane, scale: number, centre: readonly [number, number] = [0, 0]): number[] {
  const u = unit(p.u);
  const v = unit(p.v);
  const w = unit(cross(u, v));
  return [u[0], u[1], u[2], 0, v[0], v[1], v[2], 0, w[0], w[1], w[2], 0, (p.o[0] - centre[0]) * scale, (p.o[1] - centre[1]) * scale, p.o[2] * scale, 1];
}

/**
 * The order to draw buildings that stand apart in, far first: `rank[g]` is how many of the others `g` stands in front of. One building is in front of another when a line can be put between them and the eye is on its
 * side (from the side of a line, the eye sees what is on its own side of it first, whatever the heights); two that no line separates go by how near their middles are.
 */
export function groupRanks(groups: readonly { hull: readonly (readonly [number, number])[] }[], yaw: number): number[] {
  const a = (yaw * Math.PI) / 180;
  // The direction on the plan towards the eye: depth grows with `x sin(yaw) + y cos(yaw)`.
  const toward: [number, number] = [Math.sin(a), Math.cos(a)];
  const middle = groups.map((g) => [g.hull.reduce((s, p) => s + p[0], 0) / g.hull.length, g.hull.reduce((s, p) => s + p[1], 0) / g.hull.length] as const);
  const rank = new Array<number>(groups.length).fill(0);
  groups.forEach((g, i) =>
    groups.forEach((h, j) => {
      if (j <= i) return;
      // The axes tried for a line between them: the line through the middles' centre at right angles to the way from one to the other, then others round the circle.
      const base = Math.atan2(middle[j][1] - middle[i][1], middle[j][0] - middle[i][0]);
      let side = 0;
      for (let k = 0; k < 36 && side === 0; k += 1) {
        const t = base + (k % 2 === 0 ? 1 : -1) * Math.ceil(k / 2) * (Math.PI / 36);
        const axis: [number, number] = [Math.cos(t), Math.sin(t)];
        const along = (p: readonly [number, number]): number => p[0] * axis[0] + p[1] * axis[1];
        if (Math.max(...g.hull.map(along)) < Math.min(...h.hull.map(along))) side = axis[0] * toward[0] + axis[1] * toward[1] > 0 ? 1 : -1;
      }
      // No line between them: the nearer middle is in front.
      if (side === 0) side = middle[j][0] * toward[0] + middle[j][1] * toward[1] > middle[i][0] * toward[0] + middle[i][1] * toward[1] ? 1 : -1;
      // `side` 1: `h` is nearer to the eye than `g`.
      if (side > 0) rank[j] += 1;
      else rank[i] += 1;
    }),
  );
  return rank;
}

/** Where everything is for a view in a container: the placement, the matrix of each element and its place in the stack. */
export interface Layout {
  at: Placement;
  /** The floor, then the planes in the model's order. A plane that `cull` says is turned away has `""` here. */
  transforms: string[];
  /** The stack of each: 0 for the ground of a hall, then the basin, the floor and the planes above it. */
  stack: number[];
  /** How much of each is left: 1 for all but the walls that are between the eye and the surface, which are cut away as the view is low and on their side (`fadeOf`). */
  fade: number[];
  /** Which elements are not drawn at this view, by their place in `transforms`: the faces of a closed solid that are turned away from the eye (`Plane.cull`). Only when `layoutOf` was asked to leave them out. */
  culled?: boolean[];
}

const RAD = Math.PI / 180;

/** What a plane needs at every view that does not change with the view: its matrix before the camera and the place its depth is taken at. Worked out once for a model's planes. */
interface Prepared {
  planes: readonly Plane[];
  scale: number;
  centre: readonly [number, number];
  /** The matrix of each plane before the camera (undefined for a billboard, which turns with the view). */
  base: (number[] | undefined)[];
  /** The place of each plane's depth, in pixels from the middle of the scene: x, y, z of the middle, and the lowest and highest z of its corners (for a wall that gives way by its side). Undefined for a billboard or a plane that goes by its corners. */
  mid: (readonly [number, number, number, number, number] | undefined)[];
  /** Whether each plane is the venue's bowl (its stands, roof and boards), which stands on the floor's ground round the surface. */
  bowl: boolean[];
}

/** The things of a venue's bowl: they stand on the ground round the surface, never under a raised floor. */
const BOWL: ReadonlySet<string> = new Set(["stands", "wall-seats", "gallery", "roof", "ribbon-boards", "hung-board"]);

const prepared = new WeakMap<readonly Plane[], Prepared>();

function prepare(model: TurnModel): Prepared {
  const known = prepared.get(model.planes);
  if (known !== undefined && known.scale === model.scale && known.centre[0] === model.centre[0] && known.centre[1] === model.centre[1]) return known;
  const s = model.scale;
  const centre = model.centre;
  const base: Prepared["base"] = [];
  const mid: Prepared["mid"] = [];
  for (const p of model.planes) {
    if (p.billboard === true) {
      base.push(undefined);
      mid.push(undefined);
      continue;
    }
    base.push(planeMatrix(p, s, centre));
    if (p.under === true) {
      mid.push(undefined);
      continue;
    }
    const zs = [p.o[2], p.o[2] + p.u[2], p.o[2] + p.v[2], p.o[2] + p.u[2] + p.v[2]];
    mid.push([(p.o[0] + (p.u[0] + p.v[0]) / 2 - centre[0]) * s, (p.o[1] + (p.u[1] + p.v[1]) / 2 - centre[1]) * s, (p.o[2] + (p.u[2] + p.v[2]) / 2) * s, Math.min(...zs) * s, Math.max(...zs) * s]);
  }
  const ofBowl = new Set(model.uprights.items.filter((item) => BOWL.has(item.kind)).flatMap((item) => item.planes));
  const made: Prepared = { planes: model.planes, scale: s, centre, base, mid, bowl: model.planes.map((p) => ofBowl.has(p)) };
  prepared.set(model.planes, made);
  return made;
}

/**
 * Whether a plane is turned away from the eye, given its matrix: the sign of the determinant of the 3 by 3 map from the plane's own x and y to the screen says which side of it faces the eye (positive: the side that its `u` x `v`
 * points out of), and `Plane.cull` says which side is the solid's outside. A plane edge-on to the eye has no area to draw.
 */
const turnedAway = (m: readonly number[], side: 1 | -1): boolean => side * (m[0] * (m[5] * m[15] - m[13] * m[7]) - m[4] * (m[1] * m[15] - m[13] * m[3]) + m[12] * (m[1] * m[7] - m[5] * m[3])) <= 0;

/**
 * Work a view out in a container `width` by `height` pixels. With `cull`, the faces of a closed solid that are turned away from the eye (`Plane.cull`) are left out: they have no transform and no place in the stack, and `culled` says
 * which, so that a page need not write them at all; without it every plane is laid out, as a still picture needs. `raster` is the share of its size an element is made at (`rasterOf`): each element's matrix widens it back, so that the
 * picture is the same and the layers hold `raster` squared as many pixels.
 */
export function layoutOf(model: TurnModel, view: TurnView, width: number, height: number, lens?: number, cull = false, raster: Raster = 1, focus?: readonly [number, number] | readonly [number, number, number]): Layout {
  const s = model.scale;
  const centre = model.centre;
  const seat = atSeat(model.seat, view) ? model.seat : undefined;
  const distance = eyeDistance(width, height, lens ?? model.lens);
  const at = seat === undefined ? fit(model.box, { ...view, zoom: 1 }, width, height, distance) : seatPlacement(seat, s, width, height);
  let camera: number[];
  if (seat === undefined) camera = cameraMatrix(view, at, distance, focus);
  else {
    const target: [number, number] = [(seat.target[0] - centre[0]) * s, (seat.target[1] - centre[1]) * s];
    const local = { k: at.k, tx: 0, ty: 0 };
    const seatDistance = seat.distance * s * at.k * view.zoom;
    camera = cameraMatrix(view, local, seatDistance, target);
    // Frame the shot after projection so following the play keeps the eye in its row.
    const [x, y] = focus === undefined ? [0, 0] : project([focus[0] - target[0], focus[1] - target[1], 0], view, local, seatDistance);
    const centring = 1 - Math.min(1, Math.max(0, focus?.[2] ?? 0));
    for (let i = 0; i < 16; i += 4) {
      camera[i] += (at.tx * centring - x) * camera[i + 3];
      camera[i + 1] += (at.ty * centring - y) * camera[i + 3];
    }
  }
  const known = prepare(model);
  const floor: Plane = { id: "floor", kind: "ground", o: [model.viewBox.x, model.viewBox.y, model.uprights.lift], u: [model.viewBox.w, 0, 0], v: [0, model.viewBox.h, 0], svg: "" };
  const count = model.planes.length;
  const widen = (m: number[], index: number): number[] => {
    const share = shareOf(raster, index);
    if (share === 1) return m;
    const back = 1 / share;
    for (let i = 0; i < 8; i += 1) m[i] *= back;
    return m;
  };
  const transforms = new Array<string>(count + 1);
  const culled = cull ? new Array<boolean>(count + 1).fill(false) : undefined;
  // A billboard faces the eye at this view.
  const planes = new Array<Plane>(count);
  for (let i = 0; i < count; i += 1) planes[i] = facing(model.planes[i], view.yaw, view.pitch);
  transforms[0] = matrix3d(widen(multiply(camera, planeMatrix(floor, s, centre)), 0));
  for (let i = 0; i < count; i += 1) {
    const m = widen(multiply(camera, known.base[i] ?? planeMatrix(planes[i], s, centre)), i + 1);
    const side = planes[i].cull;
    if (culled !== undefined && side !== undefined && turnedAway(m, side)) {
      culled[i + 1] = true;
      transforms[i + 1] = "";
    } else transforms[i + 1] = matrix3d(m);
  }
  // Far to near: a plane's depth is that of its middle. The ground of a hall is under everything. The floor is next, unless it stands raised on something (a table tennis table's top, on its legs): then it is
  // sorted with the rest, by its middle, so that the legs and the skirt on the far side are drawn under it and the ones on the near side over it, and nothing under the top shows through it.
  const [sinYaw, cosYaw, sinPitch, cosPitch] = [Math.sin(view.yaw * RAD), Math.cos(view.yaw * RAD), Math.sin(view.pitch * RAD), Math.cos(view.pitch * RAD)];
  const k = at.k * view.zoom;
  const depthAt = (x: number, y: number, z: number): number => (x * k * sinYaw + y * k * cosYaw) * sinPitch + z * k * cosPitch;
  const depth = (p: Plane, i: number): number => {
    const pre = i < 0 ? undefined : known.mid[i];
    if (pre !== undefined) return depthAt(pre[0], pre[1], p.fadeSide === true ? (fadeOf(p, view.yaw, view.pitch) >= 1 ? pre[3] : pre[4]) : pre[2]);
    // A see-through building's wall is a tall plane round what stands in it: a far wall is behind all of it and a near one in front of all of it, however high its middle is, so a far wall is placed by its foot and a near one by its top.
    const zs = [p.o[2], p.o[2] + p.u[2], p.o[2] + p.v[2], p.o[2] + p.u[2] + p.v[2]];
    const z = p.fadeSide === true ? (fadeOf(p, view.yaw, view.pitch) >= 1 ? Math.min(...zs) : Math.max(...zs)) : (p.o[2] + (p.u[2] + p.v[2]) / 2);
    if (p.under === true) return Math.min(...[[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b]) => depthOf([(p.o[0] + a * p.u[0] + b * p.v[0] - centre[0]) * s, (p.o[1] + a * p.u[1] + b * p.v[1] - centre[1]) * s, (p.o[2] + a * p.u[2] + b * p.v[2]) * s], view, at)));
    return depthOf([(p.o[0] + (p.u[0] + p.v[0]) / 2 - centre[0]) * s, (p.o[1] + (p.u[1] + p.v[1]) / 2 - centre[1]) * s, z * s], view, at);
  };
  const raised = model.uprights.lift > 0;
  const order: { i: number; depth: number; group: number | undefined }[] = [];
  for (let i = 0; i < count; i += 1) if (planes[i].kind !== "ground" && culled?.[i + 1] !== true) order.push({ i: i + 1, depth: depth(planes[i], i), group: planes[i].group });
  if (raised) order.push({ i: 0, depth: depth(floor, -1), group: undefined });
  // Buildings that stand apart are drawn one after another, the far one first; a plane of none (the floor) goes by its depth alone.
  const rank = model.groups === undefined ? undefined : groupRanks(model.groups, view.yaw);
  // The planes of the blocks that stand round the buildings (`APART`) are stacked by depth among themselves and then woven into the buildings' by depth, each list keeping its own order.
  const apart = order.filter((one) => one.group === APART).sort((a, b) => a.depth - b.depth);
  const own = order.filter((one) => one.group !== APART).sort((a, b) => (rank === undefined || a.group === undefined || b.group === undefined ? 0 : rank[a.group] - rank[b.group]) || a.depth - b.depth);
  order.length = 0;
  for (let i = 0, j = 0; i < own.length || j < apart.length; ) order.push(j >= apart.length || (i < own.length && own[i].depth <= apart[j].depth) ? own[i++] : apart[j++]);
  // A raised floor (a table's top) carries the ground the bowl stands on, so it is sorted by its middle among the surface's own things only: the parts of the bowl that are farther than its middle
  // come after it, still in their own order, or the floor would be drawn over the far stands.
  if (raised) {
    const at = order.findIndex((one) => one.i === 0);
    const far = order.slice(0, at).filter((one) => known.bowl[one.i - 1]);
    if (far.length > 0) order.splice(0, at + 1, ...order.slice(0, at).filter((one) => !known.bowl[one.i - 1]), order[at], ...far);
  }
  const stack = new Array<number>(count + 1).fill(0);
  // The deck and the water sit between the basin and the fixtures above it.
  let level = 1;
  if (model.box.z0 < 0) {
    for (const { i } of order) {
      if (i !== 0 && planes[i - 1].id.startsWith("basin-")) stack[i] = level++;
    }
  }
  stack[0] = level++;
  for (const { i } of order) {
    if (i === 0 || stack[i] === 0) stack[i] = level++;
  }
  const fade = new Array<number>(count + 1);
  fade[0] = 1;
  for (let i = 0; i < count; i += 1) fade[i + 1] = seat !== undefined && model.planes[i].kind === "seats" ? 1 : fadeOf(model.planes[i], view.yaw, view.pitch);
  return { at, transforms, stack, fade, ...(culled === undefined ? {} : { culled }) };
}

/** One plane as an element: its box in pixels and the SVG drawn on it in feet. */
export function planeMarkup(p: Plane, scale: number, transform: string, stack: number, fade = 1, raster = 1): string {
  const [w, h] = size(p);
  const [bw, bh] = [px(w * scale * raster), px(h * scale * raster)];
  return `<div class="ky-up ky-up-${p.kind}" data-part="${esc(p.id)}" style="width:${bw}px;height:${bh}px;transform:${transform};z-index:${stack}${fade < 1 ? `;opacity:${n(fade)}` : ""}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(w)} ${n(h)}" width="${bw}" height="${bh}" aria-hidden="true" focusable="false">${p.svg}</svg></div>`;
}

/**
 * A plane that is the floor's own drawing seen through its rectangle (`Plane.crop`): the floor's SVG again, its viewBox cut down to the plane's rectangle, in the plane's own box. It is a picture, not a second
 * description: it carries no role, title or description of its own.
 */
export function cropMarkup(model: TurnModel, p: Plane, transform: string, stack: number, fade = 1, raster = 1): string {
  const [w, h] = size(p);
  const box = `${px(p.o[0])} ${px(p.o[1])} ${px(w)} ${px(h)}`;
  const picture = model.floor
    .replace(/^<svg([^>]*?)\sviewBox="[^"]*"/, `<svg$1 viewBox="${box}"`)
    .replace(/^<svg([^>]*?)\swidth="[^"]*"/, "<svg$1")
    .replace(/^<svg([^>]*?)\sheight="[^"]*"/, "<svg$1")
    .replace(/^<svg([^>]*?)\srole="img"/, '<svg$1 aria-hidden="true"')
    .replace(/^<svg([^>]*?)\saria-labelledby="[^"]*"/, "<svg$1")
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>|<desc\b[^>]*>[\s\S]*?<\/desc>/g, "");
  return `<div class="ky-up ky-up-${p.kind}" data-part="${esc(p.id)}" data-crop="floor" style="width:${px(w * model.scale * raster)}px;height:${px(h * model.scale * raster)}px;transform:${transform};z-index:${stack}${fade < 1 ? `;opacity:${n(fade)}` : ""}">${picture}</div>`;
}

/** The floor as an element: the flat drawing, in the pixels of the scene. */
export function floorMarkup(model: TurnModel, transform: string, stack: number, raster = 1): string {
  const vb = model.viewBox;
  const floor = model.sky?.groups === undefined ? shadeField(model.floor, model.sky, model.uprights.area, model.id) : model.floor;
  return `<div class="ky-turn-floor"${raster === 1 ? "" : ` data-raster="${raster}"`} style="width:${px(vb.w * model.scale * raster)}px;height:${px(vb.h * model.scale * raster)}px;transform:${transform};z-index:${stack}">${floor}</div>`;
}

/** The patterns the venue's planes are drawn with, once, in a box of no size: every plane's SVG reads them by id, and the crowd's colours are on this element. */
export function defsMarkup(model: TurnModel): string {
  const defs = model.defs + (model.sky === undefined ? "" : skyReflection(model.sky, model.id));
  return defs === "" ? "" : `<svg class="ky-turn-defs" xmlns="http://www.w3.org/2000/svg" width="0" height="0"${model.crowdStyle === "" ? "" : ` style="${esc(model.crowdStyle)}"`} aria-hidden="true" focusable="false"><defs>${defs}</defs></svg>`;
}

/**
 * The attributes of the element the planes stand in. A floor painted in a look (a dojo's mats) gets the drawing's own class, sport and look, so that the stylesheet's rules for the look set
 * its custom properties here too, and the walls and the wood of the room are the colours of the floor. A theme the options force goes with them.
 */
export function worldAttributes(model: TurnModel): string {
  const theme = (model.options as SurfaceOptions).theme;
  return model.look === undefined ? 'class="ky-turn-world"' : `class="ky-turn-world kyogijo" data-sport="${esc(model.look.sport)}" data-look="${esc(model.look.look)}"${theme === "light" || theme === "dark" ? ` data-theme="${theme}"` : ""}`;
}

/** The floor and the planes of a model, laid out. */
export function worldMarkup(model: TurnModel, layout: Layout, raster: Raster = 1): string {
  const sky = model.sky;
  const reflection = sky === undefined ? "" : reflectionId(model.id);
  const panes = (p: Plane): Plane => {
    if (sky === undefined || (sky.groups !== undefined && !sky.groups.includes(p.group ?? APART))) return p;
    const svg = p.svg.replace(/class="(u-glazing|u-tower-glass|u-suite-win|u-glass)"/g, `class="$1" style="fill:url(#${reflection})"`);
    return svg === p.svg ? p : { ...p, svg };
  };
  return defsMarkup(model) + floorMarkup(model, layout.transforms[0], layout.stack[0], shareOf(raster, 0)) + model.planes.map((p, i) => (p.crop === true ? cropMarkup(model, p, layout.transforms[i + 1], layout.stack[i + 1], layout.fade[i + 1], shareOf(raster, i + 1)) : planeMarkup(panes(p), model.scale, layout.transforms[i + 1], layout.stack[i + 1], layout.fade[i + 1], shareOf(raster, i + 1)))).join("");
}

/** The buttons under the view. */
export function controlsMarkup(model: TurnModel, view: TurnView, playing = false, direction: TurnDirection = "counterclockwise"): string {
  const words = turnWords(model);
  const here = atSeat(model.seat, view) ? undefined : presetOf(view, model.presets ?? (model.options as SurfaceOptions).sport);
  const presets = TURN_PRESET_NAMES.map((name, i) => `<button type="button" data-preset="${name}" aria-pressed="${here === name}" aria-keyshortcuts="${i + 1}">${esc(words[name])}</button>`).join("");
  const tools: [string, string, string][] = [
    ["turn-left", "↺", words.turnLeft],
    ["turn-right", "↻", words.turnRight],
    ["raise", "↑", words.raise],
    ["lower", "↓", words.lower],
    ["zoom-in", "+", words.zoomIn],
    ["zoom-out", "−", words.zoomOut],
  ];
  const buttons = tools.map(([act, glyph, label]) => `<button type="button" data-act="${act}" aria-label="${esc(label)}" title="${esc(label)}">${glyph}</button>`).join("");
  // The auto-turn: a toggle named for what it is, pressed while the view turns; its glyph and tooltip say what pressing it does.
  const play = `<button type="button" data-act="play" data-wide aria-pressed="${playing}" aria-keyshortcuts="Space" title="${esc(playing ? words.playOff : words.playOn)}"><span data-glyph aria-hidden="true">${playing ? "❚❚" : "▶"}</span>${esc(words.play)}</button>`;
  // The other way round: a toggle, pressed while the auto-turn goes clockwise (the default is how it has always turned, the near side swinging to the right).
  const reverse = `<button type="button" data-act="reverse" aria-pressed="${direction === "clockwise"}" title="${esc(words.reverseLabel)}">${esc(words.reverse)}</button>`;
  return `<div class="ky-turn-controls"><div class="ky-turn-group" role="group" aria-label="${esc(words.group)}">${presets}</div><div class="ky-turn-group">${buttons}<button type="button" data-act="reset" aria-keyshortcuts="0 Home">${esc(words.reset)}</button>${play}${reverse}</div></div>`;
}

/** The size, in pixels, the first view is worked out for. */
export const sizeOf = (settings: TurnSettings): { width: number; height: number } => settings.size ?? { width: 960, height: 600 };

/** The 3D view of a model as markup, laid out for `settings.size`; a page's script then makes it turn. */
export function turnMarkupOf(model: TurnModel, settings: TurnSettings = {}, raster: Raster = 1): string {
  const words = turnWords(model);
  const { width, height } = sizeOf(settings);
  const view = model.view;
  const layout = layoutOf(model, view, width, height, settings.lens, false, raster);
  const keys = `${words.keys}${model.standing === "" ? "" : ` ${model.standing}`}`;
  const sheet = (model.options as SurfaceOptions).style === "none" ? "" : `<style>${KYOGIJO_TURN_STYLE}</style>`;
  const theme = (model.options as SurfaceOptions).theme;
  const sport = (model.options as SurfaceOptions).sport;
  return (
    `<div class="ky-turn" id="${esc(model.id)}" data-sport="${esc(String(sport))}" data-mode="3d" data-touch="${settings.touch === "turn" ? "turn" : "scroll"}" data-preset="${atSeat(model.seat, view) ? "seat" : presetOf(view, model.presets ?? sport) ?? "custom"}"${model.lighting === undefined ? "" : ` data-lighting="${model.lighting}"`}${theme === "light" || theme === "dark" ? ` data-theme="${theme}"` : ""} lang="${model.language}">` +
    sheet +
    `<div class="ky-turn-view" tabindex="0" role="group" aria-roledescription="${esc(words.region)}" aria-label="${esc(model.title)}" aria-describedby="${esc(model.id)}-help" aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown + - 0 1 2 3 4 Home Space">${skyMarkup(model.sky, view, width, height)}<div ${worldAttributes(model)}>${worldMarkup(model, layout, raster)}</div>${model.board === undefined ? "" : turnBoardMarkup(model.board)}</div>` +
    `<p class="ky-turn-help" id="${esc(model.id)}-help">${esc(keys)}</p>` +
    (settings.controls === false ? "" : controlsMarkup(model, view, false, turnDirection(settings.direction))) +
    `<div class="ky-turn-live" role="status" aria-live="polite"></div>` +
    `</div>`
  );
}

/**
 * A surface as a 3D view, as markup: the flat drawing for a floor, what stands on it as planes, and the controls under it. Pure, so it can be made on a
 * server; it is a still picture until `mountKyogijoTurn` (or the element) makes it turn in a page.
 * @example
 * ```ts
 * import { turnMarkup } from "@johnmorrisdotca/kyogijo-stadiums/turn";
 * const html = turnMarkup({ sport: "volleyball" }, { preset: "end" });
 * console.log(html.includes("ky-turn"), html.includes('data-part="net"'));
 * // true true
 * ```
 */
export function turnMarkup(options: SurfaceOptions | ScoreOptions, settings: TurnSettings = {}): string {
  return turnMarkupOf(buildTurn(options, settings), settings);
}
