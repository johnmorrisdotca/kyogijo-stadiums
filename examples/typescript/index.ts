import { drawKyogijo, SPORTS, type ScoreOptions } from "@johnmorrisdotca/kyogijo-stadiums";

// The options are typed, so an editor lists the sports and every option.
const game: ScoreOptions = { sport: "nhl", away: { name: "Canada", score: 5 }, home: { name: "Japan", score: 7 }, status: "final" };
console.log(SPORTS.includes("nhl"));
console.log(drawKyogijo(game).includes("Canada 5, Japan 7"));

// @ts-expect-error a sport is one of SPORTS
const wrong: ScoreOptions["sport"] = "chess";
console.log(typeof wrong);
