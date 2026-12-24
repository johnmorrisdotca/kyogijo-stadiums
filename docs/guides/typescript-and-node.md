# TypeScript and Node

[日本語](ja/typescript-and-node.md) · English

The package is typed, and drawing needs no page: a server or a script gets the same string as a browser.

## TypeScript

```ts no-check
import { drawKyogijo, SPORTS, type ScoreOptions } from "@johnmorrisdotca/kyogijo-stadiums";

// The options are typed, so an editor lists the sports and every option.
const game: ScoreOptions = { sport: "nhl", away: { name: "Canada", score: 5 }, home: { name: "Japan", score: 7 }, status: "final" };
console.log(SPORTS.includes("nhl"));
console.log(drawKyogijo(game).includes("Canada 5, Japan 7"));

// @ts-expect-error a sport is one of SPORTS
const wrong: ScoreOptions["sport"] = "chess";
console.log(typeof wrong);
```

## Node

```js no-check
// A server writes a drawing as a file or a response. No DOM, no browser globals.
import { drawKyogijo } from "@johnmorrisdotca/kyogijo-stadiums";

const svg = drawKyogijo({ sport: "nba", away: { name: "Australia", score: 108 }, home: { name: "Japan", score: 112 }, status: "final" });
console.log(svg.startsWith("<svg"));
console.log(svg.includes("Australia 108, Japan 112"));
```

## The types

The options of a drawing are two types. `SurfaceOptions` is a bare surface: the sport, the league, the size, the theme, the language and the looks. `ScoreOptions` adds the game: the two teams, the score, the status, the competition and the date. `Sport` is the union of every sport, the same list as `SPORTS` at run time, so a sport you do not have is an error in the editor and not a blank picture in the page. The declarations come with the package, and there is nothing to install for them.

The package is ES modules only. In TypeScript, use a `module` setting that reads a package's `exports` (`nodenext`, or `bundler`), or the subpaths such as `/mount` will not resolve.

## On a server

`drawKyogijo` is a pure function: the same options give the same string, so a response can be cached by its options. Send it as `image/svg+xml`, or put it straight into the HTML you render. It needs Node 22 or later. For a PNG, for a social card or an email, the `/png` entry has `toPNG`, which needs the optional package `@resvg/resvg-js`; the [renderers](../renderers.md#png) page has it.

Text you pass in, a team's name or a label, is escaped before it goes into the drawing. A logo is taken only from an address the package accepts, so a name typed by a reader does not become markup.
