import { aisleParameters, rrectAt, type Crowd, type CrowdStands, type Pt } from "./crowd.ts";
import { el, esc, num } from "./format.ts";
import { KYOGIJO_STRINGS } from "./strings.core.ts";
import type { Language } from "./types.ts";

interface Label {
  number?: number;
  text: string;
  at: Pt;
  height: number;
  outward: Pt;
  width: number;
  size: number;
}

/** One number between each pair of aisles, clockwise from the left end of the top straight. */
export function arenaLabels(stands: CrowdStands, crowd: Crowd, language?: Language, portrait = false): Label[] {
  if (!crowd.sections || !crowd.stands || stands.sport !== "nhl" || stands.real === undefined) return [];
  const labels: Label[] = [];
  for (const ring of stands.rings) {
    const { hole, region, tier, height } = ring;
    if (hole?.kind !== "rrect" || region.kind !== "rrect") continue;
    const first = tier === "lower" ? 101 : tier === "middle" ? 201 : 301;
    const { us } = aisleParameters(hole);
    for (const [i, start] of us.entries()) {
      // The last section ends at the first aisle again. Following the curve keeps the corner labels in the bowl.
      const u = (start + (us[i + 1] ?? 8)) / 2;
      const inner = rrectAt(hole, u);
      const outer = rrectAt(region, u);
      const at: Pt = [(inner.p[0] + outer.p[0]) / 2, (inner.p[1] + outer.p[1]) / 2];
      labels.push({ number: first + i, text: String(first + i), at, height: (height[0] + height[1]) / 2, outward: inner.n, width: 20, size: 8 });
    }
  }
  // The first walk has room for the note. In portrait the right side becomes the bottom of the plan.
  const walk = stands.concourses[0];
  if (walk?.hole?.kind === "rrect" && walk.region.kind === "rrect") {
    const u = portrait ? 2.5 : 0.5;
    const a = rrectAt(walk.hole, u);
    const b = rrectAt(walk.region, u);
    const at: Pt = [(a.p[0] + b.p[0]) / 2, (a.p[1] + b.p[1]) / 2];
    const words = KYOGIJO_STRINGS[language === "ja" || language === "fr" ? language : "en"];
    const height = (stands.rings[0].height[1] + stands.rings[1].height[0]) / 2;
    labels.push({ text: words.sampleSections, at, height, outward: a.n, width: 120, size: 6 });
  }
  return labels;
}

/** The same lettering on the plan and on a card facing the eye in 3D. */
export function sectionText(label: Label, x: number, y: number, portrait = false): string {
  return el(
    "text",
    {
      class: label.number === undefined ? "ky-cr-section-note" : "ky-cr-section",
      x,
      y: y + label.size * 0.35,
      transform: portrait ? `rotate(-90 ${num(x)} ${num(y)})` : undefined,
      "text-anchor": "middle",
      "font-family": "system-ui,sans-serif",
      "font-size": label.size,
      "font-weight": 700,
      "paint-order": "stroke",
      "stroke-linejoin": "round",
      "stroke-width": 2,
      stroke: "#101923",
      fill: "#fff",
    },
    esc(label.text),
  );
}
