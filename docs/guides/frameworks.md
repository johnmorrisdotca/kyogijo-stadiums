# React, Vue, Svelte and Angular

[日本語](ja/frameworks.md) · English

The package imports no framework. A drawing is a string and the element is a standard custom element, so each framework below needs only a few lines, and none of them adds a runtime dependency. Pick the way that fits how your framework treats HTML.

## The shape of every integration

There are two choices, and every framework can use either:

1. **The string.** Compute `drawKyogijo(options)` and insert it as HTML. It is reactive for free, because a changed score is a changed string. Use it when the framework renders on the server.
2. **The element.** Import `element/define` once and write `<kyogijo-field ...>`. It measures its own box for `orientation="auto"`. Use it when the page is built in the browser.

```ts
import { drawKyogijo } from "@johnmorrisdotca/kyogijo-stadiums";

// What every framework below does underneath.
const svg = drawKyogijo({ sport: "nfl", away: { name: "Mexico", score: 27 }, home: { name: "USA", score: 24 }, status: "final" });
console.log(svg.startsWith("<svg"), svg.includes("Mexico 27, USA 24"));
// true true
```

The string contains no script and every value that came from the options has been escaped, a colour passed through `safeColour` and a logo through `safeLogo`, so inserting it as HTML does not open the page to markup in a team name.

## React

`createKyogijo(React)` makes a component from your own React, which measures its box for `orientation="auto"`.

```tsx
import React from "react";
import { createKyogijo, type KyogijoProps } from "@johnmorrisdotca/kyogijo-stadiums/react";

// Make the component once, outside your components. The cast gives TypeScript the type of a React component.
const Kyogijo = createKyogijo(React) as React.FC<KyogijoProps>;

export function Board() {
  return <Kyogijo sport="nhl" orientation="auto" away={{ name: "USA", score: 3 }} home={{ name: "Canada", score: 2 }} status="final" />;
}
```

```tsx
import { createRoot } from "react-dom/client";
import { Board } from "./board";

createRoot(document.getElementById("app")!).render(<Board />);
```

Make the component once, outside your components, so React does not see a new type on every render. `kyogijoProps` gives props to spread on your own element instead, and nothing in that path imports React, so it works in a server component too.

```ts
import { kyogijoProps } from "@johnmorrisdotca/kyogijo-stadiums/react";

const props = kyogijoProps({ sport: "nba" });
console.log(props["data-kyogijo"], props["data-orientation"], typeof props.dangerouslySetInnerHTML.__html);
// nba landscape string
```

## Vue

Import the registration and tell Vue the tag is a custom element so that it does not look for a component.

```vue
<script setup lang="ts">
import "@johnmorrisdotca/kyogijo-stadiums/element/define";
</script>

<template>
  <kyogijo-field sport="nfl" orientation="auto" away="Mexico" home="USA" away-score="27" home-score="24" status="final" />
</template>
```

```ts no-check
import { createApp } from "vue";
import Board from "./Board.vue";

createApp(Board).mount("#app");
```

```js no-check
import vue from "@vitejs/plugin-vue";

export default { plugins: [vue({ template: { compilerOptions: { isCustomElement: (tag) => tag === "kyogijo-field" } } })] };
```

## Svelte

Svelte can use either way: the element, or the string with `{@html drawKyogijo(options)}`.

```svelte
<script lang="ts">
  import "@johnmorrisdotca/kyogijo-stadiums/element/define";

  let { home = 2, away = 3 } = $props();
</script>

<kyogijo-field sport="nhl" orientation="auto" away="USA" home="Canada" away-score={away} home-score={home}></kyogijo-field>
```

```ts no-check
import { mount } from "svelte";
import Board from "./Board.svelte";

mount(Board, { target: document.getElementById("app")! });
```

## Angular

Add `CUSTOM_ELEMENTS_SCHEMA` to the component and import the definition once.

```ts no-check
import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "@johnmorrisdotca/kyogijo-stadiums/element/define";

@Component({
  selector: "app-board",
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<kyogijo-field sport="nhl" orientation="auto" away="USA" home="Canada" [attr.away-score]="away" [attr.home-score]="home"></kyogijo-field>`,
})
export class BoardComponent {
  away = 3;
  home = 2;
}
```

```ts no-check
import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { BoardComponent } from "./board.component";

void bootstrapApplication(BoardComponent, { providers: [provideZonelessChangeDetection()] });
```

Bind with `[attr.name]` rather than `[name]`, because the element reads attributes. For server-side rendering in Angular Universal, use the string and `[innerHTML]` instead, with a `DomSanitizer.bypassSecurityTrustHtml` only for the string this package returned.

## A web server with no framework

```js no-run
import { createServer } from "node:http";
import { drawKyogijo } from "@johnmorrisdotca/kyogijo-stadiums";

createServer((request, response) => {
  const url = new URL(request.url ?? "/", "http://localhost");
  const svg = drawKyogijo({ sport: url.searchParams.get("sport") === "nba" ? "nba" : "nhl", away: { name: "USA", score: 3 }, home: { name: "Canada", score: 2 }, status: "final" });
  response.writeHead(200, { "content-type": "image/svg+xml", "cache-control": "public, max-age=3600" });
  response.end(svg);
}).listen(7125);
```

An `image/svg+xml` response can be used as the `src` of an `<img>`, in an email, or in an Open Graph card, and the same options give the same bytes, so a CDN can cache it by its address. The [embedding guide](embed-in-a-page.md) has the browser side and the frame.
