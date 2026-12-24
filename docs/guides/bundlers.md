# Vite and webpack

[日本語](ja/bundlers.md) · English

Install the package.

```sh
npm install @johnmorrisdotca/kyogijo-stadiums
```

A bundler needs no settings for it. Each entry is its own file, so an import of `/parks` brings in the parks and nothing else.

## Vite

The page.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kyogijo Stadiums with Vite</title>
  </head>
  <body>
    <div id="board" style="max-width: 480px"></div>
    <script type="module" src="./main.ts"></script>
  </body>
</html>
```

The script.

```ts no-check
import { mountKyogijo } from "@johnmorrisdotca/kyogijo-stadiums/mount";

// <div id="board" style="max-width: 480px"></div>
mountKyogijo(document.getElementById("board")!, {
  sport: "nhl",
  away: { name: "USA", score: 3 },
  home: { name: "Canada", score: 2 },
  status: "final",
});
```

## webpack

The script makes its own box, so the page needs no HTML for it.

```js no-check
import { mountKyogijo } from "@johnmorrisdotca/kyogijo-stadiums/mount";

const box = document.createElement("div");
box.style.maxWidth = "480px";
document.body.append(box);
mountKyogijo(box, { sport: "nba", away: { name: "Australia", score: 108 }, home: { name: "Japan", score: 112 }, status: "final" });
```

The configuration.

```js no-check
import { fileURLToPath } from "node:url";

export default {
  mode: "production",
  entry: "./src/index.js",
  output: { path: fileURLToPath(new URL("./dist", import.meta.url)), filename: "main.js" },
};
```

## What ends up in your page

The package is ES modules with no dependencies, and Node 22 or later for the build. The main entry draws the surfaces and the scores. The larger data is in entries of its own, so you pay for it only when you import it: `/parks` for the ballparks, `/grounds` for soccer grounds, `/arenas` for arenas. `/mount` draws into an element and follows its size; `/element-define` registers `<kyogijo-field>`, and importing it is enough, with no call to make. The package lists the files that have side effects, so a bundler drops what you do not use and keeps that registration. The [entry points](../entry-points.md) page names every entry.

Flags and emblems are plugs: a drawing shows them after the page hands over the package that draws them. [Hata](https://github.com/johnmorrisdotca/hata) is an optional peer for the flags, so it is installed only by those who ask for flags.

## If the drawing does not appear

An element with no width has nothing to fill: give the box a width or a `max-width`. In a server build, keep `mountKyogijo` in code that runs in the browser, and use `drawKyogijo` where there is no page. The [troubleshooting guide](troubleshooting.md) has the other common causes.
