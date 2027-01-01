<div align="center">
  <img src=".github/logo.svg" alt="Winkel" width="96">
  <h1>Winkel</h1>
  <p><strong>把角度打开。</strong></p>
  <p>一个有两个角的 Chrome 扩展程序：一个调当前标签页的速度，另一个调音量，最高 600%。无需账号，没有统计分析。</p>

  <p>
    <a href="https://github.com/eyverode/winkel/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/winkel?style=flat-square&color=7a5fe6" alt="最新版本"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Chrome, Edge, Brave">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/winkel?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/winkel/">网站</a> ·
    <a href="https://github.com/eyverode/winkel/releases/latest/download/winkel.zip">下载</a> ·
    <a href="#演示">观看影片</a> ·
    <a href="#功能">功能</a> ·
    <a href="#安装">安装</a> ·
    <a href="https://github.com/eyverode/winkel/issues">问题反馈</a>
  </p>

  <p><sub><a href="README.md">English</a> · 简体中文 · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Winkel：把角度打开。W 的两个角被拉开，一个管速度，一个管音量" width="100%">
</p>

## 为什么选 Winkel

视频又慢又小声，而你不想动别的东西。Winkel 把这两件事放进 W 的两个角：拉左边调速度，拉右边调音量。在你叫它之前，它不会在你的网页里运行。

|  | Winkel | Per-Tab Audio Control | Global Speed |
| --- | --- | --- | --- |
| 在你的网页里运行 | **只在你叫它时** | 所有网页 | 所有网页 |
| 音量超过 100% | **最高 600%** | 最高 500% | 有 |
| 按网站保存设置 | 仅速度 | **有** | **有** |
| 可指定的快捷键 | 10 | 3 | **19** |
| 每个标签页单独的音频输出 | 无 | **有** | 无 |
| 可视化效果 | 无 | **有** | 无 |
| 变调和视频滤镜 | 无 | 无 | **有** |
| 从商店安装和更新 | 无 | **有** | **有** |

<sub>2026 年 12 月 31 日根据 Chrome 版 5.7.12 和 3.4.128 的代码核对。如果你需要 Winkel 没有的功能，那两个都能做到。</sub>

## 目录

- [为什么选 Winkel](#为什么选-winkel)
- [功能](#功能)
- [演示](#演示)
- [截图](#截图)
- [安装](#安装)
- [使用](#使用)
- [从源代码构建](#从源代码构建)
- [说明](#说明)
- [参与贡献](#参与贡献)
- [许可证](#许可证)
- [致谢](#致谢)
- [星标历史](#星标历史)

## 功能

**播放**
- 速度从 0.07× 到 16×，可以保持原来的音高，也可以不保持
- 音量最高 600%，限幅器防止峰值破音
- 拖动、滚轮、方向键，或直接输入数字。双击恢复正常
- 暂停、跳 10 秒、循环一段，并显示按当前速度真正剩余的时间
- 记住某个网站的速度，前提是你允许 Winkel 进入该网站

**音色**
- 低音、高音和左右平衡
- **人声**让说话更突出，**夜间**提高低语、压住爆炸声，**单声道**让两只耳朵听到全部声音

**标签页**
- 查看正在发声或你改过的标签页，并将其静音
- **独听**让其他标签页全部安静，再按一次恢复
- 15、30 或 60 分钟后暂停标签页

## 演示

https://github.com/user-attachments/assets/fc35b07c-ac46-49c9-b30a-1b235dd46282

<sub>时长 24 秒，英语配音。默认静音播放，请打开声音。[网站上](https://eyver.top/winkel/)有九种语言的字幕。</sub>

## 截图

<table>
  <tr>
    <td colspan="2"><img src=".github/play-en.webp" alt="拉左边的角调速度，拉右边的角调音量" width="100%"><br>拉左边的角调速度，拉右边的角调音量</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/tone-en.webp" alt="低音、高音、平衡、人声、夜间和单声道" width="100%"><br>低音、高音、平衡、人声、夜间和单声道</td>
    <td width="50%" valign="top"><img src=".github/tabs-en.webp" alt="正在发声的标签页、独听和睡眠定时" width="100%"><br>正在发声的标签页、独听和睡眠定时</td>
  </tr>
</table>

## 安装

1. 下载 [**winkel.zip**](https://github.com/eyverode/winkel/releases/latest/download/winkel.zip)（始终是最新版本），解压到一个你会保留的文件夹。
2. 打开 `chrome://extensions`（Edge 为 `edge://extensions`），开启**开发者模式**。
3. 点击**加载已解压的扩展程序**，选择解压后的文件夹。
4. 按 `Alt+W` 或点击图标。

需要 127 或更高版本。更新时，用新 ZIP 里的文件替换旧文件，再在 `chrome://extensions` 点击重新加载。要核对下载的文件，请与同一版本的 `SHA256SUMS.txt` 比较。

## 使用

| 想要…… | 这样做 |
| --- | --- |
| 打开 Winkel | `Alt+W` |
| 不打开面板就加速或减速 | `Alt+Shift+.` / `Alt+Shift+,` |
| 回到正常速度，或回到你的速度 | `Alt+Shift+0` |
| 设定准确数值 | 点击数字并输入 |
| 循环一段 | 开始处按 **Loop**，结束处按 **…to here** |
| 为音量、静音、跳转和循环指定按键 | `chrome://extensions/shortcuts` |

## 从源代码构建

无需构建：用**加载已解压的扩展程序**载入 `extension` 文件夹。测试需要 Node.js；`test/chrome` 里的测试还需要 Chrome。网站写在 `site/`，`node site/build.mjs` 会把它写入 `docs/`。

```sh
git clone https://github.com/eyverode/winkel.git
cd winkel
node --test test/*.test.mjs
```

| 权限 | 用途 |
| --- | --- |
| `activeTab`, `scripting` | 进入你所在的页面，仅在你按下图标或快捷键时 |
| `tabCapture`, `offscreen` | 取得该标签页的声音来调整，且只在有改动时 |
| `tabs` | 列出正在发声的标签页、将其静音并切换过去 |
| `storage`, `alarms` | 在你的电脑上保存每个标签页的设置和睡眠定时 |
| `http://*/*`, `https://*/*`（可选） | 每次只针对一个网站请求：为了记住它，或为了接触它里面的播放器 |

## 说明

- **Chrome 的提示很宽泛：**权限列表会写“读取和更改您在所有网站上的所有数据”。这是 `tabCapture` 带来的。Winkel 只把它用于你调整的标签页的声音。
- **网络：**不联网。没有服务器，也没有统计分析。
- **页面加载后**音量不会自动恢复：Chrome 要求先点击一次。
- **Chrome 自己的页面**和商店不允许任何扩展程序进入。
- **很响的音乐**在 600% 时听起来会发紧：限幅器已经没有余地。
- **不会自动更新：**Winkel 不在 Chrome 应用商店。界面有英语和西班牙语。

## 参与贡献

欢迎反馈问题、提出想法和提交修复：请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。漏洞请私下报告，方法见 [SECURITY.md](SECURITY.md)。

## 许可证

[MIT](LICENSE) © eyverode

## 致谢

- 名字致敬 [Dietrich Nikolaus Winkel](https://en.wikipedia.org/wiki/Dietrich_Nikolaus_Winkel)，他在 1814 年造出了后来成为节拍器的摆。在德语里，这个词的意思是“角”。
- 灵感来自 [Per-Tab Audio Control](https://chromewebstore.google.com/detail/per-tab-audio-control/fhbglapkjnbiokdjlfbddcchakgpfijg) 和 [Global Speed](https://github.com/polywock/globalSpeed)。代码从零编写，不含它们的任何代码。
- 字体：[Zalando Sans](https://github.com/zalando/sans)，[OFL](extension/ui/zalando-OFL.txt)。
- 网站的玻璃导航栏：[liquid-glass](https://github.com/tombanaszek1-sketch/liquid-glass-skill)，作者 tombanaszek1-sketch，[MIT](docs/liquid-glass-LICENSE.txt)。
- 影片和网站的音乐：[Kevin MacLeod](https://incompetech.com/music/royalty-free/) 的 “Funkorama”，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，经过剪短、放慢和滤波。影片中有一秒使用同一作者、同一许可的 “Voxel Revolution”。旁白由 ElevenLabs 制作。

## 星标历史

<a href="https://www.star-history.com/?repos=eyverode%2Fwinkel&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&legend=bottom-right" />
 </picture>
</a>
