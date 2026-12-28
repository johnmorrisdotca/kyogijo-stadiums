// What every demo test starts from: the built demo in `site/`, served through intercepted browser requests, and the helpers a
// test plays with.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import type { Locator, Page, TestInfo } from "@playwright/test";
import { expect } from "@playwright/test";

import { demoOrigin } from "../playwright.config.mjs";

export { demoOrigin };

const site = join(dirname(fileURLToPath(import.meta.url)), "..", "site");
const TYPES: Record<string, string> = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml" };

/** Serve `site/` to the page at the configured demo origin. */
export async function serve(page: Page) {
  if (!existsSync(join(site, "index.html"))) throw new Error("site/ is not built: run `pnpm site` first (`pnpm test:demo` does)");
  await page.route(`${demoOrigin}/**`, (route) => {
    const { pathname } = new URL(route.request().url());
    const file = join(site, pathname.endsWith("/") ? `${pathname}index.html` : pathname);
    if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({ body: readFileSync(file), contentType: TYPES[file.slice(file.lastIndexOf("."))] ?? "application/octet-stream" });
  });
}

/** Collect anything the page complains of. */
function listen(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  return errors;
}

/** The header's language picker and the Menu's theme switch, on every page. */
export async function pickLanguage(page: Page, lang: string) {
  await page.locator("header kazoku-language-picker button.opener").click();
  await page.locator(`header kazoku-language-picker button[data-v="${lang}"]`).click();
}

export async function pickTheme(page: Page, theme: string) {
  await page.locator("header kazoku-menu.fam-menu button.opener").click();
  await page.locator(`header kazoku-theme-switch button[data-v="${theme}"]`).click();
  await page.keyboard.press("Escape");
}

export const at = (id: string) => `[data-testid="${id}"]`;
/** The least a control measures: a finger (44) on a touch screen, and with a mouse the family's 30 of a button in a row of choices. */
export const least = (page: Page) => page.evaluate(() => (matchMedia("(pointer: coarse)").matches ? 43.5 : 29.5));
export const svg = (page: Page) => page.locator(`${at("stage")} svg.kyogijo`);

/** Open one of the page's tabs, as a reader does. */
export const openTab = (page: Page, id: string) => page.locator(`#tab-${id}`).click();

/** Open the demo with a query (and the part of the page to open its tab at, such as `?lang=en#pools`) and wait until its surface is drawn; returns what the page complains of. */
export async function open(page: Page, query = "") {
  const errors = listen(page);
  await serve(page);
  await page.goto(`${demoOrigin}/${query}`);
  await page.waitForSelector(`${at("stage")}[data-ready="true"] svg.kyogijo`, { state: "attached" });
  return errors;
}

/** Nothing the demo drew sits beyond the page's own width. */
export async function noSidewaysScroll(page: Page) {
  const [scroll, client] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  expect(scroll).toBeLessThanOrEqual(client);
}

/** Tap, as a finger would where the page is touched and as a mouse where it is not. */
export async function tap(page: Page, selector: string | Locator, testInfo: TestInfo) {
  const target = typeof selector === "string" ? page.locator(selector).first() : selector;
  await target.scrollIntoViewIfNeeded();
  if (testInfo.project.use.hasTouch === true) await target.tap();
  else await target.click();
}

/**
 * Choose a surface in the playground's picker as a reader does: its kind, then its sport, then (for a sport of several surfaces, such as the
 * football fields) the surface itself. `testInfo` taps as a finger would on a touch screen.
 */
export async function pickSurface(page: Page, sport: string, testInfo?: TestInfo) {
  const picker = page.locator(at("sport"));
  const chip = picker.locator(`${at("surface-sports")} [data-surfaces~="${sport}"]`);
  const press = (target: Locator) => (testInfo === undefined ? target.click() : tap(page, target, testInfo));
  const kind = picker.locator(`${at("surface-kinds")} [data-kind="${await chip.getAttribute("data-kind")}"]`);
  if ((await kind.getAttribute("aria-checked")) !== "true") await press(kind);
  await press(chip);
  if ((await chip.getAttribute("data-surfaces")).includes(" ")) await press(picker.locator(`${at("surface-variants")} [data-value="${sport}"]`));
}
/** The surface the picker has chosen: the sport's chip, or for a sport of several surfaces the surface's own in the row under it (its `data-value` is the key). */
export const chosenSurface = (page: Page) => page.locator(`${at("sport")} [role="radio"][aria-checked="true"][data-value]`);

/** Open every group of controls (two are shut when the page opens). */
export const openGroups = (page: Page) => page.locator("details.group").evaluateAll((all) => all.forEach((d) => { (d as HTMLDetailsElement).open = true; }));
