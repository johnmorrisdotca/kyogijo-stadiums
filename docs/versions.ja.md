# バージョン

日本語 · [English](versions.md)

1.0.0 から、[セマンティックバージョニング](https://semver.org/)に従います。

| バージョン | 変わること |
| --- | --- |
| パッチ（1.0.**1**） | 図が変わらない修正。 |
| マイナー（1.**1**.0） | 新しい会場、競技面、オプションと、描き直し。描き直した会場は必ず[変更履歴](../CHANGELOG.md)に名前を書き、`revisions.json` の `revision` を上げます。 |
| メジャー（**2**.0.0） | 会場の id やエクスポートの削除、または互換性のない API の変更。 |

会場の id は約束です。削除することはなく、使えなくなるような名前の変更もしません。名前を変えた場合、すべての検索と `park`、`ground`、`arena`、`stadium` のオプションで、古い id が同じ会場を見つけます。一覧は `RENAMED_IDS`（`/catalogue`）にあります。

会場に保存した図はなく、データから描きます。そのため対応する会場には基準の図があり、図が変わると `revision`（1、2、3…）が上がります。`revisedIn` は今の図が初めて出たバージョンです。どちらも `/catalogue` と `catalogue.json` の会場の項目にあり、`@johnmorrisdotca/kyogijo-stadiums/revisions.json` に全履歴があります。

```ts
import { catalogueById } from "@johnmorrisdotca/kyogijo-stadiums/catalogue";

const fenway = catalogueById("fenway-park");
console.log(fenway?.revision, typeof fenway?.revisedIn);
// 1 string
```

競技面のルールが変わると、その上に描くすべての会場が変わるので、それぞれに新しい改訂番号がつきます。図を今とまったく同じ見た目にしたいときは、範囲や `@1` ではなく、正確なバージョンを指定してください（`"@johnmorrisdotca/kyogijo-stadiums": "1.0.0"`、CDN のアドレスでは `kyogijo-stadiums@1.0.0`）。古いバージョンは npm と CDN に残ります。パッケージの中に古い図は入れていません。

## 対応するブラウザーと実行環境

ES モジュール、`:where()`、SVG 2 の画像の `href` に対応したブラウザーで動きます。Chrome と Edge 88、Safari 14、Firefox 78 で、どれも2021年以降のものです。カスタム要素には shadow DOM と `part` が必要です。描画の関数は Node 22 以降やほかの実行環境で動き、DOM に触れません。リリースの前には、毎回スマートフォンとパソコンの幅の Chromium と WebKit でデモを動かします。
