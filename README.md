<p align="center"><a href="https://johnmorrisdotca.github.io/kyogijo-stadiums/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kyogijo-stadiums/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/kyogijo-stadiums/main/docs/images/thumbnail.png" alt="Kyogijo Stadiums: a ballpark, an NHL rink and an NBA court, each drawn to scale as SVG." width="1200"></picture></a></p>

<h1 align="center">Kyogijo Stadiums <sub>競技場</sub></h1>

<p align="center"><strong>Sports surfaces as SVG, drawn to scale, with the score on them.</strong><br>
The surfaces of forty-three sports, from football and curling to the budō and the combat sports, each drawn from its rulebook or its published distances, with each team's name and logo on its side and the score in the middle, a lineup, stands and a crowd, a pageant of flags and a 3D view. Wide or tall, light or dark, a badge for a list, a helper for React, a custom element and a frame for a page that runs no script. One function, no dependencies.</p>

<p align="center" lang="ja"><strong>競技場を縮尺どおりの SVG で描き、得点を載せます。</strong><br>
アメリカンフットボールやカーリングから武道や格闘技まで、43の競技の競技面を、それぞれのルールブックや公表された距離をもとに描きます。各チームの名前とロゴをそれぞれの側に、得点を中央に表示し、選手の並び、スタンドと観客、旗の演出、3D 表示もあります。横長と縦長、明るい表示と暗い表示、一覧向けのバッジ、React 用の補助関数、カスタム要素、スクリプトを使わないページ向けのフレームがあります。関数1つで使え、依存パッケージはありません。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/kyogijo-stadiums/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/kyogijo-stadiums/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/kyogijo-stadiums"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/kyogijo-stadiums?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/kyogijo-stadiums/"><strong>Open the demo →</strong></a> · <a href="https://johnmorrisdotca.github.io/kyogijo-stadiums/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/kyogijo-stadiums/docs/gallery.html">Gallery</a> · <a href="./docs/compare.md">How it compares</a> · <a href="https://johnmorrisdotca.github.io/kyogijo-stadiums/api.html">API reference</a></p>

<p align="center" lang="ja"><a href="https://johnmorrisdotca.github.io/kyogijo-stadiums/"><strong>デモを開く →</strong></a> · <a href="https://johnmorrisdotca.github.io/kyogijo-stadiums/docs/">ドキュメント</a> · <a href="https://johnmorrisdotca.github.io/kyogijo-stadiums/docs/gallery.html">ギャラリー</a> · <a href="./docs/compare.md">ほかとの比較</a> · <a href="https://johnmorrisdotca.github.io/kyogijo-stadiums/api.html">API リファレンス</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kyogijo-stadiums/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kyogijo-stadiums/main/docs/images/hero-desk-light.webp" alt="The demo on a desk: an NHL rink drawn wide on an ice-blue background, the USA on the left, Canada on the right and the score 3 to 2, Final/OT, in the middle, with the controls beside it." width="640">
</picture>
<br><em>The demo on a desk: a rink, with the teams on their sides and the score in the middle.</em><br><em lang="ja">パソコンの画面のデモ。リンクの両側にチーム、中央に得点があります。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kyogijo-stadiums/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kyogijo-stadiums/main/docs/images/hero-phone-light.webp" alt="The demo on a phone: a football field standing tall under floodlight beams, Mexico's green end zone at the top and the USA's navy one at the bottom, and a score panel at midfield reading 27 to 24, Final." width="240">
</picture>
<br><em>On a phone the same surface stands tall, the words still upright.</em><br><em lang="ja">スマートフォンでは同じ競技面が縦長になり、文字は正しい向きのままです。</em>
</td>
</tr>
</table>

Kyogijo Stadiums draws the places a game is played on, with the score of the game on them: the teams at their ends, the score in the middle, a label for what it was. The surfaces are drawn to scale from the rulebooks: a football field has its hash marks where the rules put them, a ballpark its fence where its published distances put it.

Kyogijo Stadiums は、試合をする場所を、その試合の得点と一緒に描きます。両端にチーム、中央に得点、そして何の試合かを示すラベルが入ります。競技面はルールブックをもとに縮尺どおりに描きます。アメリカンフットボールのハッシュマークはルールが定める位置に、球場のフェンスは公表された距離の位置にあります。

## The showcase / 見本

Real buildings drawn in the outline OpenStreetMap maps for them, each with a plausible bowl of the seats, tiers and roof its sources give. In the rows of arenas, of halls and of districts the picture in the middle turns, slowly, and the others stand still; the other rows are still.

実在の建物を、OpenStreetMap に描かれた輪郭どおりに描き、出典の情報をもとに、それらしいすり鉢形の座席、段、屋根を加えています。アリーナ、会場、地区の列では、中央の図がゆっくり回り、ほかの図は止まっています。その他の列は、どの図も止まっています。

**Arenas and stadiums** ([real arenas](./docs/venues.md), [real stadiums](./docs/stadiums.md))

**アリーナとスタジアム**（[実在のアリーナ](./docs/venues.md)、[実在のスタジアム](./docs/stadiums.md)）

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kyogijo-stadiums/main/docs/images/venues-saddledome-3d-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kyogijo-stadiums/main/docs/images/venues-saddledome-3d-desk-light.webp" alt="The Scotiabank Saddledome in 3D with sample section numbers on two tiers of seats under its saddle roof." width="250">
</picture>
<br>Saddledome のブロック番号の例
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kyogijo-stadiums/main/docs/images/turning-venue-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kyogijo-stadiums/main/docs/images/turning-venue-desk-light.webp" alt="A real arena turning once round in 3D, slowly: Climate Pledge Arena in the outline of its building, two tiers of seats with a suite level of windows between them, and a darker concourse floor round the bowl." width="250">
</picture>
<br><em>Climate Pledge Arena, turning slowly</em><br><em lang="ja">ゆっくり回る Climate Pledge Arena</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kyogijo-stadiums/main/docs/images/stadiums-bc-place-3d-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kyogijo-stadiums/main/docs/images/stadiums-bc-place-3d-desk-light.webp" alt="BC Place's soccer pitch in 3D: two bowls of seats under a cable-supported roof with an opening." width="250">
</picture>
<br><em>BC Place under its cable-supported roof</em><br><em lang="ja">ケーブル支持の屋根の下の BC Place</em>
</td>
</tr>
</table>

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kyogijo-stadiums/main/docs/images/stadiums-lumen-clouds-3d-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kyogijo-stadiums/main/docs/images/stadiums-lumen-clouds-3d-desk-light.webp" alt="Lumen Field from a corner in 3D, under a cloudy sky." width="600">
</picture>
<br><em>Clouds above Lumen Field</em><br><em lang="ja">ルーメン・フィールドの上の雲</em>
</p>

[Look up from the corner of Lumen Field](https://johnmorrisdotca.github.io/kyogijo-stadiums/stadiums.html?stadium=lumen-field&view=3d&viewpoint=corner&roof=1&sky=clouds). Choose **Clouds** to see shade drift across the field, then turn on the lights to see the night sky.

[ルーメン・フィールドのコーナーから空を見上げてみましょう](https://johnmorrisdotca.github.io/kyogijo-stadiums/stadiums.html?stadium=lumen-field&view=3d&viewpoint=corner&roof=1&sky=clouds&lang=ja)。**雲あり**を選ぶと、雲の影がフィールドをゆっくり動きます。照明をつけると夜空に変わります。

Use `crowd: { real: true, sections: true }` to show sample section numbers in an NHL arena. [Try it in 2D](https://johnmorrisdotca.github.io/kyogijo-stadiums/venues.html?venue=honda-center&sections=1).

NHL アリーナの客席にブロック番号の例を表示するには、`crowd: { real: true, sections: true }` を指定します。[平面図で試す](https://johnmorrisdotca.github.io/kyogijo-stadiums/venues.html?venue=honda-center&sections=1&lang=ja)

**Surfaces** ([the surfaces](./docs/surfaces.md), [score and layout](./docs/score.md))

**競技面**（[競技面](./docs/surfaces.md)、[得点と配置](./docs/score.md)）

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kyogijo-stadiums/main/docs/images/football-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kyogijo-stadiums/main/docs/images/football-desk-light.webp" alt="A football field drawn wide under floodlight beams: Mexico's green end zone on the left with its flag and name, the USA's navy one on the right, the yard lines and numbers between, and the score panel at midfield reading 27 to 24." width="250">
</picture>
<br><em>A football field with the score at midfield</em><br><em lang="ja">中央に得点があるアメリカンフットボールのフィールド</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kyogijo-stadiums/main/docs/images/court-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kyogijo-stadiums/main/docs/images/court-desk-light.webp" alt="A basketball court in the two-tone look, in a warm glow: a pale floor with a deep blue key, centre circle and border, AUSTRALIA and JAPAN along the baselines, each flag and name on its half, and the score panel at centre court reading 108 to 112." width="250">
</picture>
<br><em>A basketball court in the two-tone look</em><br><em lang="ja">2色の見た目のバスケットボールコート</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kyogijo-stadiums/main/docs/images/ballpark-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kyogijo-stadiums/main/docs/images/ballpark-desk-light.webp" alt="The baseball field of Hanshin Koshien Stadium on royal purple: the outfield fence at its published distances, 95 metres at the lines and 118 in the alleys, the infield dirt, and a red and a navy dugout panel with Japan's and the USA's flags." width="250">
</picture>
<br><em>Hanshin Koshien Stadium, with its fence as published</em><br><em lang="ja">公表されたフェンスの阪神甲子園球場</em>
</td>
</tr>
</table>

See [a ten-pin lane in 2D and 3D](./docs/guides/bowling.md) with `drawBowlingLane`.

`drawBowlingLane` で描いた[テンピンボウリングのレーンの2Dと3Dの図](./docs/guides/ja/bowling.md)もあります。

More pictures, of halls and judging, circuits, districts and a game on the ice, are in [the showcase](./docs/showcase.md).

大会の会場と審判、サーキット、地区、氷の上の試合の画像は、[見本](./docs/showcase.ja.md)にあります。

Choose **Fly between venues** in [Seattle](https://johnmorrisdotca.github.io/kyogijo-stadiums/district.html?venues=t-mobile-park:mlb,lumen-field:nfl,climate-pledge-arena&mode=city&view=3d) or [Vancouver](https://johnmorrisdotca.github.io/kyogijo-stadiums/district.html?venues=bc-place:cfl,rogers-arena&mode=city&view=3d).

[シアトル](https://johnmorrisdotca.github.io/kyogijo-stadiums/district.html?venues=t-mobile-park:mlb,lumen-field:nfl,climate-pledge-arena&mode=city&view=3d&lang=ja)や[バンクーバー](https://johnmorrisdotca.github.io/kyogijo-stadiums/district.html?venues=bc-place:cfl,rogers-arena&mode=city&view=3d&lang=ja)で「会場の間を飛ぶ」を選んでください。

The documentation has [a gallery](https://johnmorrisdotca.github.io/kyogijo-stadiums/docs/gallery.html) of more than a thousand pictures, each drawn from the code beside it, with search, and the [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/) shows every one live.

ドキュメントには、1,000枚を超える図を検索できる[ギャラリー](https://johnmorrisdotca.github.io/kyogijo-stadiums/docs/gallery.html)があります。どの図も、横にあるコードから描いたものです。[デモ](https://johnmorrisdotca.github.io/kyogijo-stadiums/)では、すべての図を動く状態で見られます。

## In 30 seconds / 30秒で使う

```sh
npm install @johnmorrisdotca/kyogijo-stadiums
```

```ts
import { drawKyogijo } from "@johnmorrisdotca/kyogijo-stadiums";

const svg = drawKyogijo({
  sport: "nhl",
  away: { name: "USA", abbr: "USA", score: 3, color: "#1c3f7a" },
  home: { name: "Canada", abbr: "CAN", score: 2, color: "#d52b1e" },
  status: "final-ot",
  competition: "Cup Final, Game 7",
});
console.log(svg.startsWith("<svg"), svg.includes("USA 3, Canada 2"));
// true true
```

`svg` is a string of SVG: put it in a page with `innerHTML`, write it to a file, or send it in an email. With no build step at all:

`svg` は SVG の文字列です。`innerHTML` でページに入れることも、ファイルに書き出すことも、メールで送ることもできます。ビルドをまったくしない場合は、次のようにします。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kyogijo-stadiums@1/dist/element-define.js"></script>
<kyogijo-field sport="nhl" orientation="auto" away="USA" home="Canada" away-score="3" home-score="2" status="final-ot"></kyogijo-field>
```

## Who it is for / こんな方に

- **A results page or a stats site** that has a game's score and wants a picture of where it was played.
  <br>**結果のページや成績のサイト**。試合の得点があり、試合をした場所の図を添えたいときに使います。
- **A list of games** that needs a compact strip for each, small enough for a phone.
  <br>**試合の一覧**。スマートフォンに収まる小さな帯が、試合ごとに必要なときに使います。
- **Anyone drawing a rink, field, court or ballpark** for a poster or a lesson, with the dimensions right and the colours their own.
  <br>**ポスターや授業で、リンク、フィールド、コート、球場を描く方**。寸法は正しく、色は自由に選べます。
- **A site that uses a framework or none**: the drawing is a string, so it works from a server, a build step, a framework, a custom element or a frame.
  <br>**フレームワークを使うサイトも、使わないサイトも**。図は文字列なので、サーバー、ビルド、フレームワーク、カスタム要素、フレームのどれでも使えます。

## Features / 特長

- **Every ballpark and ground**: The 30 current MLB parks and 44 that MLB clubs have left, and the 12 home parks of Nippon Professional Baseball with eight other NPB grounds, each with its fence drawn from the distances published for it; 64 soccer grounds at their published sizes; 167 arenas. [Ballparks](./docs/ballparks.md), [grounds](./docs/grounds.md), [arenas](./docs/arenas.md).
  <br>**すべての球場とスタジアム**。今の MLB の球場30と、MLB の球団が使わなくなった44、日本プロ野球の本拠地12とそのほかの球場8を、公表された距離でフェンスを描きます。サッカースタジアム64か所は公表された大きさで、アリーナは167か所です。[球場](./docs/ballparks.ja.md)、[スタジアム](./docs/grounds.ja.md)、[アリーナ](./docs/arenas.md)。

The full list, from the surfaces and the venues to sound, feeds and the ways in, is in [features and parts](./docs/features.md).

競技面や会場から、音、データの読み込み、使い方まで、すべての一覧は[特長と中身](./docs/features.ja.md)にあります。

### What's in it / 中身

Each entry point, and what it holds, is in the table in [features and parts](./docs/features.md#whats-in-it); the full list is in [entry points](./docs/entry-points.md).

エントリーポイントとその中身は、[特長と中身](./docs/features.ja.md)の表にあります。すべての一覧は[エントリーポイント](./docs/entry-points.md)です。

## Guides / ガイド

Seventeen guides, each with a Japanese twin in [`docs/guides/ja/`](./docs/guides/ja/), written for someone using the package: every example is run against the built package by `pnpm test:readme` or `pnpm test:usage`, and the guides are held with the rest of the documentation by `pnpm docs:check`.

パッケージを使う人向けのガイドが17本あり、どれも [`docs/guides/ja/`](./docs/guides/ja/) に日本語版があります。すべての例はビルドしたパッケージに対して `pnpm test:readme` か `pnpm test:usage` で実行し、ガイドは `pnpm docs:check` でほかのドキュメントと一緒に確かめます。

[Getting started: a results page](./docs/guides/getting-started.md), [A score on a surface](./docs/guides/score-and-layout.md), [Looks, colours and dark mode](./docs/guides/looks-and-colours.md), [Embedding](./docs/guides/embed-in-a-page.md), [Plain HTML and CDNs](./docs/guides/html-and-cdn.md), [An iframe](./docs/guides/embed-in-an-iframe.md), [Vite and webpack](./docs/guides/bundlers.md), [TypeScript and Node](./docs/guides/typescript-and-node.md), [React, Vue, Svelte and Angular](./docs/guides/frameworks.md), [Ballparks, grounds, arenas and real venues](./docs/guides/real-venues.md), [Data on a surface](./docs/guides/data-on-a-surface.md), [The 3D view](./docs/guides/the-3d-view.md), [Draw a ten-pin bowling lane](./docs/guides/bowling.md), [Accessibility, English and Japanese](./docs/guides/accessibility-and-languages.md), [Architecture](./docs/guides/architecture.md), [Troubleshooting](./docs/guides/troubleshooting.md), [Upgrading](./docs/guides/upgrading.md).

[はじめに：結果ページを作る](./docs/guides/ja/getting-started.md)、[競技面にスコアを載せる](./docs/guides/ja/score-and-layout.md)、[見た目・色・ダークモード](./docs/guides/ja/looks-and-colours.md)、[埋め込み](./docs/guides/ja/embed-in-a-page.md)、[素の HTML と CDN](./docs/guides/ja/html-and-cdn.md)、[iframe で埋め込む](./docs/guides/ja/embed-in-an-iframe.md)、[Vite と webpack](./docs/guides/ja/bundlers.md)、[TypeScript と Node](./docs/guides/ja/typescript-and-node.md)、[React、Vue、Svelte、Angular での使い方](./docs/guides/ja/frameworks.md)、[球場、スタジアム、アリーナ、実在の会場](./docs/guides/ja/real-venues.md)、[競技面の上のデータ](./docs/guides/ja/data-on-a-surface.md)、[3D 表示](./docs/guides/ja/the-3d-view.md)、[テンピンボウリングのレーンを描く](./docs/guides/ja/bowling.md)、[アクセシビリティ、英語と日本語](./docs/guides/ja/accessibility-and-languages.md)、[設計](./docs/guides/ja/architecture.md)、[困ったとき](./docs/guides/ja/troubleshooting.md)、[アップグレード](./docs/guides/ja/upgrading.md)。

What each guide is for is in [features and parts](./docs/features.md#the-guides).

各ガイドの内容は[特長と中身](./docs/features.ja.md#ガイド)にあります。

## Use it in your project / プロジェクトで使う

### Install / インストール

```sh
npm install @johnmorrisdotca/kyogijo-stadiums
# or: pnpm add @johnmorrisdotca/kyogijo-stadiums
# or: yarn add @johnmorrisdotca/kyogijo-stadiums
```

It needs Node 22 or later on a server, and any current browser. It is plain ES modules, with types, and on the CDNs once on npm: `https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kyogijo-stadiums@1/+esm` is the package as one module for the browser.

サーバーでは Node 22 以降、ブラウザーでは今のブラウザーが必要です。型つきのふつうの ES モジュールで、npm に公開されると CDN でも使えます。`https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kyogijo-stadiums@1/+esm` は、パッケージをブラウザー向けの1つのモジュールにしたものです。

### Four ways in / 4つの使い方

A string of SVG, a container in the browser, a custom element or a frame: [the four ways in](./docs/features.md#four-ways-in).

SVG の文字列、ブラウザーの入れ物、カスタム要素、フレームの[4つの使い方](./docs/features.ja.md)があります。

Each is shown with its code in [getting started](./docs/getting-started.md); React, Vue and Svelte are below.

それぞれのコードは[はじめに](./docs/getting-started.md)にあります。React、Vue、Svelte は下にあります。

## Examples / 使用例

The most used few; [the recipes](./docs/examples.md) have the rest. Each example is run against the built package by `pnpm test:readme`.

よく使うものをいくつか紹介します。ほかは[コード例](./docs/examples.md)にあります。どの例も `pnpm test:readme` でビルドしたパッケージに対して実行します。

### A score on the rink / リンクの上の得点

```ts
import { drawKyogijo } from "@johnmorrisdotca/kyogijo-stadiums";

const svg = drawKyogijo({
  sport: "nhl",
  away: { name: "USA", abbr: "USA", score: 3, color: "#1c3f7a" },
  home: { name: "Canada", abbr: "CAN", score: 2, color: "#d52b1e" },
  status: "final-ot",
  competition: "Cup Final, Game 7",
  date: "June 24",
});
console.log(svg.includes("Cup Final, Game 7"), svg.includes("Final/OT"));
// true true
```

### A bare surface, and tall for a phone / 競技面だけと、スマートフォン向けの縦長

```ts
import { drawKyogijo, drawSurface } from "@johnmorrisdotca/kyogijo-stadiums";

// No teams: just the NFL field at its true shape, 120 by 53⅓ yards with 12 feet of ground round it.
console.log(/viewBox="-12 -12 384 184"/.test(drawSurface({ sport: "nfl" })));
// true
const game = { away: { name: "Mexico", score: 27 }, home: { name: "USA", score: 24 }, status: "final" };
const wide = drawKyogijo({ sport: "nfl", ...game, orientation: "landscape" });
const tall = drawKyogijo({ sport: "nfl", ...game, orientation: "portrait" });
const box = (svg: string) => /viewBox="[^ ]+ [^ ]+ ([^ ]+) ([^ "]+)"/.exec(svg)!.slice(1).map(Number);
console.log(box(wide), box(tall));
// [ 384, 184 ] [ 184, 384 ]
```

[The surfaces](./docs/surfaces.md) lists the forty-three, with their sizes and what is drawn; [score and layout](./docs/score.md) has the options of a score, a strip and a compact card.

43の競技面と、その大きさ、描く内容は[競技面](./docs/surfaces.md)に、得点、帯、小さなカードのオプションは[得点と配置](./docs/score.md)にあります。

### A ballpark, by name / 名前で球場を指定する

```ts
import { PARKS, drawKyogijo } from "@johnmorrisdotca/kyogijo-stadiums";

const park = PARKS["hanshin-koshien-stadium"];
console.log(park.name, park.nameJa, park.points.length);
// Koshien Stadium 甲子園球場 5
const svg = drawKyogijo({ sport: "mlb", park: "hanshin-koshien-stadium", language: "ja" });
console.log(svg.includes("甲子園球場のグラウンド"), svg.includes("阪神甲子園球場のグラウンド"), svg.includes("正式名称は阪神甲子園球場です"));
// true false true
```

### A court of your own look / 自分の見た目のコート

```ts
import { COURT_THEMES, drawKyogijo } from "@johnmorrisdotca/kyogijo-stadiums";

const svg = drawKyogijo({
  sport: "nba",
  court: { ...COURT_THEMES.twoTone, baselineText: ["SUMMIT PEAKS", "METRO BOLTS"], paintThreePoint: true },
});
console.log(svg.includes("--ky-key:#1e4f8f"), svg.includes("METRO BOLTS"));
// true true
```

The five court looks, the eight looks of every sport and every colour property are in [theming](./docs/theming.md).

5つのコートの見た目、全競技の8つの見た目、すべての色の指定は[テーマと色](./docs/theming.md)にあります。

### Turn it, and see the net / 回して、ネットを見る

```ts no-run
import { mountKyogijoTurn } from "@johnmorrisdotca/kyogijo-stadiums/turn";

const view = mountKyogijoTurn(document.querySelector("#court")!, { sport: "volleyball", status: "live" }, { preset: "end" });
view.preset("corner");
view.setDirection("clockwise"); // the auto-turn goes the other way (`direction` in the settings says it at the start)
```

```ts
import { turnMarkup, uprightsFor } from "@johnmorrisdotca/kyogijo-stadiums/turn";

const { items } = uprightsFor({ sport: "volleyball" }, { netHeight: "women" });
const html = turnMarkup({ sport: "volleyball" }, { preset: "end" });
console.log(items.map((item) => item.kind).join(), html.includes("preserve-3d"));
// net,netposts,antennae false
```

A drag, a swipe, the keys or four viewpoints turn it: [the 3D view](./docs/turn.md).

ドラッグ、スワイプ、キー、4つの視点で回せます。[3D 表示](./docs/turn.md)をご覧ください。

In 3D, open the [pool cutaway](./docs/pools.md#pools-in-3d) to see the lane lines below the water. Add [stands and lights](./docs/turn.md#a-generic-venue) or try [celebration lighting](./docs/venues.md#celebration) in an arena.

3Dの[プールの断面表示](./docs/pools.md#pools-in-3d)で、水面の下のレーンラインが見えます。[観客席と照明](./docs/turn.md#a-generic-venue)を加えたり、アリーナで[お祝いの照明](./docs/venues.md#celebration)を試したりできます。

### From the stands / 観客席から

Choose a level and side in 3D. The address keeps your choice. [See the rink from the second level](https://johnmorrisdotca.github.io/kyogijo-stadiums/?sport=nhl&view=3d&seat=2-top#try) or [look down the court from behind the basket](https://johnmorrisdotca.github.io/kyogijo-stadiums/?sport=nba&view=3d&seat=2-left#try).

3D 表示で階と位置を選ぶと、選んだ席がアドレスに残ります。[2階席からリンクを見る](https://johnmorrisdotca.github.io/kyogijo-stadiums/?lang=ja&sport=nhl&view=3d&seat=2-top#try)・[ゴールの後ろからコートを見る](https://johnmorrisdotca.github.io/kyogijo-stadiums/?lang=ja&sport=nba&view=3d&seat=2-left#try)

### The element in a page / ページに要素を置く

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kyogijo-stadiums@1/dist/element-define.js"></script>

<!-- score is home-away; home-score and away-score say it the other way -->
<kyogijo-field sport="nba" size="compact" orientation="auto"
  home="Japan" away="Australia" score="112-108"
  home-color="#c2410c" away-color="#14233f" status="final"></kyogijo-field>
```

The attributes are the options' names in kebab case, and the parts you can style are listed in [getting started](./docs/getting-started.md#3-a-custom-element).

属性はオプションの名前をハイフンでつないだ形です。見た目を変えられる部分は[はじめに](./docs/getting-started.md#3-a-custom-element)にあります。

### In React / React で使う

```tsx no-run
import React from "react";
import { createKyogijo, kyogijoProps } from "@johnmorrisdotca/kyogijo-stadiums/react";

// A component made from your React, which measures its box for orientation="auto":
const Kyogijo = createKyogijo(React);
export const Game = () => (
  <Kyogijo sport="nhl" orientation="auto" away={{ name: "USA", score: 3 }} home={{ name: "Canada", score: 2 }} status="final" />
);

// Or props to spread onto your own element; nothing here imports React:
export const Plain = () => <div {...kyogijoProps({ sport: "nba" })} />;
```

### In Vue / Vue で使う

```vue
<script setup>
import "@johnmorrisdotca/kyogijo-stadiums/element/define";
</script>

<template>
  <kyogijo-field sport="nfl" orientation="auto" away="Mexico" home="USA" away-score="27" home-score="24" status="final" />
</template>
```

Tell Vue the tag is a custom element with `compilerOptions.isCustomElement: (tag) => tag === "kyogijo-field"`.

このタグがカスタム要素であることは、`compilerOptions.isCustomElement: (tag) => tag === "kyogijo-field"` で Vue に伝えます。

### In Svelte / Svelte で使う

```svelte
<script>
  import "@johnmorrisdotca/kyogijo-stadiums/element/define";
  import { drawKyogijo } from "@johnmorrisdotca/kyogijo-stadiums";
  export let home = 0;
  export let away = 0;
  $: svg = drawKyogijo({ sport: "nhl", away: { name: "USA", score: away }, home: { name: "Canada", score: home } });
</script>

<!-- the string of SVG, or the element: either works -->
{@html svg}
<kyogijo-field sport="nhl" away="USA" home="Canada" away-score={away} home-score={home} />
```

A page that moves (`mountKyogijo`), a file written on a server and a frame for a page with no script are in [getting started](./docs/getting-started.md), and every framework below has its own [guide](./docs/guides/frameworks.md).

動くページ（`mountKyogijo`）、サーバーで書き出すファイル、スクリプトのないページ向けのフレームは[はじめに](./docs/getting-started.md)にあります。下の各フレームワークには、それぞれの[ガイド](./docs/guides/ja/frameworks.md)もあります。

### In Angular / Angular で使う

```ts no-check
import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "@johnmorrisdotca/kyogijo-stadiums/element/define";

@Component({
  selector: "app-game",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<kyogijo-field sport="nhl" orientation="auto" away="USA" home="Canada" [attr.away-score]="away" [attr.home-score]="home"></kyogijo-field>`,
})
export class GameComponent {
  away = 3;
  home = 2;
}
```

### From a CDN, as a module / CDN からモジュールとして使う

```html
<div id="game"></div>
<script type="module">
  import { drawKyogijo } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kyogijo-stadiums@1/+esm";
  document.querySelector("#game").innerHTML = drawKyogijo({ sport: "nba", away: { name: "Australia", score: 108 }, home: { name: "Japan", score: 112 }, status: "final" });
</script>
```

### With a bundler and TypeScript / バンドラーと TypeScript で使う

```ts
import { SPORTS, drawKyogijo, type ScoreOptions, type Sport } from "@johnmorrisdotca/kyogijo-stadiums";

// The options are typed, so an editor lists the sports, the statuses and every option with its doc comment; a sport is one of SPORTS.
const sport: Sport = "nhl";
const game: ScoreOptions = { sport, home: { name: "Japan", score: 7 }, away: { name: "Canada", score: 5 }, status: "final" };
console.log(SPORTS.includes(sport), drawKyogijo(game).includes("Canada 5, Japan 7"));
// true true
```

A bundler (Vite, webpack, esbuild or Rollup) needs nothing set: each entry is its own file, so `import ... from "@johnmorrisdotca/kyogijo-stadiums/parks"` brings in the parks and nothing else.

バンドラー（Vite、webpack、esbuild、Rollup）には何も設定は要りません。エントリーごとに別のファイルなので、`import ... from "@johnmorrisdotca/kyogijo-stadiums/parks"` で入るのは球場だけです。

```ts no-check
// vite.config.ts: nothing is needed for the package. Tell Vue the tag is a custom element, if you use it.
import vue from "@vitejs/plugin-vue";

export default { plugins: [vue({ template: { compilerOptions: { isCustomElement: (tag: string) => tag === "kyogijo-field" } } })] };
```

### In a frame, with no script of your own / スクリプトを書かずにフレームで使う

```html
<iframe
  src="https://johnmorrisdotca.github.io/kyogijo-stadiums/embed.html?sport=nhl&away=USA&home=Canada&ascore=3&hscore=2&status=final-ot"
  title="USA 3, Canada 2, Final/OT"
  loading="lazy"
  style="width:100%;aspect-ratio:2.3;border:0"
></iframe>
```

### On a server / サーバーで使う

```js no-run
import { createServer } from "node:http";
import { drawKyogijo } from "@johnmorrisdotca/kyogijo-stadiums";

// An image address: the same options give the same bytes, so a CDN can keep it.
createServer((request, response) => {
  const sport = new URL(request.url ?? "/", "http://localhost").searchParams.get("sport") === "nba" ? "nba" : "nhl";
  response.writeHead(200, { "content-type": "image/svg+xml", "cache-control": "public, max-age=3600" });
  response.end(drawKyogijo({ sport, away: { name: "USA", score: 3 }, home: { name: "Canada", score: 2 }, status: "final" }));
}).listen(7125);
```

### Shots on the rink, in the provider's numbers / 提供元の数値でリンクのシュートを描く

```ts
import { drawKyogijo } from "@johnmorrisdotca/kyogijo-stadiums";
import { zoneAt } from "@johnmorrisdotca/kyogijo-stadiums/zones";

// The NHL API's numbers are feet from centre ice: `from` puts them on the rink, and `zoneAt` says where one is by the rules.
const shots = [{ x: 69, y: 22, team: "home", outcome: "goal" }, { x: -61, y: 12, team: "away", outcome: "blocked" }];
const svg = drawKyogijo({ sport: "nhl", layers: [{ kind: "points", name: "shots", from: "nhl-api", data: shots }] });
console.log(svg.includes("2 shots"), zoneAt("nhl", [69, 22], { frame: "nhl-api" }).subzone);
// true faceoff-circle
```

### In Japanese / 日本語で使う

```ts
import { describe, drawKyogijo } from "@johnmorrisdotca/kyogijo-stadiums";

const game = { sport: "nhl", away: { name: "USA", score: 3 }, home: { name: "Canada", score: 2 }, status: "final" } as const;
console.log(describe({ ...game, language: "ja" }).title, drawKyogijo({ ...game, language: "ja" }).includes("試合終了"));
// USA 3、Canada 2、試合終了 true
```

### As data, for d3, a canvas, GeoJSON or a PNG / d3、canvas、GeoJSON、PNG 向けのデータ

```ts
import { sceneToGeoJSON } from "@johnmorrisdotca/kyogijo-stadiums/geojson";

// The same drawing as features, in feet from the left end of the rink.
const features = sceneToGeoJSON({ sport: "nhl", id: "rink" });
console.log(features.type, features.features.length > 10);
// FeatureCollection true
```

```js no-run
import { writeFileSync } from "node:fs";
import { toPNG } from "@johnmorrisdotca/kyogijo-stadiums/png";

// Needs the optional package @resvg/resvg-js; without it the call says so (PNG_PEER_MISSING).
writeFileSync("rink.png", await toPNG({ sport: "nhl", away: { name: "USA", score: 3 }, home: { name: "Canada", score: 2 }, status: "final" }, { width: 1200 }));
```

## API / API リファレンス

The [API reference](https://johnmorrisdotca.github.io/kyogijo-stadiums/api.html) lists every export of every entry point with its signature and doc comment, made from the source by `pnpm site`. [Entry points](./docs/entry-points.md) says what each holds: the main one draws, the data and geometry ones stand apart, and `/mount`, `/turn`, `/react`, `/element` and `/element/define` put a drawing in a page.

[API リファレンス](https://johnmorrisdotca.github.io/kyogijo-stadiums/api.html)には、すべてのエントリーポイントの全エクスポートが、シグネチャとドキュメントコメントつきで並びます。`pnpm site` がソースから作ります。それぞれの中身は[エントリーポイント](./docs/entry-points.md)にあります。メインは図を描き、データと図形のエントリーは独立していて、`/mount`、`/turn`、`/react`、`/element`、`/element/define` は図をページに置きます。

Every function is pure: it returns new values and never changes what it was given.

どの関数も純粋で、新しい値を返し、受け取った値は変えません。

## Theming / テーマ

Nothing is branded. The drawing is coloured by custom properties on its `svg`, with a light set and a dark set that follow the device (or `data-theme`, or `theme` in the options); a page's own rule always wins. Each property is listed in [theming](./docs/theming.md).

ブランドの色はついていません。図の色は `svg` のカスタムプロパティで決まり、端末の設定（または `data-theme` やオプションの `theme`）に合わせて明るい色と暗い色があります。ページ側の指定がいつも優先されます。すべてのプロパティは[テーマと色](./docs/theming.md)にあります。

## Versions / バージョン

From 1.0.0 the package follows [semantic versioning](https://semver.org/). Venue ids are never removed. What each release may change, the drawing revisions and how to pin a version are in [versions](./docs/versions.md).

1.0.0 から、[セマンティックバージョニング](https://semver.org/)に従います。会場の id は削除しません。各リリースで変わること、図の改訂番号、バージョンの固定方法は[バージョン](./docs/versions.ja.md)にあります。

## Limits / 制限

Each is held by a test: forty-three sports, ten soccer pitches and ten providers, 94 ballparks, 64 grounds, six units, forty-eight frames, a drawing of under 22 kB. The table, made from the code, is [limits](./docs/limits.md).

どれもテストで確かめています。43の競技、10種のサッカーピッチと10の提供元、94の球場、64のスタジアム、6つの単位、48の座標系、22 kB 未満の図です。コードから作る表は[制限](./docs/limits.md)にあります。

## Race replays / レースの再生

Play a 100, 200 or 400 m run or a swim in a 50 m pool. Give each athlete a lane and a finish time. Add reactions and splits when you have them. The clock and results follow the race, and the player labels the estimated motion. [Watch the two made-up meetings](https://johnmorrisdotca.github.io/kyogijo-stadiums/?lang=en#lane-player) · [Read the results format](./docs/results.md)

陸上の100m、200m、400mや、50mプールでの競泳を再生できます。選手ごとにレーンとタイムを指定します。反応時間や途中時間があれば、それも加えます。レースに合わせて時計と結果が更新され、選手の動きが推定であることを表示します。[架空の2つの大会を見る](https://johnmorrisdotca.github.io/kyogijo-stadiums/?lang=ja#lane-player) · [記録の形式を読む](./docs/results.ja.md)

The 100 m sprint and the 200 m swim each play for over ten minutes. Watch the heats, semifinals and final in order or choose a race. Switch between 2D and 3D and slow the last 20 m on the track.

陸上100mと競泳200mは、どちらも通して再生すると10分以上かかります。予選、準決勝、決勝を順番に見ることも、レースを選ぶこともできます。2Dと3Dを切り替えられます。陸上では最後の20mをスロー再生できます。

## Accessibility / アクセシビリティ

- Each drawing is an `img` with a `<title>` and a `<desc>` that say the teams, the score, the surface and the result, in English or Japanese.
  <br>どの図も `img` で、`<title>` と `<desc>` がチーム、得点、競技面、結果を英語か日本語で伝えます。
- A score is also text, words stay upright when the surface lies tall, colour is never the only sign, and each data layer has a table for a screen reader.
  <br>得点は文字でも分かり、競技面が縦長のときも言葉は正しい向きです。色だけで伝えることはなく、データの各レイヤーには読み上げソフト向けの表があります。
- Nothing moves by itself: a replay plays when asked, steps for a reader who prefers reduced motion, and pauses when the page is hidden.
  <br>勝手には動きません。リプレイは操作したときだけ再生し、動きを減らす設定の人には1こまずつ進み、ページが隠れると止まります。

The rest is in [accessibility](./docs/accessibility.md).

そのほかは[アクセシビリティ](./docs/accessibility.md)にあります。

## Browser and runtime support / 対応するブラウザーと実行環境

Any browser with ES modules, from 2021 on, and Node 22 or later. The exact versions are in [versions](./docs/versions.md#browser-and-runtime-support).

ES モジュールに対応した2021年以降のブラウザーと、Node 22 以降で動きます。くわしいバージョンは[バージョン](./docs/versions.ja.md)にあります。

## Languages / 言語

English, Japanese and French (`language` is `en`, `ja` or `fr`). What is translated and what is not yet: [languages](./docs/features.md#languages).

英語、日本語、フランス語があります（`language` は `en`、`ja`、`fr`）。翻訳済みのものとまだのものは[言語](./docs/features.ja.md)にあります。

## Roadmap / 今後の予定

Not here yet: more surfaces, more real venues and more charts. The list is in [the roadmap](./docs/features.md#roadmap).

まだないのは、さらに多くの競技面、実在の会場、図表です。一覧は[今後の予定](./docs/features.ja.md)にあります。

## Architecture / 構成

The drawing is plain functions over plain data with no DOM and no dependency. The dimensions are in one file, the ballparks are generated from a reviewed list, and each surface is a function that returns its markup and the places the teams and the score go. Every entry point stands apart. The files are in [architecture](./docs/architecture.md).

図は、DOM も依存パッケージもなく、ふつうのデータをふつうの関数で描きます。寸法は1つのファイルにあり、球場は確認済みの一覧から生成します。各競技面は、マークアップと、チームと得点を置く場所を返す関数です。どのエントリーポイントも独立しています。ファイルの一覧は[構成](./docs/architecture.md)にあります。

## The name / 名前の由来

*Kyogijo* (競技場, kyōgijō, きょうぎじょう) is Japanese for a sports ground, the place a contest is held, written with 競技, "contest", and 場, "place". "Stadiums" is added in English so that the name says what it draws. The long vowels are written without a macron, as in the other packages of the family.

競技場（きょうぎじょう）は、試合をする場所を表す日本語で、「競技」と「場」からできています。何を描くかが名前で分かるように、英語の "Stadiums" を加えています。ローマ字の長音は、仲間のほかのパッケージと同じように、記号をつけずに書きます。

## Where it comes from, and where it is used / 出どころと使われている場所

Kyogijo Stadiums was made for [SPX Stats](https://spxn.com), the historical record of the NHL, NBA, MLB, NFL and CFL, to show the score of a game or a championship on the surface it was played on, with each team's name and logo at its side. Its Japanese names and parks are there because the same author makes a Japanese study app and a site for Japanese board games.

Kyogijo Stadiums は、NHL、NBA、MLB、NFL、CFL の歴史記録サイト [SPX Stats](https://spxn.com) のために作りました。試合や優勝決定戦の得点を、試合をした競技面の上に、各チームの名前とロゴと一緒に表示します。日本語の名前と日本の球場があるのは、同じ作者が日本語の学習アプリと日本のボードゲームのサイトを作っているためです。

### Used by / 使っているもの

- [SPX Stats](https://spxn.com), planned, for the score of a game or a championship.
  <br>[SPX Stats](https://spxn.com)：試合や優勝決定戦の得点に使う予定です。

Using Kyogijo Stadiums in something? Open an *Add my project* issue and we will add you.

Kyogijo Stadiums を使っているものがあれば、*Add my project* の issue を開いてください。一覧に加えます。

### The family / ファミリー

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Kyogijo Stadiums is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Kyogijo Stadiums は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Kyogijo Stadiums.** All the demos share one header and footer and link to each other.

**このパッケージは Kyogijo Stadiums です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Development / 開発

```sh
pnpm install
pnpm check   # Biome, strict types, the build, Vitest coverage and the packed package
pnpm site    # build the demo and the docs site into site/, as the Pages workflow publishes it
```

The other commands, the browser tests and the screenshots are in [CONTRIBUTING.md](./CONTRIBUTING.md#commands-and-rules).

そのほかのコマンド、ブラウザーでのテスト、スクリーンショットについては [CONTRIBUTING.md](./CONTRIBUTING.md#commands-and-rules)（英語）にあります。

## Contributing / 開発に参加する

See [CONTRIBUTING.md](./CONTRIBUTING.md).

[CONTRIBUTING.md](./CONTRIBUTING.md) をご覧ください。

Please follow the [code of conduct](./CODE_OF_CONDUCT.md). Text, a colour or a logo address that gets out of the drawing, or a name that makes it run for a very long time, is for the [security policy](./SECURITY.md), not a public issue.

[行動規範](./CODE_OF_CONDUCT.md)を守ってください。文字、色、ロゴのアドレスが図の外に抜け出す問題や、名前のせいで処理がとても長く続く問題は、公開の issue ではなく、[セキュリティ方針](./SECURITY.md)に従って知らせてください。

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md).

[CHANGELOG.md](./CHANGELOG.md) をご覧ください。

## Licence / ライセンス

The code is [MIT](./LICENSE) © John Morris. The ballparks' fence distances are facts published in Wikipedia's articles, re-expressed as numbers, with each article and revision cited in [NOTICE.md](./NOTICE.md) (shipped in the package) and [docs/references.md](./docs/references.md). The surfaces' dimensions are facts from the rulebooks and diagrams, cited in [docs/sources.md](./docs/sources.md).

コードは [MIT](./LICENSE) © John Morris です。球場のフェンスの距離は、Wikipedia の記事に公表されている事実を数値にしたもので、各記事と版は [NOTICE.md](./NOTICE.ja.md)（パッケージに含まれます）と [docs/references.md](./docs/references.md) に記しています。競技面の寸法は、ルールブックと図にある事実で、[docs/sources.md](./docs/sources.md) に記しています。

What each kind of data was made from, and its terms, is in [data and terms](./docs/data-and-terms.md).

データの種類ごとの、もとにしたものと条件は[データの出どころと条件](./docs/data-and-terms.ja.md)にあります。
