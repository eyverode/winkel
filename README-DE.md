<div align="center">
  <img src=".github/logo.svg" alt="Winkel" width="96">
  <h1>Winkel</h1>
  <p><strong>Mach den Winkel auf.</strong></p>
  <p>Eine Chrome-Erweiterung mit zwei Winkeln: Der eine stellt das Tempo des aktuellen Tabs ein, der andere die Lautstärke, bis 600 %. Ohne Konto und ohne Analyse.</p>

  <p>
    <a href="https://github.com/eyverode/winkel/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/winkel?style=flat-square&color=7a5fe6" alt="Neueste Version"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Chrome, Edge, Brave">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/winkel?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/winkel/">Website</a> ·
    <a href="https://github.com/eyverode/winkel/releases/latest/download/winkel.zip">Herunterladen</a> ·
    <a href="#demo">Film ansehen</a> ·
    <a href="#funktionen">Funktionen</a> ·
    <a href="#installation">Installation</a> ·
    <a href="https://github.com/eyverode/winkel/issues">Issues</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · Deutsch · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Winkel: Mach den Winkel auf. Die zwei Winkel des W öffnen sich, einer für das Tempo und einer für die Lautstärke" width="100%">
</p>

## Warum Winkel

Ein Video ist langsam und leise, und sonst soll alles bleiben, wie es ist. Winkel legt beides in die zwei Winkel eines W: links ziehen für das Tempo, rechts für die Lautstärke. Bis du es rufst, läuft es nicht auf deinen Seiten.

|  | Winkel | Per-Tab Audio Control | Global Speed |
| --- | --- | --- | --- |
| Läuft auf deinen Seiten | **Nur wenn du es rufst** | Auf allen | Auf allen |
| Lautstärke über 100 % | **Bis 600 %** | Bis 500 % | Ja |
| Einstellungen pro Website gemerkt | Nur das Tempo | **Ja** | **Ja** |
| Belegbare Tastenkürzel | 10 | 3 | **19** |
| Audioausgabe pro Tab | Nein | **Ja** | Nein |
| Visualisierung | Nein | **Ja** | Nein |
| Tonhöhe ändern und Videofilter | Nein | Nein | **Ja** |
| Installation und Updates über einen Store | Nein | **Ja** | **Ja** |

<sub>Geprüft am 31. Dezember 2026 im Code der Versionen 5.7.12 und 3.4.128 für Chrome. Wenn du brauchst, was Winkel weglässt: Die beiden können es.</sub>

## Inhalt

- [Warum Winkel](#warum-winkel)
- [Funktionen](#funktionen)
- [Demo](#demo)
- [Screenshots](#screenshots)
- [Installation](#installation)
- [Verwendung](#verwendung)
- [Aus dem Quellcode](#aus-dem-quellcode)
- [Hinweise](#hinweise)
- [Mitmachen](#mitmachen)
- [Lizenz](#lizenz)
- [Danksagung](#danksagung)
- [Sternverlauf](#sternverlauf)

## Funktionen

**Abspielen**
- Tempo von 0,07× bis 16×, mit gleicher Tonhöhe der Stimme oder ohne
- Lautstärke bis 600 %, mit einem Limiter, der Spitzen nicht brechen lässt
- Ziehen, scrollen, Pfeiltasten nutzen oder die genaue Zahl eintippen. Doppelklick stellt zurück
- Pausieren, 10 Sekunden springen, eine Stelle wiederholen und sehen, wie viel Zeit bei diesem Tempo wirklich bleibt
- Das Tempo einer Website merken, nur wenn du Winkel dort hineinlässt

**Klang**
- Bässe, Höhen und Balance
- **Voice** holt Sprache nach vorn, **Night** hebt Flüstern an und bremst Explosionen, **Mono** gibt alles auf beide Ohren

**Tabs**
- Sehen, welche Tabs klingen oder verändert sind, und sie stummschalten
- **Solo** bringt alle anderen zum Schweigen und gibt ihnen den Ton zurück
- Einen Tab in 15, 30 oder 60 Minuten pausieren

## Demo

https://github.com/user-attachments/assets/fc35b07c-ac46-49c9-b30a-1b235dd46282

<sub>24 Sekunden, auf Englisch. Startet stumm: Ton einschalten. Mit Untertiteln in neun Sprachen auf [der Website](https://eyver.top/winkel/).</sub>

## Screenshots

<table>
  <tr>
    <td colspan="2"><img src=".github/play-en.webp" alt="Links ziehen für das Tempo, rechts für die Lautstärke" width="100%"><br>Links ziehen für das Tempo, rechts für die Lautstärke</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/tone-en.webp" alt="Bässe, Höhen, Balance, Voice, Night und Mono" width="100%"><br>Bässe, Höhen, Balance, Voice, Night und Mono</td>
    <td width="50%" valign="top"><img src=".github/tabs-en.webp" alt="Die klingenden Tabs, Solo und der Schlaf-Timer" width="100%"><br>Die klingenden Tabs, Solo und der Schlaf-Timer</td>
  </tr>
</table>

## Installation

1. Lade [**winkel.zip**](https://github.com/eyverode/winkel/releases/latest/download/winkel.zip) herunter, immer die neueste Version, und entpacke es in einen Ordner, den du behältst.
2. Öffne `chrome://extensions` (`edge://extensions` in Edge) und schalte den **Entwicklermodus** ein.
3. Klicke auf **Entpackte Erweiterung laden** und wähle den entpackten Ordner.
4. Drücke `Alt+W` oder klicke auf das Symbol.

Benötigt Version 127 oder neuer. Zum Aktualisieren ersetzt du die Dateien durch die aus dem neuen ZIP und klickst in `chrome://extensions` auf Neu laden. Zum Prüfen vergleichst du den Download mit `SHA256SUMS.txt` derselben Version.

## Verwendung

| Um… | So geht es |
| --- | --- |
| Winkel öffnen | `Alt+W` |
| Schneller oder langsamer, ohne es zu öffnen | `Alt+Shift+.` / `Alt+Shift+,` |
| Zurück zum normalen Tempo oder zu deinem | `Alt+Shift+0` |
| Eine genaue Zahl einstellen | Auf die Zahl klicken und tippen |
| Eine Stelle wiederholen | **Loop** am Anfang, **…to here** am Ende |
| Tasten für Lautstärke, Stumm, Sprünge und Schleife vergeben | `chrome://extensions/shortcuts` |

## Aus dem Quellcode

Es gibt nichts zu bauen: Lade den Ordner `extension` mit **Entpackte Erweiterung laden**. Die Tests brauchen Node.js, die in `test/chrome` zusätzlich Chrome. Die Website steht in `site/`, und `node site/build.mjs` schreibt sie nach `docs/`.

```sh
git clone https://github.com/eyverode/winkel.git
cd winkel
node --test test/*.test.mjs
```

| Berechtigung | Wofür |
| --- | --- |
| `activeTab`, `scripting` | Auf die aktuelle Seite zugreifen, nur wenn du das Symbol oder ein Kürzel drückst |
| `tabCapture`, `offscreen` | Den Ton dieses Tabs nehmen, um ihn zu ändern, und nur solange etwas geändert ist |
| `tabs` | Klingende Tabs auflisten, stummschalten und zu ihnen wechseln |
| `storage`, `alarms` | Einstellungen pro Tab und den Schlaf-Timer auf deinem Computer speichern |
| `http://*/*`, `https://*/*` (optional) | Wird für jeweils eine Website erfragt: um sie zu merken oder einen Player darin zu erreichen |

## Hinweise

- **Chromes Warnung ist weit gefasst:** In der Liste steht, dass Winkel alle deine Daten auf allen Websites lesen und ändern kann. Das kommt mit `tabCapture`. Winkel nutzt es nur für den Ton des Tabs, den du änderst.
- **Netzwerk:** keines. Kein Server und keine Analyse.
- **Nach dem Laden einer Seite** kommt die Lautstärke nicht von selbst zurück: Chrome verlangt erst einen Klick.
- **Chromes eigene Seiten** und der Store sind für alle Erweiterungen gesperrt.
- **Sehr laute Musik** klingt bei 600 % gepresst: Der Limiter hat keinen Platz mehr.
- **Keine automatischen Updates:** Winkel ist nicht im Chrome Web Store. Es spricht Englisch und Spanisch.

## Mitmachen

Fehlermeldungen, Ideen und Korrekturen sind willkommen: Lies [CONTRIBUTING.md](CONTRIBUTING.md). Sicherheitslücken bitte vertraulich melden, wie in [SECURITY.md](SECURITY.md) beschrieben.

## Lizenz

[MIT](LICENSE) © eyverode

## Danksagung

- Der Name ehrt [Dietrich Nikolaus Winkel](https://en.wikipedia.org/wiki/Dietrich_Nikolaus_Winkel), der 1814 das Pendel baute, aus dem das Metronom wurde.
- Inspiriert von [Per-Tab Audio Control](https://chromewebstore.google.com/detail/per-tab-audio-control/fhbglapkjnbiokdjlfbddcchakgpfijg) und [Global Speed](https://github.com/polywock/globalSpeed). Der Code wurde von Grund auf neu geschrieben und enthält nichts davon.
- Schrift: [Zalando Sans](https://github.com/zalando/sans), [OFL](extension/ui/zalando-OFL.txt).
- Die Glasleiste der Website: [liquid-glass](https://github.com/tombanaszek1-sketch/liquid-glass-skill) von tombanaszek1-sketch, [MIT](docs/liquid-glass-LICENSE.txt).
- Musik im Film und auf der Website: „Funkorama“ von [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), gekürzt, verlangsamt und gefiltert. Im Film eine Sekunde lang „Voxel Revolution“ vom selben Autor unter derselben Lizenz. Sprecherstimme mit ElevenLabs erzeugt.

## Sternverlauf

<a href="https://www.star-history.com/?repos=eyverode%2Fwinkel&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&legend=bottom-right" />
 </picture>
</a>
