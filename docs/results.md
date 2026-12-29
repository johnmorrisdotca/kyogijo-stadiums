# Race replays from results

[日本語](results.ja.md) · English

[Try the player](https://johnmorrisdotca.github.io/kyogijo-stadiums/?lang=en#lane-player) with a made-up [100 m sprint](../examples/races/track-100m-meeting.json) or [200 m swim](../examples/races/pool-200m-meeting.json). Choose 2D or 3D, pick a JSON file or give its address. The track player can slow the last 20 m to quarter speed.

## From the heats to the final

Press Play to watch the races in order. Each race shows its finish board for three seconds before the next one starts. Choose a race from the list to skip ahead or go back. The slider moves within that race. Loop repeats the current race. With reduced motion, choose each race and step through it.

The sprint has 48 heats and the swim has three. Both have two semifinals and a final. Each gives over ten minutes of racing at normal speed. In each round the fastest times across all races decide who goes through.

The demo reads a whole meeting from a file or URL. Set `kind` to `kyogijo-meeting`, `version` to 1 and give the shared `sport` and `distance`. Put the lane lists in `heats` and `semifinals` in the order to play them. Give one lane list for `final`. The player checks every list before showing the first heat.

## One race per file

For a single race, try the [sprint final](../examples/races/track-100m.json) or the [swim final](../examples/races/pool-200m.json).

```ts
import { readResults } from "@johnmorrisdotca/kyogijo-stadiums/feeds";
import { resultsAt, resultsReplay, resultTime } from "@johnmorrisdotca/kyogijo-stadiums/replay";

const feed = readResults({
  kind: "kyogijo-results",
  version: 1,
  sport: "athletics",
  distance: 100,
  lanes: [
    { lane: 4, athlete: "Maya Vale", nation: "CAN", reaction: 0.168, time: 10.21 },
    { lane: 5, athlete: "Sara Linn", splits: [{ distance: 50, time: 5.71 }], time: 10.29 },
  ],
});
const race = resultsReplay(feed);
const winner = resultsAt(race, race.finish).rows[0];
console.log(winner.place, resultTime(winner.time ?? 0));
// 1 10.21
```

Use metres for `distance` and seconds from the signal for every time. Use up to three decimal places for both numbers and text. A split gives the total time at that distance. You can also write a time as `"1:52.04"`. Each finisher needs a distinct `lane`, an `athlete` and a finish `time`. The `nation`, `reaction` and `splits` are optional. Give splits in increasing order of distance and time, after the reaction and before the finish.

- For `athletics`, use lanes 1–8 and 100, 200 or 400 m. The 200 and 400 m use the track's staggered starts. The finish must be within 300 seconds.
- For `swimming`, use lanes 1–8 or include lane 0 or 9 for a ten-lane pool. Use 50 to 1500 m in steps of 50 m, with splits at the walls. The finish must be within an hour.

Use `readResultsText(await file.text())` for a file or `await loadResults(url)` for an HTTP or HTTPS address. The server must let the browser read the response. Both functions come from `/feeds`.

## Play the race

Pass `race.options` to `mountKyogijo` or `mountKyogijoTurn`. Then call `view.replay(race.timeline, race.look)` on that view. The replay starts one second before the signal. The usual sound controls play the start, the crowd and the finish. [Replay controls](replay.md)

Subscribe to the replay and pass each `state.t` to `resultsAt(race, state.t)`. Its `clock` counts from the signal to the last finish. Its `rows` reveal each reaction, split, place and time as it happens. Tied athletes share a place. Show `race.model` beside the clock.

When `finished` changes to true, call `view.update({ ...race.options, board: resultsBoard(race) })`. On a rewind, call `view.update(race.options)` to clear the board. For the slow-motion cue, `race.slowFrom` gives the replay time when the first runner reaches 20 m to go.

## Between the known times

The player holds each athlete at the start until their reaction. When a reaction is missing, it estimates 0.15 seconds on the track or 0.7 in the pool, capped at half the time to the first mark. The table shows only recorded reactions and splits.

Swimmers travel at a steady pace between known times. A runner with splits runs at a steady pace for each stretch. With only a finish time, the runner accelerates, reaches top speed and slows a little.

The sprint curve uses the exponential rise in Furusawa, Hill and Parkinson, *The dynamics of “sprint” running* (Proceedings of the Royal Society B, 102, 1927, pp. 29–42). For the replay, let `u` run from 0 at the reaction to 1 at the finish. We use a rise time of 0.13 and add a linear loss of speed. The relative speed is `1 − exp(−u / 0.13) − 0.1u`. The player scales the area under that curve to the race distance.
