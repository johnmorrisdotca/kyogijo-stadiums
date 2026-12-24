import { mountKyogijo } from "@johnmorrisdotca/kyogijo-stadiums/mount";

// <div id="board" style="max-width: 480px"></div>
mountKyogijo(document.getElementById("board")!, {
  sport: "nhl",
  away: { name: "USA", score: 3 },
  home: { name: "Canada", score: 2 },
  status: "final",
});
