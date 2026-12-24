// A server writes a drawing as a file or a response. No DOM, no browser globals.
import { drawKyogijo } from "@johnmorrisdotca/kyogijo-stadiums";

const svg = drawKyogijo({ sport: "nba", away: { name: "Australia", score: 108 }, home: { name: "Japan", score: 112 }, status: "final" });
console.log(svg.startsWith("<svg"));
console.log(svg.includes("Australia 108, Japan 112"));
