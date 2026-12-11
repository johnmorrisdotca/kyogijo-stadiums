import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LOCAL_MOST, loadFeedText, removeAllFeeds, removeFeed, saveFeed, savedFeeds, sizeText } from "../demo/feed-store.js";

describe("the demo's saved feeds", () => {
  const entries = new Map<string, string>();
  let canWriteList: boolean;
  const address = "kyogijo.feeds";
  const first = { name: "opening.json", game: "Opening game", sport: "nhl", text: "first" };
  const second = { name: "final.json", game: "Final game", sport: "nhl", text: "final" };

  beforeEach(() => {
    entries.clear();
    canWriteList = true;
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => entries.get(key) ?? null,
      removeItem: (key: string) => entries.delete(key),
      setItem(key: string, value: string) {
        if (key === address && !canWriteList) throw new Error("Storage unavailable");
        entries.set(key, value);
      },
    });
    vi.stubGlobal("indexedDB", undefined);
  });
  afterEach(() => vi.unstubAllGlobals());

  it("lists newest first and removes both the file and its entry", async () => {
    const opening = await saveFeed(first);
    const final = await saveFeed(second);
    expect(savedFeeds()).toEqual([final, opening]);
    expect(opening).toMatchObject({ name: first.name, game: first.game, sport: "nhl", size: first.text.length, where: "local" });
    expect(await loadFeedText(opening.id)).toBe(first.text);

    await removeFeed(final.id);
    expect(savedFeeds()).toEqual([opening]);
    expect(entries.has(`kyogijo.feed.${final.id}`)).toBe(false);
    expect(await loadFeedText(final.id)).toBeUndefined();

    await removeAllFeeds();
    expect(savedFeeds()).toEqual([]);
    expect([...entries.keys()]).toEqual([address]);
  });

  it("replaces a file of the same name and size", async () => {
    const old = await saveFeed(first);
    const newer = await saveFeed({ ...first, text: "newer" });
    expect(savedFeeds()).toEqual([newer]);
    expect(await loadFeedText(newer.id)).toBe("newer");
    expect(entries.has(`kyogijo.feed.${old.id}`)).toBe(false);
  });

  it("counts only the replacement at the local storage size limit", async () => {
    const old = await saveFeed({ ...first, text: "x".repeat(LOCAL_MOST) });
    const replacement = "y".repeat(LOCAL_MOST);
    const newer = await saveFeed({ ...first, text: replacement });
    expect(newer).toMatchObject({ where: "local", size: LOCAL_MOST });
    expect(await loadFeedText(newer.id)).toBe(replacement);
    expect(await loadFeedText(old.id)).toBeUndefined();
  });

  it("keeps the previous files readable if changing the list fails", async () => {
    const opening = await saveFeed(first);
    const final = await saveFeed(second);
    const original = new Map(entries);
    canWriteList = false;

    expect(await saveFeed({ ...first, text: "newer" })).toBeUndefined();
    await removeFeed(opening.id);
    await removeAllFeeds();

    expect(entries).toEqual(original);
    expect(savedFeeds()).toEqual([final, opening]);
    expect(await loadFeedText(opening.id)).toBe(first.text);
    expect(await loadFeedText(final.id)).toBe(second.text);
  });

  it("leaves a feed unlisted when it exceeds local storage and IndexedDB is unavailable", async () => {
    expect(await saveFeed({ ...first, text: "x".repeat(LOCAL_MOST + 1) })).toBeUndefined();
    expect(savedFeeds()).toEqual([]);
    expect(entries.size).toBe(0);
  });

  it("reads through corrupt saved entries and tolerates missing text", async () => {
    entries.set(address, "{");
    expect(savedFeeds()).toEqual([]);
    entries.set(address, JSON.stringify([null, { id: 7, name: "bad", size: 10 }, { id: "gone", name: "old", size: 10, where: "local" }]));
    expect(savedFeeds().map(({ id }) => id)).toEqual(["gone"]);
    expect(await loadFeedText("gone")).toBeUndefined();
    await removeFeed("missing");
    expect(savedFeeds().map(({ id }) => id)).toEqual(["gone"]);
  });

  it("displays the storage size in readable units", () => {
    expect([0, 849900, 1_000_000, 3_250_000].map(sizeText)).toEqual(["1 KB", "850 KB", "1.0 MB", "3.3 MB"]);
  });
});
