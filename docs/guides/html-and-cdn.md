# Plain HTML and CDNs

[日本語](ja/html-and-cdn.md) · English

A page needs no build step. One module script from a CDN defines the `<kyogijo-field>` element, and the tag draws the surface.

## jsDelivr

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kyogijo Stadiums from jsDelivr</title>
  </head>
  <body>
    <script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kyogijo-stadiums@1/dist/element-define.js"></script>
    <kyogijo-field sport="nhl" away="USA" home="Canada" away-score="3" home-score="2" status="final" style="display: block; max-width: 480px"></kyogijo-field>
  </body>
</html>
```

## unpkg

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kyogijo Stadiums from unpkg</title>
  </head>
  <body>
    <script type="module" src="https://unpkg.com/@johnmorrisdotca/kyogijo-stadiums@1/dist/element-define.js"></script>
    <kyogijo-field sport="nhl" away="USA" home="Canada" away-score="3" home-score="2" status="final" style="display: block; max-width: 480px"></kyogijo-field>
  </body>
</html>
```

## What the tag draws

`sport` picks the surface: `nhl`, `nba`, `nfl`, `soccer`, `curling`, a pool, a judo mat and the rest of the [forty-three](../surfaces.md). Add the teams with `away` and `home`, the score with `away-score` and `home-score`, and the state of the game with `status`. `language="ja"` writes the words in Japanese, `theme` is `auto`, `light` or `dark`, and `orientation="auto"` draws the surface tall when its box is tall. Leave the scores out and you have the bare surface, to scale.

Change an attribute from your own script and the drawing follows, so a page that updates a score needs no other call. The element draws inside its shadow DOM: your page's styles do not leak in, and the parts it exposes, such as `plate`, `home-score` and `badge`, can still be styled from outside. Size it as you would a picture, with a width or a `max-width` on the element; the height follows the surface.

Both addresses serve the files of the published package, so there is nothing of ours to run or to keep alive besides the CDN. If your site sends a `Content-Security-Policy`, allow scripts from the CDN you choose, or copy the package's `dist` folder onto your own server and point the script tag at `element-define.js` there.

## Notes

- Use `<script type="module">`. The package is ES modules.
- The address names the major version (`@1`), so a new major version never replaces yours by itself.
- The attributes are the options' names in kebab case. The [embedding guide](embed-in-a-page.md) has them.
