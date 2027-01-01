<div align="center">
  <img src=".github/logo.svg" alt="Winkel" width="96">
  <h1>Winkel</h1>
  <p><strong>角度を開こう。</strong></p>
  <p>二つの角度を持つChrome拡張機能です。片方で今いるタブの速度を、もう片方で音量を最大600%まで変えられます。アカウントも解析もありません。</p>

  <p>
    <a href="https://github.com/eyverode/winkel/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/winkel?style=flat-square&color=7a5fe6" alt="最新リリース"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Chrome, Edge, Brave">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/winkel?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/winkel/">ウェブサイト</a> ·
    <a href="https://github.com/eyverode/winkel/releases/latest/download/winkel.zip">ダウンロード</a> ·
    <a href="#デモ">映像を見る</a> ·
    <a href="#機能">機能</a> ·
    <a href="#インストール">インストール</a> ·
    <a href="https://github.com/eyverode/winkel/issues">Issues</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · 日本語 · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Winkel：角度を開こう。Wの二つの角度が、速度用と音量用に開く" width="100%">
</p>

## Winkelを選ぶ理由

動画が遅くて音も小さい。でも、ほかの設定は触りたくない。Winkelはこの二つをWの二つの角度にまとめました。左を引けば速度、右を引けば音量です。呼び出すまで、ページの中では動きません。

|  | Winkel | Per-Tab Audio Control | Global Speed |
| --- | --- | --- | --- |
| ページ内での動作 | **呼び出したときだけ** | すべてのページ | すべてのページ |
| 100%を超える音量 | **最大600%** | 最大500% | あり |
| サイトごとの設定を記憶 | 速度のみ | **あり** | **あり** |
| 割り当てできるショートカット | 10 | 3 | **19** |
| タブごとの音声出力先 | なし | **あり** | なし |
| ビジュアライザー | なし | **あり** | なし |
| 音程の変更と映像フィルター | なし | なし | **あり** |
| ストアからのインストールと更新 | なし | **あり** | **あり** |

<sub>2026年12月31日に、Chrome版5.7.12と3.4.128のコードで確認しました。Winkelにない機能が必要なら、この二つにあります。</sub>

## 目次

- [Winkelを選ぶ理由](#winkelを選ぶ理由)
- [機能](#機能)
- [デモ](#デモ)
- [スクリーンショット](#スクリーンショット)
- [インストール](#インストール)
- [使い方](#使い方)
- [ソースから使う](#ソースから使う)
- [補足](#補足)
- [貢献](#貢献)
- [ライセンス](#ライセンス)
- [謝辞](#謝辞)
- [スターの推移](#スターの推移)

## 機能

**再生**
- 速度は0.07×から16×まで。声の高さは保つことも、変えることもできます
- 音量は最大600%。リミッターがピークの音割れを防ぎます
- 引く、ホイール、矢印キー、または数値の入力。ダブルクリックで元に戻ります
- 一時停止、10秒ジャンプ、区間ループ、今の速度での本当の残り時間
- サイトの速度を記憶。Winkelを許可したサイトだけです

**音質**
- 低音、高音、左右バランス
- **Voice**は話し声を前に出し、**Night**はささやきを上げて爆発音を抑え、**Mono**は両耳にすべての音を届けます

**タブ**
- 音が出ているタブや変更したタブを確認し、ミュートできます
- **Solo**はほかのタブをすべて黙らせ、もう一度押すと元に戻します
- 15分、30分、60分後にタブを一時停止

## デモ

https://github.com/user-attachments/assets/fc35b07c-ac46-49c9-b30a-1b235dd46282

<sub>24秒、英語音声。最初は消音なので、音を出してご覧ください。9言語の字幕付きは[ウェブサイト](https://eyver.top/winkel/)で見られます。</sub>

## スクリーンショット

<table>
  <tr>
    <td colspan="2"><img src=".github/play-en.webp" alt="左の角度で速度、右の角度で音量" width="100%"><br>左の角度で速度、右の角度で音量</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/tone-en.webp" alt="低音、高音、バランス、Voice、Night、Mono" width="100%"><br>低音、高音、バランス、Voice、Night、Mono</td>
    <td width="50%" valign="top"><img src=".github/tabs-en.webp" alt="音が出ているタブ、Solo、スリープタイマー" width="100%"><br>音が出ているタブ、Solo、スリープタイマー</td>
  </tr>
</table>

## インストール

1. [**winkel.zip**](https://github.com/eyverode/winkel/releases/latest/download/winkel.zip)（常に最新版）をダウンロードし、残しておくフォルダーに展開します。
2. `chrome://extensions`（Edgeでは`edge://extensions`）を開き、**デベロッパー モード**をオンにします。
3. **パッケージ化されていない拡張機能を読み込む**を押し、展開したフォルダーを選びます。
4. `Alt+W`を押すか、アイコンをクリックします。

バージョン127以降が必要です。更新するには、新しいZIPのファイルに置き換え、`chrome://extensions`で再読み込みを押します。ダウンロードの確認は、同じリリースの`SHA256SUMS.txt`と比べてください。

## 使い方

| したいこと | 操作 |
| --- | --- |
| Winkelを開く | `Alt+W` |
| 開かずに速く、または遅くする | `Alt+Shift+.` / `Alt+Shift+,` |
| 通常の速度、または自分の速度に戻す | `Alt+Shift+0` |
| 正確な数値にする | 数字をクリックして入力 |
| 区間を繰り返す | 始まりで**Loop**、終わりで**…to here** |
| 音量、ミュート、ジャンプ、ループにキーを割り当てる | `chrome://extensions/shortcuts` |

## ソースから使う

ビルドは不要です。**パッケージ化されていない拡張機能を読み込む**で`extension`フォルダーを読み込みます。テストにはNode.jsが、`test/chrome`のテストにはChromeも必要です。ウェブサイトは`site/`にあり、`node site/build.mjs`で`docs/`に書き出します。

```sh
git clone https://github.com/eyverode/winkel.git
cd winkel
node --test test/*.test.mjs
```

| 権限 | 用途 |
| --- | --- |
| `activeTab`, `scripting` | 今いるページに入る。アイコンかショートカットを押したときだけ |
| `tabCapture`, `offscreen` | そのタブの音を受け取って変える。何かを変えている間だけ |
| `tabs` | 音が出ているタブの一覧、ミュート、移動 |
| `storage`, `alarms` | タブごとの設定とスリープタイマーを自分のパソコンに保存 |
| `http://*/*`, `https://*/*`（任意） | サイトごとに確認します。速度の記憶、またはその中のプレーヤーに届くため |

## 補足

- **Chromeの警告は広めです：**権限の一覧には、すべてのウェブサイトの全データの読み取りと変更ができると表示されます。これは`tabCapture`に付いてくるものです。Winkelは、変更するタブの音にだけ使います。
- **通信：**なし。サーバーも解析もありません。
- **ページを読み込んだあと**、音量は自動では戻りません。Chromeが先にクリックを求めるためです。
- **Chrome自身のページ**とストアには、どの拡張機能も入れません。
- **とても大きな音楽**は600%で詰まって聞こえます。リミッターに余裕がないためです。
- **自動更新はありません：**WinkelはChromeウェブストアにありません。表示は英語とスペイン語です。

## 貢献

不具合の報告、アイデア、修正を歓迎します。[CONTRIBUTING.md](CONTRIBUTING.md)をお読みください。脆弱性は[SECURITY.md](SECURITY.md)のとおり非公開でお知らせください。

## ライセンス

[MIT](LICENSE) © eyverode

## 謝辞

- 名前は[Dietrich Nikolaus Winkel](https://en.wikipedia.org/wiki/Dietrich_Nikolaus_Winkel)にちなみます。1814年に、のちのメトロノームとなる振り子を作った人です。ドイツ語で「角度」を意味します。
- [Per-Tab Audio Control](https://chromewebstore.google.com/detail/per-tab-audio-control/fhbglapkjnbiokdjlfbddcchakgpfijg)と[Global Speed](https://github.com/polywock/globalSpeed)から着想を得ました。コードは一から書いたもので、両者のコードは含みません。
- フォント：[Zalando Sans](https://github.com/zalando/sans)、[OFL](extension/ui/zalando-OFL.txt)。
- ウェブサイトのガラスのバー：[liquid-glass](https://github.com/tombanaszek1-sketch/liquid-glass-skill)、tombanaszek1-sketch作、[MIT](docs/liquid-glass-LICENSE.txt)。
- 映像とウェブサイトの音楽：[Kevin MacLeod](https://incompetech.com/music/royalty-free/)の「Funkorama」、[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。短縮し、遅くし、フィルターをかけました。映像では1秒間、同じ作者・同じライセンスの「Voxel Revolution」も使っています。ナレーションは ElevenLabs で作成しました。

## スターの推移

<a href="https://www.star-history.com/?repos=eyverode%2Fwinkel&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&legend=bottom-right" />
 </picture>
</a>
