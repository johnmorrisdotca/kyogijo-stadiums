// The sprint results page: the made-up sample meeting (nine rounds), a button for each round, the board at the gun and at the end, 2D and 3D, slow motion for the last 20 m and the toggle that turns it off, an address that
// cannot be read said in words, and Japanese. Every address outside the demo's own host is refused and counted: nothing is fetched from the real world.
import { expect, test } from "@playwright/test";

import { serve } from "./demo.mjs";

const STAGE = '[data-testid="stage"]';
const BOARD_ROWS = '[data-testid="board"] tbody tr';
const PRESSED_SPEED = '.ky-speeds button[aria-pressed="true"]';

async function open(page, query = "") {
  const errors = [];
  const outside = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  await page.route(/^https?:\/\/(?!kyogijo\.test\/)/, (route) => {
    outside.push(route.request().url());
    return route.abort("failed");
  });
  await serve(page);
  await page.goto(`http://kyogijo.test/sprint.html${query}`);
  await page.waitForSelector('body[data-ready="true"]');
  await page.waitForSelector(`${STAGE} svg.kyogijo, ${STAGE} .ky-turn`);
  return { errors, outside };
}
const press = async (locator, testInfo) => {
  await locator.scrollIntoViewIfNeeded();
  if (testInfo.project.use.hasTouch === true) await locator.tap();
  else await locator.click();
};
const speed = (page) => page.locator(`${STAGE} ${PRESSED_SPEED}`).getAttribute("data-speed");

test("plays the sample meeting: nine rounds, the lanes and reactions before the gun, the places and times at the end", async ({ page }, testInfo) => {
  const { errors, outside } = await open(page);
  const rounds = page.locator('[data-testid="rounds"] button');
  await expect(rounds).toHaveCount(9);
  await expect(rounds.first()).toHaveText("Heat 1");
  await expect(rounds.last()).toHaveText("Final");
  await expect(rounds.first()).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator('[data-testid="source-sample"]')).toHaveText("Sample feed (made up)");
  await expect(page.locator('[data-testid="feed-status"]')).toHaveText("Rounds in this feed: 9.");
  await expect(page.locator('[data-testid="note"]')).toContainText("Modelled between the known times.");
  await expect(page.locator('[data-testid="credit"]')).toContainText("Made up for this package");
  await expect(page.locator('[data-testid="terms"]')).toContainText("You are responsible for following the terms of the source you use.");
  // Before the gun: the eight lanes in order, each with the reaction, and no place or time yet.
  await expect(page.locator('[data-testid="board-phase"]')).toHaveText("On the blocks");
  await expect(page.locator(BOARD_ROWS)).toHaveCount(8);
  await expect(page.locator(`${BOARD_ROWS} td:nth-child(2)`)).toHaveText(["1", "2", "3", "4", "5", "6", "7", "8"]);
  await expect(page.locator(`${BOARD_ROWS} td:nth-child(6)`).first()).toHaveText(/^0\.\d{3}$/);
  await expect(page.locator(`${BOARD_ROWS} td:nth-child(5)`).first()).toHaveText("");

  await press(rounds.last(), testInfo);
  await expect(rounds.last()).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator('[data-testid="board-name"]')).toHaveText("Final");
  await expect.poll(() => new URL(page.url()).searchParams.get("round")).toBe("9");
  // The end of the timeline: the places in order and a time for each runner.
  await page.locator(`${STAGE} .ky-position`).fill(String(Math.floor(Number(await page.locator(`${STAGE} .ky-position`).getAttribute("max")))));
  await expect(page.locator('[data-testid="board-phase"]')).toHaveText("Finished");
  await expect(page.locator(`${BOARD_ROWS} td:nth-child(1)`)).toHaveText(["1", "2", "3", "4", "5", "6", "7", "8"]);
  await expect(page.locator(`${BOARD_ROWS} td:nth-child(5)`).first()).toHaveText(/^\d\.\d\d/);
  const times = (await page.locator(`${BOARD_ROWS} td:nth-child(5)`).allTextContents()).map(parseFloat);
  expect(times).toEqual([...times].sort((a, b) => a - b));
  expect(errors).toEqual([]);
  expect(outside).toEqual([]);
});

test("opens at the round the address names, and the other round buttons seek", async ({ page }, testInfo) => {
  const { errors } = await open(page, "?round=3");
  const rounds = page.locator('[data-testid="rounds"] button');
  await expect(rounds.nth(2)).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator('[data-testid="board-name"]')).toHaveText("Heat 3");
  await press(rounds.nth(6), testInfo);
  await expect(page.locator('[data-testid="board-name"]')).toHaveText("Semi-final 2");
  await expect(rounds.nth(2)).toHaveAttribute("aria-pressed", "false");
  expect(errors).toEqual([]);
});

test("the view is 2D or 3D, and the round and the moment stay", async ({ page }, testInfo) => {
  const { errors } = await open(page, "?round=9");
  await expect(page.locator(`${STAGE} .ky-turn`)).toHaveCount(0);
  await press(page.locator('[data-testid="view-3d"]'), testInfo);
  await expect(page.locator(`${STAGE} .ky-turn[data-mode="3d"]`)).toHaveCount(1);
  await expect(page.locator('[data-testid="view-3d"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator('[data-testid="board-name"]')).toHaveText("Final");
  await expect.poll(() => new URL(page.url()).searchParams.get("view")).toBe("3d");
  await press(page.locator('[data-testid="view-2d"]'), testInfo);
  await expect(page.locator(`${STAGE} .ky-turn`)).toHaveCount(0);
  await expect(page.locator(`${STAGE} svg.kyogijo`)).toHaveCount(1);
  await expect(page.locator('[data-testid="board-name"]')).toHaveText("Final");
  await expect.poll(() => new URL(page.url()).searchParams.get("view")).toBe(null);
  expect(errors).toEqual([]);
});

test("the last 20 m are played slowly, and Slow finish turns that off", async ({ page }, testInfo) => {
  const { errors } = await open(page);
  const rounds = page.locator('[data-testid="rounds"] button');
  const slider = page.locator(`${STAGE} .ky-position`);
  await press(rounds.last(), testInfo);
  expect(await speed(page)).toBe("1");
  const start = Number(await slider.inputValue());
  // Move on a second at a time, as a reader dragging the slider would, until the leader has 20 m to run.
  let slowAt;
  for (let t = start; t < start + 20 && slowAt === undefined; t += 1) {
    await slider.fill(String(t));
    if ((await speed(page)) === "0.25") slowAt = t;
  }
  expect(slowAt).toBeGreaterThan(start + 4);
  expect(slowAt).toBeLessThan(start + 16);
  await page.locator("#slow").uncheck();
  expect(await speed(page)).toBe("1");
  await page.locator("#slow").check();
  expect(await speed(page)).toBe("0.25");
  await expect.poll(() => new URL(page.url()).searchParams.get("slow")).toBe(null);
  await page.locator("#slow").uncheck();
  await expect.poll(() => new URL(page.url()).searchParams.get("slow")).toBe("0");
  // The way back out of the window is the reader's own speed again.
  await page.locator("#slow").check();
  await slider.fill(String(start));
  expect(await speed(page)).toBe("1");
  expect(errors).toEqual([]);
});

test("an address that cannot be read is said in words, and a pasted feed plays", async ({ page }, testInfo) => {
  const { errors, outside } = await open(page);
  await page.locator('[data-testid="feed-url"]').fill("https://results.example.invalid/100m.json");
  await press(page.locator('[data-testid="feed-load"]'), testInfo);
  await expect(page.locator('[data-testid="feed-status"]')).toContainText("The browser could not read this address");
  await expect(page.locator('[data-testid="feed-status"]')).toHaveAttribute("data-kind", "error");
  await expect(page.locator('[data-testid="rounds"] button')).toHaveCount(9);
  expect(outside).toEqual(["https://results.example.invalid/100m.json"]);
  await page.locator("summary").click();
  await page.locator('[data-testid="feed-text"]').fill("not a feed");
  await press(page.locator('[data-testid="feed-paste"]'), testInfo);
  await expect(page.locator('[data-testid="feed-status"]')).toContainText("This is not JSON.");
  const feed = { kind: "kyogijo-results", version: 1, sport: "athletics", event: "100m", title: "<b>Made-up</b>", rounds: [{ name: "Final", athletes: [{ lane: 4, name: "<i>Made-up A</i>", time: 9.9, reaction: 0.15 }, { lane: 5, name: "Made-up B", time: 10.1 }] }] };
  await page.locator('[data-testid="feed-text"]').fill(JSON.stringify(feed));
  await press(page.locator('[data-testid="feed-paste"]'), testInfo);
  await expect(page.locator('[data-testid="feed-status"]')).toHaveText("Rounds in this feed: 1.");
  await expect(page.locator('[data-testid="rounds"] button')).toHaveCount(1);
  await expect(page.locator(BOARD_ROWS)).toHaveCount(2);
  await expect(page.locator(`${BOARD_ROWS} td:nth-child(3)`).first()).toHaveText("<i>Made-up A</i>");
  await expect(page.locator('[data-testid="board"] i')).toHaveCount(0);
  // The refused request is the one the test asked for.
  expect(errors.filter((error) => !error.includes("ERR_FAILED"))).toEqual([]);
});

test("speaks Japanese, and the language switch changes the words and keeps the round", async ({ page }) => {
  const { errors } = await open(page, "?round=2");
  await page.locator("#language").selectOption("ja");
  await expect(page.locator("h1")).toHaveText("短距離走の結果");
  await expect(page).toHaveTitle("競技場 Kyogijo Stadiums：短距離走の結果");
  await expect(page.locator('[data-testid="source-sample"]')).toHaveText("サンプルのフィード（架空）");
  await expect(page.locator('[data-testid="board"] thead th').first()).toHaveText("順位");
  await expect(page.locator('[data-testid="board-phase"]')).toHaveText("スタート前");
  await expect(page.locator('[data-testid="note"]')).toContainText("計算で補っています");
  await expect(page.locator('[data-testid="board-name"]')).toHaveText("Heat 2");
  await expect.poll(() => new URL(page.url()).searchParams.get("lang")).toBe("ja");
  await page.locator("#language").selectOption("en");
  await expect(page.locator("h1")).toHaveText("Sprint results");
  await expect(page.locator('[data-testid="board-name"]')).toHaveText("Heat 2");
  await page.goto("http://kyogijo.test/sprint.html?lang=ja&view=3d");
  await expect(page.locator("h1")).toHaveText("短距離走の結果");
  await expect(page.locator(`${STAGE} .ky-turn[data-mode="3d"]`)).toHaveCount(1);
  expect(errors).toEqual([]);
});

test.describe("playing for real", () => {
  test.use({ reducedMotion: "no-preference" });

  test("a round plays from its start, the clock runs, and the replay slows for the last 20 m by itself", async ({ page }, testInfo) => {
    const { errors } = await open(page, "?round=9");
    await press(page.locator('[data-testid="rounds"] button').last(), testInfo);
    await expect(page.locator('[data-testid="board-phase"]')).toHaveText("Running", { timeout: 10_000 });
    expect(await speed(page)).toBe("1");
    const slider = page.locator(`${STAGE} .ky-position`);
    await slider.fill(String(Number(await slider.inputValue()) + 4));
    await expect.poll(() => speed(page), { timeout: 20_000, intervals: [250] }).toBe("0.25");
    await expect(page.locator('[data-testid="board-phase"]')).toHaveText("Finished", { timeout: 20_000 });
    await expect(page.locator(`${BOARD_ROWS} td:nth-child(1)`).first()).toHaveText("1");
    expect(errors).toEqual([]);
  });
});
