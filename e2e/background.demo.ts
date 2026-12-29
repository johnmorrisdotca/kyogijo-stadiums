// The demo's Background choices: none by default, the family's twenty-five when asked, in the page's light or dark, and presentation only: the surface the package draws is the same string with or without one.
import { expect, test } from "@playwright/test";

import { demoOrigin, at, open, pickLanguage, svg } from "./demo.ts";

const felt = (page) => page.locator("#felt").evaluate((node) => node.style.backgroundImage);

test("the buttons list None and the family's twenty-five, and no background is drawn, or loaded, until one is chosen", async ({ page }) => {
  const asked = [];
  page.on("request", (request) => asked.push(new URL(request.url()).pathname));
  const errors = await open(page, "?sport=nhl&lang=en&help=off");
  expect(await felt(page)).toBe("");
  expect(asked).not.toContain("/family-backgrounds.js");
  const names = await page.locator(`${at("background")} button`).evaluateAll((all) => all.map((o) => (o as HTMLButtonElement).dataset.value));
  const served = await page.evaluate(async () => ((await import("/family-backgrounds.js" as string) as typeof import("../scripts/family-backgrounds.ts"))).BACKGROUND_PRESETS);
  expect(served).toHaveLength(25);
  expect(names).toEqual(["", ...served]);
  expect(errors).toEqual([]);
});

test("the background search follows the translated name of None", async ({ page }) => {
  await open(page, "?lang=en&help=off");
  const matches = page.locator(`${at("background")} button:visible`);
  await page.locator("#background-search").fill("なし");
  await expect(matches).toHaveCount(0);
  await pickLanguage(page, "ja");
  await expect(matches).toHaveText(["なし"]);
  await pickLanguage(page, "en");
  await expect(matches).toHaveCount(0);
});

test("a chosen background is a picture behind the stage in the page's look, and the drawing's SVG is the same string with it and without it", async ({ page }) => {
  const errors = await open(page, "?sport=nhl&lang=en&help=off&orientation=landscape&theme=light");
  await page.locator("#background-search").fill("ICE");
  await expect(page.locator(`${at("background")} button:visible`)).toHaveCount(1);
  const plain = await svg(page).evaluate((node) => node.outerHTML);
  await page.locator(`${at("background")} button[data-value="ice"]`).click();
  await expect.poll(() => felt(page)).toContain("data:image/svg+xml");
  expect(new URL(page.url()).searchParams.get("background")).toBe("ice");
  const light = await felt(page);
  expect(await svg(page).evaluate((node) => node.outerHTML)).toBe(plain);
  // The look: dark is another picture, and the stage's text takes the ink of the background.
  const ink = await page.locator("#felt").evaluate((node) => node.style.color);
  await page.locator(`${at("theme")} button[data-value="dark"]`).click();
  await expect.poll(() => felt(page)).not.toBe(light);
  expect(await page.locator("#felt").evaluate((node) => node.style.color)).not.toBe(ink);
  expect(await svg(page).evaluate((node) => node.outerHTML)).toBe(plain);
  await page.locator("#background-search").fill("");
  // Another background: still only a picture behind.
  await page.locator(`${at("background")} button[data-value="floodlights"]`).click();
  await expect.poll(() => page.locator("#felt").getAttribute("data-background")).toBe("floodlights");
  expect(await svg(page).evaluate((node) => node.outerHTML)).toBe(plain);
  // None takes it away again, and the address with it.
  await page.locator(`${at("background")} button[data-value=""]`).click();
  await expect.poll(() => felt(page)).toBe("");
  expect(new URL(page.url()).searchParams.has("background")).toBe(false);
  expect(await svg(page).evaluate((node) => node.outerHTML)).toBe(plain);
  expect(errors).toEqual([]);
});

test("the address names the background, and a name the page does not have is none", async ({ page }) => {
  const errors = await open(page, "?sport=nba&lang=en&help=off&background=glow&theme=dark");
  await expect(page.locator(`${at("background")} button[aria-pressed="true"]`)).toHaveAttribute("data-value", "glow");
  await expect.poll(() => felt(page)).toContain("data:image/svg+xml");
  await page.goto(`${demoOrigin}/?lang=en&help=off&background=nope`);
  await page.waitForSelector(`${at("stage")}[data-ready="true"] svg.kyogijo`);
  await expect(page.locator(`${at("background")} button[aria-pressed="true"]`)).toHaveAttribute("data-value", "");
  expect(await felt(page)).toBe("");
  expect(errors).toEqual([]);
});
