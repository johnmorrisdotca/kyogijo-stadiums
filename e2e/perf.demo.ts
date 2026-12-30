// The district page stays quick to turn: the 3D view of a district is a few thousand elements, each moved by the browser at every step of a turn, so its cost grows with their number. This holds the numbers that
// decide it (how many planes the view has, how many of them are drawn at once, how many elements the page holds, what a step of a turn costs the page's own script) to a budget a little above where they are, so that
// a change that doubles them is found by the test and not by a reader's laptop. The counts are exact; the time is a loose ceiling (a quarter of what a step cost on a slow runner would still pass a change of tenfold).
/* global PointerEvent, performance */
import { expect, test } from "@playwright/test";

import { demoOrigin, serve } from "./demo.ts";

const STAGE = '[data-testid="stage"]';

// planes: the `.ky-up` elements; drawn: those not left out because they face away from the eye; nodes: every element of the page outside the family's header and footer.
// Rogers Arena's nodes went from 2800 to 2810 for the page's row of tabs (2026-11-02: a row and its buttons, no more planes), and to 2820 for the presets and the circuits to choose (2026-11-03: a tab and a checkbox each, no more planes).
// Then to 2828 for the family's page header and credit line on every page (8 elements), and the family's header, footer and family list on the district page added 128 more to each count: no planes in either.
// The family's header and footer are left out of the count since 2026-12-28, because they are Kazoku UI's to change: each budget went down by the 108 elements they had.
// Then up by 14 for Rogers Arena and 6 for Seattle (2026-12-29: the district page's new controls, no more planes).
// Then up by 11 for each (2026-12-30: the row of buttons that chooses the sky, no more planes).
const BUDGETS = [
  { name: "Rogers Arena alone", query: "venues=rogers-arena", planes: 600, drawn: 500, nodes: 2873 },
  { name: "Seattle, three venues", query: "venues=t-mobile-park:mlb,lumen-field:nfl,climate-pledge-arena&mode=city", planes: 2300, drawn: 1900, nodes: 8404 },
  { name: "Tokyo Dome City with the Kodokan", query: "venues=tokyo-dome:mlb,korakuen-hall:boxing,kodokan", planes: 2400, drawn: 1950, nodes: 8387 },
  // The Strip Circuit, T-Mobile Arena and the Strip between them, with its four landmarks named (2026-11-03: 1,965 planes, 1,330 drawn, 6,977 elements).
  { name: "Las Vegas: the Strip Circuit and T-Mobile Arena", query: "venues=t-mobile-arena&circuit=las-vegas&labels=1", planes: 2100, drawn: 1450, nodes: 7192 },
];

// What each lower tier holds the same views to (`quality=` in the address): the planes drawn, which are what a step of the turn costs.
const TIER_BUDGETS = [
  { name: "Rogers Arena alone", query: "venues=rogers-arena", medium: 480, low: 320 },
  { name: "Seattle, three venues", query: "venues=t-mobile-park:mlb,lumen-field:nfl,climate-pledge-arena&mode=city", medium: 320, low: 120 },
  { name: "Tokyo Dome City with the Kodokan", query: "venues=tokyo-dome:mlb,korakuen-hall:boxing,kodokan", medium: 950, low: 120 },
  { name: "Las Vegas: the Strip Circuit and T-Mobile Arena", query: "venues=t-mobile-arena&circuit=las-vegas&labels=1", medium: 760, low: 420 },
];

for (const budget of TIER_BUDGETS) {
  test(`${budget.name}: each lower tier holds the view to fewer planes`, async ({ page }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(String(error)));
    await serve(page);
    const planes: Record<string, number> = {};
    for (const tier of ["high", "medium", "low"]) {
      await page.goto(`${demoOrigin}/district.html?${budget.query}&view=3d&viewpoint=broadcast&quality=${tier}`);
      await page.waitForSelector('body[data-ready="true"]');
      await page.waitForSelector(`${STAGE} .ky-turn[data-mode="3d"]`);
      planes[tier] = await page.evaluate((stage) => document.querySelectorAll(`${stage} .ky-up`).length, STAGE);
    }
    expect(planes.medium, `medium ${JSON.stringify(planes)}`).toBeLessThanOrEqual(budget.medium);
    expect(planes.low, `low ${JSON.stringify(planes)}`).toBeLessThanOrEqual(budget.low);
    expect(planes.medium).toBeLessThan(planes.high);
    expect(planes.low).toBeLessThan(planes.medium);
    expect(errors).toEqual([]);
  });
}

for (const budget of BUDGETS) {
  test(`${budget.name}: the 3D view stays inside its budget of planes and a step of the turn is quick`, async ({ page }, info) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(String(error)));
    await serve(page);
    // (Pinned to the High tier: on a slow runner the frame governor of `auto` drops to a lower tier while the view is dragged, which has fewer planes and none left out, so that the count of faces left out after the turn reads 0; the tiers have their own tests above.)
    await page.goto(`${demoOrigin}/district.html?${budget.query}&view=3d&viewpoint=broadcast&quality=high`);
    await page.waitForSelector('body[data-ready="true"]');
    await page.waitForSelector(`${STAGE} .ky-turn[data-mode="3d"]`);
    const counts = await page.evaluate((stage) => {
      const planes = [...document.querySelectorAll(`${stage} .ky-up`)];
      return { planes: planes.length, drawn: planes.filter((el) => (el as HTMLElement).style.display !== "none").length, nodes: document.querySelectorAll("*").length - document.querySelectorAll("main > :is(header, footer), main > :is(header, footer) *").length };
    }, STAGE);
    expect(counts.planes, "planes").toBeLessThanOrEqual(budget.planes);
    expect(counts.drawn, "planes drawn at the opening view").toBeLessThanOrEqual(budget.drawn);
    expect(counts.nodes, "elements in the page").toBeLessThanOrEqual(budget.nodes);
    // The faces that turn away are not drawn: some are left out, and they come back when the view goes round to them.
    const hiddenAt = async () => page.evaluate((stage) => [...document.querySelectorAll(`${stage} .ky-up`)].filter((el) => (el as HTMLElement).style.display === "none").length, STAGE);
    const before = await hiddenAt();
    const cost = await page.evaluate(async (stage) => {
      const view = document.querySelector(`${stage} .ky-turn-view`);
      const box = view.getBoundingClientRect();
      const fire = (type, x, y) => view.dispatchEvent(new PointerEvent(type, { pointerId: 5, pointerType: "mouse", button: 0, buttons: 1, clientX: x, clientY: y, bubbles: true }));
      const frame = () => new Promise((done) => requestAnimationFrame(() => setTimeout(done, 0)));
      fire("pointerdown", box.left + box.width / 2, box.top + 40);
      const times = [];
      for (let i = 0; i < 40; i += 1) {
        const start = performance.now();
        fire("pointermove", box.left + box.width / 2 + (i + 1) * 12, box.top + 40 + (i % 4));
        times.push(performance.now() - start);
        await frame();
      }
      fire("pointerup", box.left + box.width / 2 + 500, box.top + 40);
      times.sort((a, b) => a - b);
      return times[Math.floor(times.length / 2)];
    }, STAGE);
    expect(before).toBeGreaterThan(0);
    expect(await hiddenAt(), "faces left out after half a turn").toBeGreaterThan(0);
    // The page's own work at a step: about 6 ms for the biggest district on a fast machine; the ceiling is for a runner several times slower.
    if (info.project.name === "chromium-desk") expect(cost, "median ms of script per step").toBeLessThan(60);
    expect(errors).toEqual([]);
  });
}

test("every page of the demo that has a script of modules asks for them all from its head, so that the files come together", async ({ page }) => {
  await serve(page);
  for (const name of ["district.html", "stadiums.html", "venues.html", "halls.html"]) {
    await page.goto(`${demoOrigin}/${name}`);
    const links = await page.evaluate(() => [...document.querySelectorAll('head link[rel="modulepreload"]')].map((link) => link.getAttribute("href")));
    expect(links.length, name).toBeGreaterThan(100);
    expect(new Set(links).size, `${name} lists a file twice`).toBe(links.length);
    // The files it names are there to be had.
    const statuses = await page.evaluate((list) => Promise.all(list.slice(0, 6).map((href) => fetch(href).then((response) => response.status))), links);
    expect(statuses, name).toEqual(statuses.map(() => 200));
  }
});
