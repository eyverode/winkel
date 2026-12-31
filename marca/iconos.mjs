// Draws the logo and the icons. Run it from test/chrome: node ../../marca/iconos.mjs
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
const here = p => fileURLToPath(new URL(p, import.meta.url)), require = createRequire(here('../test/chrome/x.js'));
const { default: puppeteer } = await import(pathToFileURL(require.resolve('puppeteer-core')));
export const mark = (n, pad, ink = '#c8baff', bg = '#190d3b', stroke = 21) => {
  const w = 128 - pad * 2, k = w / 121;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}" viewBox="0 0 128 128"><rect width="128" height="128" rx="30" fill="${bg}"/><path transform="translate(${pad + 10.5 * k} ${64 - 50 * k}) scale(${k})" d="M0 8 25 92 50 8 75 92 100 8" fill="none" stroke="${ink}" stroke-width="${stroke}" stroke-linejoin="bevel"/></svg>`;
};
writeFileSync(here('../.github/logo.svg'), mark(128, 22));
const b = await puppeteer.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true }), p = await b.newPage();
for (const [n, pad, stroke] of [[16, 11, 19], [32, 15, 20], [48, 18, 21], [128, 22, 21], [512, 22, 21]]) {
  await p.setViewport({ width: n, height: n });
  await p.setContent(`<style>*{margin:0}svg{display:block}</style>${mark(n, pad, undefined, undefined, stroke)}`);
  await p.screenshot({ path: here(n === 512 ? './icono-512.png' : `../extension/icons/${n}.png`), omitBackground: true });
}
await b.close();
