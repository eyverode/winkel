// What Chrome only allows after its own question: a copy of the extension that already has that permission.
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { lab, wait } from './lab.mjs';
const dir = mkdtempSync(join(tmpdir(), 'winkel-')); cpSync(fileURLToPath(new URL('../../extension', import.meta.url)), dir, { recursive: true });
const m = JSON.parse(readFileSync(join(dir, 'manifest.json'))); m.host_permissions = ['http://localhost/*']; writeFileSync(join(dir, 'manifest.json'), JSON.stringify(m));
const l = await lab({ ext: dir }); let bad = 0;
const check = async (name, fn) => { try { await Promise.race([fn(), wait(9000).then(() => { throw new Error('took too long'); })]); console.log('ok   ' + name); } catch (e) { bad = 1; console.log('FAIL ' + name + ': ' + e.message.split('\n').slice(0, 3).join(' ')); } };
const rate = p => p.evaluate(() => document.querySelector('video, audio').playbackRate), until = async (fn, want) => { let v; for (let i = 0; i < 25; i++) { v = await fn(); if (v === want) return; await wait(150); } assert.equal(v, want); };
const p = await l.open('/plain'), tab = await l.tabOf(p);
const command = (name, id) => l.sw.evaluate(async (name, id) => chrome.commands.onCommand.dispatch(name, await chrome.tabs.get(id)), name, id);
await check('shortcuts: faster, slower, swap', async () => { await command('faster', tab); await until(() => rate(p), 1.1); await command('faster', tab); await until(() => rate(p), 1.2); await command('slower', tab); await until(() => rate(p), 1.1); await command('swap', tab); await until(() => rate(p), 1); await command('swap', tab); await until(() => rate(p), 1.1); });
await check('a remembered site opens at its speed', async () => { await l.send({ do: 'set', tab, patch: { speed: 1.7 } }); await l.send({ do: 'remember', tab, url: p.url(), on: true }); const q = await l.open('/plain'); await until(() => rate(q), 1.7); await l.send({ do: 'remember', tab, url: p.url(), on: false }); const r = await l.open('/plain'); await wait(900); assert.equal(await rate(r), 1); await q.close(); await r.close(); });
await check('the sleep timer pauses the tab', async () => { await p.bringToFront(); await p.evaluate(() => { const v = document.querySelector('video, audio'); v.muted = true; return v.play(); }); await l.send({ do: 'sleep', tab, minutes: 1 }); await l.sw.evaluate(async id => { const a = await chrome.alarms.get('sleep' + id); chrome.alarms.onAlarm.dispatch(a); }, tab); await until(() => p.evaluate(() => document.querySelector('video, audio').paused), true); });
await l.close(); rmSync(dir, { recursive: true, force: true }); process.exit(bad);
