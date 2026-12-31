import { spring, pull } from './app/ui/w.js';
import { tick } from './app/ui/tick.js';
import { toRod, fromRod, toBeam, fromBeam, step } from './app/lib/core.js';
import { svgGlass } from './glass.js';

const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
svgGlass($('header nav'), { refract: 12 });

/* ---- Clean addresses: /winkel/film, and going back works ---- */
const go = (route, behavior = calm.matches ? 'auto' : 'smooth') => {
  const to = document.querySelector(`[data-route="${CSS.escape(route)}"]`);
  if (!to) return scrollTo({ top: 0, behavior });
  to.tabIndex = -1; to.scrollIntoView({ behavior }); to.focus({ preventScroll: true });
};
for (const a of all('[data-link]')) a.onclick = e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  if (a.href !== location.href) history.pushState(null, '', a.href);
  go(a.getAttribute('href'));
};
onpopstate = () => go(location.pathname.split('/').pop());
let from = '';
try { from = sessionStorage.winkelRoute || ''; sessionStorage.removeItem('winkelRoute'); } catch {}
if (from && document.querySelector(`[data-route="${CSS.escape(from)}"]`)) { history.replaceState(null, '', from); go(from, 'instant'); }

// GitHub stars, from a file on this same domain: the page asks nobody else
if (location.hostname === 'eyver.top') fetch('/stars.json').then(r => r.json()).then(({ winkel: n }) => { if (n > 0) $('[data-count]').textContent = '★ ' + n; }).catch(() => {});

/* ---- The panel ---- */
const frame = $('#panel iframe');
const panel = await new Promise(done => { const look = () => frame.contentWindow?.demo && frame.contentDocument.querySelector('[aria-selected=true]') ? done(frame.contentWindow.demo) : setTimeout(look, 60); look(); });
addEventListener('message', e => { if (e.source === frame.contentWindow && e.data.height) frame.style.height = Math.min(700, e.data.height) + 'px'; });
frame.style.height = frame.contentDocument.body.offsetHeight + 'px';

/* ---- Sound: one switch for everything ---- */
let hushed = false;
try { hushed = localStorage.winkelHush === '1'; } catch {}
const mute = $('#mute');
const hush = on => { hushed = on; panel.hush(on); mute.setAttribute('aria-pressed', on); mute.setAttribute('aria-label', on ? mute.dataset.off : mute.dataset.on); try { localStorage.winkelHush = on ? '1' : '0'; } catch {} };
hush(hushed);
mute.onclick = () => { hush(!hushed); if (!hushed) tick(true); };
document.addEventListener('click', e => { if (!hushed && e.target.closest('a, button:not(#mute):not(.arm)')) tick(); });

/* ---- The big W: the same two angles, as wide as the window ---- */
const svg = $('#w'), arms = all('#w path'), needle = $('#w line'), out = [$('#v-speed'), $('#v-volume')];
let size = [0, 0], shape = [.5, .5], phase = 0, last = 0, swinging = false;
const draw = () => {
  const [w, h] = size, thick = Math.min(w * .088, h * .27), foot = h, head = 0;
  const wide = at => w * (.045 + .155 * Math.min(1, Math.max(0, at)));
  arms.forEach((p, i) => { const x = w * (i ? .735 : .265), s = wide(shape[i]); p.setAttribute('d', `M${x - s} ${head}L${x} ${foot - thick * .2}L${x + s} ${head}`); p.setAttribute('stroke-width', thick); });
  const room = Math.max(0, wide(shape[0]) - thick * .72);
  needle.setAttribute('x1', w * .265); needle.setAttribute('y1', h * .7); needle.setAttribute('y2', h * .05); needle.setAttribute('stroke-width', thick * .17);
  needle.setAttribute('x2', w * .265 + Math.sin(phase) * room); needle.style.opacity = panel.on && room > 2 ? 1 : 0;
};
new ResizeObserver(([e]) => { size = [e.contentRect.width, e.contentRect.height]; svg.setAttribute('viewBox', `0 0 ${size[0]} ${size[1]}`); draw(); }).observe(svg);
const lean = spring(shape, now => { shape = [...now]; draw(); });
const swing = n => {
  swinging = panel.on; if (!swinging) return draw();
  if (!calm.matches) phase += Math.min(.05, (n - last) / 1000) * Math.PI * (100.9 / 60) * panel.get().speed;
  last = n; draw(); requestAnimationFrame(swing);
};
const DIAL = { speed: { to: toRod, from: fromRod, step: .1, rest: 1, says: v => v + '×' }, volume: { to: toBeam, from: fromBeam, step: 10, rest: 100, says: v => v + '%' } };
const listen = $('#listen');
const paint = () => {
  const s = panel.get(); lean([toRod(s.speed), toBeam(s.volume)]);
  Object.entries(DIAL).forEach(([k, d], i) => { out[i].textContent = d.says(s[k]); $('#arm-' + k).setAttribute('aria-valuenow', s[k]); $('#arm-' + k).setAttribute('aria-valuetext', d.says(s[k])); });
  listen.classList.toggle('on', panel.on); listen.querySelector('span').textContent = panel.on ? listen.dataset.stop : listen.dataset.play;
  if (panel.on && !swinging) { swinging = true; last = performance.now(); requestAnimationFrame(swing); } else if (!panel.on) draw();
};
panel.listen(paint);
for (const [k, d] of Object.entries(DIAL)) {
  const arm = $('#arm-' + k), set = v => { const was = panel.get()[k]; if (v === was) return; if (!hushed && v === d.rest) tick(true); panel.set({ [k]: v }); };
  let first = true;
  pull(arm, { side: 0, travel: Math.min(330, innerWidth * .5), get: () => d.to(panel.get()[k]), set: at => set(d.from(at)) });
  arm.addEventListener('pointerup', () => { if (first && !panel.on) panel.play(true).catch(() => {}); first = false; svg.classList.add('known'); });
  arm.addEventListener('dblclick', () => set(d.rest));
  arm.addEventListener('keydown', e => { const dir = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (dir) { e.preventDefault(); set(step(panel.get()[k], dir, d.step)); } if (e.key === 'Home') { e.preventDefault(); set(d.rest); } });
}
listen.onclick = () => panel.play(!panel.on).catch(() => {});
paint();
// It opens by itself once, so you can see that it opens
if (!calm.matches) { lean([.02, .02], true); setTimeout(() => lean([toRod(panel.get().speed), toBeam(panel.get().volume)]), 350); }

/* ---- The text you are reading decides what the panel shows ---- */
const steps = all('[data-show]');
const seen = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting && matchMedia('(min-width: 900px)').matches) { steps.forEach(x => x.classList.toggle('here', x === e.target)); panel.show(e.target.dataset.show); } }, { rootMargin: '-45% 0px -45% 0px' });
steps.forEach(x => seen.observe(x));

// When the film starts, the song steps back
$('video').addEventListener('play', () => panel.play(false));

/* ---- Winkel's pendulum: a weight on each side of the pivot. Slide the top one ---- */
const rod = $('#rod'), top_ = $('#top'), slide = $('#slide'), bpm = $('#bpm');
let angle = 0, before = 0, going = false;
const beats = () => Math.round(208 - slide.value * 1.68);
slide.oninput = () => { top_.setAttribute('transform', `translate(0 ${-slide.value * 1.35})`); bpm.textContent = beats(); slide.setAttribute('aria-valuetext', beats()); };
slide.oninput();
const pend = n => { if (!going) return; const was = Math.sin(angle); angle += Math.min(.05, (n - before) / 1000) * Math.PI * beats() / 60; before = n; rod.style.transform = `rotate(${Math.sin(angle) * 21}deg)`; if (touched && !hushed && was * Math.sin(angle) < 0) tick(was < 0, .035); requestAnimationFrame(pend); };
let touched = false; slide.addEventListener('pointerdown', () => { touched = true; }); slide.addEventListener('keydown', () => { touched = true; });
new IntersectionObserver(([e]) => { const on = e.isIntersecting && !calm.matches; if (on && !going) { going = true; before = performance.now(); requestAnimationFrame(pend); } else if (!on) { going = false; touched = false; } }).observe(rod.closest('svg'));
