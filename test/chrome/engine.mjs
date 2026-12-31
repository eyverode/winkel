import assert from 'node:assert/strict';
import { lab, wait } from './lab.mjs';
const l = await lab();
const only = process.argv[2];
const check = async (name, fn) => { if (only && !name.includes(only)) return; try { await Promise.race([fn(), wait(9000).then(() => { throw new Error('took too long'); })]); console.log('ok   ' + name); } catch (e) { console.log('FAIL ' + name + ': ' + e.message.split('\n').slice(0, 4).join(' ')); process.exitCode = 1; } };
const rate = p => p.evaluate(() => document.querySelector('audio')?.playbackRate);
const open = async path => { const p = await l.open(path); await wait(300); await l.press(p); await wait(500); return [p, await l.tabOf(p)]; };
const set = async (tab, patch) => { const { value, error } = await l.send({ do: 'set', tab, patch }); if (error) throw new Error(error); return value; };
const near = (a, b, t) => assert.ok(Math.abs(a - b) <= t, `${a} is not ${b} ± ${t}`);

await check('untouched before a click', async () => {
  const p = await l.open('/plain'); await wait(300);
  assert.equal(await p.evaluate(() => typeof globalThis.__winkel), 'undefined');
  const r = await set(await l.tabOf(p), { speed: 2 });
  assert.equal(r.error, 'closed'); assert.equal(await rate(p), 1); await p.close();
});
await check('speed, pitch, and back to normal', async () => {
  const [p, tab] = await open('/plain');
  await set(tab, { speed: 1.7 }); assert.equal(await rate(p), 1.7);
  assert.equal(await p.evaluate(() => document.querySelector('audio').preservesPitch), true);
  await set(tab, { pitch: false }); assert.equal(await p.evaluate(() => document.querySelector('audio').preservesPitch), false);
  await set(tab, { speed: 1, pitch: true }); assert.equal(await rate(p), 1);
  await p.evaluate(() => { document.querySelector('audio').playbackRate = 1.25; }); await wait(100);
  assert.equal(await rate(p), 1.25, 'the site is in charge again'); await p.close();
});
await check('speed stays when you move inside the site', async () => {
  const [p, tab] = await open('/plain'); await set(tab, { speed: 2 });
  await p.goto('http://localhost:8123/next'); await wait(700); assert.equal(await rate(p), 2); await p.close();
});
await check('a site that resets the speed', async () => {
  const [p, tab] = await open('/stubborn'); await set(tab, { speed: 1.5 }); await wait(800);
  near(await p.evaluate(async () => { const a = document.querySelector('audio'), t = a.currentTime, s = performance.now(); await new Promise(r => setTimeout(r, 1000)); return (a.currentTime - t) / ((performance.now() - s) / 1000); }), 1.5, .2);
  await set(tab, { speed: 1 }); await wait(200); assert.equal(await p.evaluate(() => Object.hasOwn(document.querySelector('audio'), 'playbackRate')), false); await p.close();
});
await check('players outside the document', async () => {
  const [p, tab] = await open('/loose'); await set(tab, { speed: 2 });
  await p.evaluate(() => { a.pause(); go(); }); await wait(200); assert.equal(await p.evaluate(() => rate()), 2); await p.close();
});
await check('players in shadow roots', async () => {
  const [p, tab] = await open('/shadow'); await set(tab, { speed: 3 });
  assert.equal(await p.evaluate(() => h.shadowRoot.querySelector('audio').playbackRate), 3); await p.close();
});
await check('players that arrive late', async () => {
  const [p, tab] = await open('/late'); await set(tab, { speed: .5 }); await wait(1500); assert.equal(await rate(p), .5); await p.close();
});
await check('another site inside the page is out of reach and says so', async () => {
  const [p, tab] = await open('/framed');
  const { value } = await l.send({ do: 'page', tab, what: 'look' });
  assert.equal(value[0].count, 0); assert.deepEqual(value[0].frames, ['http://127.0.0.1:8124/plain']); await p.close();
});
await check('volume is captured, holds its state and is given back', async () => {
  const [p, tab] = await open('/plain');
  const r = await set(tab, { volume: 250 }); assert.equal(r.error, undefined, r.error); assert.equal(r.state.volume, 250);
  const captured = () => l.sw.evaluate(async () => (await chrome.tabCapture.getCapturedTabs()).map(t => [t.tabId, t.status]));
  assert.deepEqual(await captured(), [[tab, 'active']]);
  assert.equal(await l.sw.evaluate(tabId => chrome.action.getBadgeText({ tabId }), tab), '250');
  await p.goto('http://localhost:8123/next'); await wait(400); assert.deepEqual(await captured(), [[tab, 'active']], 'survives a new page');
  await set(tab, { volume: 100 }); await wait(1800);
  assert.equal((await captured()).filter(c => c[1] === 'active').length, 0);
  assert.equal(await l.sw.evaluate(() => chrome.offscreen.hasDocument()), false); await p.close();
});
await check('volume without a click is refused', async () => {
  const p = await l.open('/plain'); const r = await set(await l.tabOf(p), { volume: 300 }); assert.equal(r.error, 'sound'); assert.equal(r.state.volume, 100); await p.close();
});
await check('seek, loop and pause', async () => {
  const [p, tab] = await open('/plain'), page = (what, value) => l.send({ do: 'page', tab, what, value });
  await page('go', .5); near((await page('look')).value[0].now.at, 30, .6);
  await page('seek', -10); near((await page('look')).value[0].now.at, 20, .9);
  await page('loop'); await wait(700); const { value: [r] } = await page('loop'); assert.ok(r.loop.to > r.loop.from);
  await wait(1200); const { value: [after] } = await page('look'); assert.ok(after.now.at <= r.loop.to + .4, 'stays inside'); await page('loop');
  await page('pause'); assert.equal((await page('look')).value[0].now.paused, true); await p.close();
});
await check('solo mutes the rest and undoes only that', async () => {
  const a = await l.open('/plain'), b = await l.open('/next'), c = await l.open('/late'); const [ta, tb, tc] = [await l.tabOf(a), await l.tabOf(b), await l.tabOf(c)];
  const muted = id => l.sw.evaluate(async id => (await chrome.tabs.get(id)).mutedInfo.muted, id);
  await l.sw.evaluate(id => chrome.tabs.update(id, { muted: true }), tc);
  await l.send({ do: 'solo', tab: ta }); assert.deepEqual([await muted(ta), await muted(tb), await muted(tc)], [false, true, true]);
  await l.send({ do: 'solo', tab: ta }); assert.deepEqual([await muted(ta), await muted(tb), await muted(tc)], [false, false, true]);
  await Promise.all([a, b, c].map(p => p.close()));
});
await l.close();
process.exit();
