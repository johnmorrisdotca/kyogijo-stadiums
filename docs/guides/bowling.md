# Draw a ten-pin bowling lane

[日本語](ja/bowling.md) · English

Use `drawBowlingLane` from the main entry to draw one lane from the start of the approach to the back of the pit. It returns an SVG string. The default view looks straight down. The 3D view looks from the approach side and shows the pins standing on their spots.

The [bowling gallery](https://johnmorrisdotca.github.io/kyogijo-stadiums/docs/gallery-bowling.html) has both views of the whole lane and two close-ups of the pin deck. Each picture has its own example.

## From above

![A ten-pin lane from above, with the approach at the left and the pit at the right](../pictures/bowling-plan.svg)

```ts
import { drawBowlingLane } from "@johnmorrisdotca/kyogijo-stadiums";

const plan = drawBowlingLane();
console.log(plan.includes('data-part="foul-line"'));
// true
```

The boards run from left to right. Three rows of dots on the approach help the bowler choose a starting place. Beyond the dark foul line, six dots mark the lane. The seven arrows point towards the pins. The middle arrow sits on the centre board, with three arrows on either side.

The plan uses inches. The origin lies on the centre board at the lane edge of the foul line. The approach starts at x = −180. The centre of the head pin is at x = 720, y = 0. Positive y runs towards the lower gutter. The two gutters lie outside the 41½ inch strip of boards.

The lane is long and narrow. At 480 pixels wide, the whole plan gives each pin a diameter of only about two pixels. To show the pattern of the spots, use `part: "deck"` with the plan. The close-up starts a foot before the head pin and keeps the same coordinates as the full plan.

## From the approach side

![Ten pins with red bands in front of the recessed pit](../pictures/bowling-deck-3d.svg)

```ts
import { drawBowlingLane } from "@johnmorrisdotca/kyogijo-stadiums";

const deck = drawBowlingLane({ part: "deck", view: "3d" });
console.log(deck.includes('data-pin="10"'));
// true
```

The first row holds the head pin. Each row adds one pin, so the fourth row has four. The centres of neighbouring pins are a foot apart. The pit starts just behind the last row. Set `view: "3d"` on its own to see the whole lane from the same side.

The 3D view uses a fixed camera. Each pin rises from the same spot as in the plan. The drawing puts the far pins down first so the near ones can hide part of them. Both views print as ordinary SVG.

## Language and colour

Use `language: "ja"` or `language: "fr"` for the title and description in Japanese or French. The default is English. The boards follow the page’s `data-theme` or, if the page leaves it open, the device’s colour setting. Use `theme: "dark"` or `theme: "light"` to keep one colour scheme. The SVG has its own accessible name. When you use it as an image in HTML, give the image an alt description in the language of your page.

The [sources and drawing choices](../sources.md#ten-pin-bowling) give the measurements behind the picture. The 60 foot distance to the head pin and the 15 foot approach come from the project's USBC research. The width and other details still need checking against the current equipment specifications.
