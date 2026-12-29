// The district page's flight between venues (demo/district-flight.js) and the button rows the pages choose with (demo/choice-buttons.js), with the little of a page each
// one touches stood in for.
import { afterEach, describe, expect, it, vi } from "vitest";

import { planDistrict } from "./district.ts";
import { choiceButton, mountChoice, mountPageChoices, searchChoices } from "../demo/choice-buttons.js";
import { districtFlights } from "../demo/district-flight.js";

/** An element with listeners, attributes, a style and a dataset. */
function element<T extends object = object>(extra?: T) {
  const listeners: Record<string, ((event?: unknown) => void)[]> = {};
  const attributes: Record<string, string> = {};
  return {
    textContent: "",
    hidden: false,
    value: "",
    style: {} as Record<string, string>,
    dataset: {} as Record<string, string>,
    addEventListener: (type: string, listener: (event?: unknown) => void) => (listeners[type] ??= []).push(listener),
    setAttribute: (name: string, value: string) => (attributes[name] = value),
    getAttribute: (name: string) => attributes[name],
    emit: (type: string) => listeners[type]?.forEach((listener) => listener()),
    ...(extra as T),
  };
}

afterEach(() => vi.unstubAllGlobals());

describe("the district flight", () => {
  const words = { overview: "Overview", nextVenue: "Next venue", fly: "Fly", stopFlight: "Stop" };
  const plan = planDistrict({ venues: ["rogers-arena", "bc-place"] });

  function page(reduced: boolean) {
    const motion = element({ matches: reduced });
    const frames: ((now: number) => void)[] = [];
    vi.stubGlobal("matchMedia", () => motion);
    vi.stubGlobal("window", element());
    vi.stubGlobal("requestAnimationFrame", (move: (now: number) => void) => frames.push(move));
    vi.stubGlobal("cancelAnimationFrame", () => frames.splice(0));
    vi.stubGlobal("performance", { now: () => 0 });
    const button = element({ parentElement: element({ hidden: true }) });
    const status = element();
    const canvas = element();
    const svg = element({ parentElement: { querySelector: () => canvas } });
    svg.setAttribute("viewBox", "0 0 400 300");
    const flights = districtFlights(button, status);
    return { motion, frames, button, status, canvas, svg, flights };
  }

  it("flies the plan to each venue in turn and comes back to where it began", () => {
    const { frames, button, status, canvas, svg, flights } = page(false);
    flights.set(plan, "en", words, svg);
    expect(button.parentElement.hidden).toBe(false);
    expect(button.textContent).toBe("Fly");
    button.emit("click");
    expect(button.textContent).toBe("Stop");
    const seen = new Set<string>();
    for (let now = 500; frames.length > 0; now += 500) {
      frames.shift()!(now);
      if (status.textContent) seen.add(status.textContent);
    }
    expect([...seen]).toEqual(["Rogers Arena", "BC Place"]);
    expect(button.textContent).toBe("Fly");
    expect(svg.getAttribute("viewBox")).toBe("0 0 400 300");
    expect(canvas.style.transform).toBe("");
  });

  it("steps from venue to venue for a reader who asks for less motion, then shows the whole district again", () => {
    const { frames, button, status, svg, flights } = page(true);
    flights.set(plan, "en", words, svg);
    expect(button.textContent).toBe("Next venue");
    button.emit("click");
    expect(status.textContent).toBe("Rogers Arena");
    expect(svg.getAttribute("viewBox")).not.toBe("0 0 400 300");
    button.emit("click");
    expect(status.textContent).toBe("BC Place");
    expect(button.textContent).toBe("Overview");
    button.emit("click");
    expect(status.textContent).toBe("");
    expect(svg.getAttribute("viewBox")).toBe("0 0 400 300");
    expect(frames).toHaveLength(0);
  });

  it("moves the 3D view, stops when pressed again or when the page is left, and goes away with a single venue", () => {
    const { frames, button, flights } = page(false);
    const aimed: unknown[] = [];
    const turn = { playing: true, pause: vi.fn(), view: () => ({ zoom: 2 }) };
    const scene = { model: () => ({ scale: 2 }), aim: (to: unknown) => aimed.push(to), repaint: vi.fn() };
    flights.set(plan, "en", words, undefined, turn, scene);
    button.emit("click");
    expect(turn.pause).toHaveBeenCalled();
    frames.shift()!(2000);
    expect(aimed.at(-1)).toMatchObject({ zoom: expect.any(Number), focus: [expect.any(Number), expect.any(Number)] });
    button.emit("click");
    expect(aimed.at(-1)).toBeUndefined();
    expect(button.textContent).toBe("Fly");
    button.emit("click");
    (window as unknown as { emit(type: string): void }).emit("pagehide");
    expect(button.textContent).toBe("Fly");
    flights.clear();
    expect(button.parentElement.hidden).toBe(true);
    flights.set(planDistrict({ venues: ["bc-place"] }), "en", words, undefined, turn, scene);
    expect(button.parentElement.hidden).toBe(true);
  });
});

describe("the choice buttons", () => {
  const row = (values: string[]) => {
    const buttons = values.map((value) => element({ dataset: { value }, textContent: value }));
    return { buttons, host: element({ children: buttons, querySelectorAll: () => buttons }) };
  };
  const pressed = (buttons: ReturnType<typeof row>["buttons"]) => buttons.map((button) => button.getAttribute("aria-pressed"));

  it("keep one pressed, and tell the page only of a change a reader makes", () => {
    const { buttons, host } = row(["light", "dark"]);
    const changed = vi.fn();
    const select = mountChoice(host, "light", changed);
    expect(pressed(buttons)).toEqual(["true", "false"]);
    buttons[0]!.emit("click");
    expect(changed).not.toHaveBeenCalled();
    buttons[1]!.emit("click");
    expect(changed).toHaveBeenCalledWith("dark");
    select("light");
    expect(pressed(buttons)).toEqual(["true", "false"]);
    expect(changed).toHaveBeenCalledTimes(1);
  });

  it("are built with their value, narrow to what is typed, and follow the page's language and theme", () => {
    const language = row(["en", "ja"]);
    const theme = row(["auto", "dark"]);
    const picker = element();
    const root = element({ dataset: { theme: "dark" } });
    const listeners: Record<string, () => void> = {};
    vi.stubGlobal("document", {
      documentElement: root,
      createElement: () => element(),
      querySelector: (query: string) => (query === "kazoku-language-picker" ? picker : query.includes("language") ? language.host : theme.host),
      addEventListener: (type: string, listener: () => void) => (listeners[type] = listener),
    });
    expect(choiceButton("cfl", "CFL")).toMatchObject({ type: "button", textContent: "CFL", dataset: { value: "cfl" } });
    const input = element();
    const filter = searchChoices(input, language.host);
    input.value = " JA ";
    filter();
    expect(language.buttons.map((button) => button.hidden)).toEqual([true, false]);

    const onTheme = vi.fn();
    mountPageChoices({ lang: "en" }, "auto", onTheme);
    language.buttons[1]!.emit("click");
    expect(picker.value).toBe("ja");
    theme.buttons[1]!.emit("click");
    expect(onTheme).toHaveBeenCalledWith("dark");
    listeners["kazoku-languagechange"]!();
    listeners["kazoku-themechange"]!();
    expect(pressed(language.buttons)).toEqual(["true", "false"]);
    expect(pressed(theme.buttons)).toEqual(["false", "true"]);
  });
});
