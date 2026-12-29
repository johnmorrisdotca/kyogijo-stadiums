# 記録からレースを再生

日本語 · [English](results.md)

[再生画面](https://johnmorrisdotca.github.io/kyogijo-stadiums/?lang=ja#lane-player)で、架空の[陸上100m](../examples/races/track-100m-meeting.json)と[競泳200m](../examples/races/pool-200m-meeting.json)を試せます。2Dと3Dを切り替えたり、JSONファイルを選んだり、ファイルのアドレスを指定したりできます。陸上では最後の20mを4分の1の速さで再生できます。

## 予選から決勝まで

再生ボタンを押すと、順番にレースを見られます。各レースの結果を3秒間表示してから、次のレースが始まります。一覧からレースを選んで、先に進んだり戻ったりできます。スライダーは選んだレースの中で動きます。繰り返しを選ぶと、そのレースを何度も再生します。動きを減らす設定では、レースを選んで1コマずつ進めます。

陸上は予選48組、競泳は予選3組です。どちらも準決勝は2組で、最後に決勝があります。普通の速さで再生すると、どちらも全部で10分以上かかります。各ラウンドでは、全組のタイムを比べて速い順に次へ進みます。

デモでは、ファイルやアドレスから大会全体を読み込めます。`kind`は`kyogijo-meeting`、`version`は1にして、共通の競技を`sport`、距離を`distance`に書きます。予選は`heats`、準決勝は`semifinals`に、再生する順に各組のレーン一覧を並べます。`final`には決勝のレーン一覧を1つ書きます。最初の予選を表示する前に、すべての一覧を確認します。

## 1ファイルに1レース

1レースだけ試すには、[陸上の決勝](../examples/races/track-100m.json)か[競泳の決勝](../examples/races/pool-200m.json)を選びます。

```ts
import { readResults } from "@johnmorrisdotca/kyogijo-stadiums/feeds";
import { resultsAt, resultsReplay, resultTime } from "@johnmorrisdotca/kyogijo-stadiums/replay";

const feed = readResults({
  kind: "kyogijo-results",
  version: 1,
  sport: "athletics",
  distance: 100,
  lanes: [
    { lane: 4, athlete: "Maya Vale", nation: "CAN", reaction: 0.168, time: 10.21 },
    { lane: 5, athlete: "Sara Linn", splits: [{ distance: 50, time: 5.71 }], time: 10.29 },
  ],
});
const race = resultsReplay(feed);
const winner = resultsAt(race, race.finish).rows[0];
console.log(winner.place, resultTime(winner.time ?? 0));
// 1 10.21
```

距離（`distance`）はメートルで、時間はすべてスタートの合図からの秒数で指定します。数値でも文字列でも、小数点以下は3桁までです。途中時間はその地点までの合計時間です。`"1:52.04"`のようにも書けます。完走・完泳した選手ごとに、重複しないレーン番号（`lane`）、名前（`athlete`）、タイム（`time`）を指定します。国（`nation`）、反応時間（`reaction`）、途中時間（`splits`）は省略できます。途中時間は反応からゴールまでの間に、距離と時間がともに増える順に並べます。

- 陸上（`athletics`）は1～8レーン、100m、200m、400mに対応します。200mと400mはレーンごとにスタート位置が異なります。タイムは300秒以内です。
- 競泳（`swimming`）は1～8レーンを使います。0か9を含めると10レーンのプールになります。距離は50mから1500mまでの50m単位で、途中時間は壁に触れた時点のものです。タイムは1時間以内です。

ファイルは`readResultsText(await file.text())`で読みます。HTTPまたはHTTPSのアドレスは`await loadResults(url)`で読みます。サーバーがブラウザーからの読み取りを許可している必要があります。どちらも`/feeds`から読み込めます。

## 再生する

`mountKyogijo`または`mountKyogijoTurn`に`race.options`を渡します。画面を作ったら`view.replay(race.timeline, race.look)`を呼びます。再生は合図の1秒前から始まります。音をオンにすると合図、観客の声、ゴールの歓声が聞こえます。[再生の操作](replay.ja.md)

再生の状態が更新されるたびに受け取り、`state.t`を`resultsAt(race, state.t)`に渡します。`clock`は合図から最後の選手のゴールまでを計ります。`rows`には反応時間、途中時間、順位、タイムが順に表示されます。同タイムの選手は同じ順位です。時計のそばに`race.model`を表示します。

`finished`が真になったら`view.update({ ...race.options, board: resultsBoard(race) })`で結果を表示します。巻き戻したら`view.update(race.options)`で消します。`race.slowFrom`は先頭の走者が残り20mに達する再生時刻です。

## 記録と記録の間

選手は反応時間までスタート位置にとどまります。反応時間がない場合は陸上で0.15秒、競泳で0.7秒と推定します。最初の記録までの時間の半分を上限とします。表には記録された反応時間と途中時間だけを載せます。

泳者は記録と記録の間を一定の速さで泳ぎます。途中時間がある走者も区間ごとに一定の速さで走ります。ゴールタイムだけがある場合は加速して最高速度に達し、その後少し減速します。

短距離走の曲線は、古沢、ヒル、パーキンソンの論文 *The dynamics of “sprint” running*（Proceedings of the Royal Society B、102巻、1927年、29～42頁）の指数関数による加速を使います。再生では反応時を0、ゴール時を1とする時間を`u`とし、加速の時定数を0.13に設定して直線的な減速を加えます。相対速度は`1 − exp(−u / 0.13) − 0.1u`です。曲線の下の面積がレースの距離になるように調整します。
