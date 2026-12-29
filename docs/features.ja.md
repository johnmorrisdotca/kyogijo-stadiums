# 特長と中身

日本語 · [English](features.md)

- **43の競技面を縮尺どおりに**。それぞれルールブックや公表された距離をもとに描き、リーグごとの違い（48種）もあります。アメリカンフットボールのフィールド、NHL のリンク、NBA のコート、サッカー、野球、カーリング、ネット型とラケット型の12競技、プール、陸上競技、スケート、フィールド競技、武道、MMA のケージ、リングとマットです。[競技面](surfaces.md)、[出典](sources.md)。
- **競技面の上の得点**。各チームの名前とロゴをそれぞれの側に、得点を中央に置きます。横長と縦長、一覧向けの小さなバッジ、試合の状況も表示できます。[得点と配置](score.md)、[試合の状況](situation.md)。
- **すべての球場とスタジアム**。今の MLB の球場30と、MLB の球団が使わなくなった44、日本プロ野球の本拠地12とそのほかの球場8を、公表された距離でフェンスを描きます。サッカースタジアム64か所は公表された大きさで、アリーナは167か所です。[球場](ballparks.ja.md)、[スタジアム](grounds.ja.md)、[アリーナ](arenas.md)。
- **会場のカタログ**。今描ける会場、作成中の会場、追加したい会場のすべて（今季の NBA、MLB、NFL、CFL、NHL の全会場、世界のサッカー、クリケット、ラグビー、オリンピック、F1 など）を収録しています。id、英語と日本語の名前、Wikidata の項目があり、[JSON ファイル](https://johnmorrisdotca.github.io/kyogijo-stadiums/catalogue.json)と型つきのエントリーで使えます。`findCatalogue` で、名前や会場の種類から探せます（`CATALOGUE_TAGS`、`catalogueTagCounts`）。[会場カタログ](catalogue.ja.md)。
- **実在の会場**。建物の輪郭どおりのアリーナとスタジアム、複数の会場を1枚にまとめた地区、観客席と外の人出です。[球場](ballparks.ja.md)、[会場](venues.md)、[地区](district.md)。
- **3D 表示**。どの競技面や会場も、マウス、タッチ、キーで回せます。屋根と壁を切り替えられ、端末に合わせた画質があります。[3D 表示](turn.md)、[画質](quality.md)。
- **サーキット**。有名なレースコースを OpenStreetMap の形で描きます。最初はラスベガス・ストリップ・サーキットで、コーナーに番号があり、ピットの建物は立体です。架空の車20台がレースの全距離を走る模擬レースもあり、レース時計、順位表、1倍、10倍、60倍の速さを使えます。T-Mobile Arena の隣の地区の地面では、ストリップの中で、Sphere、High Roller、Fountains of Bellagio と一緒にレースが走ります。[サーキット](circuits.ja.md)、[ラスベガス](district.md#las-vegas-a-circuit-on-the-ground-and-the-strips-landmarks)、[ストリップのレース](district.md#a-race-on-the-strip)。
- **自分のレースのデータを使う**。レースは、選んだデータから再生します。ブラウザーがアドレスから読むか、貼り付けるか、ファイルから読み、進行中のデータは追いかけます。kyogijo の公開しているレースの時系列形式か、OpenF1 風の周回の行が使え、架空の見本データが初めに出ます。[レースデータの形式](race-feed.ja.md)、[データの探し方](where-to-find-a-feed.ja.md)。
- **大会**。1つのフロアに複数の競技面を置き、審判の位置を示し、競技面にボードを重ねます。[配置](multi.md)、[審判](judging.md)、[ボード](boards.md)。
- **競技面の上のデータ**。点、ヒートマップ、シュートやパスの図、チームの形、リプレイを、平面か、選手が氷の上に立つ3D で表示します。48の提供元の座標系が使えます。[レイヤー](layers.md)、[座標系](frames.md)、[リプレイ](replay.ja.md)、[サンプルの試合](example-games.md)。自分のデータも使えます。試合のファイル（複数をまとめて入れられ、ブラウザーに残ります）、貼り付け、ブラウザーが取りに行くアドレスから、試合中にも試合後にも読めます（[データ](feeds.ja.md)、[データの探し方](where-to-find-a-feed.ja.md)）。
- **音**。会場の種類ごとの観客の声（静かな声から大歓声まで）が、会場の形に合った響きで聞こえます。リプレイやライブのできごとに合わせて、競技の音（ゴールの合図、笛、ブザー、ベル）も鳴ります。ブラウザーで音を作り、オンにするまで鳴りません。[サウンド](sound.ja.md)。
- **見た目と旗**。名前のついた8つの見た目、半分ごとの旗や紋章、Dougu Sports のトロフィーと紋章、Hata の国旗が使え、明るい表示と暗い表示があります。[テーマ](theming.md)、[旗とエンブレム](pageant.md)。
- **4つの使い方**。SVG の文字列を返す関数、入れ物に描く補助関数、カスタム要素、スクリプトを使えないページ向けのフレームがあります。canvas、d3、Observable Plot、GeoJSON、PNG への描画もできます。[エントリーポイント](entry-points.md)、[描画の方法](renderers.md)。
- **読み上げに対応し、小さい**。どの図もタイトルと説明のある `img` で、英語か日本語です。依存パッケージはなく、通信も保存もしません。
- **ドキュメントサイト**。すべての図をコードの横に並べたギャラリー、検索、[ほかのライブラリーとの比較](compare.md)があります。[ドキュメント](README.md)。

## 中身

| 部分 | 内容 |
| --- | --- |
| `drawKyogijo`, `drawSurface`, `drawScore`, `drawBadge` | 図を SVG の文字列にします。 |
| `SPORTS`, `PARKS`, `COURT_THEMES`, `SOCCER_PITCHES`, `GROUNDS`, `EVENTS` | 43の競技、94の球場、コートの見た目、ピッチ、64のスタジアム、18の特設試合。 |
| `./venues`, `./stadiums`, `./district`, `./turn` | 建物の輪郭どおりの実在のアリーナとスタジアム、1枚の図の地区、回せる3D 表示。 |
| `./circuits` | OpenStreetMap の形のレースコースを2D と3D で描き、時計と順位表のある模擬レースを走らせます（[デモ](https://johnmorrisdotca.github.io/kyogijo-stadiums/circuits.html?race=1)）。 |
| `./multi`, `./judging`, `./layouts` | 1つの大会の複数の競技面（[デモ](https://johnmorrisdotca.github.io/kyogijo-stadiums/halls.html)）、審判の位置、小さな図の並びと背景。 |
| `./layers`, `./charts`, `./frames`, `./zones`, `./pointer`, `./replay` | データのレイヤー、図表、提供元の座標系、ルールによるゾーン、クリックした位置、競技面で再生する追跡データ。 |
| `./sound` | 競技面の観客の声と競技の音を、ブラウザーの Web Audio で作ります（[デモ](https://johnmorrisdotca.github.io/kyogijo-stadiums/venues.html?sound=on)）。 |
| `./feeds` | データ（kyogijo の公開形式、NHL 風のプレーごとのデータ）をリプレイに読み込みます。`replay.fromUrl` と `replay.follow`。 |
| `./athletics`, `./budo`, `./skating` | 陸上競技場、武道（試合場、土俵、道場の組み立て）、スケートリンク。 |
| `./scene`, `./canvas`, `./d3`, `./plot`, `./geojson`, `./png` | 図をデータとして、canvas、d3、Observable Plot のマーク、GeoJSON、PNG で使います。 |
| `./mount`, `./react`, `./element`, `./element/define` | 入れ物への描画、React の props、`<kyogijo-field>` 要素とその登録。 |

すべてのエントリーポイントは[エントリーポイント](entry-points.md)に、すべてのエクスポートは[API リファレンス](https://johnmorrisdotca.github.io/kyogijo-stadiums/api.html)にあります。

## 4つの使い方

1. **SVG の文字列。** `drawKyogijo(options)` は SVG の文字列を返します。DOM は不要で、同じオプションからはいつも同じ文字列が返ります。
2. **ブラウザーの入れ物。** `mountKyogijo(element, options)` は要素に描き、`orientation: "auto"` なら、形が変わると描き直します。
3. **カスタム要素。** `<kyogijo-field>` です。`element/define` を一度読み込んで、属性つきのタグを使います。
4. **フレーム。** スクリプトを実行できないページ向けに、デモサイトの `embed.html` が、アドレスの指定どおりに描きます。

## 回して、ネットを見る

平らな図が床になり、ドラッグ、スワイプ、キー、4つの視点で回せます。ルールブックにある設備は、その高さで床の上に立ちます。各部分は1つの `matrix3d` です。自動回転は再生ボタンを押すまで始まらず、どちらの向きにも回ります。既定は `counterclockwise`（手前の側が見る人の右へ動く向き）で、Reverse ボタンで `clockwise` になります。要素では `<kyogijo-field sport="nhl" turn turn-view="broadcast">` です。[3D 表示](turn.md)。

## 言語

英語、日本語、フランス語があります（`language` は `en`、`ja`、`fr`）。図のタイトル、説明、状態、`eraChanges` の各変更の文、デモ（英語と日本語）が対象です。言葉の一覧は、英語と並べて [Kyogijo の日本語](strings-ja.md)と [Kyogijo のフランス語](strings-fr.md)にあります。チーム名、大会名、日付は、どの言語でも書いたとおりに表示します。場所の名前と、今のところ `eraChanges` の文、フォーメーションとポジションの名前は、フランス語でも英語です。母語話者による日本語の確認はまだです（デモで日本語を表示すると、その旨が出ます）。

## 今後の予定

まだないものです。どれも [issue](https://github.com/johnmorrisdotca/kyogijo-stadiums/issues) で歓迎します。

- **競技面の追加**。FIBA と大学のコート、国際規格のリンク、ラグビーのピッチ、ビーチサッカーとストリートサッカー。
- **実在の会場の追加**。NBA、NFL、MLB の会場と、地区をもっと増やします。
- **昔の球場の追加**。19世紀の球場と、記事にまだ距離がない球場。
- **データのレイヤーの図表の追加**。フォーメーション図、パスの方向の図、ボロノイ図（レイヤーはあります。[チームの形](team-shape.md)をご覧ください）。
- **ほかの規格のアメリカンフットボール**。大学と高校のハッシュマーク。

意図して入れないもの：成績、選手名簿、日程。

## ガイド

パッケージを使う人向けのガイドが17本あります。

| ガイド | 内容 |
| --- | --- |
| [はじめに：結果ページを作る](guides/ja/getting-started.md) | 一覧の試合ごとの帯、大きな図1枚、スマートフォン向けの縦長の図。 |
| [競技面にスコアを載せる](guides/ja/score-and-layout.md) | チーム、試合の状態、ホームの側、3つの大きさ。 |
| [見た目・色・ダークモード](guides/ja/looks-and-colours.md) | 8つの見た目、コードで指定する色、自分のコート、1ページに複数の図。 |
| [埋め込み](guides/ja/embed-in-a-page.md) | 大きさに合わせる入れ物、カスタム要素、スクリプトのないページ向けのフレーム。 |
| [素の HTML と CDN](guides/ja/html-and-cdn.md) | ビルドなしのページで、jsDelivr か unpkg から要素を読み込む方法。 |
| [iframe で埋め込む](guides/ja/embed-in-an-iframe.md) | 公開しているフレーム用ページと、アドレスの指定、大きさ。 |
| [Vite と webpack](guides/ja/bundlers.md) | パッケージを自分のファイルにまとめてビルドする方法。 |
| [TypeScript と Node](guides/ja/typescript-and-node.md) | 型と、サーバーで図を作る方法。 |
| [React、Vue、Svelte、Angular での使い方](guides/ja/frameworks.md) | それぞれでの文字列と要素の使い方と、フレームワークのないサーバー。 |
| [球場、スタジアム、アリーナ、実在の会場](guides/ja/real-venues.md) | 球場のフェンスから1枚の地区の建物まで、そして会場のカタログ。 |
| [競技面の上のデータ](guides/ja/data-on-a-surface.md) | レイヤー、座標系、ルールによるゾーン、クリックした位置、図表。 |
| [3D 表示](guides/ja/the-3d-view.md) | 回る床、その上に立つもの、スタンドと屋根、スマートフォンの画質。 |
| [10本立てのボウリングレーンを描く](guides/ja/bowling.md) | レーン全体と、ピンとピットの拡大図を2Dと3Dで描く方法。 |
| [アクセシビリティ、英語と日本語](guides/ja/accessibility-and-languages.md) | 図が自分で伝えることと、ページ側で伝える必要があること。 |
| [設計](guides/ja/architecture.md) | 図を作る決まりと、それを保つための確認。 |
| [困ったとき](guides/ja/troubleshooting.md) | 何も出ない、色が違う、アップグレード後にスナップショットが失敗する。 |
| [アップグレード](guides/ja/upgrading.md) | 互換性のない版ごとに必要な対応と、次のアップグレードを楽にする方法。 |
