// The mark is the control. A W is two angles: the left one is the speed and the right one the volume.
// Shared by the panel, the website and the film, so they always move the same way.
const NS = 'http://www.w3.org/2000/svg';
export const BOX = { w: 360, h: 238 }, APEX = [97, 263], FOOT = 222, HEAD = 20, MIN = 12, MAX = 74, STROKE = 32;
const spread = at => MIN + Math.min(1, Math.max(0, at)) * (MAX - MIN);
const el = (tag, set, into) => { const e = document.createElementNS(NS, tag); for (const k in set) e.setAttribute(k, set[k]); into?.append(e); return e; };

/** Draws the W into a box. `shape(left, right, beat)` takes 0–1 for each angle and where the needle is, −1 to 1, or null at rest. */
export function mount(into) {
  const svg = el('svg', { viewBox: `0 0 ${BOX.w} ${BOX.h}`, class: 'w', 'aria-hidden': true });
  const arms = APEX.map(() => el('path', { fill: 'none', stroke: 'currentColor', 'stroke-width': STROKE, 'stroke-linejoin': 'bevel' }, svg));
  const needle = el('line', { x1: APEX[0], y1: FOOT - 62, class: 'needle', 'stroke-width': 6, 'stroke-linecap': 'round' }, svg);
  into.append(svg);
  return {
    svg,
    shape(left, right, beat = null) {
      [left, right].forEach((at, i) => { const s = spread(at); arms[i].setAttribute('d', `M${APEX[i] - s} ${HEAD}L${APEX[i]} ${FOOT}L${APEX[i] + s} ${HEAD}`); });
      const room = Math.max(0, spread(left) - STROKE * .72);
      needle.setAttribute('x2', APEX[0] + (beat ?? 0) * room);
      needle.setAttribute('y2', HEAD + 10);
      needle.style.opacity = beat === null || room < 2 ? 0 : 1;
    },
  };
}

/** Moves values with weight instead of jumping. Returns a setter; `draw` gets the current values on every frame that matters. */
export function spring(values, draw, still = matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const now = [...values], speed = values.map(() => 0);
  let goal = [...values], last = 0, on = false;
  const frame = t => {
    const d = Math.min(.032, (t - last) / 1000 || .016);
    last = t;
    let moving = false;
    now.forEach((v, i) => {
      speed[i] += ((goal[i] - v) * 520 - speed[i] * 34) * d;
      now[i] += speed[i] * d;
      if (Math.abs(goal[i] - now[i]) > .0006 || Math.abs(speed[i]) > .004) moving = true; else { now[i] = goal[i]; speed[i] = 0; }
    });
    draw(now);
    on = moving;
    if (moving) requestAnimationFrame(frame);
  };
  return (next, jump) => {
    goal = [...next];
    if (jump || still) { goal.forEach((v, i) => { now[i] = v; speed[i] = 0; }); return draw(now); }
    if (!on) { on = true; last = performance.now(); requestAnimationFrame(frame); }
  };
}

/** Pull outwards or up for more, inwards or down for less. A press alone changes nothing: no jumps to full volume. */
export function pull(target, { side = 1, travel = 190, get, set, end }) {
  target.addEventListener('pointerdown', e => {
    if (e.button) return;
    target.setPointerCapture(e.pointerId);
    const r = target.getBoundingClientRect(), k = r.width / target.offsetWidth || 1, from = get(), out = side || (e.clientX < r.x + r.width / 2 ? -1 : 1);
    const move = m => set(from + ((m.clientX - e.clientX) * out - (m.clientY - e.clientY)) / k / travel);
    const done = () => { target.removeEventListener('pointermove', move); end?.(); };
    target.addEventListener('pointermove', move);
    target.addEventListener('lostpointercapture', done, { once: true });
  });
}
