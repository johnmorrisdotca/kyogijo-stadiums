# 素の HTML と CDN

日本語 · [English](../html-and-cdn.md)

ビルドは要りません。CDN から読み込むモジュールのスクリプト1行で `<kyogijo-field>` 要素が定義され、タグを書いた場所に競技面が描かれます。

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

## タグで描けるもの

`sport` で競技面を選びます。`nhl`、`nba`、`nfl`、`soccer`、`curling`、プール、柔道の畳など、[43の競技面](../../surfaces.md)があります。チームは `away` と `home`、得点は `away-score` と `home-score`、試合の状態は `status` で指定します。`language="ja"` で図の言葉が日本語になります。`theme` は `auto`、`light`、`dark` のどれかです。`orientation="auto"` は、入れ物が縦長のときに競技面を縦長に描きます。得点を書かなければ、縮尺どおりの競技面だけになります。

自分のスクリプトで属性を書き換えると、図も変わります。得点を更新するために、ほかの呼び出しは要りません。要素はシャドウ DOM の中に描くので、ページのスタイルは中に入りません。`plate`、`home-score`、`badge` などの公開されているパーツは、外からスタイルを指定できます。大きさは画像と同じように、要素の幅か `max-width` で指定します。高さは競技面に合わせて決まります。

どちらのアドレスも、公開されたパッケージのファイルをそのまま配っています。CDN のほかに、こちらで動かし続けるサーバーはありません。サイトで `Content-Security-Policy` を送っている場合は、使う CDN からのスクリプトを許可するか、パッケージの `dist` フォルダーを自分のサーバーに置いて、そこの `element-define.js` を読み込んでください。

## 注意

- `<script type="module">` を使ってください。このパッケージは ES モジュールです。
- アドレスにはメジャーバージョン（`@1`）を書くので、新しいメジャーバージョンに勝手に切り替わることはありません。
- 属性は、オプションの名前をハイフンでつないだ形です。一覧は[埋め込みのガイド](embed-in-a-page.md)にあります。
