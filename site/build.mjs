// Writes docs/ (English, and Spanish in es/) from the texts below: node site/build.mjs
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const root = new URL('..', import.meta.url), at = p => new URL(p, root), read = p => readFileSync(at(p), 'utf8');
const REPO = 'https://github.com/eyverode/winkel', SITE = 'https://eyver.top/winkel/', ZIP = REPO + '/releases/latest/download/winkel.zip';
const REVIEW = (addon, id) => `https://addons.mozilla.org/en-US/firefox/addon/${addon}/reviews/${id}/`, HIM = 'https://en.wikipedia.org/wiki/Dietrich_Nikolaus_Winkel';
const TRACKS = { en: 'English', zh: '简体中文', de: 'Deutsch', es: 'Español', fr: 'Français', ja: '日本語', ko: '한국어', pt: 'Português', ru: 'Русский' };

const T = {
  en: {
    desc: 'A free Chrome extension with two angles: one sets the speed of the tab you’re in, the other its volume, up to 600%.',
    skip: 'Skip to content', other: 'Español', otherHref: 'es/', film: 'Film', install: 'Install', code: 'Code', get: 'Download', on: 'Sound is on. Turn it off', off: 'Sound is off. Turn it on',
    speed: 'speed', volume: 'volume', h1: 'Open the angle.', lead: 'Pull an arm: the left one changes the speed, the right one the volume. In Chrome, it’s for the tab you’re in and no other.', play: 'Play the song', stop: 'Pause',
    s1: 'Faster. Same voice.', s1p: 'A slow lecture fits in half the time and nobody sounds like a cartoon. If you’d rather hear the pitch move, switch “Keep pitch” off. You can also type the exact figure, from 0.07× to 16×.',
    s2: 'Louder. Still clean.', s2p: 'Up to 600%, with a limiter that keeps the peaks from breaking. Voice brings speech forward, Night lifts whispers and holds explosions down, and three needles take care of bass, treble and balance.',
    s3: 'This tab and no other.', s3p: 'Every tab keeps its own settings. Solo silences the rest with one press, and gives it back with the next. And if you fall asleep, the tab pauses by itself.',
    demo: 'This is the extension’s own panel, playing a song from this page. The other two tabs are an example.',
    fH: 'Watch it open.', fA: 'Film: a quiet, slow lecture gets faster, louder and clearer with Winkel',
    rH: 'What people got tired of.', rP: 'Reviews of other speed and volume extensions, on Firefox’s add-on site.',
    said: [
      ['“Request access to all data of all websites (wich includes passwords) for changing the speed of a video?. Not on my computer my friend.”', 'John Smith, Video Speed Controller', REVIEW('videospeed', 2050807), 'Winkel doesn’t ask to be let into every website. It steps into a page when you press its icon or a shortcut, and only into that one. “Remember here” asks for one site, when you switch it on.'],
      ['“Why is it even running on the page?”', 'nbburn, Video Speed Controller', REVIEW('videospeed', 1683753), 'Until you call it, nothing of Winkel runs in your pages. Put the volume back at 100% and the tone flat, and it lets go of the tab’s sound too.'],
      ['“It works but makes everything robotic after 150%”', 'onlyJohno, Volume Master', REVIEW('vol-master', 2781584), 'We played a loud tone through Winkel at 600%: its highest peak came out at 0.80 of full scale. Very loud music will still sound squeezed at 600%, because there’s no room left above it.'],
    ],
    nH: 'What it won’t do.', limits: ['Chrome keeps extensions out of its own pages and its store. There, Winkel opens in the normal popup and can’t touch anything.', 'It can’t raise the volume by itself when a page loads: Chrome wants a click first. The speed of a site you chose to remember does come back.', 'If the player belongs to another site, Winkel asks you to let it into that site before it changes the speed.', 'It has no pitch shifting, reverb, visualizer, video filters or output device per tab.', 'Chrome’s own list of permissions says Winkel can “read and change all your data on all websites”. That wording comes with the permission to take a tab’s sound. The code is short and open: check what it does.'],
    iH: 'Four steps.', steps: [`Download <a href="${ZIP}">winkel.zip</a> and unzip it in a folder you’ll keep.`, 'Open <code>chrome://extensions</code> and turn on Developer mode.', 'Choose “Load unpacked” and pick that folder.', 'Press <code>Alt+W</code>, or click the icon.'],
    dl: 'Download Winkel', free: 'Free, open source, no account. Chrome 127 or later.', src: 'See the code',
    wH: 'He put a weight on both sides.', story: [`Amsterdam, 1814. Dietrich Nikolaus Winkel finds that a pendulum with a weight on each side of its pivot can beat slowly and still be short enough for a table. Slide the top one and see. Maelzel copied it, added a scale and patented it as the metronome.`, `When Winkel died, <a href="${HIM}">a French review wrote</a> that the instrument should bear his name. In German, his name means “angle”. So this one does.`], beat: 'beats per minute, on the scale of this drawing', slide: 'Height of the top weight',
    by: 'Made by', font: 'Font: Zalando Sans, OFL', credits: 'Credits', md: 'README.md#acknowledgements',
  },
  es: {
    desc: 'Una extensión gratis para Chrome con dos ángulos: uno pone la velocidad de la pestaña en la que estás y el otro su volumen, hasta el 600 %.',
    skip: 'Ir al contenido', other: 'English', otherHref: '../', film: 'Video', install: 'Instalar', code: 'Código', get: 'Descargar', on: 'El sonido está activado. Quitarlo', off: 'El sonido está quitado. Activarlo',
    speed: 'velocidad', volume: 'volumen', h1: 'Abre el ángulo.', lead: 'Tira de un brazo: el izquierdo cambia la velocidad y el derecho el volumen. En Chrome, solo en la pestaña en la que estás.', play: 'Poner la canción', stop: 'Pausa',
    s1: 'Más rápido. La misma voz.', s1p: 'Una clase lenta cabe en la mitad de tiempo y nadie suena a dibujo animado. Si prefieres que el tono cambie, quita «Mantener tono». También puedes escribir la cifra exacta, de 0,07× a 16×.',
    s2: 'Más alto. Igual de limpio.', s2p: 'Hasta el 600 %, con un limitador que no deja que los picos se rompan. Voz acerca lo que se habla, Noche sube los susurros y frena las explosiones, y tres agujas se ocupan de graves, agudos y balance.',
    s3: 'Esta pestaña y ninguna más.', s3p: 'Cada pestaña guarda lo suyo. Solo calla a las demás con un toque y les devuelve el sonido con el siguiente. Y si te duermes, la pestaña se pausa sola.',
    demo: 'Es el panel de la propia extensión, con una canción de esta página. Las otras dos pestañas son un ejemplo.',
    fH: 'Mira cómo se abre.', fA: 'Video en inglés con subtítulos: una clase lenta y bajita se vuelve más rápida, más alta y más clara con Winkel',
    rH: 'De qué se cansó la gente.', rP: 'Reseñas de otras extensiones de velocidad y volumen, en la web de complementos de Firefox. Traducidas del inglés.',
    said: [
      ['«¿Pide acceso a todos los datos de todas las webs (contraseñas incluidas) para cambiar la velocidad de un video? En mi computador no, amigo.»', 'John Smith, Video Speed Controller', REVIEW('videospeed', 2050807), 'Winkel no pide entrar en todas las webs. Entra en una página cuando pulsas su icono o un atajo, y solo en esa. «Recordar aquí» pide permiso para un sitio, cuando lo activas.'],
      ['«¿Por qué está siquiera funcionando en la página?»', 'nbburn, Video Speed Controller', REVIEW('videospeed', 1683753), 'Hasta que lo llamas, nada de Winkel corre en tus páginas. Vuelve el volumen al 100 % y deja el tono plano, y también suelta el sonido de la pestaña.'],
      ['«Funciona, pero a partir del 150 % todo suena robótico»', 'onlyJohno, Volume Master', REVIEW('vol-master', 2781584), 'Pasamos un tono fuerte por Winkel al 600 %: su pico más alto salió a 0,80 del máximo. La música que ya viene muy alta sonará apretada al 600 %, porque no le queda sitio por encima.'],
    ],
    nH: 'Lo que no hace.', limits: ['Chrome no deja entrar a las extensiones en sus páginas ni en su tienda. Ahí Winkel se abre en la ventana normal y no puede tocar nada.', 'No sube el volumen solo al cargar una página: Chrome exige un clic antes. La velocidad de un sitio que pediste recordar sí vuelve.', 'Si el reproductor es de otro sitio, Winkel te pide permiso para entrar en él antes de cambiar la velocidad.', 'No cambia el tono de la voz, ni tiene eco, visualizador, filtros de video o salida de audio por pestaña.', 'La lista de permisos de Chrome dice que Winkel puede «leer y modificar todos tus datos en todos los sitios web». Esa frase viene con el permiso para tomar el sonido de una pestaña. El código es corto y abierto: comprueba lo que hace.'],
    iH: 'Cuatro pasos.', steps: [`Descarga <a href="${ZIP}">winkel.zip</a> y descomprímelo en una carpeta que vayas a conservar.`, 'Abre <code>chrome://extensions</code> y activa el Modo de desarrollador.', 'Elige «Cargar descomprimida» y selecciona esa carpeta.', 'Pulsa <code>Alt+W</code> o haz clic en el icono.'],
    dl: 'Descargar Winkel', free: 'Gratis, de código abierto y sin cuenta. Chrome 127 o posterior.', src: 'Ver el código',
    wH: 'Puso un peso a cada lado.', story: ['Ámsterdam, 1814. Dietrich Nikolaus Winkel descubre que un péndulo con un peso a cada lado del pivote puede ir lento y ser tan corto que cabe en una mesa. Desliza el de arriba y mira. Maelzel lo copió, le puso una escala y lo patentó como metrónomo.', `Cuando Winkel murió, <a href="${HIM}">una revista francesa escribió</a> que el instrumento debía llevar su nombre. En alemán, su nombre significa «ángulo». Este sí lo lleva.`], beat: 'pulsos por minuto, en la escala de este dibujo', slide: 'Altura del peso de arriba',
    by: 'Hecho por', font: 'Letra: Zalando Sans, OFL', credits: 'Créditos', md: 'README-ES.md#agradecimientos',
  },
};
const attr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
// Every part has a clean address: /winkel/film, never #film. A small page of the same name brings people here
const ROUTES = ['try', 'film', 'reviews', 'limits', 'install', 'story'];
const CSP = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; media-src 'self'; connect-src 'self'; frame-src 'self'";

const page = (l, t, up) => `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<title>Winkel</title>
<meta name="description" content="${attr(t.desc)}">
<meta name="theme-color" content="#c8baff" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#190d3b" media="(prefers-color-scheme: dark)">
<meta property="og:title" content="Winkel"><meta property="og:description" content="${attr(t.desc)}"><meta property="og:image" content="${SITE}og.jpg"><meta property="og:url" content="${SITE}${l === 'es' ? 'es/' : ''}"><meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${SITE}${l === 'es' ? 'es/' : ''}"><link rel="alternate" hreflang="en" href="${SITE}"><link rel="alternate" hreflang="es" href="${SITE}es/">
<link rel="icon" href="${up}icon.png"><link rel="preload" href="${up}app/ui/zalando.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${up}style.css">
</head>
<body>
<a class="skip" href="try" data-link>${t.skip}</a>
<header><nav>
<a class="name" href="./" data-link aria-label="Winkel"><img src="${up}icon.png" alt="" width="34" height="34"><span>Winkel</span></a>
<a class="wide" href="film" data-link>${t.film}</a><a class="wide" href="install" data-link>${t.install}</a>
<a href="${REPO}">${t.code} <b data-count></b></a>
<a href="${t.otherHref}" lang="${l === 'en' ? 'es' : 'en'}" aria-label="${t.other}">${l === 'en' ? 'ES' : 'EN'}</a>
<button type="button" id="mute" data-on="${t.on}" data-off="${t.off}" aria-pressed="false" aria-label="${t.on}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="o" d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.300a8 8 0 0 1 0 11.400"/><path class="x" d="m16 9.500 5 5M21 9.500l-5 5"/></svg></button>
<a class="get" href="${ZIP}">${t.get}</a></nav></header>
<main>
<section class="hero">
  <div class="big"><svg id="w" aria-hidden="true"><line/><path/><path/></svg>
    <button type="button" class="arm" id="arm-speed" role="slider" aria-label="${t.speed}" aria-valuemin="0.25" aria-valuemax="4"></button><button type="button" class="arm" id="arm-volume" role="slider" aria-label="${t.volume}" aria-valuemin="0" aria-valuemax="600"></button></div>
  <div class="reads" aria-hidden="true"><p><b id="v-speed">1×</b>${t.speed}</p><p><b id="v-volume">100%</b>${t.volume}</p></div>
  <div class="foot"><div><h1>${t.h1}</h1><p>${t.lead}</p></div><div class="do"><button type="button" id="listen" data-play="${t.play}" data-stop="${t.stop}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p" d="M7 4.500v15L20 12z"/><path class="q" d="M6 5h4.500v14H6zM13.500 5H18v14h-4.500z"/></svg><span>${t.play}</span></button><a class="cta" href="${ZIP}">${t.get}</a></div></div>
</section>
<section class="part dark" data-route="try"><div class="try">
  <div>${[['play', t.s1, t.s1p], ['tone', t.s2, t.s2p], ['tabs', t.s3, t.s3p]].map(([k, h, p], i) => `<div class="step${i ? '' : ' here'}" data-show="${k}"><h2>${h}</h2><p class="say">${p}</p></div>`).join('')}</div>
  <div id="panel"><iframe src="${up}app/popup/popup.html?panel=demo&amp;lang=${l}" title="Winkel"></iframe><p>${t.demo}</p></div>
</div></section>
<section class="part"><h2>${t.fH}</h2><div class="film" data-route="film"><video data-sonido controls muted playsinline preload="none" poster="${up}film-en.jpg" src="${up}film-en.mp4" aria-label="${t.fA}">${existsSync(at('docs/film-en.en.vtt')) ? Object.entries(TRACKS).map(([k, n]) => `<track kind="subtitles" srclang="${k}" label="${n}" src="${up}film-en.${k}.vtt">`).join('') : ''}</video></div></section>
<section class="part dark" data-route="reviews"><div class="two"><h2>${t.rH}</h2><p class="say">${t.rP}</p></div><div class="said">${t.said.map(([q, who, url, a]) => `<figure><div><blockquote cite="${url}">${q}</blockquote><figcaption><a href="${url}">${who}</a></figcaption></div><p>${a}</p></figure>`).join('')}</div></section>
<section class="part" data-route="limits"><div class="two"><h2>${t.nH}</h2><ul class="plain">${t.limits.map(x => `<li>${x}</li>`).join('')}</ul></div></section>
<section class="part dark" data-route="install"><div class="two"><div><h2>${t.iH}</h2><div class="do low"><a class="cta" href="${ZIP}">${t.dl}</a><a href="${REPO}">${t.src}</a></div><p style="margin-top:22px">${t.free}</p></div><ol class="steps">${t.steps.map(x => `<li><span>${x}</span></li>`).join('')}</ol></div></section>
<section class="part story" data-route="story"><div class="two"><div><h2>${t.wH}</h2>${t.story.map(p => `<p class="say">${p}</p>`).join('')}</div>
  <div><svg viewBox="-150 -205 300 330" aria-hidden="true"><path d="M-92 112H92" stroke-width="16"/><path d="M-60 104 0 0 60 104" stroke-width="16" stroke-linejoin="round"/><g id="rod"><line y1="-190" y2="74" stroke-width="7"/><g id="top"><rect x="-22" y="-52" width="44" height="30" rx="4"/></g><circle cy="66" r="25"/></g><circle class="pivot" r="9"/></svg>
  <div class="beat"><b id="bpm">104</b><label for="slide">${t.beat}</label></div><input type="range" id="slide" min="0" max="100" value="62" aria-label="${t.slide}"></div></div></section>
</main>
<footer><span>${t.by} <a href="https://eyver.top/">eyverode</a></span><a href="${REPO}/blob/main/LICENSE">MIT</a><a href="${up}app/ui/zalando-OFL.txt">${t.font}</a><a href="${REPO}/blob/main/${t.md}">${t.credits}</a></footer>
<script src="${up}autoplay.js" data-acento="#c8baff" data-icono="#ffffff" data-fondo="#190d3b" defer></script>
<script type="module" src="${up}page.js"></script>
</body>
</html>
`;

for (const d of ['es', 'app/popup', 'app/ui', 'app/lib', 'app/sound']) mkdirSync(at(`docs/${d}/`), { recursive: true });
writeFileSync(at('docs/index.html'), page('en', T.en, ''));
writeFileSync(at('docs/es/index.html'), page('es', T.es, '../'));
writeFileSync(at('docs/.nojekyll'), '');
for (const r of ROUTES) for (const dir of ['', 'es/']) writeFileSync(at(`docs/${dir}${r}.html`), `<!doctype html>
<html lang="${dir ? 'es' : 'en'}">
<meta charset="utf-8">
<title>Winkel</title>
<link rel="canonical" href="${SITE}${dir}">
<meta property="og:title" content="Winkel"><meta property="og:image" content="${SITE}og.jpg">
<script>try { sessionStorage.winkelRoute = '${r}' } catch {} location.replace('./')</script>
<noscript><meta http-equiv="refresh" content="0;url=./"></noscript>
</html>
`);
for (const f of ['page.js', 'glass.js', 'autoplay.js', 'style.css', 'liquid-glass-LICENSE.txt']) copyFileSync(at('site/' + f), at('docs/' + f));
// The live panel: the extension's files as they are, plus demo.js in the place of Chrome
for (const f of ['popup/popup.css', 'popup/popup.js', 'ui/w.js', 'ui/tick.js', 'ui/zalando.woff2', 'ui/zalando-OFL.txt', 'lib/core.js', 'sound/chain.js']) copyFileSync(at('extension/' + f), at('docs/app/' + f));
writeFileSync(at('docs/app/popup/popup.html'), read('extension/popup/popup.html').replace('<script type="module"', () => '<script src="demo.js"></script>\n<script type="module"').replace('<title>', '<meta name="robots" content="noindex"><title>'));
writeFileSync(at('docs/app/popup/demo.js'), read('site/demo.js').replace('/*TEXT*/', () => JSON.stringify(Object.fromEntries(['en', 'es'].map(l => [l, JSON.parse(read(`extension/_locales/${l}/messages.json`))])))));
copyFileSync(at('extension/icons/128.png'), at('docs/icon.png'));
