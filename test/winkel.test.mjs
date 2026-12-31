import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { FLAT, clean, quiet, plain, step, toRod, fromRod, toBeam, fromBeam, clock, pattern } from '../extension/lib/core.js';

test('settings are kept inside their range and nothing else gets in', () => {
  assert.deepEqual(clean({ speed: 99, volume: -5, bass: 3.456, voice: true, pitch: 'no', evil: 1 }), { speed: 16, volume: 0, bass: 3.46, voice: true });
  assert.deepEqual(clean({ speed: NaN, volume: Infinity, balance: '1' }), {});
  assert.deepEqual(clean(null), {});
});
test('knows when there is nothing to do', () => {
  assert.ok(quiet(FLAT) && plain(FLAT));
  assert.ok(quiet({ ...FLAT, speed: 2 }));
  assert.ok(!quiet({ ...FLAT, mono: true }));
});
test('steps land on round figures', () => {
  assert.equal(step(1, 1, .1), 1.1);
  assert.equal(step(1.25, 1, .1), 1.3);
  assert.equal(step(1.25, -1, .1), 1.2);
  assert.equal(step(.3, -1, .1), .2);
  assert.equal(step(245, 1, 10), 250);
  let v = 1; for (let i = 0; i < 30; i++) v = step(v, 1, .1); assert.equal(v, 4);
});
test('the angles go there and back', () => {
  for (const v of [.25, .5, 1, 1.5, 2, 3, 4]) assert.equal(fromRod(toRod(v)), v);
  for (const v of [0, 50, 100, 150, 245, 600]) assert.equal(fromBeam(toBeam(v)), v);
  assert.equal(toRod(1), .5); assert.equal(toBeam(100), .5);
  assert.equal(toRod(16), 1); assert.equal(fromRod(-3), .25); assert.equal(fromBeam(9), 600);
});
test('time and addresses', () => {
  assert.equal(clock(3725), '1:02:05'); assert.equal(clock(65.9), '1:05'); assert.equal(clock(NaN), '0:00');
  assert.equal(pattern('https://www.youtube.com/watch?v=1'), 'https://www.youtube.com/*');
  for (const u of ['chrome://extensions', 'file:///c/x.mp4', 'nonsense', '']) assert.equal(pattern(u), null);
});
test('both languages say everything, and every text used exists', () => {
  const read = p => readFileSync(new URL('../extension/' + p, import.meta.url), 'utf8');
  const [en, es] = ['en', 'es'].map(l => JSON.parse(read(`_locales/${l}/messages.json`)));
  assert.deepEqual(Object.keys(en).sort(), Object.keys(es).sort());
  const used = [...read('popup/popup.html').matchAll(/data-t="(\w+)"/g), ...read('popup/popup.js').matchAll(/\bt\('(\w+)'/g), ...read('manifest.json').matchAll(/__MSG_(\w+)__/g)].map(m => m[1]).filter(k => k !== 'err_');
  for (const k of used) assert.ok(en[k], k);
  for (const l of [en, es]) assert.ok(l.description.message.length <= 132);
});
