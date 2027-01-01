<div align="center">
  <img src=".github/logo.svg" alt="Winkel" width="96">
  <h1>Winkel</h1>
  <p><strong>Open the angle.</strong></p>
  <p>A Chrome extension with two angles: one sets the speed of the tab you’re in, the other its volume, up to 600%. No account and no analytics.</p>

  <p>
    <a href="https://github.com/eyverode/winkel/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/winkel?style=flat-square&color=7a5fe6" alt="Latest release"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Chrome, Edge, Brave">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/winkel?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/winkel/">Website</a> ·
    <a href="https://github.com/eyverode/winkel/releases/latest/download/winkel.zip">Download</a> ·
    <a href="#demo">Watch the film</a> ·
    <a href="#features">Features</a> ·
    <a href="#installation">Installation</a> ·
    <a href="https://github.com/eyverode/winkel/issues">Issues</a>
  </p>

  <p><sub>English · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Winkel: Open the angle. The two angles of the W are pulled open, one for speed and one for volume" width="100%">
</p>

## Why Winkel

A video is slow and quiet, and you don’t want to touch anything else. Winkel puts both things in the two angles of a W: pull the left one for speed, the right one for volume. Until you call it, it doesn’t run in your pages.

|  | Winkel | Per-Tab Audio Control | Global Speed |
| --- | --- | --- | --- |
| Runs in your pages | **Only when you call it** | In all of them | In all of them |
| Volume above 100% | **Up to 600%** | Up to 500% | Yes |
| Settings kept for a site | Speed only | **Yes** | **Yes** |
| Shortcuts you can assign | 10 | 3 | **19** |
| Audio output for each tab | No | **Yes** | No |
| Visualizer | No | **Yes** | No |
| Pitch shifting and video filters | No | No | **Yes** |
| Installs and updates from a store | No | **Yes** | **Yes** |

<sub>Checked on 31 December 2026 in the code of versions 5.7.12 and 3.4.128 for Chrome. If you need what Winkel leaves out, those two do it.</sub>

## Table of contents

- [Why Winkel](#why-winkel)
- [Features](#features)
- [Demo](#demo)
- [Screenshots](#screenshots)
- [Installation](#installation)
- [Usage](#usage)
- [Building from source](#building-from-source)
- [Notes](#notes)
- [Contributing](#contributing)
- [License](#license)
- [Acknowledgements](#acknowledgements)
- [Star History](#star-history)

## Features

**Play**
- Speed from 0.07× to 16×, with the voice at its own pitch or not
- Volume up to 600%, with a limiter that keeps the peaks from breaking
- Pull, scroll, use the arrow keys or type the exact figure. Double-click goes back to normal
- Pause, jump 10 seconds, loop a part and see the time that is really left at this speed
- Remember the speed of a site, only if you let Winkel into it

**Tone**
- Bass, treble and balance
- **Voice** brings speech forward, **Night** lifts whispers and holds explosions down, **Mono** puts everything in both ears

**Tabs**
- See the tabs that sound or that you changed, and mute them
- **Solo** silences all the others, and gives their sound back
- Pause a tab in 15, 30 or 60 minutes

## Demo

https://github.com/user-attachments/assets/fc35b07c-ac46-49c9-b30a-1b235dd46282

<sub>24 seconds. It starts muted: turn the sound on. With subtitles in nine languages, on [the website](https://eyver.top/winkel/).</sub>

## Screenshots

<table>
  <tr>
    <td colspan="2"><img src=".github/play-en.webp" alt="Pull the left angle for speed and the right one for volume" width="100%"><br>Pull the left angle for speed and the right one for volume</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/tone-en.webp" alt="Bass, treble, balance, Voice, Night and Mono" width="100%"><br>Bass, treble, balance, Voice, Night and Mono</td>
    <td width="50%" valign="top"><img src=".github/tabs-en.webp" alt="The tabs that sound, Solo and the sleep timer" width="100%"><br>The tabs that sound, Solo and the sleep timer</td>
  </tr>
</table>

## Installation

1. Download [**winkel.zip**](https://github.com/eyverode/winkel/releases/latest/download/winkel.zip), always the latest version, and unzip it in a folder you will keep.
2. Open `chrome://extensions` (`edge://extensions` in Edge) and turn on **Developer mode**.
3. Press **Load unpacked** and pick the unzipped folder.
4. Press `Alt+W` or click the icon.

It needs version 127 or later. To update, replace the files with those of the new ZIP and press reload in `chrome://extensions`. To check a download, compare it with `SHA256SUMS.txt` from the same release.

## Usage

| To… | Do this |
| --- | --- |
| Open Winkel | `Alt+W` |
| Go faster or slower without opening it | `Alt+Shift+.` / `Alt+Shift+,` |
| Go back to normal speed, or to yours | `Alt+Shift+0` |
| Set an exact figure | Click the number and type it |
| Loop a part | **Loop** at the start, **…to here** at the end |
| Assign keys to volume, mute, jumps and loop | `chrome://extensions/shortcuts` |

## Building from source

There is nothing to build: load the `extension` folder with **Load unpacked**. The tests need Node.js; those in `test/chrome` also need Chrome. The website is written in `site/`, and `node site/build.mjs` writes it to `docs/`.

```sh
git clone https://github.com/eyverode/winkel.git
cd winkel
node --test test/*.test.mjs
```

| Permission | What for |
| --- | --- |
| `activeTab`, `scripting` | Enter the page you are on, only when you press the icon or a shortcut |
| `tabCapture`, `offscreen` | Take the sound of that tab to change it, and only while something is changed |
| `tabs` | List the tabs that sound, mute them and go to them |
| `storage`, `alarms` | Keep each tab’s settings and the sleep timer, on your computer |
| `http://*/*`, `https://*/*` (optional) | Asked for one site at a time: to remember it, or to reach a player it holds |

## Notes

- **Chrome’s warning is broad:** its list of permissions says “read and change all your data on all websites”. That comes with `tabCapture`. Winkel uses it only for the sound of the tab you change.
- **Network:** none. No server and no analytics.
- **After loading a page** the volume does not come back by itself: Chrome wants a click first.
- **Chrome’s own pages** and its store are closed to every extension.
- **Very loud music** sounds squeezed at 600%: the limiter has no room left.
- **No automatic updates:** Winkel is not in the Chrome Web Store. It speaks English and Spanish.

## Contributing

Bug reports, ideas and fixes are welcome: read [CONTRIBUTING.md](CONTRIBUTING.md). Vulnerabilities go in private, as [SECURITY.md](SECURITY.md) explains.

## License

[MIT](LICENSE) © eyverode

## Acknowledgements

- The name honours [Dietrich Nikolaus Winkel](https://en.wikipedia.org/wiki/Dietrich_Nikolaus_Winkel), who in 1814 built the pendulum that became the metronome. In German it means “angle”.
- Inspired by [Per-Tab Audio Control](https://chromewebstore.google.com/detail/per-tab-audio-control/fhbglapkjnbiokdjlfbddcchakgpfijg) and [Global Speed](https://github.com/polywock/globalSpeed). The code was written from scratch and includes none of theirs.
- Font: [Zalando Sans](https://github.com/zalando/sans), [OFL](extension/ui/zalando-OFL.txt).
- The glass bar of the website: [liquid-glass](https://github.com/tombanaszek1-sketch/liquid-glass-skill), by tombanaszek1-sketch, [MIT](docs/liquid-glass-LICENSE.txt).
- Music of the film and the website: “Funkorama” by [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), shortened, slowed down and filtered. In the film, for a second, “Voxel Revolution”, by the same author and with the same license. Narration made with ElevenLabs.

## Star History

<a href="https://www.star-history.com/?repos=eyverode%2Fwinkel&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&legend=bottom-right" />
 </picture>
</a>
