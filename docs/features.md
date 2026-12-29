# Features and parts

[日本語](features.ja.md) · English

- **Forty-three surfaces, to scale**, each from its rulebook or its published distances, and each league's variants (48 of them): football fields, the NHL rink, the NBA court, soccer, baseball, curling, twelve net and racket sports, pools, athletics, skating, field sports, the budō, the MMA cage, rings and mats. [The surfaces](surfaces.md), [sources](sources.md).
- **The score on the surface**: each team's name and logo on its side, the score in the middle, wide or tall, a compact badge for a list, the situation of a game. [Score and layout](score.md), [the situation](situation.md).
- **Every ballpark and ground**: The 30 current MLB parks and 44 that MLB clubs have left, and the 12 home parks of Nippon Professional Baseball with eight other NPB grounds, each with its fence drawn from the distances published for it; 64 soccer grounds at their published sizes; 167 arenas. [Ballparks](ballparks.md), [grounds](grounds.md), [arenas](arenas.md).
- **A catalogue of venues**: every venue drawn today, the ones being built and the ones wanted (every NBA, MLB, NFL, CFL and NHL venue of the season, world soccer, cricket, rugby, the Olympics, Formula One and more), with ids, names in English and Japanese and Wikidata items, as a [JSON file](https://johnmorrisdotca.github.io/kyogijo-stadiums/catalogue.json) and a typed entry, with `findCatalogue` to search it by name or by kind of venue (`CATALOGUE_TAGS`, `catalogueTagCounts`). [The catalogue](catalogue.md).
- **Real venues**: arenas and stadiums in the outline of their buildings, districts of several venues on one plan, the crowd in the stands and outside. [Ballparks](ballparks.md), [venues](venues.md), [districts](district.md).
- **A 3D view** of any surface or venue that turns by mouse, touch or keys, with the roof and the walls to switch and a quality level for every device. [The 3D view](turn.md), [quality](quality.md).
- **Circuits**: a famous race track as OpenStreetMap maps it, the Las Vegas Strip Circuit first, with its turns numbered and its pit building standing in 3D, and a simulated race on it: twenty made-up cars over a full race distance, with a race clock, a timing board and 1×, 10× and 60×; on a district's ground beside T-Mobile Arena among the Strip, with the Sphere, the High Roller and the Fountains of Bellagio, where the race runs too. [Circuits](circuits.md#a-race), [Las Vegas](district.md#las-vegas-a-circuit-on-the-ground-and-the-strips-landmarks), [a race on the Strip](district.md#a-race-on-the-strip).
- **Bring your own race feed**: a race plays from a feed you choose, read by your own browser from an address, pasted or from a file, and followed while it is live: kyogijo's open race timeline or OpenF1-style lap rows, with our made-up sample feed first. [The race feed](race-feed.md), [Where to find a feed](where-to-find-a-feed.md).
- **Tournaments**: several surfaces on one floor, who judges where, boards laid over a surface. [Layouts](multi.md), [judging](judging.md), [boards](boards.md).
- **Data on a surface**: points, heat maps, shot and pass charts, team shapes and a replay, flat or in 3D with the players standing on the ice, in 48 providers' coordinate frames. [Layers](layers.md), [frames](frames.md), [replay](replay.md), [an example game](example-games.md). Bring your own feed: a game from a file (drop several, kept in your browser), a paste or an address your browser fetches, live or after the game ([feeds](feeds.md), [where to find a feed](where-to-find-a-feed.md)).
- **Sound**: the crowd of each kind of venue at a level from quiet to a roar, heard in the room its venue makes, and its game's sounds (the goal horn, the whistle, the buzzer, the bell) from a replay or live events; made in the browser, off until turned on. [Sound](sound.md).
- **Looks and flags**: eight named looks, a flag or crest on each half, trophies and crests from Dougu Sports, flags from Hata, light and dark. [Theming](theming.md), [the pageant](pageant.md).
- **Four ways in**: a function that returns SVG text, a helper that draws into a container, a custom element, a frame for pages with no script; renderers for a canvas, d3, Observable Plot, GeoJSON and PNG. [Entry points](entry-points.md), [renderers](renderers.md).
- **Accessible and small**: each drawing is an `img` with a title and a description, in English or Japanese; no dependencies, no network requests, nothing stored.
- **A docs site** with a gallery of every picture drawn from the code beside it, a search, and [how it compares](compare.md): [the documentation](README.md).

## What's in it

| Part | What it is |
| --- | --- |
| `drawKyogijo`, `drawSurface`, `drawScore`, `drawBadge` | The drawing, as a string of SVG. |
| `SPORTS`, `PARKS`, `COURT_THEMES`, `SOCCER_PITCHES`, `GROUNDS`, `EVENTS` | The forty-three sports, the 94 ballparks, the court looks, the pitches, the 64 grounds, the 18 special games. |
| `./venues`, `./stadiums`, `./district`, `./turn` | Real arenas and stadiums in their buildings' outlines; districts on one plan; a surface as a 3D view that turns. |
| `./circuits` | Race tracks as OpenStreetMap maps them, in 2D and 3D, and a simulated race on them with its clock and timing board ([demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/circuits.html?race=1)). |
| `./multi`, `./judging`, `./layouts` | Several surfaces for one event ([demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/halls.html)); who judges where; small multiples and backgrounds. |
| `./layers`, `./charts`, `./frames`, `./zones`, `./pointer`, `./replay` | Data layers, charts, the providers' frames, zones by the rules, a click as a place, tracking data played on a surface. |
| `./sound` | A surface's crowd and its game's sounds, made in the browser with Web Audio ([demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/venues.html?sound=on)). |
| `./feeds` | A game from a feed (kyogijo's open timeline, an NHL-style play-by-play) read into a replay; `replay.fromUrl` and `replay.follow`. |
| `./athletics`, `./budo`, `./skating` | The athletics stadium, the budō (areas, dohyō, the dojo builder) and the skating rinks. |
| `./scene`, `./canvas`, `./d3`, `./plot`, `./geojson`, `./png` | The drawing as data, on a canvas, in d3, as an Observable Plot mark, as GeoJSON, as a PNG. |
| `./mount`, `./react`, `./element`, `./element/define` | Draw into a container; React props; the `<kyogijo-field>` element and its registration. |

The full list of entry points is in [entry points](entry-points.md); every export is in the [API reference](https://johnmorrisdotca.github.io/kyogijo-stadiums/api.html).

## Four ways in

1. **A string of SVG.** `drawKyogijo(options)` returns SVG text; it needs no DOM and the same options always give the same text.
2. **A container in the browser.** `mountKyogijo(element, options)` draws into an element and, with `orientation: "auto"`, draws again when its shape changes.
3. **A custom element.** `<kyogijo-field>`: import `element/define` once and use the tag with attributes.
4. **A frame.** For a page that cannot run scripts, the demo site serves `embed.html`, which draws what its address says.

## Turn it, and see the net

The flat drawing is the floor, turned by a drag, a swipe, the keys or four viewpoints, with what the rulebook stands on it at its height; each part is one `matrix3d`. The auto-turn waits for Play, and turns either way: `counterclockwise` (the near side swinging to the viewer's right) by default, `clockwise` on the Reverse button. In the element: `<kyogijo-field sport="nhl" turn turn-view="broadcast">`. [The 3D view](turn.md).

## Languages

English, Japanese and French (`language` is `en`, `ja` or `fr`): the title, the description and the statuses of a drawing, the sentence of each change in `eraChanges`, and the demo (in English and Japanese). The words are listed beside their English in [the Japanese of Kyogijo](strings-ja.md) and [the French of Kyogijo](strings-fr.md). Team names, competitions and dates are written as you give them, in any language; the names of places, and for now the sentences of `eraChanges` and the names of formations and positions, are in English in French. Not yet: the Japanese read by a native reader (the demo says so when it is shown).

## Roadmap

Not here yet, each welcome as an [issue](https://github.com/johnmorrisdotca/kyogijo-stadiums/issues):

- **More surfaces**: the FIBA and college courts, the international rink, rugby pitches, soccer's beach and street formats.
- **More real venues**: the NBA's, NFL's and MLB's, and more districts.
- **More parks of the past**: the 19th-century grounds, and the parks whose articles give no distances yet.
- **More charts on data layers**: a formation chart, a pass sonar chart and a Voronoi chart of their own (the layers exist; see [team shape](team-shape.md)).
- **Football in a different standard**: the college and high-school hash marks.

Left out on purpose: statistics, rosters and schedules.

## The guides

Seventeen guides, each written for someone using the package.

| Guide | What it is for |
| --- | --- |
| [Getting started: a results page](guides/getting-started.md) | A strip for every game in a list, one large drawing, and the same drawing tall for a phone. |
| [A score on a surface](guides/score-and-layout.md) | The teams, the state of the game, which side the home team is on, the three sizes. |
| [Looks, colours and dark mode](guides/looks-and-colours.md) | Eight named looks, colours from code, a court of your own, many drawings on one page. |
| [Embedding](guides/embed-in-a-page.md) | A container that follows its box, the custom element, a frame for a page with no script. |
| [Plain HTML and CDNs](guides/html-and-cdn.md) | The element from jsDelivr or unpkg in a page with no build step. |
| [An iframe](guides/embed-in-an-iframe.md) | The hosted frame page, its address parameters and its size. |
| [Vite and webpack](guides/bundlers.md) | The package built into your own files. |
| [TypeScript and Node](guides/typescript-and-node.md) | The types, and a drawing made on a server. |
| [React, Vue, Svelte and Angular](guides/frameworks.md) | The string or the element in each, and a server with no framework. |
| [Ballparks, grounds, arenas and real venues](guides/real-venues.md) | From a park's fence to a district of buildings on one plan, and the catalogue of what exists. |
| [Data on a surface](guides/data-on-a-surface.md) | Layers, coordinate frames, zones by the rules, a click as a place, charts. |
| [The 3D view](guides/the-3d-view.md) | The floor that turns, what stands on it, stands and roof, quality on a phone. |
| [Draw a ten-pin bowling lane](guides/bowling.md) | The whole lane and a close-up of the pins and pit in 2D and 3D. |
| [Accessibility, English and Japanese](guides/accessibility-and-languages.md) | What a drawing says for itself, and what the page around it must say. |
| [Architecture](guides/architecture.md) | The rules a drawing is made by, and the checks that keep them true. |
| [Troubleshooting](guides/troubleshooting.md) | Nothing appears, a colour is wrong, a snapshot fails after an upgrade. |
| [Upgrading](guides/upgrading.md) | What each breaking release asks of you, and how to make the next upgrade cheap. |
