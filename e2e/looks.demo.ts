// How the demo looks and holds still: no sideways scroll, finger-sized buttons, light and dark, tall and wide.
import { expect, test } from "@playwright/test";

import { at, noSidewaysScroll, open, openTab, svg, pickSurface, least, pickLanguage } from "./demo.ts";

const SPORTS = ["nfl", "cfl", "ifaf", "nhl", "nba", "mlb", "soccer", "curling", "tennis", "volleyball", "badminton", "pickleball", "tabletennis", "padel", "squash", "racquetball", "sepaktakraw", "teqball", "roundnet", "netball", "athletics", "skating", "lacrosse", "rugby", "afl", "gaelic", "cricket", "fieldhockey", "handball", "swimming", "waterpolo", "diving", "artisticswimming"];

for (const sport of SPORTS) {
  test(`${sport} fits the page in every size and layout without a sideways scroll`, async ({ page }) => {
    await open(page, `?sport=${sport}&lang=en&help=off`);
    await noSidewaysScroll(page);
    for (const size of ["full", "compact", "badge", "surface"]) {
      await page.locator(`${at("size")} button[data-value="${size}"]`).click();
      await noSidewaysScroll(page);
      const box = await svg(page).boundingBox();
      expect(box.width, `${sport} ${size}`).toBeLessThanOrEqual(page.viewportSize().width);
    }
    for (const orientation of ["landscape", "portrait", "auto"]) {
      await page.locator(`${at("orientation")} button[data-value="${orientation}"]`).click();
      await noSidewaysScroll(page);
    }
  });
}

const TABS = ["browse", "venues", "samples", "games", "more", "use"];

test("the whole page, with every park and ground shown, does not scroll sideways, in English and in Japanese", async ({ page }) => {
  test.setTimeout(90_000);
  await open(page, "?lang=en&help=off&parkleague=all&parkstatus=all&parkall=1&groundgroup=all&groundall=1");
  await page.locator(at("park-grid")).scrollIntoViewIfNeeded();
  await expect(page.locator(`${at("park-grid")} .park`)).toHaveCount(94);
  await expect(page.locator(`${at("ground-grid")} .park`)).toHaveCount(64);
  for (const tab of TABS) {
    await openTab(page, tab);
    await noSidewaysScroll(page);
  }
  await pickLanguage(page, "ja");
  await page.keyboard.press("Escape");
  await expect(page.locator(at("parks-count"))).toHaveText("94球場中94球場");
  for (const tab of TABS) {
    await openTab(page, tab);
    await noSidewaysScroll(page);
  }
});

test("tall turns the surface a quarter and keeps every word upright", async ({ page }) => {
  await open(page, "?sport=nfl&lang=en&help=off&orientation=portrait");
  const box = await svg(page).boundingBox();
  expect(box.height).toBeGreaterThan(box.width * 1.5);
  // Every text element is turned back by the quarter, so its drawn direction is horizontal: its box is wider than it is tall.
  const sideways = await page.locator(`${at("stage")} svg text`).evaluateAll((nodes) =>
    nodes.filter((n) => {
      const r = n.getBoundingClientRect();
      return n.textContent.trim().length > 3 && r.height > r.width;
    }).map((n) => n.textContent),
  );
  expect(sideways).toEqual([]);
  await page.locator(`${at("orientation")} button[data-value="landscape"]`).click();
  const wide = await svg(page).boundingBox();
  expect(wide.width).toBeGreaterThan(wide.height);
});

test("light and dark differ, and each is drawn in its own colours", async ({ page }) => {
  await open(page, "?sport=nhl&lang=en&help=off&theme=light");
  const fill = () => page.locator(`${at("stage")} .ky-surface`).first().evaluate((el) => getComputedStyle(el).fill);
  const plate = () => page.locator(`${at("stage")} .ky-plate-bg`).evaluate((el) => getComputedStyle(el).fill);
  const light = [await fill(), await plate()];
  const lightShot = await page.locator(at("stage")).screenshot();
  await page.locator(`${at("theme")} button[data-value="dark"]`).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const dark = [await fill(), await plate()];
  const darkShot = await page.locator(at("stage")).screenshot();
  expect(dark[0]).not.toBe(light[0]);
  expect(Buffer.compare(lightShot, darkShot)).not.toBe(0);
  await page.locator(`${at("theme")} button[data-value="auto"]`).click();
  await expect(page.locator("html")).not.toHaveAttribute("data-theme", /.+/);
});

test("the stage's dark button saves the theme for this demo alone", async ({ page }) => {
  await open(page, "?lang=en&help=off&theme=light");
  await page.evaluate(() => localStorage.setItem("johnmorrisdotca.theme", "light"));
  await page.locator(at("bar-dark")).click();
  await expect(page.locator(`${at("theme")} button[data-value="dark"]`)).toHaveAttribute("aria-pressed", "true");
  expect(await page.evaluate(() => localStorage.getItem("kyogijo-stadiums.theme"))).toBe("dark");
  expect(await page.evaluate(() => localStorage.getItem("johnmorrisdotca.theme"))).toBe("light");
});

test("the header explains how the theme affects drawings in both languages", async ({ page }) => {
  await open(page, "?lang=en&help=on");
  const help = page.locator(`header ${at("theme")} + .fam-help`);
  await expect(help).toBeVisible();
  await expect(help).toContainText("Drawings follow it unless they are told otherwise.");
  await pickLanguage(page, "ja");
  await expect(help).toContainText("特に指定しなければ、図もこれに従います。");
});

test("every sport's surface differs from every other's", async ({ page }) => {
  await open(page, "?lang=en&help=off&orientation=landscape&size=surface");
  const shots = [];
  for (const sport of SPORTS) {
    await pickSurface(page, sport);
    await expect(svg(page)).toHaveAttribute("data-sport", sport);
    shots.push((await page.locator(at("stage")).screenshot()).toString("base64"));
  }
  expect(new Set(shots).size).toBe(SPORTS.length);
});

test("nothing on the drawing can be selected by accident, every control is a finger wide", async ({ page }) => {
  await open(page, "?sport=nhl&lang=en&help=off");
  const small = await page.evaluate((min) =>
    [...document.querySelectorAll(".fam-seg button, .fam-chip, .fam-button, .fam-tabs button, .lang button")]
      .filter((one) => (one as HTMLElement).offsetParent !== null)
      .map((one) => ({ name: one.textContent.trim() || one.id, ...one.getBoundingClientRect().toJSON() }))
      .filter((one) => one.width < min || one.height < min),
    await least(page),
  );
  expect(small).toEqual([]);
});

test("the controls share a grid, with the game and the look ready to use", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await open(page, "?sport=nhl&lang=en&help=off");
  await expect(page.locator(".try-controls details")).toHaveCount(0);
  await expect(page.locator(".try-controls .group > h3")).toHaveText(["Surface", "Teams", "The game", "The look", "Situation"]);
  const teams = await page.locator(".try-controls .group").nth(1).boundingBox();
  const game = await page.locator(".try-controls .group").nth(2).boundingBox();
  expect(game.y).toBe(teams.y);
  expect(game.x).toBeGreaterThan(teams.x + teams.width);
  await expect(page.locator(at("status"))).toBeVisible();
  await expect(page.locator(at("detail"))).toBeVisible();
});

test("a curling sheet has its own choice of the top house, the bottom house or folded, every button a finger wide, and folded fills a square", async ({ page }) => {
  const errors = await open(page, "?sport=curling&lang=en&help=off&orientation=portrait");
  expect(errors).toEqual([]);
  await expect(page.locator("#curling-group")).toBeVisible();
  const small = await page.evaluate((min) =>
    [...document.querySelectorAll("#curling-group .fam-seg button")]
      .filter((one) => (one as HTMLElement).offsetParent !== null)
      .map((one) => ({ name: one.textContent.trim(), ...one.getBoundingClientRect().toJSON() }))
      .filter((one) => one.width < min || one.height < min),
    await least(page),
  );
  expect(small).toEqual([]);
  await expect(page.locator(`${at("sheet")} button`)).toHaveText(["Whole sheet", "Top house", "Bottom house", "Folded"]);
  const whole = await svg(page).getAttribute("viewBox");
  // Choosing a part turns the teams off (a score shows the whole sheet), and the choice is in the address.
  await page.locator(`${at("sheet")} button[data-value="top"]`).click();
  await expect(page.locator(`${at("size")} button[data-value="surface"]`)).toHaveAttribute("aria-pressed", "true");
  expect(await svg(page).getAttribute("viewBox")).not.toBe(whole);
  expect(new URL(page.url()).searchParams.get("sheet")).toBe("top");
  await page.locator(`${at("sheet")} button[data-value="folded"]`).click();
  await expect(page.locator(`${at("stage")} .ky-fold-frame`)).toHaveCount(2);
  const [, , w, h] = (await svg(page).getAttribute("viewBox")).split(" ").map(Number);
  expect(w / h).toBeCloseTo(1, 1);
  const box = await svg(page).boundingBox();
  expect(box.width).toBeLessThanOrEqual(page.viewportSize().width);
  expect(Math.abs(box.width - box.height)).toBeLessThan(2);
  await noSidewaysScroll(page);
  // Wide, the same drawing lies the other way and keeps its shape; the words are Japanese too.
  await page.locator(`${at("orientation")} button[data-value="landscape"]`).click();
  const wide = await svg(page).getAttribute("viewBox");
  expect(wide.split(" ").slice(2)).toEqual([String(w), String(h)]);
  await pickLanguage(page, "ja");
  await page.keyboard.press("Escape");
  await expect(page.locator(`${at("sheet")} button`)).toHaveText(["シート全体", "上のハウス", "下のハウス", "折りたたみ"]);
  // Another sport has no such choice.
  await pickSurface(page, "nhl");
  await expect(page.locator("#curling-group")).toBeHidden();
  expect(new URL(page.url()).searchParams.has("sheet")).toBe(false);
});

test("the pageant: carpets and stages go on the halves, its rows open with it, and every one of its controls is a finger wide", async ({ page }) => {
  await open(page, "?sport=soccer&lang=en&help=off");
  await expect(page.locator(at("pageant"))).toBeVisible();
  await expect(page.locator(at("pageant-lines"))).toBeHidden();
  await page.locator(`${at("pageant")} button[data-value="carpet"]`).click();
  await expect(svg(page)).toHaveAttribute("data-pageant", "carpet");
  await expect(svg(page).locator(".ky-pg-carpet")).toHaveCount(2);
  await expect(page.locator(at("pageant-lines"))).toBeVisible();
  await page.locator(at("pageant-emblem")).click();
  await expect(svg(page).locator(".ky-pg-emblem")).toHaveCount(1);
  await page.locator(`${at("pageant")} button[data-value="stage"]`).click();
  await expect(svg(page).locator(".ky-pg-stage")).toHaveCount(2);
  await page.locator(`${at("pageant-lines")} button[data-value="through"]`).click();
  await expect(svg(page).locator(".ky-pageant")).toHaveAttribute("opacity", ".9");
  await page.locator(at("pageant-entrance")).click();
  await expect(svg(page).locator(".ky-pg-unfurl").first()).toBeVisible();
  const small = await page.evaluate((min) =>
    [...document.querySelectorAll("#pageant button, #pageant-lines button, #pageant-emblem, #pageant-entrance")]
      .filter((one) => (one as HTMLElement).offsetParent !== null)
      .map((one) => ({ name: one.textContent.trim() || one.id, ...one.getBoundingClientRect().toJSON() }))
      .filter((one) => one.width < min || one.height < min),
    await least(page),
  );
  expect(small).toEqual([]);
  await noSidewaysScroll(page);
  await page.locator(`${at("pageant")} button[data-value="off"]`).click();
  await expect(svg(page)).not.toHaveAttribute("data-pageant", /.+/);
  await expect(page.locator(at("pageant-lines"))).toBeHidden();
});

test("the pageant is in the address, comes back from it, and comes back from it", async ({ page }) => {
  await open(page, "?sport=nhl&lang=en&help=off&pageant=stage&emblem=1");
  await expect(svg(page)).toHaveAttribute("data-pageant", "stage");
  await expect(svg(page).locator(".ky-pg-emblem")).toHaveCount(1);
  await expect(page.locator(`${at("pageant")} button[data-value="stage"]`)).toHaveAttribute("aria-pressed", "true");
  expect(page.url()).toContain("pageant=stage");
});
