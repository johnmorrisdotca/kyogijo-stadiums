/* global Event, DataTransfer, File, DragEvent */
// Takes the pictures the README shows, from the built demo in `site/`: `pnpm screenshots:readme` (builds the demo, then runs this).
// The family's standard is in johnmorrisdotca/.github (README-STANDARD.md); the shared part is readme-pictures-lib.mjs.
// The page is served to a browser without a port, never fetched from the live site, and the same each run: the sport, the park and
// the layout are named by the address, the teams are made up, and motion is reduced. It waits on the drawing's own svg and the
// page's ready mark, never on a clock.
// Every picture stands on one of the family's shared backgrounds (scripts/family-backgrounds.ts, chosen in the demo's own Background menu, so the picture is the page as a reader can make it): the
// surface is the drawing as the package makes it, and the background is the felt around it, in the dark or the light variant of the picture's scheme. Which background, and why, is at each shot.
// Output: docs/images/<subject>-<desk|phone>-<light|dark>.webp.
import { mkdirSync, readdirSync, renameSync } from "node:fs";
import { dirname, join } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import type { Page } from "@playwright/test";
import { takePictures } from "./readme-pictures-lib.mjs";

const READY = '[data-testid="stage"][data-ready="true"] svg.kyogijo';
const stage = "#felt";
const READY_HALLS = 'body[data-ready="true"] #stage svg';
const READY_TURN = '[data-testid="stage"][data-ready="true"] .ky-turn';
const READY_HALLS_TURN = 'body[data-ready="true"] #stage .ky-turn';
/** Short invented names, so that every name fits its seat when the picture is close up on the bench. */
const JUDGING_SHORT = JSON.stringify([{ l: "", o: [["Aiko Mori", "J-1042"], ["Dan Okafor", "J-0377"], ["Sofia Berg", "J-2210"], ["Ken Sato", "J-0918"], ["Marta Nowak", "J-1555"]] }]);
const address = (query) => `/?lang=en&help=off&${query}`;

/** Wait for the page to be at rest: two frames, so that a picture drawn at the felt's shape has been laid in. */
const settle = (page: Page) => page.evaluate(() => new Promise<number>((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
/** Zoom a 3D view in by `steps` presses of the plus key, and wait for it to rest. */
const zoomed = (steps) => async (page) => {
  await page.locator(".ky-turn-view").focus();
  for (let i = 0; i < steps; i += 1) await page.keyboard.press("+");
  await page.waitForTimeout(900);
  await settle(page);
};
/** Choose a background in the demo's menu (a name, one for each scheme, or a function of the view and scheme), once `before` (if any) has set the page up; `after` runs last. */
type Picture = Parameters<typeof takePictures>[0]["shots"][number];
type Prepare = NonNullable<Picture["prepare"]>;
type PictureState = Parameters<Prepare>[1];

const behind = (names: string | Record<string, string> | ((state: PictureState) => string), before?: Prepare, after?: Prepare): Prepare => async (page, state) => {
  if (before) await before(page, state);
  const name = typeof names === "string" ? names : typeof names === "function" ? names(state) : names[state.scheme];
  await page.locator(`#background button[data-value="${name}"]`).click();
  await page.waitForSelector(`#felt[data-background="${name}"]`);
  await settle(page);
  if (after) await after(page, state);
};

/** Move a replay's position slider in `holder` to a time, as a reader drags it. */
const seekTo = (page, holder, t) =>
  page.locator(`${holder} .ky-position`).evaluate((el, value) => {
    el.value = String(value);
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }, t);
/** The home page's game section in a view, at a time: it is loaded when it comes near the screen. */
const game = (view, t) => async (page) => {
  await page.locator("#game").scrollIntoViewIfNeeded();
  await page.waitForSelector(view === "3d" ? "#game-stage .ky-turn-replay" : "#game-stage .ky-replay");
  if (view === "flat") {
    await page.locator('[data-testid="game-flat"]').click();
    await page.waitForSelector("#game-stage .ky-replay .ky-stage svg.kyogijo");
  }
  await seekTo(page, "#game-stage", t);
  await page.mouse.move(0, 0);
  await settle(page);
};

// ONLY=multi-judo,multi-curling takes just those subjects and leaves the other pictures as they are.
await takePictures({
  only: process.env.ONLY?.split(","),
  shots: [
    // The rink on a desk, from the top of the page. On a phone: the football field, turned a quarter to fit.
    {
      subject: "hero",
      views: ["desk", "phone"],
      url: address("sport=nhl&orientation=landscape"),
      height: 900,
      ready: READY,
      // The rink on ice; the football field under floodlights.
      prepare: behind(({ view }) => (view === "phone" ? "floodlights" : "ice"), async (page, { view }) => {
        if (view === "phone") {
          await page.goto(new URL(address("sport=nfl"), page.url()).href);
          await page.waitForSelector(READY);
        }
      }, async (page) => {
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.mouse.move(0, 0);
      }),
    },
    // A football field with a score on it.
    { subject: "football", views: ["desk"], url: address("sport=nfl&orientation=landscape"), ready: READY, target: stage, prepare: behind("floodlights") },
    // A basketball court in a look of its own, in a glow.
    { subject: "court", views: ["desk"], url: address("sport=nba&orientation=landscape&court=twoTone&baseline=1"), ready: READY, target: stage, prepare: behind("glow") },
    // A ballpark mown in diamonds, the crosshatch of an outfield (0.36.0; the theming page's picture, taken with the rest and moved to docs/pictures).
    { subject: "mowing-diamonds", views: ["desk"], url: address("sport=mlb&park=t-mobile-park&pattern=diamonds&orientation=landscape"), ready: READY, target: stage, prepare: behind("royal") },
    // A ballpark's fence, drawn from its published distances, with its dugouts for the teams.
    { subject: "ballpark", views: ["desk"], url: address("sport=mlb&park=hanshin-koshien-stadium&orientation=landscape"), ready: READY, target: stage, prepare: behind("royal") },
    // The same game tall, for a phone: the words upright, the teams top and bottom.
    { subject: "tall", views: ["phone"], url: address("sport=nhl&orientation=portrait"), ready: READY, target: stage, prepare: behind("ice") },
    // The 3D view: a volleyball court from behind an end line with the net standing on it, a rink from a low corner with its boards, glass and goals, a court from the main camera with its baskets.
    { subject: "turn-volleyball", views: ["desk"], url: address("sport=volleyball&view=3d&viewpoint=end"), ready: READY_TURN, target: stage, prepare: behind("spotlight") },
    { subject: "turn-rink", views: ["desk"], url: address("sport=nhl&view=3d&viewpoint=corner"), ready: READY_TURN, target: stage, prepare: behind("ice") },
    { subject: "turn-seat", views: ["desk"], url: address("sport=nhl&view=3d&crowd=1&seat=2-top"), ready: READY_TURN, target: stage },
    { subject: "turn-pool", views: ["desk"], url: address("sport=swimming&size=surface&view=3d&viewpoint=corner&poolsection=1"), ready: READY_TURN, target: stage },
    {
      subject: "turn-venue",
      views: ["desk"],
      url: address("sport=swimming&size=surface&view=3d&viewpoint=broadcast"),
      ready: READY_TURN,
      target: stage,
      prepare: async (page) => {
        await page.getByTestId("bar-venue").click();
        await settle(page);
      },
    },
    { subject: "turn-court", views: ["desk"], url: address("sport=nba&view=3d&viewpoint=broadcast"), ready: READY_TURN, target: stage, prepare: behind("glow") },
    // Tournament layouts (0.12.0): several surfaces on one floor, to scale, as the demo's halls page draws them (its stage, cropped; the page follows the colour scheme).
    { subject: "multi-tabletennis", views: ["desk"], url: "/halls.html?preset=tabletennis-4", ready: READY_HALLS, target: "#stage" },
    { subject: "multi-judo", views: ["desk"], url: "/halls.html?preset=judo-1x3", ready: READY_HALLS, target: "#stage" },
    // The same three areas with the places for the event's words and marks left empty (`sample=0`): what an organiser fills. Every other layout picture is dressed with sample content, the demo's default.
    { subject: "multi-judo-empty", views: ["desk"], url: "/halls.html?preset=judo-1x3&sample=0", ready: READY_HALLS, target: "#stage" },
    // The same layouts in 3D (0.13.0): the tables on their legs with the nets, the surrounds, the chairs and the scoreboard, zoomed in a little.
    {
      subject: "multi-tabletennis-3d",
      views: ["desk"],
      url: "/halls.html?preset=tabletennis-4&view=3d&viewpoint=corner",
      ready: READY_HALLS_TURN,
      target: "#stage",
      prepare: async (page) => {
        await page.locator("#stage .ky-turn-view").focus();
        for (let i = 0; i < 4; i += 1) await page.keyboard.press("+");
        await settle(page);
        await page.locator("#stage .ky-turn-view").blur();
      },
    },
    // The judo kata area (0.14.0): the IJF's kata area with its three tapes, the judges on the shomen side and the coach's chair, as the demo draws it.
    { subject: "judo-kata", views: ["desk"], url: address("sport=judo&league=ijf-kata&budoofficials=1&size=surface&orientation=landscape"), ready: READY, target: stage, prepare: behind("spotlight") },
    // The same area close up: the viewBox is narrowed to the line across the centre, so the three tapes (5 cm by 50 cm, 3 m apart) can be seen.
    {
      subject: "judo-kata-tapes",
      views: ["desk"],
      url: address("sport=judo&league=ijf-kata&size=surface&orientation=landscape"),
      ready: READY,
      target: stage,
      prepare: behind("spotlight", undefined, (page) =>
        page.evaluate(() => {
          const svg = document.querySelector('[data-testid="stage"] svg.kyogijo');
          const k = 3.28084;
          svg.setAttribute("viewBox", `${(7 - 5.5) * k} ${(7 - 1.6) * k} ${11 * k} ${3.2 * k}`);
        }),
      ),
    },
    // The MMA cage: the eight-sided cage on its platform with a bout's score, as the demo draws it, and the same in 3D from a low corner.
    { subject: "mma-cage", views: ["desk"], url: address("sport=mma&orientation=landscape"), ready: READY, target: stage, prepare: behind("spotlight") },
    // The boxing ring in 3D from a low corner, in the same light.
    // The UWW's wrestling mat in 3D from a low corner, on its platform.
    // The professional wrestling ring in 3D from a low corner.
    { subject: "prowrestling-ring-3d", views: ["desk"], url: address("sport=prowrestling&size=surface&view=3d&viewpoint=corner"), ready: READY_TURN, target: stage, prepare: behind("spotlight") },
    { subject: "wrestling-mat-3d", views: ["desk"], url: address("sport=wrestling&size=surface&view=3d&viewpoint=corner"), ready: READY_TURN, target: stage, prepare: behind("spotlight") },
    { subject: "boxing-ring-3d", views: ["desk"], url: address("sport=boxing&size=surface&view=3d&viewpoint=corner"), ready: READY_TURN, target: stage, prepare: behind("spotlight") },
    { subject: "mma-cage-3d", views: ["desk"], url: address("sport=mma&size=surface&view=3d&viewpoint=corner"), ready: READY_TURN, target: stage, prepare: behind("spotlight") },
    // Judging assignments (0.17.0): the judges' table of a kata area in 3D with a name card in front of each judge and the mat's name on a sign, close up on the bench, with the chart beside the view (invented names; the judging page's stage).
    { subject: "judging-3d", views: ["desk"], url: `/judging.html?mat=1&view=3d&focus=bench&orientation=landscape&d=${encodeURIComponent(JUDGING_SHORT)}`, ready: READY_HALLS_TURN, target: "#stage" },
    // The broadcast view (0.19.0): the mat large from the Broadcast camera, with the officials on a board at its side like a television graphic (invented names; the judging page's stage). The 2D picture, a contest area and Japanese are in the docs gallery, drawn by the build.
    { subject: "judging-broadcast-3d", views: ["desk"], url: "/judging.html?view=broadcast&mat=1", ready: READY_HALLS_TURN, target: "#stage" },
    // Circuits (0.52.0): the Las Vegas Strip Circuit flat with its 17 turns numbered, and in 3D from the low corner with its pit building and the turns' numbers standing (the circuits page's stage).
    { subject: "circuits-las-vegas", views: ["desk"], url: "/circuits.html", ready: READY_HALLS, target: "#stage" },
    { subject: "circuits-las-vegas-3d", views: ["desk"], url: "/circuits.html?view=3d&viewpoint=corner", ready: READY_HALLS_TURN, target: "#stage" },
    // The simulated race (KYOGIJO-STADIUMS-32): half an hour in, the cars spread round the lap with the clock and the timing board under them, flat and in 3D from the low corner.
    { subject: "circuits-race", views: ["desk"], url: "/circuits.html?race=1&t=1800", ready: 'body[data-ready="true"] #stage .ky-race svg.kyogijo', target: "#stage" },
    // A race from a feed (KYOGIJO-STADIUMS-38): the sample feed (made up) chosen among the suggestions, with what the race plays, the address field and the note on the source's terms.
    { subject: "circuits-race-feed", views: ["desk"], url: "/circuits.html?race=1&feed=sample&t=900", ready: 'body[data-ready="true"] #stage .ky-race svg.kyogijo', target: "#feed-box", prepare: async (page) => { await page.waitForSelector('#feed-status:not(:empty)'); } },
    { subject: "circuits-race-3d", views: ["desk"], url: "/circuits.html?race=1&view=3d&viewpoint=corner&t=1800", ready: 'body[data-ready="true"] #stage .ky-race .ky-turn', target: "#stage" },
    // The real venues (0.25.0): the Honda Center in the outline of its building, and the Saddledome under its saddle roof in 3D (the venues page's stage).
    { subject: "venues-honda", views: ["desk"], url: "/venues.html?venue=honda-center&sections=1", ready: READY_HALLS, target: "#stage" },
    { subject: "venues-saddledome-3d", views: ["desk"], url: "/venues.html?venue=scotiabank-saddledome&view=3d&roof=1&yaw=33&pitch=76&zoom=1.1&sections=1", ready: READY_HALLS_TURN, target: "#stage", height: 1300 },
    // The real stadiums and a district (0.26.0): BC Place's soccer pitch under its cable roof in 3D, and BC Place beside Rogers Arena in 3D (the stadiums and district pages' stage); their 2D drawings are in the docs gallery.
    { subject: "stadiums-bc-place-3d", views: ["desk"], url: "/stadiums.html?config=soccer&view=3d&viewpoint=broadcast&roof=1", ready: READY_HALLS_TURN, target: "#stage" },
    { subject: "district-bc-rogers-3d", views: ["desk"], url: "/district.html?view=3d&viewpoint=broadcast&labels=1", ready: READY_HALLS_TURN, target: "#stage" },
    // Seattle (0.30.0): the two SoDo stadiums side by side in 3D, a ballpark and a football stadium on one ground (the district page's stage); the city view with Climate Pledge Arena is in the docs gallery.
    { subject: "district-seattle-3d", views: ["desk"], url: "/district.html?venues=t-mobile-park,lumen-field&view=3d&viewpoint=broadcast&labels=1", ready: READY_HALLS_TURN, target: "#stage" },
    // Tokyo Dome (0.33.0): the ballpark under its air-supported roof in 3D from a low corner (the stadiums page's stage), and Tokyo Dome City, the Dome with Korakuen Hall, on one ground (the district page's stage).
    { subject: "stadiums-tokyo-dome-3d", views: ["desk"], url: "/stadiums.html?stadium=tokyo-dome&view=3d&viewpoint=corner&roof=1", ready: READY_HALLS_TURN, target: "#stage" },
    { subject: "district-tokyo-3d", views: ["desk"], url: "/district.html?venues=tokyo-dome,korakuen-hall&view=3d&viewpoint=corner&roof=1&labels=1&context=0", ready: READY_HALLS_TURN, target: "#stage" },
    // The Kodokan (0.43.0): its main dojo in the air on the 7th floor of PLATEAU's building, the four contest areas, the gallery and the see-through walls, from the south-south-west (the district page's stage, the building alone).
    { subject: "district-kodokan-3d", views: ["desk"], url: "/district.html?venues=kodokan&context=0&view=3d&yaw=200&pitch=35", ready: READY_HALLS_TURN, target: "#stage", height: 1100 },
    // The Kodokan from the side (0.44.0): the great dojo's floor and every storey as slabs with an edge, inside the see-through building.
    { subject: "district-kodokan-side-3d", views: ["desk"], url: "/district.html?venues=kodokan&context=0&view=3d&yaw=238.5&pitch=84&zoom=0.83", ready: READY_HALLS_TURN, target: "#stage", height: 1100 },
    // The Kodokan's floors (0.44.0): the 6th floor's two dojos on the picked-out plate of the floor, in the see-through building.
    { subject: "district-kodokan-floor6-3d", views: ["desk"], url: "/district.html?venues=kodokan&context=0&view=3d&floor=6&yaw=200&pitch=40", ready: READY_HALLS_TURN, target: "#stage", height: 1100 },
    // Tokyo Dome City among its buildings (0.42.0): the same district with the buildings of Project PLATEAU round it, at their real heights, from a low corner (the district page's stage, the surroundings choice on).
    { subject: "district-tokyo-context-3d", views: ["desk"], url: "/district.html?venues=tokyo-dome,korakuen-hall&view=3d&viewpoint=corner&roof=1", ready: READY_HALLS_TURN, target: "#stage", height: 1100 },
    // Seattle's three venues in their city, among the streets, water and towers (the district page's stage, from the broadcast view).
    { subject: "district-seattle-context-3d", views: ["desk"], url: "/district.html?venues=t-mobile-park:mlb,lumen-field:nfl,climate-pledge-arena&mode=city&view=3d&viewpoint=broadcast", ready: READY_HALLS_TURN, target: "#stage", height: 1100 },
    // The three quality tiers of one district (docs/quality.md, the docs home): the same view held at each.
    { subject: "quality-high-3d", views: ["desk"], url: "/district.html?venues=t-mobile-park:mlb,lumen-field:nfl,climate-pledge-arena&mode=city&view=3d&viewpoint=broadcast&quality=high", ready: READY_HALLS_TURN, target: "#stage", height: 1100 },
    { subject: "quality-medium-3d", views: ["desk"], url: "/district.html?venues=t-mobile-park:mlb,lumen-field:nfl,climate-pledge-arena&mode=city&view=3d&viewpoint=broadcast&quality=medium", ready: READY_HALLS_TURN, target: "#stage", height: 1100 },
    { subject: "quality-low-3d", views: ["desk"], url: "/district.html?venues=t-mobile-park:mlb,lumen-field:nfl,climate-pledge-arena&mode=city&view=3d&viewpoint=broadcast&quality=low", ready: READY_HALLS_TURN, target: "#stage", height: 1100 },
    // The crowd outside (0.41.0): BC Place and Rogers Arena with a quarter and with all of their seats' worth of people on the sidewalks, plazas and grounds round them (the plan), and from the main camera in 3D at all of them (the district page's stage).
    { subject: "outside-plan-25", views: ["desk"], url: "/district.html?outside=25", ready: 'body[data-ready="true"] #stage canvas.ky-district-outside:not([hidden])', target: "#stage" },
    { subject: "outside-plan", views: ["desk"], url: "/district.html?outside=100", ready: 'body[data-ready="true"] #stage canvas.ky-district-outside:not([hidden])', target: "#stage" },
    { subject: "outside-3d", views: ["desk"], url: "/district.html?view=3d&viewpoint=broadcast&outside=100", ready: 'body[data-ready="true"] #stage .ky-turn-outside:not([hidden])', target: "#stage" },
    // Downtown Vancouver (0.43.0): the two venues among OpenStreetMap's streets and buildings with their gates marked (the plan and the main camera), BC Place's thirty-six masts from a corner and its roof open from the main camera, and Rogers Arena's skylight, all on the district page's stage.
    { subject: "vancouver-plan", views: ["desk"], url: "/district.html?gates=1&outside=50", ready: 'body[data-ready="true"] #stage canvas.ky-district-outside:not([hidden])', target: "#stage" },
    { subject: "vancouver-3d", views: ["desk"], url: "/district.html?view=3d&viewpoint=broadcast&gates=1", ready: READY_HALLS_TURN, target: "#stage" },
    { subject: "vancouver-masts-3d", views: ["desk"], url: "/district.html?venues=bc-place&view=3d&viewpoint=corner&context=0", ready: READY_HALLS_TURN, target: "#stage", prepare: zoomed(4) },
    { subject: "vancouver-roof-open-3d", views: ["desk"], url: "/district.html?venues=bc-place&view=3d&viewpoint=broadcast&roofopen=1&context=0", ready: READY_HALLS_TURN, target: "#stage", prepare: zoomed(4) },
    { subject: "vancouver-rogers-3d", views: ["desk"], url: "/district.html?venues=rogers-arena&view=3d&viewpoint=broadcast&gates=1&context=0", ready: READY_HALLS_TURN, target: "#stage", prepare: zoomed(7) },
    {
      subject: "stadiums-lumen-clouds-3d",
      views: ["desk"],
      url: "/stadiums.html?stadium=lumen-field&view=3d&viewpoint=corner&roof=1&sky=clouds",
      ready: READY_HALLS_TURN,
      target: "#stage",
      prepare: async (page) => {
        await page.evaluate(async () => {
          const photo = new Image();
          photo.src = "./skies/clouds.jpg";
          await photo.decode();
        });
        await settle(page);
      },
    },
    // Koshien Stadium (0.34.0): the open-air ballpark with its ivy walls from a low corner in 3D, no roof (the stadiums page's stage).
    { subject: "stadiums-koshien-3d", views: ["desk"], url: "/stadiums.html?stadium=hanshin-koshien-stadium&view=3d&viewpoint=corner&roof=1", ready: READY_HALLS_TURN, target: "#stage" },
    { subject: "stadiums-metlife-3d", views: ["desk"], url: "/stadiums.html?stadium=metlife-stadium&view=3d&viewpoint=broadcast&roof=1", ready: READY_HALLS_TURN, target: "#stage" },
    { subject: "stadiums-yankee-3d", views: ["desk"], url: "/stadiums.html?stadium=yankee-stadium&view=3d&viewpoint=broadcast&roof=1", ready: READY_HALLS_TURN, target: "#stage" },
    { subject: "stadiums-citi-3d", views: ["desk"], url: "/stadiums.html?stadium=citi-field&view=3d&viewpoint=broadcast&roof=1", ready: READY_HALLS_TURN, target: "#stage" },
    { subject: "stadiums-olympic-3d", views: ["desk"], url: "/stadiums.html?stadium=olympic-stadium-montreal&view=3d&viewpoint=end&roof=1", ready: READY_HALLS_TURN, target: "#stage" },
    { subject: "stadiums-barclays-3d", views: ["desk"], url: "/stadiums.html?stadium=barclays-center&view=3d&viewpoint=broadcast&roof=1", ready: READY_HALLS_TURN, target: "#stage" },
    // Las Vegas: the Strip Circuit and T-Mobile Arena on one ground among the Strip, the Sphere a dome, the High Roller a wheel, the jets of the Fountains of Bellagio, each named.
    { subject: "district-lasvegas-3d", views: ["desk"], url: "/district.html?venues=t-mobile-arena&circuit=las-vegas&labels=1&view=3d&quality=high&yaw=-25&pitch=60&zoom=2.4", ready: READY_HALLS_TURN, target: "#stage", height: 1100 },
    // The simulated race on the Strip Circuit among the Strip in 3D, a quarter of an hour in, the cars by the Fountains of Bellagio (the district's race, `mountDistrictRace`).
    { subject: "district-lasvegas-race-3d", views: ["desk"], url: "/district.html?venues=t-mobile-arena&circuit=las-vegas&labels=1&view=3d&quality=high&yaw=-25&pitch=60&zoom=2.4&race=1&t=900", ready: 'body[data-ready="true"] #stage .ky-race .ky-turn', target: "#stage .ky-race", height: 1300 },
    { subject: "district-lasvegas-plan", views: ["desk"], url: "/district.html?venues=t-mobile-arena&circuit=las-vegas&labels=1", ready: READY_HALLS, target: "#stage", height: 1300 },
    { subject: "district-midtown-3d", views: ["desk"], url: "/district.html?venues=madison-square-garden&view=3d&viewpoint=broadcast", ready: READY_HALLS_TURN, target: "#stage", height: 1100 },
    { subject: "district-bronx-3d", views: ["desk"], url: "/district.html?venues=yankee-stadium&view=3d&viewpoint=broadcast", ready: READY_HALLS_TURN, target: "#stage", height: 1100 },
    { subject: "district-brooklyn-3d", views: ["desk"], url: "/district.html?venues=barclays-center&view=3d&viewpoint=broadcast", ready: READY_HALLS_TURN, target: "#stage", height: 1100 },
    { subject: "district-montreal-olympic-3d", views: ["desk"], url: "/district.html?venues=olympic-stadium-montreal&view=3d&viewpoint=corner&roof=1", ready: READY_HALLS_TURN, target: "#stage", height: 1100 },
    { subject: "district-newyork-plan", views: ["desk"], url: "/district.html?venues=madison-square-garden,barclays-center,yankee-stadium,citi-field,metlife-stadium,ubs-arena&mode=city", ready: 'body[data-ready="true"] #stage svg', target: "#stage" },
    { subject: "district-montreal-city-plan", views: ["desk"], url: "/district.html?venues=bell-centre,olympic-stadium-montreal&mode=city&turn=auto", ready: 'body[data-ready="true"] #stage svg', target: "#stage" },
    // LED boards (0.37.0): the ribbon boards along the fascia between the levels and the scoreboard hung over the ice, in 3D from the main camera and in the plan, and Lumen Field's from a low corner (the venues and stadiums pages' stage, the Boards button on).
    {
      subject: "led-boards-td-3d",
      views: ["desk"],
      url: "/venues.html?venue=td-garden&view=3d&viewpoint=broadcast&boards=1",
      ready: READY_HALLS_TURN,
      target: "#stage",
      prepare: async (page) => {
        await page.locator("#stage .ky-turn-view").focus();
        for (let i = 0; i < 3; i += 1) await page.keyboard.press("+");
        await settle(page);
        await page.locator("#stage .ky-turn-view").blur();
      },
    },
    { subject: "led-boards-td-plan", views: ["desk"], url: "/venues.html?venue=td-garden&boards=1", ready: READY_HALLS, target: "#stage" },
    { subject: "led-boards-lumen-3d", views: ["desk"], url: "/stadiums.html?stadium=lumen-field&view=3d&viewpoint=corner&boards=1", ready: READY_HALLS_TURN, target: "#stage" },
    // Night lighting (0.38.0): the house down, the surface lit, small lights along the aisles, the boards glowing, in 3D from the main camera and in the plan, and Lumen Field's from a low corner (the Night and LED boards buttons on).
    { subject: "night-td-3d", views: ["desk"], url: "/venues.html?venue=td-garden&view=3d&viewpoint=broadcast&boards=1&night=1", ready: READY_HALLS_TURN, target: "#stage" },
    { subject: "night-td-plan", views: ["desk"], url: "/venues.html?venue=td-garden&boards=1&night=1", ready: READY_HALLS, target: "#stage" },
    { subject: "night-lumen-3d", views: ["desk"], url: "/stadiums.html?stadium=lumen-field&view=3d&viewpoint=corner&boards=1&night=1", ready: READY_HALLS_TURN, target: "#stage" },
    // Lights down (0.39.0): a show's house, each stair aisle a beam from above and the ice washed in a colour of light (the Lights down button and the wash choice on), in 3D from the main camera in two pairs of colours, and in the plan.
    { subject: "lights-down-td-3d", views: ["desk"], url: "/venues.html?venue=td-garden&view=3d&viewpoint=broadcast&boards=1&lights=1&wash=purple", ready: READY_HALLS_TURN, target: "#stage" },
    { subject: "lights-down-td-blue-3d", views: ["desk"], url: "/venues.html?venue=td-garden&view=3d&viewpoint=corner&boards=1&lights=1&wash=magenta", ready: READY_HALLS_TURN, target: "#stage" },
    { subject: "lights-down-td-plan", views: ["desk"], url: "/venues.html?venue=td-garden&boards=1&lights=1&wash=purple", ready: READY_HALLS, target: "#stage" },
    // The lighting presets (0.40.0): the intro (sample team colours: the red on the ice, the blue in the beams), the concert and the game, in 3D from the main camera (the Lighting choice on the venues page).
    { subject: "presets-intro-3d", views: ["desk"], url: "/venues.html?venue=td-garden&view=3d&viewpoint=broadcast&boards=1&lighting=intro", ready: READY_HALLS_TURN, target: "#stage" },
    { subject: "presets-concert-3d", views: ["desk"], url: "/venues.html?venue=td-garden&view=3d&viewpoint=broadcast&boards=1&lighting=concert", ready: READY_HALLS_TURN, target: "#stage" },
    { subject: "presets-celebration-3d", views: ["desk"], url: "/venues.html?venue=td-garden&view=3d&viewpoint=broadcast&boards=1&lighting=celebration", ready: READY_HALLS_TURN, target: "#stage" },
    { subject: "presets-game-3d", views: ["desk"], url: "/venues.html?venue=td-garden&view=3d&viewpoint=broadcast&boards=1&lighting=game", ready: READY_HALLS_TURN, target: "#stage" },
    // Boards over a surface (0.24.0): a results board over a pool, a bout presentation over a judo mat in 3D, a medal table in the corner of the athletics stadium (invented names; the boards page's stage).
    { subject: "boards-swimming", views: ["desk"], url: "/boards.html?example=swimming", ready: READY_HALLS, target: "#stage" },
    { subject: "boards-judo-3d", views: ["desk"], url: "/boards.html?example=judo&view=3d", ready: READY_HALLS_TURN, target: "#stage" },
    { subject: "boards-medals", views: ["desk"], url: "/boards.html?example=medals", ready: READY_HALLS, target: "#stage" },
    // The printout (0.19.0): one mat to an A4 page in the plan-and-chart layout, as the document `judgingPrint` makes opens on a screen (the page laid on a grey desk).
    {
      subject: "judging-print-a4",
      views: ["desk"],
      url: "/judging.html?mat=1",
      ready: READY_HALLS,
      target: "#stage",
      prepare: async (page) => {
        await page.evaluate(async () => {
          const { judgingPrintSheets, judgingPrintStyle } = (await import("/dist/judging-entry.js" as string) as typeof import("../src/judging-entry.ts"));
          const mats = [{ label: "Mat 1", line: "Round 2", officials: [["Aiko Mori", "J-1042"], ["Daniel Okafor", "J-0377"], ["Sofia Lindqvist-Hernandez", "J-2210"], ["Kenji Watanabe", "J-0918"], ["Marta Kowalczyk", "J-1555"]].map(([name, id], i) => ({ seat: i + 1, name, id })) }];
          // The page as it is printed (the printout's own sheets and stylesheet), laid on a grey desk at a little over half its size.
          const desk = "background:#cfd3d6;padding:24px 0";
          const sheet = ".ky-ju-sheet{background:#fff;box-sizing:content-box;padding:12mm;margin:0 auto;box-shadow:0 2px 12px rgba(0,0,0,.3)}";
          document.querySelector("#stage").innerHTML = `<style>${judgingPrintStyle({ paper: "a4" })}\n${sheet}</style><div style="${desk}"><div style="zoom:.58">${judgingPrintSheets({ style: "kata", mats }, { paper: "a4" })}</div></div>`;
        });
        await settle(page);
      },
    },
    // The table tennis playing area (0.15.0): the table in its 14 m by 7 m area, enclosed by surrounds, with the umpires' chairs, as the demo draws it (its own surface, no score).
    { subject: "tabletennis-area", views: ["desk"], url: address("sport=tabletennis&size=surface&orientation=landscape"), ready: READY, target: stage, prepare: behind("spotlight") },
    // The same area in 3D from a low corner.
    { subject: "tabletennis-area-3d", views: ["desk"], url: address("sport=tabletennis&size=surface&view=3d&viewpoint=corner"), ready: READY_TURN, target: stage, prepare: behind("spotlight") },
    // The stands round the floor, flat (KYOGIJO-STADIUMS-44): a court with its run-off, a track with its straight and runways, a rink, a ring and a table tennis area, the first row clear of the whole floor.
    ...["volleyball", "athletics", "nhl", "boxing", "tabletennis"].map((sport) => ({ subject: `crowd-${sport}`, views: ["desk"] as ["desk"], url: address(`sport=${sport}&size=surface&orientation=landscape&crowd=1`), ready: READY, target: stage, prepare: behind("spotlight") })),
    // A game on the ice (0.52.0): the examples' made-up game in the home page's game section, in 3D from the main camera and flat, a moment after a goal (the shot's arrow and the goal's star on the ice), and on the
    // hero's arena with Play a game on, in front of its crowd.
    { subject: "replay-game-3d", views: ["desk"], url: address(""), ready: READY, target: "#game-stage .ky-turn-view", prepare: game("3d", 393.1) },
    ...["track", "pool"].map((sport) => ({
      subject: `results-${sport}`,
      views: ["desk"] as ["desk"],
      url: address(""),
      ready: READY,
      target: "#lane-player",
      prepare: async (page) => {
        await page.locator("#tab-games").click();
        await page.locator("#lane-player").scrollIntoViewIfNeeded();
        await page.waitForSelector("#lane-stage .ky-replay");
        if (sport === "pool") {
          await page.locator('[data-race="pool-200m"]').click();
          await page.waitForSelector('[data-race="pool-200m"][aria-pressed="true"]');
        }
        await page.locator("#lane-round").selectOption({ label: "Final" });
        await seekTo(page, "#lane-stage", sport === "track" ? 10.6 : 58);
        await page.mouse.move(0, 0);
        await settle(page);
      },
    })),
    { subject: "replay-game-flat", views: ["desk"], url: address(""), ready: READY, target: "#game-stage .ky-stage", prepare: game("flat", 393.1) },
    {
      subject: "hero-game-3d",
      views: ["desk"],
      url: address(""),
      height: 1100,
      ready: READY,
      target: "#feature-stage .ky-turn-view",
      prepare: async (page) => {
        // The LED boards on (0.53.0): the scoreboard hung over centre ice shows the game, with its period and clock.
        await page.locator('#feature-bar [data-testid="part-boards"]').click();
        await page.locator('[data-testid="feature-game"]').click();
        await page.waitForSelector("#feature-stage .ky-turn-replay");
        await seekTo(page, "#feature-stage", 393.1);
        await page.locator("#feature-stage .ky-turn-view").focus();
        for (let i = 0; i < 3; i += 1) await page.keyboard.press("+");
        await page.waitForTimeout(400);
        await page.locator("#feature-stage .ky-turn-view").blur();
        await page.mouse.move(0, 0);
        await settle(page);
      },
    },
    // The scoreboard over the arena's ice following the game (0.53.0): from the broadcast camera, a moment after the first goal: 1-0, the first period and its clock.
    {
      subject: "hero-game-board-3d",
      views: ["desk", "phone"],
      url: address("fviewpoint=broadcast"),
      height: 1100,
      ready: READY,
      target: "#feature-stage .ky-turn-view",
      prepare: async (page) => {
        await page.locator('#feature-bar [data-testid="part-boards"]').click();
        await page.locator('[data-testid="feature-game"]').click();
        await page.waitForSelector("#feature-stage .ky-turn-replay");
        await seekTo(page, "#feature-stage", 135);
        await page.locator("#feature-stage .ky-turn-view").focus();
        for (let i = 0; i < 5; i += 1) await page.keyboard.press("+");
        await page.waitForTimeout(900);
        await page.locator("#feature-stage .ky-turn-view").blur();
        await page.mouse.move(0, 0);
        await settle(page);
      },
    },
    // A stoppage (KYOGIJO-STADIUMS-45), in three moments of the third goal of the example game, from the broadcast camera with the scoreboard over the ice: the puck in the net and the clock
    // stopped; the players gliding to the face-off's line-up at centre ice, the puck out of sight and the clock still stopped; the puck dropped on the dot, and the clock running again.
    ...([
      ["stoppage-goal-3d", 394.5],
      ["stoppage-line-up-3d", 400.1],
      ["stoppage-drop-3d", 402.34],
      // A power play (KYOGIJO-STADIUMS-48): the away side's minor in the first period, its player in his box across the ice from the benches, four skaters against five, the board's PP and penalty clock.
      ["power-play-3d", 105],
    ] as [string, number][]).map(([subject, t]): Picture => ({
      subject,
      views: ["desk"],
      url: address("fviewpoint=broadcast"),
      height: 1100,
      ready: READY,
      target: "#feature-stage .ky-turn-view",
      prepare: async (page) => {
        await page.locator('#feature-bar [data-testid="part-boards"]').click();
        await page.locator('[data-testid="feature-game"]').click();
        await page.waitForSelector("#feature-stage .ky-turn-replay");
        await seekTo(page, "#feature-stage", t);
        await page.locator("#feature-stage .ky-turn-view").focus();
        for (let i = 0; i < 6; i += 1) await page.keyboard.press("+");
        await page.waitForTimeout(900);
        await page.locator("#feature-stage .ky-turn-view").blur();
        await page.mouse.move(0, 0);
        await settle(page);
      },
    })),
    // Bring your own feed (KYOGIJO-STADIUMS-37, 52): the panel after a made-up NHL-style play-by-play file was dropped and played (invented sides, nothing fetched), kept in the browser's list, with the list of where to find a feed.
    {
      subject: "feed-panel",
      views: ["desk"],
      url: address(""),
      ready: READY,
      target: '[data-testid="feed"]',
      prepare: async (page) => {
        await page.locator('[data-testid="feed"]').scrollIntoViewIfNeeded();
        await page.waitForSelector('[data-testid="feed-sources"] li');
        const play = (t, type, x, y, team, order, period = 1) => ({ periodDescriptor: { number: period, periodType: "REG" }, timeInPeriod: t, typeDescKey: type, sortOrder: order, details: { xCoord: x, yCoord: y, eventOwnerTeamId: team } });
        const stub = { gameState: "OFF", homeTeam: { id: 1, abbrev: "MTH", commonName: { default: "Moths" } }, awayTeam: { id: 2, abbrev: "OWL", commonName: { default: "Owls" } }, plays: [play("00:00", "faceoff", 0, 0, 1, 1), play("01:30", "shot-on-goal", 70, -10, 1, 2), play("02:10", "goal", 82, 3, 1, 3), play("03:00", "goal", -80, 2, 2, 4, 2)] };
        // Dropped as a reader drags a file from Finder: played, and kept in the list.
        await page.locator('[data-testid="feed"]').evaluate((el, text) => {
          const data = new DataTransfer();
          data.items.add(new File([text], "2099020001.json", { type: "application/json" }));
          el.dispatchEvent(new DragEvent("drop", { bubbles: true, cancelable: true, dataTransfer: data }));
        }, JSON.stringify(stub));
        await page.waitForSelector('[data-testid="feed-kept"] li');
        await page.waitForSelector("#game-stage .ky-turn-replay");
        await page.mouse.move(0, 0);
        await settle(page);
      },
    },
    // The strips for a list of games, on midnight. They are a list and not a surface, so the background is laid behind the list itself, by the same module and in the same way as behind the felt.
    {
      subject: "badges",
      views: ["desk"],
      url: address("sport=nba"),
      ready: READY,
      target: '[data-testid="badge-list"]',
      prepare: (page, { scheme }) => page.evaluate(async ({ name, scheme }) => {
        const { backgroundSvg } = (await import("/family-backgrounds.js" as string) as typeof import("./family-backgrounds.ts"));
        const list = document.querySelector<HTMLElement>('[data-testid="badge-list"]');
        const box = list.getBoundingClientRect();
        const width = Math.round(box.width) + 56;
        const height = Math.round(box.height) + 56;
        const { defs, body, ink } = backgroundSvg(name, { width, height, theme: scheme as "light" | "dark", id: "list-bg" });
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><defs>${defs}</defs><rect width="${width}" height="${height}" fill="${ink.base}"/>${body}</svg>`;
        list.style.cssText += `;padding:28px;border-radius:12px;color:${ink.text};background:url("data:image/svg+xml,${encodeURIComponent(svg)}") center / cover`;
      }, { name: "midnight" as const, scheme }),
    },
  ],
  // The family's thumbnail, dark thumbnail and icon (scripts/family-thumbnail.mjs): a ballpark beside a rink over a court, each drawn
  // to scale by the package's own drawSurface on the demo's page (which carries their stylesheet); the icon is the ballpark alone.
  thumbnail: {
    url: address("sport=nhl&orientation=landscape"),
    ready: READY,
    target: "#thumbnail-stage",
    icon: { target: "#thumbnail-icon" },
    label: "Kyogijo Stadiums 競技場",
    async prepare(page, { scheme }) {
      await page.evaluate(async (theme) => {
        const { drawSurface } = (await import("/dist/index.js" as string) as typeof import("../src/index.ts"));
        // Each drawing has its own id, so the ballpark drawn twice keeps its own patterns.
        let drawn = 0;
        const draw = (options, style) => {
          drawn += 1;
          return drawSurface({ orientation: "landscape", theme, id: `thumbnail-${drawn}`, ...options }).replace("<svg ", `<svg style="${style};display:block" `);
        };
        const rink = draw({ sport: "nhl" }, "width:520px;height:auto");
        const stage = `<div id="thumbnail-stage" style="display:flex;gap:24px;align-items:center;padding:12px;width:max-content">${draw({ sport: "mlb", park: "hanshin-koshien-stadium" }, "height:540px;width:auto")}<div style="display:flex;flex-direction:column;gap:24px">${rink}${draw({ sport: "nba" }, "width:520px;height:auto")}</div></div>`;
        const icon = `<div id="thumbnail-icon" style="padding:8px;width:max-content">${draw({ sport: "mlb", park: "hanshin-koshien-stadium" }, "height:540px;width:auto")}</div>`;
        document.body.replaceChildren();
        document.body.insertAdjacentHTML("beforeend", stage + icon);
      }, scheme);
    },
  },
});

// The pictures that only a page of docs/ shows are taken with the rest and then moved to docs/pictures: docs/images holds the README's pictures (the family's lint counts every file there against the README's 2 MB, and wants each one used in the README),
// and a page of docs/ names its own pictures in `./pictures/`.
const DOCS_ONLY = new Set(["turn-pool-desk", "turn-venue-desk", "presets-celebration-3d-desk", "feed-panel-desk", "power-play-3d-desk", "stoppage-goal-3d-desk", "stoppage-line-up-3d-desk", "stoppage-drop-3d-desk", "crowd-volleyball-desk", "crowd-athletics-desk", "crowd-nhl-desk", "crowd-boxing-desk", "crowd-tabletennis-desk", "district-lasvegas-race-3d-desk", "district-lasvegas-3d-desk", "district-lasvegas-plan-desk", "circuits-race-feed-desk", "circuits-race-3d-desk", "hero-game-board-3d-desk", "hero-game-board-3d-phone", "tall-phone", "badges-desk", "boards-judo-3d-desk", "boards-medals-desk", "boards-swimming-desk", "judo-kata-desk", "judo-kata-tapes-desk", "mma-cage-3d-desk", "tabletennis-area-desk", "tabletennis-area-3d-desk", "turn-court-desk", "turn-rink-desk", "turn-volleyball-desk", "stadiums-metlife-3d-desk", "stadiums-yankee-3d-desk", "stadiums-citi-3d-desk", "stadiums-olympic-3d-desk", "stadiums-barclays-3d-desk", "district-midtown-3d-desk", "district-bronx-3d-desk", "district-brooklyn-3d-desk", "district-montreal-olympic-3d-desk", "district-newyork-plan-desk", "district-montreal-city-plan-desk", "mowing-diamonds-desk", "boxing-ring-3d-desk", "district-tokyo-3d-desk", "district-tokyo-context-3d-desk", "district-seattle-context-3d-desk", "quality-high-3d-desk", "quality-medium-3d-desk", "quality-low-3d-desk", "district-kodokan-3d-desk", "district-kodokan-floor6-3d-desk", "district-kodokan-side-3d-desk", "outside-plan-25-desk", "outside-plan-desk", "outside-3d-desk", "vancouver-rogers-3d-desk", "vancouver-roof-open-3d-desk", "vancouver-masts-3d-desk", "vancouver-3d-desk", "vancouver-plan-desk", "judging-3d-desk", "judging-print-a4-desk", "mma-cage-desk", "multi-judo-desk", "multi-judo-empty-desk", "multi-tabletennis-desk", "prowrestling-ring-3d-desk", "stadiums-koshien-3d-desk", "stadiums-tokyo-dome-3d-desk", "venues-honda-desk", "wrestling-mat-3d-desk", "led-boards-td-3d-desk", "led-boards-td-plan-desk", "led-boards-lumen-3d-desk", "night-td-3d-desk", "night-td-plan-desk", "night-lumen-3d-desk", "lights-down-td-3d-desk", "lights-down-td-blue-3d-desk", "lights-down-td-plan-desk", "presets-intro-3d-desk", "presets-concert-3d-desk", "presets-game-3d-desk"]);
const docs = join(dirname(fileURLToPath(import.meta.url)), "..", "docs");
mkdirSync(join(docs, "pictures"), { recursive: true });
for (const file of readdirSync(join(docs, "images"))) {
  const subject = file.replace(/-(?:light|dark)\.\w+$/, "");
  if (DOCS_ONLY.has(subject)) renameSync(join(docs, "images", file), join(docs, "pictures", file));
}
