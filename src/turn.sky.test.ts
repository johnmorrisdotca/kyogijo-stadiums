import { describe, expect, it } from "vitest";
import { buildDistrictTurn } from "./district.turn.ts";
import { turnSettingsFromAttributes } from "./element-entry.ts";
import { buildTurn, LIGHTING_PRESETS, openToSky, turnMarkup, turnMarkupOf } from "./turn-entry.ts";
import { skyPosition } from "./turn.sky.ts";
import type { SurfaceOptions } from "./types.ts";

const field: SurfaceOptions = { sport: "soccer", crowd: true };
const clouds = { sky: "clouds", skyFolder: "/skies/" } as const;

describe("the sky over a 3D view", () => {
  it("leaves the default view alone and asks for no picture when off", () => {
    const plain = turnMarkup(field, { id: "pitch", venue: {} });
    const off = turnMarkup(field, { id: "pitch", venue: { ...clouds, sky: "off" } });
    expect(off).toBe(plain);
    expect(off).not.toContain('class="ky-turn-sky"');
    expect(off).not.toContain(".jpg");
    expect(buildTurn(field, { venue: false }).sky).toBeUndefined();
  });

  it("shows the chosen picture and shades the field only under daytime clouds", () => {
    for (const sky of ["clear", "clouds", "overcast"] as const) {
      const markup = turnMarkup(field, { venue: { ...clouds, sky } });
      expect(markup).toContain(`data-sky="${sky}"`);
      expect(markup).toContain(`/skies/${sky}.jpg`);
      expect(markup.includes('class="ky-cloud-shade"')).toBe(sky === "clouds");
    }
    const bare = turnMarkup({ sport: "soccer" }, { venue: clouds });
    expect(bare).toContain('class="ky-cloud-shade"');
  });

  it("uses the horizon colours without a folder or with an unsafe address", () => {
    for (const skyFolder of [undefined, 'x");color:red', "javascript:alert(1)", "//elsewhere", "data:image/png;base64,A", "x\\y", "x?y"]) {
      const markup = turnMarkup(field, { venue: { sky: "clouds", skyFolder } });
      expect(markup).toContain("--ky-haze:#c0def2");
      expect(markup).toContain("linear-gradient(#568bc2");
      expect(markup).not.toContain(".jpg");
    }
    const markup = turnMarkup(field, { venue: { sky: "clear", skyFolder: "https://example.org/skies" } });
    expect(markup).toContain("https://example.org/skies/clear.jpg");
  });

  it("follows the lights, including a crowd's lighting and an explicit switch back to day", () => {
    for (const lighting of LIGHTING_PRESETS) {
      const markup = turnMarkup(field, { venue: { ...clouds, lighting } });
      expect(markup).toContain('data-sky="night"');
      expect(markup).toContain("/skies/night.jpg");
      expect(markup).toContain("radial-gradient(ellipse");
      expect(markup).not.toContain("clouds.jpg");
      expect(markup).not.toContain('class="ky-cloud-shade"');
    }
    const lit: SurfaceOptions = { ...field, crowd: { lighting: "night" } };
    expect(buildTurn(lit, { venue: clouds }).sky?.picture).toBe("night");
    expect(buildTurn(lit, { venue: { ...clouds, lighting: false } }).sky?.picture).toBe("clouds");
  });

  it("moves one panorama over a turn and slides the horizon with the tilt", () => {
    const view = { yaw: 0, pitch: 60, zoom: 1 };
    const first = skyPosition(view, 900, 600);
    expect(first.size).toBe("100% 100%,2400px 1200px,100% 100%");
    expect(first.position).toBe("0 0,0px -240px,0 0");
    expect(skyPosition({ ...view, yaw: 90 }, 900, 600).position).toBe("0 0,-600px -240px,0 0");
    expect(skyPosition({ ...view, pitch: 0 }, 900, 600).horizon).toBe("660px");
    expect(skyPosition(view, 1200, 500).size).toBe("100% 100%,2400px 1200px,100% 100%");
  });

  it("uses the opening over the field, even when the drawing cuts away a roof", () => {
    for (const options of [
      { sport: "nhl", arena: "rogers-arena" },
      { sport: "nba", stadium: "barclays-center" },
      { sport: "mlb", park: "tokyo-dome" },
      { sport: "cfl", stadium: "olympic-stadium-montreal" },
      { sport: "dojo" },
    ] as const) {
      expect(openToSky(options, true)).toBe(false);
    }
    for (const options of [{ sport: "soccer", stadium: "bc-place" }, { sport: "mlb", park: "t-mobile-park" }] as const) {
      expect(openToSky(options)).toBe(false);
      expect(openToSky(options, true)).toBe(true);
    }
    expect(openToSky({ sport: "mlb", park: "hanshin-koshien-stadium" })).toBe(true);
    expect(openToSky({ sport: "nfl", stadium: "lumen-field" })).toBe(true);
  });

  it("reflects the picture in the glass of an open stadium", () => {
    const options: SurfaceOptions = { sport: "soccer", stadium: "bc-place", crowd: { real: true } };
    const venue = { ...clouds, roof: true };
    expect(turnMarkup(options, { venue })).not.toContain(".jpg");
    const markup = turnMarkup(options, { venue: { ...venue, roofOpen: true } });
    expect(markup).toContain('<image href="/skies/clouds.jpg"');
    expect(markup).toMatch(/class="u-glazing" style="fill:url\(#ky-sky-/);
  });

  it("shades only the open field of a district and leaves a district of closed venues alone", () => {
    const options = { venues: ["bc-place", "rogers-arena"] };
    const closed = buildDistrictTurn(options, { venue: clouds });
    expect(closed.sky).toBeUndefined();
    const open = buildDistrictTurn(options, { venue: { ...clouds, roofOpen: true } });
    expect(open.sky?.groups).toEqual([0]);
    const markup = turnMarkupOf(open);
    expect(markup.match(/class="ky-cloud-shade"/g)).toHaveLength(1);
    const panes = markup.split('<div class="ky-up ').filter((part) => part.includes('style="fill:url(#ky-sky-'));
    expect(panes.length).toBeGreaterThan(0);
    expect(panes.every((part) => part.includes('data-part="m0-'))).toBe(true);
  });

  it("reads the element's sky, folder and opening over the supplied settings", () => {
    const attrs: Record<string, string> = { "turn-sky": "clouds", "turn-sky-folder": "/skies", "turn-roof-open": "" };
    const read = (name: string) => attrs[name] ?? null;
    expect(turnSettingsFromAttributes(read, { venue: { walls: true } }).venue).toEqual({ ...clouds, skyFolder: "/skies", roof: true, roofOpen: true, walls: true });
    attrs["turn-sky"] = "other";
    expect(turnSettingsFromAttributes(read).venue).not.toHaveProperty("sky");
    delete attrs["turn-sky"];
    delete attrs["turn-roof-open"];
    const base = { venue: { sky: "clear", skyFolder: "/a" } } as const;
    expect(turnSettingsFromAttributes(read, base).venue).toEqual({ sky: "clear", skyFolder: "/skies" });
    expect(base.venue.skyFolder).toBe("/a");
    expect(turnSettingsFromAttributes((name) => (name === "turn-sky-folder" ? "/skies" : null)).venue).toBeUndefined();
    attrs["turn-venue"] = "false";
    expect(turnSettingsFromAttributes(read).venue).toBe(false);
  });
});
