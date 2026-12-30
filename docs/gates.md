# The gates of a venue

Where the crowd goes in. A gate is a point on the building's outline (OpenStreetMap's, ODbL 1.0) with an estimated queue direction, a name in English and Japanese, and how it is known: `documented` where a source cited with it says it, `plausible` where it is ours. `venueGates("bc-place")` gives BC Place's eight, `venueGates("rogers-arena")` Rogers Arena's four. In Seattle, `venueGates("lumen-field")` and `venueGates("t-mobile-park")` give three each. A venue with none gives `[]`.

![BC Place and Rogers Arena in 3D from the main camera among the streets and towers of downtown Vancouver, a door's bar on each building's outline and a dashed stub running out from it the way a queue would, on twelve gates](./pictures/vancouver-3d-desk-light.webp)

```ts
import { venueGates } from "@johnmorrisdotca/kyogijo-stadiums/district";

const gates = venueGates("bc-place");
console.log(gates.length, gates.filter((g) => g.basis === "documented").map((g) => g.name.en).join(", "));
// 8 Gate G
const south = gates.find((g) => g.id === "south")!;
console.log(south.key, south.bearing, south.name.ja);
// bc-place:south 180 ゲートG
console.log(venueGates("rogers-arena").map((g) => g.id).join(" "));
// south south-west south-east north-west
```

## What a gate is

| | |
| --- | --- |
| `key`, `venue`, `id` | `bc-place:south`, `bc-place`, `south`: the same on every run |
| `name` | English and Japanese: the source's where a source names the gate (`Gate G`), else its side (`South-west gate`) |
| `at` | `[longitude, latitude]` on the building's outline: where a ray from the middle of the surface at `bearing` first meets it, to a metre. At a ballpark the ray starts at home plate. |
| `bearing` | the estimated direction of a queue out from the gate along the ray that places it, in degrees clockwise from north |
| `basis`, `read` | `documented` or `plausible`, and what is read from where |

The facts (`GATE_FACTS`) are a bearing, a basis and a reading for each gate; the positions are worked out from the outline, so a venue whose outline changes keeps its gates on it (a test holds each within half a metre of the outline, on its bearing).

## What is known and what is ours

- **BC Place: Gate G** is on the south side: the English Wikipedia article (revision 1372065649) says a tear in the old roof was "close to Gate G on the south side where the roof meets the top of the concrete bowl". Where on the south side is ours. That is Vancouver's one `documented` gate.
- **BC Place's other seven** are ours: one to each side of the building (north, north-east, east, south-east, south-west, west, north-west), along Pacific Boulevard to the south and along Robson and Beatty Streets. The sources say a stadium has gates round the bowl, not where each is, and the package does not read a club's or a venue's own map.
- **Rogers Arena's four** are our placements. Three are on the Pat Quinn Way side, one at the south front and one at each south corner. The fourth is at the north-west corner on the Georgia Viaduct side.
- **Lumen Field** has north entrances near International District/Chinatown station and south entrances near Stadium station, according to [English Wikipedia](https://en.wikipedia.org/w/index.php?oldid=1373998493). We give each group one point, due north or south of the pitch's middle. The same article says the Event Center connects to the west field plaza. The west gate there is ours.
- **T-Mobile Park** has a Right Field Entry that opens onto the main concourse, according to [English Wikipedia](https://en.wikipedia.org/w/index.php?oldid=1379419810). We place it 45 degrees right of the [line to centre field](./stadiums.md#t-mobile-park), at 94.4 degrees from north. The north gate facing South Royal Brougham Way ([OpenStreetMap way 55698445](https://www.openstreetmap.org/way/55698445)) and the south-west gate at the rounded corner behind home plate ([relation 3008332](https://www.openstreetmap.org/relation/3008332)) are ours.

No gate is given a letter or a number the sources do not give it.

## On the plan and in 3D

`gates: true` on a [district](./district.md) marks them: a door's bar across each gate on the building's outline, and a dashed stub running out from it the way a queue would. A `documented` gate is drawn filled; a `plausible` one is drawn hollow. The marks are on the plan's drawing, so they are on the floor of the 3D view too. The demo's [district page](https://johnmorrisdotca.github.io/kyogijo-stadiums/district.html?gates=1) has a Gates choice, kept in the address as `gates=1`.

```ts
import { drawDistrict, planDistrict } from "@johnmorrisdotca/kyogijo-stadiums/district";

const options = { venues: ["bc-place", "rogers-arena"], gates: true } as const;
console.log(planDistrict(options).gates.length, drawDistrict(options).includes('data-gate="bc-place:south"'));
// 12 true
```

## For the crowd's walk in and out

The [walk in the district demo](./outside.md#walking-in-and-out) uses the gates as entrances. The saved Vancouver survey has no entrance nodes. When a survey includes public `entrance=*` nodes within five metres of a building's outline, each replaces the nearest gate within 20 metres or adds a door of its own.

The queue starts at the door and runs out along the gate's bearing. The walk tries nearby angles if a road cuts the line short. A line can hold up to 12 metres of people at roughly 75 centimetres apart. A person's entry time follows from their place in the line.

## Limits

- Four venues have gates. Every other venue has none, and `gates: true` on its district marks nothing.
- A gate is a point, not a door: how wide it is, how many doors a gate has, and which gate a ticket names are not in the data.
- In Seattle, the exact points and bearings are ours. The entrances a source describes are `documented`. The west gate at Lumen Field and the north and south-west gates at T-Mobile Park are `plausible`.
