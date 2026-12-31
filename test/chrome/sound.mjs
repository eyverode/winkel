// Plays known signals through the real chain, faster than real time, and measures what comes out.
import assert from 'node:assert/strict';
import { lab } from './lab.mjs';
const l = await lab(), page = await l.browser.newPage();
await page.goto(`chrome-extension://${l.id}/manifest.json`);
const FLAT = { speed: 1, pitch: true, volume: 100, bass: 0, treble: 0, balance: 0, voice: false, night: false, mono: false };
/** @returns level in dB of each side over the last second, and the highest sample */
const run = (patch, { hz = [440, 660], amp = .1, mute = false } = {}) => page.evaluate(async (s, hz, amp, mute) => {
  const { chain } = await import('/sound/chain.js'), rate = 48000, ctx = new OfflineAudioContext(2, rate * 3, rate);
  const buf = ctx.createBuffer(2, rate * 3, rate);
  hz.forEach((f, c) => { const d = buf.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = Math.sin(2 * Math.PI * f * i / rate) * amp; });
  const src = new AudioBufferSourceNode(ctx, { buffer: buf }), road = chain(ctx);
  src.connect(road.input); road.output.connect(ctx.destination); road.set(s); road.mute(mute); src.start();
  const out = await ctx.startRendering(), db = [0, 1].map(c => { const d = out.getChannelData(c).subarray(rate * 2); return 10 * Math.log10(d.reduce((a, x) => a + x * x, 0) / d.length * 2 + 1e-12); });
  return { db, peak: Math.max(...[0, 1].map(c => out.getChannelData(c).reduce((a, x) => Math.max(a, Math.abs(x)), 0))) };
}, { ...FLAT, ...patch }, hz, amp, mute);
const near = (a, b, t, what) => assert.ok(Math.abs(a - b) <= t, `${what}: ${a.toFixed(2)} is not ${b} ± ${t}`);
const show = (n, r) => console.log(n.padEnd(26), r.db.map(x => x.toFixed(2)).join(' / '), 'peak', r.peak.toFixed(3));
let r;
try {
  show('flat, quiet', r = await run({})); near(r.db[0], -20, .1, 'flat'); near(r.db[1], -20, .1, 'flat');
  show('flat, full scale', r = await run({}, { amp: .89 })); near(r.db[0], -1.01, .1, 'flat loud');
  show('300 %', r = await run({ volume: 300 })); near(r.db[0], -10.46, .3, '300 %');
  show('600 % of a loud one', r = await run({ volume: 600 }, { amp: .9 })); assert.ok(r.peak <= .991, 'clips');
  show('50 %', r = await run({ volume: 50 })); near(r.db[0], -26.02, .1, '50 %');
  show('0 %', r = await run({ volume: 0 })); assert.ok(r.db[0] < -90);
  show('muted', r = await run({ volume: 300 }, { mute: true })); assert.ok(r.db[0] < -90);
  show('bass +12 at 50 Hz', r = await run({ bass: 12 }, { hz: [50, 4000], amp: .05 })); near(r.db[0] - r.db[1], 12, 1.2, 'bass');
  show('treble +12 at 10 kHz', r = await run({ treble: 12 }, { hz: [300, 10000], amp: .05 })); near(r.db[1] - r.db[0], 12, 1.2, 'treble');
  show('voice, 80 Hz and 2.4 kHz', r = await run({ voice: true }, { hz: [80, 2400], amp: .05 })); assert.ok(r.db[1] - r.db[0] > 11);
  show('left only', r = await run({ balance: -1 })); assert.ok(r.db[1] < -90); 
  show('mono', r = await run({ mono: true }, { hz: [440, 440], amp: .1 })); near(r.db[0], r.db[1], .01, 'mono'); near(r.db[0], -20, .1, 'mono keeps the level');
  const loud = await run({ night: true }, { amp: .8 }), soft = await run({ night: true }, { amp: .02 });
  show('night, loud', loud); show('night, soft', soft);
  assert.ok(loud.db[0] - soft.db[0] < 18, 'was 32 dB apart'); assert.ok(loud.db[0] < -4, 'loud comes down'); assert.ok(soft.db[0] > -34 - 3, 'soft stays');
  console.log('ok');
} catch (e) { console.log('FAIL', e.message); process.exitCode = 1; }
await l.close(); process.exit();
