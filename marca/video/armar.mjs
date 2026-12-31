// Puts the real panel (its HTML, its CSS and w.js) inside the film and the banner: node armar.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const at = p => new URL(p, import.meta.url), read = p => readFileSync(at(p), 'utf8');
const en = JSON.parse(read('../../extension/_locales/en/messages.json'));
const font = 'data:font/woff2;base64,' + readFileSync(at('../../extension/ui/zalando.woff2')).toString('base64');
const css = read('../../extension/popup/popup.css').replace('../ui/zalando.woff2', font);
const panel = read('../../extension/popup/popup.html').match(/<div id="shell">([\s\S]*)<\/div>\s*<script/)[1].replace(/data-t="(\w+)"([^>]*)>/g, (_, k, rest) => `${rest}>${en[k].message}`);
const w = read('../../extension/ui/w.js').replace(/^export /gm, '').replace(/\{ w: 360[^;]*?\}, APEX/, m => m);
for (const f of ['film', 'banner']) if (existsSync(at(f + '.src.html'))) writeFileSync(at(f + '.html'), read(f + '.src.html').replace('/*CSS*/', () => css).replace('/*FONT*/', () => font).replace('<!--PANEL-->', () => panel).replace('/*W*/', () => w));
