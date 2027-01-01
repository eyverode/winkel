<div align="center">
  <img src=".github/logo.svg" alt="Winkel" width="96">
  <h1>Winkel</h1>
  <p><strong>Ouvrez l’angle.</strong></p>
  <p>Une extension Chrome à deux angles : l’un règle la vitesse de l’onglet où vous êtes, l’autre son volume, jusqu’à 600 %. Sans compte et sans statistiques.</p>

  <p>
    <a href="https://github.com/eyverode/winkel/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/winkel?style=flat-square&color=7a5fe6" alt="Dernière version"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Chrome, Edge, Brave">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/winkel?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/winkel/">Site</a> ·
    <a href="https://github.com/eyverode/winkel/releases/latest/download/winkel.zip">Télécharger</a> ·
    <a href="#démo">Voir le film</a> ·
    <a href="#fonctions">Fonctions</a> ·
    <a href="#installation">Installation</a> ·
    <a href="https://github.com/eyverode/winkel/issues">Tickets</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · français · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Winkel : Ouvrez l’angle. Les deux angles du W s’ouvrent, l’un pour la vitesse et l’autre pour le volume" width="100%">
</p>

## Pourquoi Winkel

Une vidéo est lente et presque inaudible, et vous ne voulez rien toucher d’autre. Winkel met les deux réglages dans les deux angles d’un W : tirez à gauche pour la vitesse, à droite pour le volume. Tant que vous ne l’appelez pas, il ne tourne pas dans vos pages.

|  | Winkel | Per-Tab Audio Control | Global Speed |
| --- | --- | --- | --- |
| Tourne dans vos pages | **Seulement quand vous l’appelez** | Dans toutes | Dans toutes |
| Volume au-delà de 100 % | **Jusqu’à 600 %** | Jusqu’à 500 % | Oui |
| Réglages retenus par site | Vitesse seulement | **Oui** | **Oui** |
| Raccourcis à attribuer | 10 | 3 | **19** |
| Sortie audio par onglet | Non | **Oui** | Non |
| Visualiseur | Non | **Oui** | Non |
| Changement de hauteur et filtres vidéo | Non | Non | **Oui** |
| Installation et mises à jour par une boutique | Non | **Oui** | **Oui** |

<sub>Vérifié le 31 décembre 2026 dans le code des versions 5.7.12 et 3.4.128 pour Chrome. S’il vous faut ce que Winkel laisse de côté, ces deux-là le font.</sub>

## Sommaire

- [Pourquoi Winkel](#pourquoi-winkel)
- [Fonctions](#fonctions)
- [Démo](#démo)
- [Captures d’écran](#captures-décran)
- [Installation](#installation)
- [Utilisation](#utilisation)
- [Compiler depuis les sources](#compiler-depuis-les-sources)
- [Remarques](#remarques)
- [Contribuer](#contribuer)
- [Licence](#licence)
- [Remerciements](#remerciements)
- [Historique des étoiles](#historique-des-étoiles)

## Fonctions

**Lecture**
- Vitesse de 0,07× à 16×, en gardant ou non la hauteur de la voix
- Volume jusqu’à 600 %, avec un limiteur qui empêche les pics de saturer
- Tirez, utilisez la molette ou les flèches, ou tapez le chiffre exact. Un double-clic revient à la normale
- Pause, saut de 10 secondes, boucle d’un passage et temps qui reste vraiment à cette vitesse
- Retenir la vitesse d’un site, seulement si vous y laissez entrer Winkel

**Timbre**
- Graves, aigus et balance
- **Voice** rapproche la parole, **Night** relève les murmures et retient les explosions, **Mono** met tout dans les deux oreilles

**Onglets**
- Voir les onglets qui sonnent ou que vous avez modifiés, et les couper
- **Solo** fait taire tous les autres, puis leur rend le son
- Mettre un onglet en pause dans 15, 30 ou 60 minutes

## Démo

https://github.com/user-attachments/assets/fc35b07c-ac46-49c9-b30a-1b235dd46282

<sub>24 secondes, en anglais. La vidéo démarre sans le son : activez-le. Avec des sous-titres en neuf langues sur [le site](https://eyver.top/winkel/).</sub>

## Captures d’écran

<table>
  <tr>
    <td colspan="2"><img src=".github/play-en.webp" alt="Tirez l’angle gauche pour la vitesse et le droit pour le volume" width="100%"><br>Tirez l’angle gauche pour la vitesse et le droit pour le volume</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/tone-en.webp" alt="Graves, aigus, balance, Voice, Night et Mono" width="100%"><br>Graves, aigus, balance, Voice, Night et Mono</td>
    <td width="50%" valign="top"><img src=".github/tabs-en.webp" alt="Les onglets qui sonnent, Solo et la minuterie" width="100%"><br>Les onglets qui sonnent, Solo et la minuterie</td>
  </tr>
</table>

## Installation

1. Téléchargez [**winkel.zip**](https://github.com/eyverode/winkel/releases/latest/download/winkel.zip), toujours la dernière version, et décompressez-le dans un dossier que vous garderez.
2. Ouvrez `chrome://extensions` (`edge://extensions` dans Edge) et activez le **mode développeur**.
3. Cliquez sur **Charger l’extension non empaquetée** et choisissez le dossier décompressé.
4. Appuyez sur `Alt+W` ou cliquez sur l’icône.

Il faut la version 127 ou plus récente. Pour mettre à jour, remplacez les fichiers par ceux du nouveau ZIP et rechargez l’extension dans `chrome://extensions`. Pour vérifier un téléchargement, comparez-le à `SHA256SUMS.txt` de la même version.

## Utilisation

| Pour… | Faites ceci |
| --- | --- |
| Ouvrir Winkel | `Alt+W` |
| Accélérer ou ralentir sans l’ouvrir | `Alt+Shift+.` / `Alt+Shift+,` |
| Revenir à la vitesse normale, ou à la vôtre | `Alt+Shift+0` |
| Choisir un chiffre exact | Cliquez sur le nombre et tapez-le |
| Répéter un passage | **Loop** au début, **…to here** à la fin |
| Attribuer des touches au volume, au silence, aux sauts et à la boucle | `chrome://extensions/shortcuts` |

## Compiler depuis les sources

Il n’y a rien à compiler : chargez le dossier `extension` avec **Charger l’extension non empaquetée**. Les tests demandent Node.js ; ceux de `test/chrome`, Chrome aussi. Le site est écrit dans `site/`, et `node site/build.mjs` le copie dans `docs/`.

```sh
git clone https://github.com/eyverode/winkel.git
cd winkel
node --test test/*.test.mjs
```

| Autorisation | Pour quoi |
| --- | --- |
| `activeTab`, `scripting` | Entrer dans la page où vous êtes, seulement quand vous appuyez sur l’icône ou un raccourci |
| `tabCapture`, `offscreen` | Prendre le son de cet onglet pour le modifier, et seulement tant que quelque chose est modifié |
| `tabs` | Lister les onglets qui sonnent, les couper et y aller |
| `storage`, `alarms` | Garder les réglages de chaque onglet et la minuterie, sur votre ordinateur |
| `http://*/*`, `https://*/*` (facultatif) | Demandé pour un site à la fois : pour le retenir, ou pour atteindre un lecteur qu’il contient |

## Remarques

- **L’avertissement de Chrome est large :** sa liste dit que Winkel peut lire et modifier toutes vos données sur tous les sites. Cela vient avec `tabCapture`. Winkel ne s’en sert que pour le son de l’onglet que vous modifiez.
- **Réseau :** aucun. Ni serveur ni statistiques.
- **Après le chargement d’une page**, le volume ne revient pas tout seul : Chrome veut d’abord un clic.
- **Les pages de Chrome** et sa boutique sont fermées à toutes les extensions.
- **La musique très forte** paraît comprimée à 600 % : le limiteur n’a plus de place.
- **Pas de mises à jour automatiques :** Winkel n’est pas dans le Chrome Web Store. Il parle anglais et espagnol.

## Contribuer

Signalements, idées et corrections sont les bienvenus : lisez [CONTRIBUTING.md](CONTRIBUTING.md). Les vulnérabilités se signalent en privé, comme l’explique [SECURITY.md](SECURITY.md).

## Licence

[MIT](LICENSE) © eyverode

## Remerciements

- Le nom rend hommage à [Dietrich Nikolaus Winkel](https://en.wikipedia.org/wiki/Dietrich_Nikolaus_Winkel), qui construisit en 1814 le pendule devenu le métronome. En allemand, il veut dire « angle ».
- Inspirée de [Per-Tab Audio Control](https://chromewebstore.google.com/detail/per-tab-audio-control/fhbglapkjnbiokdjlfbddcchakgpfijg) et de [Global Speed](https://github.com/polywock/globalSpeed). Le code a été écrit de zéro et ne contient rien du leur.
- Police : [Zalando Sans](https://github.com/zalando/sans), [OFL](extension/ui/zalando-OFL.txt).
- La barre de verre du site : [liquid-glass](https://github.com/tombanaszek1-sketch/liquid-glass-skill), de tombanaszek1-sketch, [MIT](docs/liquid-glass-LICENSE.txt).
- Musique du film et du site : « Funkorama » de [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), raccourcie, ralentie et filtrée. Dans le film, pendant une seconde, « Voxel Revolution », du même auteur et sous la même licence. Narration réalisée avec ElevenLabs.

## Historique des étoiles

<a href="https://www.star-history.com/?repos=eyverode%2Fwinkel&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&legend=bottom-right" />
 </picture>
</a>
