import { describeDistrict } from "./dist/district-lean-entry.js";
import { showOutsideWalk } from "./dist/outside.dom.js";
import { planWalk, WALK_SECONDS, walkFrame } from "./dist/outside.walk.js";

export function walkControls(params, words, syncUrl, fitStage) {
  const toggle = document.getElementById("walk-toggle");
  const controls = document.getElementById("walk-controls");
  const direction = document.getElementById("walk-direction");
  const play = document.getElementById("walk-play");
  const speed = document.getElementById("walk-speed");
  const slider = document.getElementById("walk-time");
  const clock = document.getElementById("walk-clock");
  const count = document.getElementById("outside-count");
  const levels = document.getElementById("outside-levels");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const canvas = () => document.querySelector("#stage .ky-district-outside, #stage .ky-turn-outside");
  const phase = params.get("walk");
  let active = phase === "enter" || phase === "leave";
  let running = active && params.get("walk-play") === "1" && !reduced.matches;
  let seconds = Math.min(WALK_SECONDS, Math.max(0, Number(params.get("walk-time")) || 0));
  let plan;
  let layout;
  let level;
  let levelsText;
  let walk;
  let frame;
  let request;
  let previous;
  let saved = 0;
  direction.value = phase === "leave" ? "leave" : "enter";
  speed.value = ["1", "60", "120"].includes(params.get("walk-speed")) ? params.get("walk-speed") : "60";
  slider.max = String(WALK_SECONDS);

  function describe() {
    const svg = document.querySelector("#stage .ky-district-view > svg.ky-district");
    if (svg) {
      const language = document.getElementById("language").value;
      const outside = { level: active ? 0 : level };
      svg.querySelector("desc").textContent = describeDistrict({ language, outside }, plan).description;
      if (active) svg.setAttribute("aria-describedby", count.id);
      else svg.removeAttribute("aria-describedby");
    }
    const view = document.querySelector("#stage .ky-turn-view");
    if (view) {
      const help = view.getAttribute("aria-describedby").split(" ").filter((id) => id !== count.id);
      if (active) help.push(count.id);
      view.setAttribute("aria-describedby", help.join(" "));
    }
  }

  function paint() {
    if (!active || plan === undefined) return;
    walk ??= planWalk(plan);
    if (walk === undefined) return;
    frame = walkFrame(walk, seconds, direction.value === "leave");
    showOutsideWalk(canvas(), frame);
    const w = words();
    const whole = Math.floor(seconds);
    slider.value = String(whole);
    clock.textContent = `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")} / 30:00`;
    slider.setAttribute("aria-valuetext", clock.textContent);
    const text = w.walkCount.replace("{people}", frame.count.toLocaleString(document.getElementById("language").value));
    if (count.textContent !== text) count.textContent = text;
  }

  function tick(now) {
    request = undefined;
    if (previous === undefined) previous = now;
    if (now - previous >= 50) {
      seconds = Math.min(WALK_SECONDS, seconds + ((now - previous) * Number(speed.value)) / 1000);
      previous = now;
      if (seconds === WALK_SECONDS) {
        stop();
        refresh();
      } else paint();
      if (!running || now - saved >= 1000) {
        saved = now;
        syncUrl();
      }
    }
    if (running) request = requestAnimationFrame(tick);
  }

  function stop() {
    cancelAnimationFrame(request);
    request = undefined;
    previous = undefined;
    running = false;
  }

  function refresh() {
    const w = words();
    toggle.textContent = active ? w.levels : w.walk;
    controls.hidden = !active;
    levels.hidden = active;
    count.setAttribute("aria-live", running ? "off" : "polite");
    play.textContent = running ? w.pause : w.play;
    play.disabled = reduced.matches;
    direction.options[0].textContent = w.enter;
    direction.options[1].textContent = w.leave;
    direction.setAttribute("aria-label", w.walk);
    speed.setAttribute("aria-label", w.speed);
    slider.setAttribute("aria-label", w.time);
    paint();
    if (running && request === undefined) request = requestAnimationFrame(tick);
  }

  toggle.addEventListener("click", () => {
    stop();
    active = !active;
    if (!active) {
      count.textContent = levelsText;
      showOutsideWalk(canvas());
      frame = undefined;
    }
    describe();
    refresh();
    fitStage();
    syncUrl();
  });
  play.addEventListener("click", () => {
    if (reduced.matches) return;
    if (running) stop();
    else {
      if (seconds === WALK_SECONDS) seconds = 0;
      running = true;
    }
    refresh();
    syncUrl();
  });
  direction.addEventListener("change", () => {
    stop();
    seconds = 0;
    refresh();
    syncUrl();
  });
  slider.addEventListener("input", () => {
    stop();
    seconds = Number(slider.value);
    refresh();
    syncUrl();
  });
  speed.addEventListener("change", () => {
    previous = undefined;
    syncUrl();
  });
  reduced.addEventListener("change", () => {
    if (reduced.matches) stop();
    if (active) {
      refresh();
      syncUrl();
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && running) {
      stop();
      refresh();
      syncUrl();
    }
  });

  return {
    write(next) {
      if (!active) return;
      next.set("walk", direction.value);
      next.set("walk-time", String(seconds));
      next.set("walk-speed", speed.value);
      if (running) next.set("walk-play", "1");
    },
    setPlan(next, nextLevel) {
      if (next === undefined) {
        stop();
        active = false;
      }
      const key = next === undefined ? "" : JSON.stringify([next.turn, next.origin, next.members.map(({ member }) => member.key)]);
      if (layout !== key) {
        walk = undefined;
        frame = undefined;
        layout = key;
      }
      levelsText = count.textContent;
      plan = next;
      level = nextLevel;
      if (plan !== undefined) describe();
      if (seconds === WALK_SECONDS) stop();
      refresh();
    },
    repaint() {
      if (frame !== undefined) showOutsideWalk(canvas(), frame);
    },
  };
}
