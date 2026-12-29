import { WORDS } from "./words.js";

const SIDES = ["top", "bottom", "left", "right"];

/** A level and a side in the wide drawing, as in `seat=2-top`. */
export function seatOf(value, levels) {
  const match = /^([1-3])-(top|bottom|left|right)$/.exec(value);
  return match !== null && Number(match[1]) <= levels ? value : null;
}

export function seatSettings(value) {
  if (value === null) return undefined;
  const [level, side] = value.split("-");
  return { level: Number(level), side };
}

export function writeSeats(select, levels, value, lang) {
  const words = WORDS[lang];
  const options = [new Option(words.seatNone, "")];
  for (let level = 1; level <= levels; level += 1) {
    for (const side of SIDES) {
      const label = words.seatPlace.replace("{level}", String(level)).replace("{side}", words[`seat_${side}`]);
      options.push(new Option(label, `${level}-${side}`));
    }
  }
  select.setAttribute("aria-label", words.seat);
  select.replaceChildren(...options);
  select.value = value ?? "";
}
