import { districtFlight } from "./dist/flythrough.path.js";

// The plan and the crowd share a frame. Keep the SVG's size while its viewBox moves.
function flatCamera(svg) {
  const box = svg.getAttribute("viewBox");
  const [x, y, width, height] = box.split(" ").map(Number);
  const canvas = svg.parentElement.querySelector("canvas");
  return (camera) => {
    if (!camera) {
      svg.setAttribute("viewBox", box);
      svg.style.aspectRatio = "";
      if (canvas) canvas.style.transform = "";
      return;
    }
    const zoom = Math.exp(camera.logZoom);
    const w = width / zoom;
    const h = height / zoom;
    // Only the part cut off by the zoom is available to pan across.
    const dx = (width - w) / 2;
    const dy = (height - h) / 2;
    const ax = Math.max(-dx, Math.min(dx, camera.ax));
    const ay = Math.max(-dy, Math.min(dy, camera.ay));
    svg.style.aspectRatio = `${width} / ${height}`;
    svg.setAttribute("viewBox", `${x + dx + ax} ${y + dy + ay} ${w} ${h}`);
    if (canvas) canvas.style.transform = `scale(${zoom}) translate(${-100 * ax / width}%, ${-100 * ay / height}%)`;
  };
}

export function districtFlights(button, status) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let startFlight;
  let flight;
  let frame;
  let stop = -1;
  let show;
  let words;
  let names;

  function label() {
    if (!startFlight) return;
    const still = stop === names.length - 1 ? words.overview : words.nextVenue;
    const moving = frame === undefined ? words.fly : words.stopFlight;
    button.textContent = reduced.matches ? still : moving;
    status.textContent = names[stop] ?? "";
  }

  function reset() {
    if (frame === undefined && stop === -1) return;
    if (frame !== undefined) cancelAnimationFrame(frame);
    frame = undefined;
    stop = -1;
    show?.();
    label();
  }

  button.addEventListener("click", () => {
    if (!startFlight) return;
    if (frame !== undefined || (reduced.matches && stop === names.length - 1)) {
      reset();
      return;
    }
    if (stop === -1) flight = startFlight();
    if (reduced.matches) {
      stop += 1;
      show(flight.at(flight.stops[stop]));
      label();
      return;
    }
    const start = performance.now();
    function move(now) {
      const elapsed = (now - start) / 1000;
      if (elapsed >= flight.end) {
        reset();
        return;
      }
      show(flight.at(elapsed));
      const reached = flight.stops.findLastIndex((time) => elapsed >= time);
      if (reached !== stop) {
        stop = reached;
        label();
      }
      frame = requestAnimationFrame(move);
    }
    frame = requestAnimationFrame(move);
    label();
  });
  reduced.addEventListener("change", () => {
    reset();
    label();
  });
  window.addEventListener("pagehide", reset);

  return {
    reset,
    clear() {
      reset();
      startFlight = undefined;
      flight = undefined;
      show = undefined;
      button.parentElement.hidden = true;
    },
    set(plan, language, text, svg, turn, scene) {
      if (plan.members.length < 2 || (!svg && !scene)) return;
      words = text;
      names = plan.members.map(({ member }) => member.name[language]);
      let openingZoom = 1;
      startFlight = () => {
        if (turn?.playing) turn.pause();
        openingZoom = turn?.view().zoom ?? 1;
        return districtFlight(plan, openingZoom);
      };
      show = svg
        ? flatCamera(svg)
        : (camera) => {
            if (camera) {
              const { scale } = scene.model();
              scene.aim({ focus: [camera.ax * scale, camera.ay * scale], zoom: Math.exp(camera.logZoom) / openingZoom });
            } else {
              scene.aim(undefined);
            }
            scene.repaint();
          };
      button.parentElement.hidden = false;
      label();
    },
  };
}
