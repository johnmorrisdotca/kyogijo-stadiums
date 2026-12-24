# iframe で埋め込む

日本語 · [English](../embed-in-an-iframe.md)

デモサイトの `embed.html` は `<iframe>` 用のページで、アドレスに書いた内容を描きます。自分のページでスクリプトを動かす必要はありません。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kyogijo Stadiums in an iframe</title>
  </head>
  <body>
    <iframe
      src="https://johnmorrisdotca.github.io/kyogijo-stadiums/embed.html?sport=nhl&amp;away=USA&amp;home=Canada&amp;ascore=3&amp;hscore=2&amp;status=final"
      title="USA 3, Canada 2, Final"
      loading="lazy"
      style="width: 100%; max-width: 480px; aspect-ratio: 2; border: 0"
    ></iframe>
  </body>
</html>
```

アドレスには、競技、チーム、得点、色などを指定できます。指定できる項目の一覧は[埋め込みのガイド](embed-in-a-page.md)にあります。フレームには必ず `title` を付けてください。読み上げソフトがフレームの名前として読みます。デモの「ページに組み込む」では、選んだ内容のタグが作られます。

## ほかの試合

変えるのはアドレスだけです。次は、バスケットボールの得点を日本語とダークモードで、細い列に合わせて縦長に表示する例です。

```html
<iframe
  src="https://johnmorrisdotca.github.io/kyogijo-stadiums/embed.html?sport=nba&amp;away=Australia&amp;home=Japan&amp;ascore=108&amp;hscore=112&amp;status=final&amp;lang=ja&amp;theme=dark&amp;orientation=portrait"
  title="Australia 108, Japan 112, Final"
  loading="lazy"
  style="width: 100%; max-width: 320px; aspect-ratio: 1 / 1.6; border: 0"
></iframe>
```

## 大きさと色

フレームの中のページは、フレームの幅いっぱいに広がります。フレームには幅と縦横比を指定してください。横長のアイスリンクやコートに得点を付けるなら `aspect-ratio: 2` が合います。球場は正方形に近い形です。`loading="lazy"` を付けると、読む人が近くにスクロールしてくるまで読み込みません。

チームの色は `acolor` と `hcolor` に、`#` を付けずに16進数6桁で書きます。ロゴの `alogo` と `hlogo` は、https のアドレスだけを受け付けます。HTML の中では、設定の区切りを `&amp;` と書きます。空白や記号を含む名前は、ウェブのアドレスの書き方で `New%20York` のようにします。

## フレームでできることと、できないこと

フレームは、アドレスの内容を1回だけ描きます。得点を取りに行くことはなく、開いている間に変わることもありません。新しい得点を表示するには、`src` を書き換えてください。フレームの中では JavaScript が必要ですが、そのスクリプトは公開しているページに含まれています。また、デモサイトが止まっていると表示できません。自分で置きたい場合は、`pnpm site` でデモをビルドして、`site` フォルダーを公開してください。`embed.html` も入っています。フレームは中身に合わせて外側の大きさを変えられないので、スマートフォンでも形を確かめてください。
