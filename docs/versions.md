# Versions

[日本語](versions.ja.md) · English

From 1.0.0 the package follows [semantic versioning](https://semver.org/):

| Version | What changes in it |
| --- | --- |
| Patch (1.0.**1**) | Fixes that do not change any drawing. |
| Minor (1.**1**.0) | New venues, surfaces and options, and venues redrawn. A redrawn venue is always named in the [changelog](../CHANGELOG.md) and its `revision` goes up in `revisions.json`. |
| Major (**2**.0.0) | Removing a venue id or an export, or a breaking change to the API. |

A venue id is a promise: it is never removed, and never renamed so that it stops working. If a venue is renamed, the old id finds the same venue in every lookup and in the `park`, `ground`, `arena` and `stadium` options, and `RENAMED_IDS` (in `/catalogue`) lists it.

A venue has no stored drawing: it is drawn from its data. So each supported venue has a reference drawing, and a `revision` (1, 2, 3 and on) that goes up when that drawing changes, with `revisedIn`, the version where the current one first shipped. Both are on the venue's entry in `/catalogue` and `catalogue.json`, and `@johnmorrisdotca/kyogijo-stadiums/revisions.json` holds the whole history:

```ts
import { catalogueById } from "@johnmorrisdotca/kyogijo-stadiums/catalogue";

const fenway = catalogueById("fenway-park");
console.log(fenway?.revision, typeof fenway?.revisedIn);
// 1 string
```

A change to a surface's rules changes every venue drawn on it, so each of them takes a new revision. If your pages need a drawing to look exactly as it does today, pin an exact version (`"@johnmorrisdotca/kyogijo-stadiums": "1.0.0"`, or `kyogijo-stadiums@1.0.0` in a CDN address) rather than a range or `@1`. Old versions stay on npm and on the CDN. The package does not keep old drawings inside itself.

## Browser and runtime support

Any browser with ES modules, `:where()` and SVG 2's `href` on images: Chrome and Edge 88, Safari 14, Firefox 78, all from 2021 on. The custom element needs shadow DOM and `part`. The drawing function runs on Node 22 or later and in any runtime: it touches no DOM. The demo is played in Chromium and WebKit, at a phone's width and a desk's, before every release.
