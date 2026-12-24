# Vite と webpack

日本語 · [English](../bundlers.md)

パッケージをインストールします。

```sh
npm install @johnmorrisdotca/kyogijo-stadiums
```

バンドラーの設定は要りません。エントリーごとに別のファイルなので、`/parks` をインポートしたときに入るのは球場だけです。

## Vite

ページです。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kyogijo Stadiums with Vite</title>
  </head>
  <body>
    <div id="board" style="max-width: 480px"></div>
    <script type="module" src="./main.ts"></script>
  </body>
</html>
```

スクリプトです。

```ts no-check
import { mountKyogijo } from "@johnmorrisdotca/kyogijo-stadiums/mount";

// <div id="board" style="max-width: 480px"></div>
mountKyogijo(document.getElementById("board")!, {
  sport: "nhl",
  away: { name: "USA", score: 3 },
  home: { name: "Canada", score: 2 },
  status: "final",
});
```

## webpack

スクリプトが自分で枠を作るので、ページ側の HTML は要りません。

```js no-check
import { mountKyogijo } from "@johnmorrisdotca/kyogijo-stadiums/mount";

const box = document.createElement("div");
box.style.maxWidth = "480px";
document.body.append(box);
mountKyogijo(box, { sport: "nba", away: { name: "Australia", score: 108 }, home: { name: "Japan", score: 112 }, status: "final" });
```

設定ファイルです。

```js no-check
import { fileURLToPath } from "node:url";

export default {
  mode: "production",
  entry: "./src/index.js",
  output: { path: fileURLToPath(new URL("./dist", import.meta.url)), filename: "main.js" },
};
```

## ページに入るもの

パッケージは依存のない ES モジュールで、ビルドには Node 22 以上が必要です。メインのエントリーは競技面と得点を描きます。大きいデータは別のエントリーに分けてあるので、インポートしたときだけ読み込まれます。球場は `/parks`、サッカースタジアムは `/grounds`、アリーナは `/arenas` です。`/mount` は要素の中に描き、要素の大きさに合わせます。`/element-define` は `<kyogijo-field>` を登録します。インポートするだけでよく、関数を呼ぶ必要はありません。パッケージには副作用のあるファイルの一覧が指定されているので、バンドラーは使わないものを取り除き、この登録は残します。すべてのエントリーは[エントリーポイント](../../entry-points.md)にあります。

旗とエンブレムは差し込み式です。描画を受け持つパッケージをページ側から渡すと、図に表示されます。旗の [Hata](https://github.com/johnmorrisdotca/hata) は任意の peer 依存なので、旗を使う人だけがインストールします。

## 図が出ないとき

幅のない要素には、描く場所がありません。入れ物に幅か `max-width` を指定してください。サーバー側でビルドする場合は、`mountKyogijo` をブラウザーで動くコードに置き、ページのない場所では `drawKyogijo` を使います。ほかのよくある原因は[困ったとき](troubleshooting.md)にあります。
