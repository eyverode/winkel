// The rules both sides share: what a tab can be set to, and when it counts as untouched.
export const FLAT = { speed: 1, pitch: true, volume: 100, bass: 0, treble: 0, balance: 0, voice: false, night: false, mono: false };
const RANGE = { speed: [.07, 16], volume: [0, 600], bass: [-12, 12], treble: [-12, 12], balance: [-1, 1] };
const SOUND = ['volume', 'bass', 'treble', 'balance', 'voice', 'night', 'mono'];

/** Keeps the known settings, inside their range. Whatever else arrives is dropped. */
export function clean(patch) {
  const out = {};
  for (const [key, flat] of Object.entries(FLAT)) {
    const v = patch?.[key];
    if (typeof v !== typeof flat) continue;
    if (typeof flat === 'boolean') out[key] = v;
    else if (Number.isFinite(v)) out[key] = round(Math.min(RANGE[key][1], Math.max(RANGE[key][0], v)), key === 'volume' ? 0 : 2);
  }
  return out;
}
export const round = (v, digits) => Number(v.toFixed(digits));
export const quiet = s => SOUND.every(k => (s[k] ?? FLAT[k]) === FLAT[k]); // nothing to do to the sound: Chrome keeps it
export const plain = s => (s.speed ?? 1) === 1;

/** The next stop up or down. Speed goes by tenths and volume by tens; from in between it lands on the nearest stop. */
export function step(value, dir, size) {
  const n = value / size, next = dir > 0 ? Math.floor(n + 1e-6) + 1 : Math.ceil(n - 1e-6) - 1;
  return round(next * size, 2);
}

/** The rod is a scale of doublings: ¼, ½, 1, 2 and 4 sit at the same distance. 0 is ¼ and 1 is 4. */
export const toRod = speed => Math.min(1, Math.max(0, (Math.log2(speed) + 2) / 4));
export const fromRod = at => {
  const v = 2 ** (Math.min(1, Math.max(0, at)) * 4 - 2);
  return Math.abs(v - 1) < .035 ? 1 : round(v, v < 1 ? 2 : v < 2 ? 1 : 1);
};
/** Volume uses the lower half of its rod up to 100 %, and the rest for the boost. */
export const toBeam = volume => volume <= 100 ? volume / 200 : .5 + (Math.min(volume, 600) - 100) / 1000;
export const fromBeam = at => {
  const a = Math.min(1, Math.max(0, at)), v = a <= .5 ? a * 200 : 100 + (a - .5) * 1000;
  return Math.abs(v - 100) < 5 ? 100 : Math.round(v / 5) * 5;
};

export const clock = s => {
  if (!Number.isFinite(s) || s < 0) return '0:00';
  const t = Math.floor(s), h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60, x = String(t % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`;
};
/** Sites Chrome lets an extension into, as a permission pattern. */
export const pattern = url => { try { const u = new URL(url); return /^https?:$/.test(u.protocol) ? `${u.protocol}//${u.hostname}/*` : null; } catch { return null; } };
