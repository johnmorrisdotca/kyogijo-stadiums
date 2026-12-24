# TypeScript と Node

日本語 · [English](../typescript-and-node.md)

パッケージには型が付いています。描画にページは要らないので、サーバーやスクリプトでもブラウザーと同じ文字列が得られます。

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

## 型

図の指定には2つの型があります。`SurfaceOptions` は競技面だけの指定で、競技、リーグ、大きさ、テーマ、言語、見た目を持ちます。`ScoreOptions` はそれに試合の内容を加えたもので、2つのチーム、得点、状態、大会名、日付を指定します。`Sport` はすべての競技の名前の型で、実行時の `SPORTS` と同じ一覧です。ない競技を書くと、ページに空の図が出る前に、エディターがエラーにします。型の定義はパッケージに入っているので、別にインストールするものはありません。

パッケージは ES モジュールだけです。TypeScript では、パッケージの `exports` を読む `module` の設定（`nodenext` か `bundler`）を使ってください。そうしないと、`/mount` などのサブパスが見つかりません。

## サーバーで使う

`drawKyogijo` は、同じ指定なら同じ文字列を返します。そのため、応答は指定の内容ごとにキャッシュできます。`image/svg+xml` として送るか、そのまま HTML に入れてください。Node 22 以上が必要です。SNS のカードやメール向けに PNG が必要な場合は、`/png` の `toPNG` を使います。任意のパッケージ `@resvg/resvg-js` が必要です。[描画の方法](../../renderers.md#png)を見てください。

渡した文字（チーム名やラベル）は、図に入れる前にエスケープします。ロゴは、パッケージが受け付けるアドレスだけを使います。そのため、読む人が入力した名前がマークアップになることはありません。
