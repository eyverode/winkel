// Winkel's only sound: a small wooden tick, computed on the fly. It marks the way through normal and the switches.
let ctx;
export function tick(high = false, level = .05) {
  try {
    ctx ??= new AudioContext();
    const t = ctx.currentTime + .004, o = new OscillatorNode(ctx, { type: 'triangle', frequency: high ? 1500 : 1050 }), g = new GainNode(ctx, { gain: level });
    o.frequency.exponentialRampToValueAtTime(high ? 700 : 480, t + .05);
    g.gain.setValueAtTime(level, t);
    g.gain.exponentialRampToValueAtTime(.0001, t + .06);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + .07);
  } catch { /* no sound card: the picture is enough */ }
}
