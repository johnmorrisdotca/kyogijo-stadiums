import { districtFlight } from "./dist/flythrough.path.js";

// The plan and the crowd share a frame. Keep the SVG's size while its viewBox moves.
function flatCamera(svg, view) {
  const box = svg.getAttribute("viewBox");
  const canvas = svg.parentElement.querySelector("canvas");
  return (camera) => {
    if (!camera) {
      svg.setAttribute("viewBox", box);
      svg.style.aspectRatio = "";
      if (canvas) canvas.style.transform = "";
      return;
    }
    const { ax, ay, logZoom } = camera;
    const zoom = Math.exp(logZoom);
    const w = view.w / zoom;
    const h = view.h / zoom;
    svg.style.aspectRatio = `${view.w} / ${view.h}`;
    svg.setAttribute("viewBox", `${view.x + (view.w - w) / 2 + ax} ${view.y + (view.h - h) / 2 + ay} ${w} ${h}`);
    if (canvas) canvas.style.transform = `scale(${zoom}) translate(${-100 * ax / view.w}%, ${-100 * ay / view.h}%)`;
  };
}

export function districtFlights(button, status) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let flight;
  let frame;
  let stop = -1;
  let show;
  let words;
  let names;

  function label() {
    if (!flight) return;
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
    if (!flight) return;
    if (frame !== undefined || (reduced.matches && stop === names.length - 1)) {
      reset();
      return;
    }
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
      flight = undefined;
      show = undefined;
      button.parentElement.hidden = true;
    },
    set(plan, language, text, svg, turn, scene) {
      if (plan.members.length < 2 || (!svg && !scene)) return;
      words = text;
      names = plan.members.map(({ member }) => member.name[language]);
      flight = districtFlight(plan);
      show = svg
        ? flatCamera(svg, plan.view)
        : (camera) => {
            if (camera) {
              if (turn.playing) turn.pause();
              const { scale } = scene.model();
              scene.aim({ focus: [camera.ax * scale, camera.ay * scale], zoom: Math.exp(camera.logZoom) });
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
