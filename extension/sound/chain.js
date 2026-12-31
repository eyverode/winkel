// The road each tab's sound takes. Kept apart from Chrome so the tests can run it on a known signal.
const EASE = .025; // seconds: long enough to hide a click, short enough to feel instant

export function chain(ctx) {
  const node = (type, o) => new globalThis[type](ctx, o);
  const mono = node('GainNode', { channelCount: 2, channelCountMode: 'explicit', channelInterpretation: 'speakers' });
  const bass = node('BiquadFilterNode', { type: 'lowshelf', frequency: 120, gain: 0 });
  const treble = node('BiquadFilterNode', { type: 'highshelf', frequency: 4500, gain: 0 });
  const mud = node('BiquadFilterNode', { type: 'lowshelf', frequency: 220, gain: 0 });
  const voice = node('BiquadFilterNode', { type: 'peaking', frequency: 2400, Q: .7, gain: 0 });
  const night = node('DynamicsCompressorNode', { threshold: 0, knee: 0, ratio: 1, attack: .004, release: .25 });
  const pan = node('StereoPannerNode'), gain = node('GainNode');
  const limit = node('DynamicsCompressorNode', { threshold: 0, knee: 0, ratio: 1, attack: .001, release: .12 });
  const trim = node('GainNode', { gain: .125 });
  // Last guard: untouched up to 0.9 and rounded after it, so nothing ever leaves above 0.99
  const curve = new Float32Array(16385);
  for (let i = 0; i < curve.length; i++) {
    const x = (i / 8192 - 1) * 8, a = Math.abs(x);
    curve[i] = Math.sign(x) * (a <= .9 ? a : .9 + .09 * Math.tanh((a - .9) / .09));
  }
  const guard = node('WaveShaperNode', { curve });
  [mono, bass, treble, mud, voice, night, pan, gain, limit, trim, guard].reduce((a, b) => a.connect(b));

  let muted = false, last = { volume: 100 };
  const ease = (param, v) => param.setTargetAtTime(v, ctx.currentTime, EASE);
  const level = () => ease(gain.gain, muted ? 0 : last.volume / 100);
  return {
    input: mono, output: guard,
    set(s) {
      last = s;
      mono.channelCount = s.mono ? 1 : 2;
      ease(bass.gain, s.bass);
      ease(treble.gain, s.treble);
      ease(mud.gain, s.voice ? -6 : 0);
      ease(voice.gain, s.voice ? 7 : 0);
      ease(night.threshold, s.night ? -38 : 0);
      ease(night.ratio, s.night ? 6 : 1);
      ease(pan.pan, s.balance);
      // Only when something can push past full scale; at 1:1 it lets the sound through as it came
      const loud = s.volume > 100 || s.bass > 0 || s.treble > 0 || s.voice || s.night;
      ease(limit.threshold, loud ? -3 : 0);
      ease(limit.ratio, loud ? 20 : 1);
      ease(trim.gain, loud ? .125 * MAKEUP : .125);
      level();
    },
    mute(on) { muted = on; level(); },
  };
}
const MAKEUP = 10 ** (-3 * .95 * .6 / 20); // Chrome's limiter adds 0.6 of what it would take from full scale: this removes it
