import process from "node:process";
import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { at, serve } from "./demo.ts";

const home = "/?lang=en&help=off&theme=light&sport=nhl&orientation=landscape";
const stage = `${at("stage")}[data-ready="true"] svg.kyogijo`;
const halls = "/halls.html?lang=en&help=off&theme=light&preset=judo-1x3&view=2d";
const district = "/district.html?lang=en&help=off&theme=light&view=2d";

test.describe("demo screenshots", () => {
  test.skip(({ browserName, hasTouch }) => process.platform !== "linux" || browserName !== "chromium" || hasTouch,
    "The baselines use desktop Chromium and the fonts in the Linux Playwright image.");
  test.use({ colorScheme: "light" });

  for (const { name, path, ready, target } of [
    { name: "playground", path: home, ready: stage, target: "#felt" },
    { name: "hall", path: halls, ready: 'body[data-ready="true"] #stage svg.kyogijo', target: "#stage" },
    { name: "district", path: district, ready: 'body[data-ready="true"] #stage svg.ky-district', target: "#stage" },
  ]) {
    test(name, async ({ page }) => {
      await serve(page);
      await page.goto(path);
      await expect(page.locator(ready)).toBeVisible();
      await page.evaluate(async () => {
        await document.fonts.ready;
      });
      await expect(page.locator(target)).toHaveScreenshot(`${name}.png`, { animations: "disabled" });
    });
  }
});

test.describe("demo accessibility", () => {
  test.skip(({ browserName, hasTouch }) => browserName !== "chromium" || hasTouch,
    "Axe checks the rendered pages in desktop Chromium.");

  const ready = 'body[data-ready="true"]';
  for (const [name, path, selector] of [
    ["playground", home, stage],
    ["halls", halls, `${ready} #stage svg.kyogijo`],
    ["arenas", "/venues.html", `${ready} #stage svg.kyogijo`],
    ["stadiums", "/stadiums.html", `${ready} #stage svg.kyogijo`],
    ["district", district, `${ready} #stage svg.ky-district`],
    ["circuits", "/circuits.html", `${ready} #stage svg.ky-circuit`],
    ["boards", "/boards.html", `${ready} #stage svg.kyogijo`],
    ["judging", "/judging.html", `${ready} #stage svg.kyogijo`],
    ["fly-through", "/flythrough.html", `${ready} ${at("trip")} .kf`],
    ["catalogue", "/catalogue.html", `${ready} ${at("card")}`],
    ["builder", "/builder.html", '[data-testid="embed-panel"] [part="code"]'],
    ["embed", "/embed.html?sport=nhl", '#frame[data-ready="true"] svg.kyogijo'],
    ["documentation", "/docs/", at("docs-article")],
    ["API", "/api.html", "main h1"],
  ]) {
    test(name, async ({ page }, testInfo) => {
      await serve(page);
      await page.goto(path);
      await expect(page.locator(selector).first()).toBeVisible();
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"])
        .analyze();
      if (violations.length > 0) {
        await testInfo.attach("axe violations", { body: JSON.stringify(violations, null, 2), contentType: "application/json" });
      }
      expect(violations.map(({ id, nodes }) => ({ id, count: nodes.length, first: nodes[0].target, reason: nodes[0].failureSummary }))).toEqual([]);
    });
  }
  for (const theme of ["light", "dark"]) {
    test(`race board, ${theme}`, async ({ page }) => {
      await serve(page);
      await page.goto(`/circuits.html?lang=en&help=off&theme=${theme}&race=1`);
      await expect(page.locator(".ky-race-board")).toBeVisible();
      const { violations } = await new AxeBuilder({ page }).include(".ky-race-board-wrap").withTags(["wcag2a", "wcag2aa"]).analyze();
      expect(violations.map(({ id, nodes }) => ({ id, count: nodes.length, first: nodes[0].target, reason: nodes[0].failureSummary }))).toEqual([]);
    });
  }
});
