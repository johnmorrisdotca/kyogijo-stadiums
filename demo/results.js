import { mountKyogijo } from "./dist/mount-entry.js";
import { formatTime, resultTime, resultsAt, resultsBoard, resultsReplay } from "./dist/replay-entry.js";
import { mountKyogijoTurn } from "./dist/turn-entry.js";
import { readMeeting } from "./meeting.js";
import { mountSoundBar } from "./sound-bar.js";

const byId = (id) => document.getElementById(id);

function showRows(rows) {
  byId("lane-rows").replaceChildren(...rows.map((row) => {
    const tr = document.createElement("tr");
    const splits = row.splits.map((split) => `${split.distance} m · ${resultTime(split.time)}`).join(" / ");
    const time = row.time === undefined ? "" : resultTime(row.time);
    for (const value of [row.place, row.lane, row.athlete, row.nation, row.reaction?.toFixed(3), splits, time]) {
      tr.insertCell().textContent = value ?? "–";
    }
    return tr;
  }));
}

export function mountResults({ say, lang }) {
  const stage = byId("lane-stage");
  const rounds = byId("lane-round");
  const slow = byId("lane-slow").querySelector("input");
  let races = [];
  let current = 0;
  let view = "2d";
  let holder;
  let handle;
  let stop;
  let unfollow;
  let normalSpeed;
  let inStretch = false;
  let request = 0;
  let status = "";
  const sound = mountSoundBar({
    bar: byId("lane-sound"), host: stage, lang, id: "lane-sound", prefix: "r",
    context: () => ({ sport: races[current]?.feed.sport ?? "athletics", view }),
  });

  function showRounds() {
    rounds.hidden = races.length < 2;
    const options = document.createDocumentFragment();
    if (!rounds.hidden) {
      for (const [index, { round, number }] of races.entries()) {
        const label = round === "laneFinal" ? say(round) : `${say(round)} ${number}`;
        options.append(new Option(label, String(index)));
      }
    }
    rounds.replaceChildren(options);
  }

  function draw(at) {
    if (!races.length) return;
    rounds.value = String(current);
    const race = resultsReplay(races[current].feed, lang());
    const options = { ...race.options, orientation: "landscape", style: "none", id: "lane-race" };
    stop?.();
    unfollow?.();
    handle?.destroy();
    holder?.destroy();
    stage.replaceChildren();
    byId("lane-model").textContent = race.model;
    byId("lane-slow").hidden = race.slowFrom === undefined;
    holder = view === "3d" ? mountKyogijoTurn(stage, options, { preset: "broadcast" }) : mountKyogijo(stage, options);
    handle = holder.replay(race.timeline, { ...race.look, start: at?.t ?? 0, speed: at ? normalSpeed ?? at.speed : 1, loop: at?.loop });
    if (!at?.t || normalSpeed !== undefined) inStretch = false;
    normalSpeed = undefined;
    sound.update();
    unfollow = sound.follow(handle, {});
    let finished = false;
    let shown = "";
    function paint({ t, speed }) {
      const state = resultsAt(race, t);
      byId("lane-clock").textContent = `${race.distance} m · ${formatTime(state.clock)}`;
      const key = JSON.stringify(state.rows);
      if (key !== shown) {
        showRows(state.rows);
        shown = key;
      }
      if (finished !== state.finished) {
        finished = state.finished;
        holder.update({ ...options, board: finished ? resultsBoard(race) : undefined });
      }
      // Set the saved speed first, since changing speed tells the listeners straight away.
      const lastStretch = slow.checked && race.slowFrom !== undefined && t >= race.slowFrom && t < race.finish;
      if (speed !== 0.25) normalSpeed = undefined;
      if (lastStretch === inStretch) return;
      inStretch = lastStretch;
      if (lastStretch) {
        normalSpeed = speed;
        handle.setSpeed(0.25);
      } else if (normalSpeed !== undefined) {
        const restore = normalSpeed;
        normalSpeed = undefined;
        handle.setSpeed(restore);
      }
    }
    stop = handle.subscribe(({ state, reason }) => {
      paint(state);
      if (reason === "tick" && state.ended && current + 1 < races.length) {
        const focused = stage.contains(document.activeElement);
        current += 1;
        draw({ t: 0, speed: state.speed, playing: true });
        if (focused) stage.querySelector(".ky-play")?.focus({ preventScroll: true });
      }
    });
    slow.onchange = () => paint(handle.state());
    paint(handle.state());
    if (at?.playing && handle.state().motion === "smooth" && !document.hidden) handle.play();
  }

  function sayStatus(key) {
    status = key;
    byId("lane-status").textContent = key ? say(key) : "";
  }

  async function load(source, sample) {
    const id = ++request;
    sayStatus("laneLoading");
    try {
      const { fetchFeedText, readResults, FEED_MOST } = await import("./dist/feeds-entry.js");
      if (typeof source !== "string" && source.size > FEED_MOST) throw new RangeError();
      const text = typeof source === "string" ? await fetchFeedText(source) : await source.text();
      if (id !== request) return;
      races = readMeeting(text, readResults);
      current = 0;
      showRounds();
      draw();
      for (const button of byId("lane-samples").children) button.setAttribute("aria-pressed", String(button.dataset.race === sample));
      sayStatus("");
    } catch {
      if (id === request) sayStatus("laneFailed");
    }
  }

  rounds.onchange = () => {
    current = Number(rounds.value);
    const at = handle.state();
    draw({ ...at, t: 0 });
  };
  const choose = (sample) => load(`examples/races/${sample}-meeting.json`, sample);
  for (const button of byId("lane-samples").children) button.onclick = () => choose(button.dataset.race);
  for (const button of byId("lane-views").children) {
    button.onclick = () => {
      view = button.dataset.view;
      for (const item of byId("lane-views").children) item.setAttribute("aria-pressed", String(item === button));
      draw(handle?.state());
    };
  }
  const url = byId("lane-url");
  byId("lane-load").onclick = () => load(url.value);
  url.onkeydown = (event) => {
    if (event.key === "Enter") load(url.value);
  };
  const file = byId("lane-file");
  byId("lane-pick").onclick = () => file.click();
  file.onchange = () => {
    if (file.files.length) load(file.files[0]);
    file.value = "";
  };
  // The first race is loaded once, when the player first comes near the screen, unless the reader has chosen one by then.
  new IntersectionObserver((entries, observer) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    if (request === 0) choose("track-100m");
  }, { rootMargin: "400px 0px" }).observe(byId("lane-player"));
  return {
    update() {
      sayStatus(status);
      sound.update();
      showRounds();
      draw(handle?.state());
    },
  };
}
