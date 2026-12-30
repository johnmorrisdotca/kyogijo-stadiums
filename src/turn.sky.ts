import { safePicture } from "./colour.ts";
import { esc, hash } from "./format.ts";
import { stadiumById, stadiumKind } from "./stadiums.ts";
import type { TurnView } from "./turn.camera.ts";
import type { LightingPreset, SurfaceOptions } from "./types.ts";
import type { Uprights } from "./uprights.ts";
import { INDOOR, type VenueSettings } from "./venue.ts";

// The shared panoramas' horizon colours, converted from linear light to sRGB.
const HORIZON = { clear: "#c5e2f3", clouds: "#c0def2", overcast: "#bcc2ce", night: "#3b4045" };
// The land around a stadium, from the horizon to the front of the view.
const LAND = { clear: ["#c3ccb4", "#a9ad97"], clouds: ["#bcc7b0", "#a5aa95"], overcast: ["#a9ada6", "#94978f"], night: ["#272b2e", "#15181b"] };

export interface Sky {
  picture: keyof typeof HORIZON;
  url?: string;
  clouds: boolean;
  /** In a district only these buildings catch the sky in their windows. */
  groups?: number[];
}

/** A canopy covers the seats. A cutaway of a closed roof still belongs to a closed venue. */
export function openToSky(options: SurfaceOptions, roofOpen = false): boolean {
  const stadium = stadiumById(options.sport === "mlb" ? options.park : options.stadium ?? options.ground);
  if (stadium === undefined) return !INDOOR.includes(String(options.sport));
  if (stadiumKind(stadium) === "hall") return false;
  const kind = stadium.roof.kind;
  return kind === "open" || kind === "canopy" || (roofOpen && (kind === "cable" || kind === "panels"));
}

export function skyFor(options: SurfaceOptions, venue: VenueSettings | undefined, lighting?: LightingPreset): Sky | undefined {
  const choice = venue?.sky;
  if (choice !== "clear" && choice !== "clouds" && choice !== "overcast") return undefined;
  if (!openToSky(options, venue?.roofOpen)) return undefined;
  const picture = lighting === undefined ? choice : "night";
  const folder = safePicture(venue?.skyFolder);
  // The same URL goes into a CSS string and an SVG attribute.
  const url = folder !== undefined && !/[\\?#]|^data:/i.test(folder) ? `${folder.replace(/\/+$/, "")}/${picture}.jpg` : undefined;
  return { picture, url, clouds: choice === "clouds" };
}

/** One turn spans the whole picture. The horizon is halfway down the panorama, and sinks into the view as the view tilts low. */
export function skyPosition(view: TurnView, width: number, height: number) {
  const span = Math.max(width * 2, height * 4);
  const horizon = Math.round(height * 0.44 * Math.sin((view.pitch * Math.PI) / 180));
  return {
    horizon: `${horizon}px`,
    size: `100% 100%,${span}px ${span / 2}px,100% 100%`,
    position: `0 0,${(-view.yaw * span) / 360}px ${horizon - span / 4}px,0 0`,
  };
}

export function skyMarkup(sky: Sky | undefined, view: TurnView, width: number, height: number): string {
  if (sky === undefined) return "";
  const horizon = HORIZON[sky.picture];
  const top = sky.picture === "night" ? "#060b1a" : sky.picture === "overcast" ? "#778393" : "#568bc2";
  const photo = sky.url === undefined ? "none" : `url("${sky.url}")`;
  const glow = sky.picture === "night" && sky.clouds ? "radial-gradient(ellipse at 50% var(--ky-horizon),#ffe7bf55,transparent 45%)" : "none";
  // Fade the ground in the panorama out at the horizon, behind the stands.
  const layers = `${glow},${photo},linear-gradient(${top},${horizon} var(--ky-horizon))`;
  const at = skyPosition(view, width, height);
  const [far, near] = LAND[sky.picture];
  const style = `--ky-haze:${horizon};--ky-land-far:${far};--ky-land:${near};--ky-horizon:${at.horizon};background-image:${layers};background-size:${at.size};background-position:${at.position}`;
  return `<div class="ky-turn-sky" aria-hidden="true" data-sky="${sky.picture}" style="${esc(style)}"></div>`;
}

export const reflectionId = (id: string): string => `ky-sky-${hash(id)}`;

/** A strip of the same sky in the glazing, tinted by the glass. */
export function skyReflection(sky: Sky, id: string): string {
  const photo = sky.url === undefined ? "" : `<image href="${esc(sky.url)}" width="200" height="100" y="-15"/>`;
  return `<pattern id="${reflectionId(id)}" width="1" height="1" viewBox="0 0 100 30" preserveAspectRatio="none"><rect width="100" height="30" fill="${HORIZON[sky.picture]}"/>${photo}<rect width="100" height="30" fill="#0b1a24" opacity=".45"/></pattern>`;
}

/** Clip the moving shade to the field in its own coordinates, before the floor is turned. */
export function shadeField(svg: string, sky: Sky | undefined, area: Uprights["area"], id: string): string {
  if (!sky?.clouds || sky.picture === "night" || area === undefined) return svg;
  const { x0, y0, x1, y1 } = area;
  const shade = `${reflectionId(id)}-shade`;
  const stops = [[0, 0], [12, 0.16], [23, 0.04], [34, 0], [47, 0.12], [60, 0.14], [78, 0], [90, 0.09], [100, 0]].map(([at, opacity]) => `<stop offset="${at}%" stop-color="#263c56" stop-opacity="${opacity}"/>`).join("");
  const field = `<svg x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" overflow="hidden" pointer-events="none" aria-hidden="true"><defs><linearGradient id="${shade}">${stops}</linearGradient></defs><rect class="ky-cloud-shade" width="200%" height="100%" fill="url(#${shade})"/></svg>`;
  return svg.replace(/<\/svg>\s*$/, `${field}</svg>`);
}
