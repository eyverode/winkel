<div align="center">
  <img src=".github/logo.svg" alt="Winkel" width="96">
  <h1>Winkel</h1>
  <p><strong>Abre el ángulo.</strong></p>
  <p>Una extensión de Chrome con dos ángulos: uno pone la velocidad de la pestaña en la que estás y el otro su volumen, hasta el 600 %. Sin cuenta y sin analítica.</p>

  <p>
    <a href="https://github.com/eyverode/winkel/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/winkel?style=flat-square&color=7a5fe6" alt="Última versión"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Chrome, Edge, Brave">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/winkel?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/winkel/">Web</a> ·
    <a href="https://github.com/eyverode/winkel/releases/latest/download/winkel.zip">Descargar</a> ·
    <a href="#demo">Ver la película</a> ·
    <a href="#funciones">Funciones</a> ·
    <a href="#instalación">Instalación</a> ·
    <a href="https://github.com/eyverode/winkel/issues">Incidencias</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · Español · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Winkel: Abre el ángulo. Los dos ángulos de la W se abren, uno para la velocidad y otro para el volumen" width="100%">
</p>

## Por qué Winkel

Un video va lento y se oye bajito, y no quieres tocar nada más. Winkel pone las dos cosas en los dos ángulos de una W: tira del izquierdo para la velocidad y del derecho para el volumen. Hasta que lo llamas, no corre en tus páginas.

|  | Winkel | Per-Tab Audio Control | Global Speed |
| --- | --- | --- | --- |
| Corre en tus páginas | **Solo cuando lo llamas** | En todas | En todas |
| Volumen por encima del 100 % | **Hasta el 600 %** | Hasta el 500 % | Sí |
| Ajustes guardados por sitio | Solo la velocidad | **Sí** | **Sí** |
| Atajos que puedes asignar | 10 | 3 | **19** |
| Salida de audio por pestaña | No | **Sí** | No |
| Visualizador | No | **Sí** | No |
| Cambio de tono y filtros de video | No | No | **Sí** |
| Se instala y actualiza desde una tienda | No | **Sí** | **Sí** |

<sub>Comprobado el 31 de diciembre de 2026 en el código de las versiones 5.7.12 y 3.4.128 para Chrome. Si necesitas lo que Winkel deja fuera, esas dos lo hacen.</sub>

## Índice

- [Por qué Winkel](#por-qué-winkel)
- [Funciones](#funciones)
- [Demo](#demo)
- [Capturas](#capturas)
- [Instalación](#instalación)
- [Uso](#uso)
- [Compilar desde el código](#compilar-desde-el-código)
- [Notas](#notas)
- [Contribuir](#contribuir)
- [Licencia](#licencia)
- [Agradecimientos](#agradecimientos)
- [Historial de estrellas](#historial-de-estrellas)

## Funciones

**Tocar**
- Velocidad de 0,07× a 16×, con la voz en su tono o no
- Volumen hasta el 600 %, con un limitador que no deja que los picos se rompan
- Tira, usa la rueda o las flechas, o escribe la cifra exacta. Doble clic vuelve a lo normal
- Pausa, salta 10 segundos, repite un trozo y mira el tiempo que queda de verdad a esa velocidad
- Recuerda la velocidad de un sitio, solo si dejas entrar a Winkel

**Tono**
- Graves, agudos y balance
- **Voz** acerca lo que se habla, **Noche** sube los susurros y frena las explosiones, **Mono** pone todo en los dos oídos

**Pestañas**
- Mira qué pestañas suenan o has cambiado, y siléncialas
- **Solo** calla a todas las demás y les devuelve el sonido
- Pausa una pestaña en 15, 30 o 60 minutos

## Demo

https://github.com/user-attachments/assets/fc35b07c-ac46-49c9-b30a-1b235dd46282

<sub>24 segundos, en inglés. Empieza sin sonido: actívalo. Con subtítulos en nueve idiomas, en [la web](https://eyver.top/winkel/).</sub>

## Capturas

<table>
  <tr>
    <td colspan="2"><img src=".github/play-en.webp" alt="Tira del ángulo izquierdo para la velocidad y del derecho para el volumen" width="100%"><br>Tira del ángulo izquierdo para la velocidad y del derecho para el volumen</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/tone-en.webp" alt="Graves, agudos, balance, Voz, Noche y Mono" width="100%"><br>Graves, agudos, balance, Voz, Noche y Mono</td>
    <td width="50%" valign="top"><img src=".github/tabs-en.webp" alt="Las pestañas que suenan, Solo y el temporizador" width="100%"><br>Las pestañas que suenan, Solo y el temporizador</td>
  </tr>
</table>

## Instalación

1. Descarga [**winkel.zip**](https://github.com/eyverode/winkel/releases/latest/download/winkel.zip), siempre la última versión, y descomprímelo en una carpeta que vayas a conservar.
2. Abre `chrome://extensions` (`edge://extensions` en Edge) y activa el **Modo de desarrollador**.
3. Pulsa **Cargar descomprimida** y elige la carpeta descomprimida.
4. Pulsa `Alt+W` o haz clic en el icono.

Necesita la versión 127 o posterior. Para actualizar, cambia los archivos por los del ZIP nuevo y pulsa recargar en `chrome://extensions`. Para comprobar una descarga, compárala con `SHA256SUMS.txt` de la misma versión.

## Uso

| Para… | Haz esto |
| --- | --- |
| Abrir Winkel | `Alt+W` |
| Ir más rápido o más lento sin abrirlo | `Alt+Shift+.` / `Alt+Shift+,` |
| Volver a la velocidad normal, o a la tuya | `Alt+Shift+0` |
| Poner una cifra exacta | Haz clic en el número y escríbela |
| Repetir un trozo | **Bucle** al empezar, **…hasta aquí** al terminar |
| Dar teclas al volumen, el silencio, los saltos y el bucle | `chrome://extensions/shortcuts` |

## Compilar desde el código

No hay nada que compilar: carga la carpeta `extension` con **Cargar descomprimida**. Las pruebas necesitan Node.js; las de `test/chrome`, también Chrome. La web se escribe en `site/`, y `node site/build.mjs` la pasa a `docs/`.

```sh
git clone https://github.com/eyverode/winkel.git
cd winkel
node --test test/*.test.mjs
```

| Permiso | Para qué |
| --- | --- |
| `activeTab`, `scripting` | Entrar en la página en la que estás, solo al pulsar el icono o un atajo |
| `tabCapture`, `offscreen` | Tomar el sonido de esa pestaña para cambiarlo, y solo mientras haya algo cambiado |
| `tabs` | Listar las pestañas que suenan, silenciarlas e ir a ellas |
| `storage`, `alarms` | Guardar lo de cada pestaña y el temporizador, en tu computador |
| `http://*/*`, `https://*/*` (opcional) | Se pide sitio por sitio: para recordarlo o para llegar a su reproductor |

## Notas

- **El aviso de Chrome es amplio:** su lista de permisos dice «leer y modificar todos tus datos en todos los sitios web». Viene con `tabCapture`. Winkel lo usa solo para el sonido de la pestaña que cambias.
- **Red:** ninguna. Sin servidor y sin analítica.
- **Al cargar una página** el volumen no vuelve solo: Chrome exige un clic antes.
- **Las páginas de Chrome** y su tienda están cerradas a todas las extensiones.
- **La música muy alta** suena apretada al 600 %: al limitador no le queda sitio.
- **Sin actualizaciones automáticas:** Winkel no está en la Chrome Web Store. Habla inglés y español.

## Contribuir

Son bienvenidos los avisos de fallos, las ideas y las correcciones: lee [CONTRIBUTING.md](CONTRIBUTING.md). Las vulnerabilidades van en privado, como explica [SECURITY.md](SECURITY.md).

## Licencia

[MIT](LICENSE) © eyverode

## Agradecimientos

- El nombre honra a [Dietrich Nikolaus Winkel](https://en.wikipedia.org/wiki/Dietrich_Nikolaus_Winkel), que en 1814 construyó el péndulo del que salió el metrónomo. En alemán significa «ángulo».
- Inspirada en [Per-Tab Audio Control](https://chromewebstore.google.com/detail/per-tab-audio-control/fhbglapkjnbiokdjlfbddcchakgpfijg) y [Global Speed](https://github.com/polywock/globalSpeed). El código se escribió desde cero y no incluye nada del suyo.
- Letra: [Zalando Sans](https://github.com/zalando/sans), [OFL](extension/ui/zalando-OFL.txt).
- La barra de vidrio de la web: [liquid-glass](https://github.com/tombanaszek1-sketch/liquid-glass-skill), de tombanaszek1-sketch, [MIT](docs/liquid-glass-LICENSE.txt).
- Música de la película y la web: «Funkorama», de [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), recortada, ralentizada y filtrada. En la película, durante un segundo, «Voxel Revolution», del mismo autor y con la misma licencia. Narración hecha con ElevenLabs.

## Historial de estrellas

<a href="https://www.star-history.com/?repos=eyverode%2Fwinkel&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&legend=bottom-right" />
 </picture>
</a>
