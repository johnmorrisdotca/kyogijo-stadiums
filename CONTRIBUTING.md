# Contributing

Thank you for helping. Bug reports, ideas, corrections to the Japanese and pull
requests are all welcome.

This first part is the same in every package of the family. It is the master
text kept in
[johnmorrisdotca/.github](https://github.com/johnmorrisdotca/.github/blob/main/CONTRIBUTING.md),
copied unchanged into `scripts/community/CONTRIBUTING.md`, and a test holds
this file to that copy. What is particular to the package follows it, under
the heading "Particular to" and the package's name.

## Before you start

Open an issue first for anything bigger than a typo, so that we can agree on the
shape before you spend time on it. Taking part follows the
[Code of Conduct](CODE_OF_CONDUCT.md); report a security concern privately, as
[SECURITY.md](SECURITY.md) says.

## Making a change

```sh
pnpm install
pnpm check          # format, lint, types, file sizes and tests: the same as CI
pnpm format         # format the code and apply the safe lint fixes
pnpm test:package   # pack it as npm does, install it in an empty project, import every entry
pnpm site           # build the demo into ./site, as GitHub Pages publishes it
```

The package's own further commands (its browser tests, its command line, its
data scripts) are listed under its own heading below.

## House rules, shared by every package of the family

How the code is written, formatted and checked, and why, is in
[CODE-STYLE.md](CODE-STYLE.md), the same text in every package.

- **No runtime dependencies.** Development dependencies are for tests, builds and
  documentation only.
- **The core is pure.** Every function in it returns new values and never
  changes what it was given.
- **Test what you change.** Tests sit beside the code they test. A rule you
  change has a test that would have caught it.
- **At most 500 lines of code a file** under `src/`, not counting blank lines,
  comments, tests or `*.data.ts` data. A file that reaches it is split by what
  it does, never squeezed.
- **Words a person reads come in English and Japanese.** If you cannot write the
  Japanese, say so in the pull request and someone will.
- **Option values and names are kebab case.**
- **Art and sound are CC0 or public domain only**, checked at the source and
  credited. Data and word lists may be under another licence that lets them be
  shipped, with its notice kept in `NOTICE.md`. No GPL or LGPL code.
- **Needs Node 22 or later.**
- **A README table, example or count that a test holds to the code** changes
  together with the code.
- **The page's header, footer and look, and the family's list in the README, come
  from [`@johnmorrisdotca/kazoku-ui`](https://github.com/johnmorrisdotca/kazoku-ui).**
  No copy is kept here. A change to one of them is made there, and reaches this
  package with its next kazoku-ui version. What is the package's own goes in its
  own stylesheet, `demo/<name>.css`, and its page builder, `scripts/site.mjs`.
- **The list of the family in the README is made, not written.**
  `pnpm family:readme` writes it between its markers.
- **The files the packages still share are the same in every one**:
  `scripts/release-notes.mjs`, the files in `scripts/community/`,
  `CODE-STYLE.md`, `scripts/check-size.mjs`, `src/embed-attributes.ts` where the
  package has an element, and `family.test.js` (in `src/`, or in `test/`). Do not
  edit one here. To change one, change it in every repository at once and record
  the new hash in `family.test.js`.
- **The workflows are the family's too.** `ci.yml` runs `pnpm check`, the demo's
  browser tests and the packed package on Linux, macOS and Windows; `pages.yml`
  is the same text in every package. A package adds jobs of its own after those.

## Pull requests

One change per pull request. Say what changed and how you checked it, and add a
line to `CHANGELOG.md` under **Unreleased**: for a change a user would notice,
and for one to the repository alone.

## Releasing

Maintainers bump the version in `package.json` (and in `src/version.ts`, where
the package has one), move *Unreleased* to the new version in `CHANGELOG.md`,
dated, push, wait for CI and tag `vX.Y.Z`, the same as `package.json`'s version.
The Release workflow (`.github/workflows/release.yml`) checks and builds the
package, attaches the tarball to a GitHub release and publishes it to npm by
trusted publishing, with provenance and no token. A version already on npm is
not published again.

## Particular to Kyogijo Stadiums

Bug reports and ideas go in the [issues](https://github.com/johnmorrisdotca/kyogijo-stadiums/issues).

Two things above are not here yet: this package has no `pnpm format`, and no check holds its source files to 500 lines. `pnpm check` runs what the list under Commands and rules says.

### Releasing a visual feature

A release that adds something a reader can see (a new surface or event type, a look, a preset) is not finished until the npm page shows it. New visual feature? Update the README images (`pnpm screenshots:readme`, or `ONLY=<subject> node scripts/readme-pictures.ts` for one) and add a showcase section to the README and the docs if the current examples do not show it well. A small fix or an internal change needs neither.

### Commands and rules

Use Node 22.18 or later to run the repository scripts with built-in TypeScript type stripping. The demo and the documentation site serve their browser scripts as plain JavaScript.

```sh
pnpm check          # Biome, types, build, Vitest coverage and packed-package check
pnpm test:package   # pack it as npm does, install it in an empty project, import every entry
PLAYWRIGHT_PORT=7126 pnpm test:demo      # build the demo and run all Playwright projects, including screenshots and axe
PLAYWRIGHT_PORT=7126 pnpm exec playwright test --project=device-desk   # one device's speed checks: docs/quality.md
pnpm test:readme    # run the examples of the README and of docs/ against the built package
pnpm catalogue      # after pnpm build: rewrite catalogue.json and src/catalogue.data.ts from the data, and keep the revision ledger (scripts/revisions.json)
pnpm catalogue --release   # at a release only: as pnpm catalogue, and stamps the revisions marked next with package.json's new version
pnpm docs:make      # rewrite what the docs make from the source: docs/strings-ja.md, docs/variants.md, docs/variants.ja.md, the tables of frames, units and limits
pnpm boards         # redraw the demo's sample boards (demo/boards-data.js) with Taisen Brackets, a development dependency, from scripts/boards-sources.ts
```

**A dimension is a published fact.** Every number in `src/geometry.ts` comes from a rulebook, a federation's diagram or a ballpark's published figures, and says where in `docs/sources.md`. A change to one cites its source and has a test that would have caught the old value. Nothing is copied from a drawing or a data set whose terms do not allow it.

**A ballpark is a list of distances.** `scripts/parks.data.json` holds each park's figures, the angle each is read at, and the article and revision they were read from; `pnpm exec node scripts/build-parks.ts` writes `src/parks.data.ts` from it. A new park adds an entry and its citation in `docs/references.md` and `NOTICE.md`. Distances only: no text, table or picture of an article is used.

**A soccer ground is a list of facts.** `scripts/grounds.data.json` holds each ground's names, place, years, capacity, pitch size and the English and Japanese articles and revisions they were read from; `scripts/grounds.editions.json` holds which grounds each World Cup used. `pnpm grounds` checks them and writes `src/grounds.data.ts`, `docs/grounds.md` and `docs/grounds.ja.md`, and `pnpm grounds:check` asks Wikidata (one request at a time) whether each item, label, coordinate and country agrees. A pitch size is only what the article's infobox gives for football and only if it is a size for international matches; a ground without one stays at the default and says why. A new ground adds its entry, its row in `NOTICE.md` and a line in `docs/references.md`. Never copy text from an article, and never read FIFA's own pages.

**A real venue is an outline and a few facts.** `scripts/venues.data.json` holds each venue's seats, number of tiers and kind of roof, each with the Wikidata item or the article and revision it was read from and whether a source says it (`documented`) or it is ours (`plausible`); `pnpm venues:fetch` keeps the raw answers of OpenStreetMap (ODbL), Wikidata and Wikipedia, dated, in `data-sources/venues/`, and `pnpm venues` writes `src/venues.data.ts` (the facts) and `src/venues.osm.data.ts` (OpenStreetMap's, apart, with its credit) from them. Nothing is read or copied from a team's, a ticket seller's or a venue's own seat map, and no mark of a team or a league is drawn. [The real venues](./docs/venues.md).

**The ground a crowd stands on is OpenStreetMap's.** `scripts/walk.data.json` lists the districts; `pnpm walk:fetch` asks Overpass once for each (350 metres round its venues, a pause after it) and keeps the raw answer, dated, in `data-sources/walk/`; `pnpm walk` makes `src/walk.data.ts` from it by the rules of `scripts/walk-rules.ts` (what a person may stand on, what stops a crowd, and how wide a line is), and `src/outside.raw.test.mts` holds the crowd to the raw answer. The data is ODbL 1.0 (credit `VENUE_ATTRIBUTION`) and never mixes with the CC0 files. `pnpm outside:cost` prints what a crowd costs. `pnpm osm-context` makes `src/osm.context.data.ts`, the buildings and streets of a district's `context`, from the same raw answer (`scripts/build-osm-context.ts`, with `scripts/osm-geometry.ts` shared with `pnpm walk`). [The crowd outside](./docs/outside.md).

**A drawing is a pure function of its options.** No clock, no random number, no counter: the same options give the same string, and a test holds it. An id inside a drawing comes from a hash of the options unless the caller gives one.

**Anything from outside is made safe.** Text is escaped, a colour passes `safeColour`, a logo address passes `safeLogo`. A new option that reaches the markup has a test with a hostile value.

**Words in English and Japanese.** The package's own words are in `src/strings.ts` and the demo's in `demo/words.js`, each key in both; a test holds the two to the same keys.

**Docs pages are single-language.** The README is the exception: it is the front page in English and Japanese in one file, every heading carrying both and every paragraph in English and then in Japanese. Every page of `docs/` is in one language: one page per language, made from one source where that is practical, the Japanese one named `<name>.ja.md`, and the two linked at the top with a line such as `日本語 · English`. No page mixes English and Japanese in a table or in its prose, and a demo switches language with a control. Proper nouns and code identifiers (an id such as `gear:judogi`, a constant) stay as they are on both pages, and a Japanese term that is itself the subject (the package's own name, a knot) may appear once on an English page as a quoted name. The exception is a page about the translations themselves (`docs/strings-ja.md`, a terminology reference), which may show both languages side by side. A test, `docs-language.test`, holds the docs to this and lists each exception with its reason.

### Versions, revisions and ids

From 1.0.0 the package follows [semantic versioning](https://semver.org/):

- **Patch**: fixes that do not change any drawing.
- **Minor**: new venues, surfaces and options, and venues redrawn (always listed in `CHANGELOG.md` and in `revisions.json`).
- **Major**: removing a venue id or an export, or a breaking change to the API.

Anyone who needs a frozen look pins an exact version. Old versions stay on npm and on the CDN, and old drawings are not kept inside the package.

- **A venue id is permanent.** Never remove one or rename one away: an id of `PARKS`, `GROUNDS`, `ARENAS`, `STADIUMS`, `VENUES` or `CIRCUITS`, and so of the catalogue's supported venues. To rename a venue, change its id and add the old id to `RENAMED_IDS` in `src/renamed.ts` (old id, then new id). The by-id lookups and the drawing's `park`, `ground`, `arena` and `stadium` options then give the venue it became, and `src/renamed.test.ts` shows what is held. The revisions move to the new id. `pnpm catalogue` refuses a released id that is neither a venue nor in that map. A venue the catalogue lists as working on or wanted is not yet a promise.
- **Revisions are counted, not typed.** A venue has no stored drawing, so `pnpm catalogue` draws each supported venue's reference drawing (`drawKyogijo` with the entry's `draw`, or `drawCircuit` for a circuit) from the built package and fingerprints it: the SHA-256 of the text without its `data-version` attributes and with the default ids written alike, the first 16 digits. `scripts/revisions.json` is the ledger: for each id, a list of `{ revision, version, hash }`. When a fingerprint changes, `pnpm catalogue` adds a revision marked `next`, and a drawing changed again before the release is still the one revision. Run `pnpm build` first, commit the ledger with the change, never edit it by hand, and list the redrawn venues, or the surface whose rules moved, under **Changed** in the changelog. A change that leaves the reference drawing as it was (a doc, a Japanese word, a replay) changes no revision.
- **At a release**, after the version is bumped and *Unreleased* is moved in `CHANGELOG.md`, run `pnpm build` and `pnpm catalogue --release`: it stamps each revision marked `next` with the new version and writes the version into `catalogue.json`, and a test fails until it is done. `pnpm build` writes the ledger into the package as `revisions.json`, with each venue's current revision, the version it first shipped in, and its history.
