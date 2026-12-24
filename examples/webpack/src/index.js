import { mountKyogijo } from "@johnmorrisdotca/kyogijo-stadiums/mount";

const box = document.createElement("div");
box.style.maxWidth = "480px";
document.body.append(box);
mountKyogijo(box, { sport: "nba", away: { name: "Australia", score: 108 }, home: { name: "Japan", score: 112 }, status: "final" });
