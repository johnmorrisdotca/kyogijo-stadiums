/** Check every race before replacing the one on screen. Only the current race needs frames. */
export function readMeeting(text, readResults) {
  const data = JSON.parse(text);
  if (data?.kind !== "kyogijo-meeting") return [{ feed: readResults(data) }];
  const { version, sport, distance, heats, semifinals, final } = data;
  if (version !== 1 || !Array.isArray(heats) || !heats.length || !Array.isArray(semifinals) || !semifinals.length) {
    throw new TypeError("Expected heats, semifinals and a final.");
  }
  const race = (round, lanes, index) => ({
    round,
    number: index + 1,
    feed: readResults({ kind: "kyogijo-results", version: 1, sport, distance, lanes }),
  });
  return [
    ...heats.map((lanes, index) => race("laneHeat", lanes, index)),
    ...semifinals.map((lanes, index) => race("laneSemi", lanes, index)),
    race("laneFinal", final, 0),
  ];
}
