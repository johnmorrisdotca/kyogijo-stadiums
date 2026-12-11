// Writes the demo's sample results feed, examples/results/100m-sample.json: a made-up 100 m meeting (five heats, three semi-finals and a final, with invented athletes for real countries' flags, reaction times
// and times shaped like a championship's: heats about 10.0 to 10.7 s, a final near 9.9 s, reactions 0.12 to 0.21 s, a split at 60 m in the semi-finals and the final) in kyogijo's open results timeline.
// Seeded: the same file every time. Run `node scripts/make-sample-results.mjs`; src/athletics.results.files.test.js holds the file to what this makes.
import { writeFileSync } from "node:fs";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { seeded } from "./game-fiction.mjs";

const FIRST = ["A", "B", "C", "D", "E", "F", "G", "H", "J", "K", "L", "M", "N", "O", "P", "R", "S", "T", "V", "W", "Y", "Z"];
const START = ["Bar", "Cal", "Dor", "Fen", "Gal", "Hav", "Kel", "Lor", "Mar", "Nev", "Ost", "Pel", "Quin", "Ros", "Sav", "Tor", "Ull", "Vel", "Wen", "Yar"];
const END = ["dani", "mere", "vik", "lund", "bera", "sone", "tane", "ruk", "olo", "mont"];
const COUNTRIES = ["CAN", "JPN", "USA", "JAM", "GBR", "FRA", "ITA", "RSA", "BRA", "KEN", "GER", "NED", "CHN", "AUS", "NGR", "CUB", "ESP", "POL", "TTO", "SEN"];
const LANES = [4, 5, 3, 6, 2, 7, 1, 8];

/** The made-up feed. */
export function makeSample() {
  const rand = seeded(1100);
  const pick = (list) => list[Math.floor(rand() * list.length)];
  const names = new Set();
  const field = [];
  while (field.length < 40) {
    const name = `${pick(FIRST)}. ${pick(START)}${pick(END)}`;
    if (names.has(name)) continue;
    names.add(name);
    field.push({ name, country: COUNTRIES[field.length % COUNTRIES.length], ability: 9.82 + rand() * 0.8 });
  }
  const round = (list, name, form, splits) => {
    const ran = list.map((a) => {
      const time = Math.round((a.ability + form + (rand() - 0.5) * 0.24) * 100) / 100;
      return { a, time, reaction: Math.round((0.125 + rand() * 0.085) * 1000) / 1000 };
    });
    const order = [...ran].sort((x, y) => x.time - y.time);
    const lanes = [...ran].sort((x, y) => x.a.ability - y.a.ability);
    const athletes = lanes.map((r, i) => {
      const out = { lane: LANES[i % 8], name: r.a.name, country: r.a.country, reaction: r.reaction, time: r.time, place: order.indexOf(r) + 1 };
      if (splits) out.splits = [{ distance: 60, time: Math.round((r.time * 0.648 + (rand() - 0.5) * 0.04) * 100) / 100 }];
      return out;
    });
    return { name, athletes: athletes.sort((x, y) => x.lane - y.lane), ran: order.map((r) => r.a) };
  };
  const heats = [];
  for (let h = 0; h < 5; h += 1) heats.push(round(field.slice(h * 8, h * 8 + 8), `Heat ${h + 1}`, 0.22, false));
  // The first three of each heat go on, and the nine fastest of the others.
  const advancing = heats.flatMap((h) => h.ran.slice(0, 3));
  const rest = heats.flatMap((h) => h.athletes.filter((x) => !h.ran.slice(0, 3).some((a) => a.name === x.name)).map((x) => ({ a: field.find((f) => f.name === x.name), time: x.time })));
  advancing.push(...rest.sort((x, y) => x.time - y.time).slice(0, 9).map((x) => x.a));
  const seeds = [...advancing].sort((x, y) => x.ability - y.ability);
  const semis = [0, 1, 2].map((s) => round(seeds.filter((_, i) => i % 3 === s), `Semi-final ${s + 1}`, 0.08, true));
  const finalists = [...semis.flatMap((s) => s.ran.slice(0, 2)), ...semis.flatMap((s) => s.ran.slice(2)).sort((x, y) => x.ability - y.ability).slice(0, 2)];
  const final = round(finalists, "Final", 0, true);
  const strip = ({ name, athletes }) => ({ name, athletes });
  return {
    kind: "kyogijo-results",
    version: 1,
    sport: "athletics",
    event: "100m",
    title: "Sample feed (made up): a 100 m meeting, five heats, three semi-finals and a final",
    credit: "Made up for this package: invented athletes, times and places. MIT, with the package.",
    rounds: [...heats, ...semis, final].map(strip),
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const feed = makeSample();
  writeFileSync("examples/results/100m-sample.json", `${JSON.stringify(feed)}\n`);
  console.log(`examples/results/100m-sample.json: ${feed.rounds.length} races, ${feed.rounds.reduce((n, r) => n + r.athletes.length, 0)} runners`);
}
