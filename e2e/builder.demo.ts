// The builder page: the four ways in with a sample of each, the sports, Japanese, the way into the stage's Embed section, and nothing wider than the screen.
import { expect, test } from "@playwright/test";

import { demoOrigin, at, noSidewaysScroll, serve } from "./demo.ts";

async function open(page, query = "") {
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  await serve(page);
  await page.goto(`${demoOrigin}/builder.html${query}`);
  await page.waitForSelector('body[data-ready="true"]');
  return errors;
}

test("shows a sample of each way in, and the chosen sport leads into the stage's Embed section", async ({ page }, testInfo) => {
  const errors = await open(page);
  const panel = page.locator(at("embed-panel"));
  await expect(panel.locator('[part="tab"]')).toHaveCount(4);
  await expect(panel.locator('[part="code"]')).toContainText('import { drawKyogijo } from "@johnmorrisdotca/kyogijo-stadiums"');
  await panel.locator('[part="tab"][data-kind="element"]').click();
  await expect(panel.locator('[part="code"]')).toContainText("<kyogijo-field");
  await panel.locator('[part="tab"][data-kind="iframe"]').click();
  await expect(panel.locator('[part="code"]')).toContainText("embed.html?sport=nhl");
  await expect(panel.locator(".items button")).toHaveCount(8);
  await panel.locator('.items button[data-id="curling"]').click();
  await expect(panel.locator('[part="code"]')).toContainText("embed.html?sport=curling");
  await expect(page.locator(at("go"))).toHaveAttribute("href", /\?sport=curling&lang=en&help=off#embed$/);
  expect(errors).toEqual([]);
  await noSidewaysScroll(page);
});

test("reads in Japanese, and the link into the stage keeps the language", async ({ page }) => {
  await open(page, "?lang=ja&sport=nba");
  await expect(page.locator("h2#title")).toHaveText("図を作って、コードをコピーする");
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  await expect(page.locator(at("go"))).toHaveAttribute("href", /sport=nba&lang=ja&help=off#embed$/);
  await page.locator("header kazoku-language-picker button.opener").click();
  await page.locator('header kazoku-language-picker button[data-v="en"]').click();
  await expect(page.locator("h2#title")).toHaveText("Build a drawing, copy the code");
});
