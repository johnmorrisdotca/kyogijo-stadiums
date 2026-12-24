# In an iframe

[日本語](ja/embed-in-an-iframe.md) · English

The demo site serves `embed.html`, a page made for an `<iframe>` that draws what its address says. Your page runs no script.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kyogijo Stadiums in an iframe</title>
  </head>
  <body>
    <iframe
      src="https://johnmorrisdotca.github.io/kyogijo-stadiums/embed.html?sport=nhl&amp;away=USA&amp;home=Canada&amp;ascore=3&amp;hscore=2&amp;status=final"
      title="USA 3, Canada 2, Final"
      loading="lazy"
      style="width: 100%; max-width: 480px; aspect-ratio: 2; border: 0"
    ></iframe>
  </body>
</html>
```

The address takes the sport, the teams, the scores, the colours and more: the [embedding guide](embed-in-a-page.md#a-frame-for-a-page-that-runs-no-script) lists every setting. Always give the frame a `title`, because a screen reader reads it as the frame's name. The demo's "Put it in your page" writes the tag for what you have chosen.

## Another game

Only the address changes. This one is a basketball score in Japanese, in the dark theme, standing tall for a narrow column:

```html
<iframe
  src="https://johnmorrisdotca.github.io/kyogijo-stadiums/embed.html?sport=nba&amp;away=Australia&amp;home=Japan&amp;ascore=108&amp;hscore=112&amp;status=final&amp;lang=ja&amp;theme=dark&amp;orientation=portrait"
  title="Australia 108, Japan 112, Final"
  loading="lazy"
  style="width: 100%; max-width: 320px; aspect-ratio: 1 / 1.6; border: 0"
></iframe>
```

## Size and colours

The page inside the frame fills the frame's width, so give the frame a width and a shape. `aspect-ratio: 2` suits a wide rink or court with its score; a ballpark is closer to square. `loading="lazy"` leaves the frame alone until the reader scrolls near it.

Team colours are `acolor` and `hcolor`, six hex digits with no `#`. A logo, `alogo` or `hlogo`, is taken only from an https address. Write `&amp;` between the settings in HTML, and encode a name with spaces or other punctuation as a web address does: `New%20York`.

## What the frame does and does not do

It draws once, from its address. It does not fetch scores, and it does not change while it is open: to show a new score, set a new `src`. It needs JavaScript inside the frame, which the hosted page brings itself, and it needs the demo site to be up. If you would rather host it, build the demo with `pnpm site` and serve the `site` folder; `embed.html` is in it. A frame cannot grow with its content from the outside, so check the shape on a phone as well.
