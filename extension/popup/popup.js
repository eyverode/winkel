import { FLAT, clean, quiet, toRod, fromRod, toBeam, fromBeam, step, clock, pattern } from '../lib/core.js';
import { mount, spring, pull } from '../ui/w.js';
import { tick } from '../ui/tick.js';

// A page could put this file in a frame of its own to steal clicks: only the frame the worker just opened may run.
if (window !== top) {
  const { panel } = await chrome.storage.session.get('panel');
  await chrome.storage.session.remove('panel');
  if (!panel || new URLSearchParams(location.search).get('panel') !== panel) throw new Error('Not opened by Winkel');
  const tell = data => parent.postMessage(data, '*'); // carries only a height or "close"
  new ResizeObserver(() => tell({ height: document.body.offsetHeight })).observe(document.body);
  addEventListener('keydown', e => e.key === 'Escape' && tell({ close: true }));
}

const $ = id => document.getElementById(id), t = (k, ...a) => chrome.i18n.getMessage(k, a.map(String));
const send = async m => { const { value, error } = await chrome.runtime.sendMessage(m) ?? {}; if (error) throw new Error(error); return value; };
document.documentElement.lang = chrome.i18n.getUILanguage();
document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
for (const id of ['speed', 'volume', 'bass', 'treble', 'balance', 'time', 'back', 'ahead', 'toggle']) $(id).setAttribute('aria-label', t(id === 'time' ? 'time' : id));
$('speed-in').setAttribute('aria-label', t('speed')); $('volume-in').setAttribute('aria-label', t('volume'));

const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
const key = 't' + tab.id, site = pattern(tab.url ?? '');
let s = { ...FLAT, ...(await chrome.storage.session.get(key))[key] };

let hush;
function say(text) {
  $('say').textContent = text;
  $('say').classList.add('on');
  clearTimeout(hush);
  hush = setTimeout(() => $('say').classList.remove('on'), 4500);
}

/* ---- Every change goes out at most once at a time: while one travels, only the latest waits ---- */
let waiting = null, busy = false, touched = 0;
async function change(patch) {
  patch = clean(patch);
  if (Object.entries(patch).every(([k, v]) => s[k] === v)) return;
  for (const [k, normal] of [['speed', 1], ['volume', 100], ['bass', 0], ['treble', 0], ['balance', 0]]) if (patch[k] === normal && s[k] !== normal) tick(true);
  touched = performance.now();
  s = { ...s, ...patch };
  paint();
  waiting = { ...waiting, ...patch };
  if (busy) return;
  busy = true;
  while (waiting) {
    const now = waiting;
    waiting = null;
    try {
      const { state, error } = await send({ do: 'set', tab: tab.id, patch: now });
      if (error) { waiting = null; s = state; paint(); say(t('err_' + error)); }
    } catch { say(t('err_sound')); }
  }
  busy = false;
  if ($('remember').checked) send({ do: 'remember', tab: tab.id, url: tab.url, on: true }).catch(() => {});
}
// Shortcuts can change the tab while the panel is open
chrome.storage.session.onChanged.addListener(c => { if (c[key]?.newValue && !busy && performance.now() - touched > 400) { s = { ...FLAT, ...c[key].newValue }; paint(); } });

/* ---- The W ---- */
const w = mount($('hero')), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let shape = [toRod(s.speed), toBeam(s.volume)], playing = false, phase = 0, last = 0;
const lean = spring(shape, now => { shape = [...now]; w.shape(...now, playing ? Math.sin(phase) : null); });
const swing = n => {
  if (!playing) return;
  phase += Math.min(.05, (n - last) / 1000) * Math.PI * 1.1 * s.speed;
  last = n;
  w.shape(...shape, Math.sin(phase));
  requestAnimationFrame(swing);
};
function beat(on) {
  if (on === playing) return;
  playing = on;
  if (on && !still) { last = performance.now(); requestAnimationFrame(swing); } else w.shape(...shape, on ? .4 : null);
}

const DIAL = {
  speed: { to: toRod, from: fromRod, side: 0, step: d => step(s.speed, d, .1), says: () => s.speed + '×' },
  volume: { to: toBeam, from: fromBeam, side: 0, step: d => step(s.volume, d, 10), says: () => s.volume + '%' },
  bass: { to: v => (v + 12) / 24, from: at => snap(Math.round(at * 24 - 12)), side: 1, step: d => s.bass + d, says: () => signed(s.bass) },
  treble: { to: v => (v + 12) / 24, from: at => snap(Math.round(at * 24 - 12)), side: 1, step: d => s.treble + d, says: () => signed(s.treble) },
  balance: { to: v => (v + 1) / 2, from: at => { const v = Math.round((at * 2 - 1) * 20) / 20; return Math.abs(v) < .08 ? 0 : v; }, side: 1, step: d => s.balance + d * .1, says: () => s.balance ? t(s.balance < 0 ? 'left' : 'right', Math.round(Math.abs(s.balance) * 100)) : t('centre') },
};
const snap = v => v, signed = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);
for (const [id, d] of Object.entries(DIAL)) {
  pull($(id), { side: d.side, travel: id === 'speed' || id === 'volume' ? 210 : 150, get: () => d.to(s[id]), set: at => change({ [id]: d.from(at) }) });
  $(id).addEventListener('dblclick', () => change({ [id]: FLAT[id] }));
  $(id).addEventListener('wheel', e => { e.preventDefault(); if (e.deltaY) change({ [id]: d.step(e.deltaY < 0 ? 1 : -1) }); }, { passive: false });
  $(id).addEventListener('keydown', e => {
    const dir = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key];
    if (dir) { e.preventDefault(); change({ [id]: d.step(dir) }); }
    if (e.key === 'Home' || e.key === 'Backspace') { e.preventDefault(); change({ [id]: FLAT[id] }); }
  });
}
// Type the exact figure
for (const id of ['speed', 'volume']) {
  const box = $(id + '-in');
  box.onfocus = () => { box.value = s[id]; box.select(); };
  box.onblur = () => { const v = parseFloat(box.value.replace(',', '.')); if (Number.isFinite(v) && v !== s[id]) change({ [id]: v }); box.value = DIAL[id].says(); };
  box.onkeydown = e => { if (e.key === 'Enter') box.blur(); if (e.key === 'Escape') { box.value = s[id]; box.blur(); e.stopPropagation(); } };
}

/* ---- Tone: three needles, upright when nothing is touched ---- */
const NS = 'http://www.w3.org/2000/svg', needles = {};
for (const id of ['bass', 'treble', 'balance']) {
  const svg = document.createElementNS(NS, 'svg'), line = document.createElementNS(NS, 'line'), rest = document.createElementNS(NS, 'path');
  svg.setAttribute('viewBox', '0 0 112 118');
  rest.setAttribute('d', 'M56 110 22 24M56 110 90 24'); rest.style.cssText = 'stroke:var(--low);stroke-width:5;stroke-linecap:round;fill:none';
  for (const [k, v] of Object.entries({ x1: 56, y1: 104, x2: 56, y2: 16 })) line.setAttribute(k, v);
  line.style.cssText = 'stroke:var(--ink);stroke-width:19;transform-origin:56px 110px';
  svg.append(rest, line);
  const value = document.createElement('b'), name = document.createElement('span');
  name.textContent = t(id);
  $(id).append(svg, value, name);
  needles[id] = { value, lean: spring([DIAL[id].to(s[id])], ([at]) => { line.style.transform = `rotate(${(at - .5) * 43}deg)`; }) };
}

const SWITCHES = ['pitch', 'voice', 'night', 'mono'];
SWITCHES.forEach(id => { $(id).onchange = () => { tick($(id).checked); change({ [id]: $(id).checked }); }; });
$('flat').onclick = () => { tick(); change({ bass: 0, treble: 0, balance: 0, voice: false, night: false, mono: false }); };

function paint(jump) {
  lean([toRod(s.speed), toBeam(s.volume)], jump);
  for (const id in DIAL) { $(id).setAttribute('aria-valuenow', id === 'balance' ? Math.round(s.balance * 100) : s[id]); $(id).setAttribute('aria-valuetext', DIAL[id].says()); }
  for (const id of ['speed', 'volume']) if (document.activeElement !== $(id + '-in')) $(id + '-in').value = DIAL[id].says();
  for (const id in needles) { needles[id].value.textContent = DIAL[id].says(); needles[id].lean([DIAL[id].to(s[id])], jump); }
  SWITCHES.forEach(id => { $(id).checked = s[id]; });
  $('flat').disabled = quiet({ ...s, volume: 100 });
  $('flat').classList.toggle('off', $('flat').disabled);
}

/* ---- What the page is playing ---- */
const page = (what, value) => send({ do: 'page', tab: tab.id, what, value });
let seen, seeking = false, inner = [];
async function look(what = 'look', value) {
  let all;
  try { all = await page(what, value); } catch { all = null; }
  const here = all?.filter(r => r.now).sort((a, b) => a.now.paused - b.now.paused || b.now.length - a.now.length)[0];
  seen = here?.now;
  beat(Boolean(seen && !seen.paused));
  $('deck').classList.toggle('off', !seen);
  $('toggle').classList.toggle('on', Boolean(seen && !seen.paused));
  const live = seen?.length === -1;
  if (!seeking) { const at = seen && !live && seen.length ? seen.at / seen.length : 0; $('time').value = at * 1000; $('time').style.setProperty('--at', at * 100 + '%'); }
  $('time').disabled = !seen || live;
  $('time').setAttribute('aria-valuetext', seen ? clock(seen.at) : '');
  $('clock').textContent = !seen ? '' : live ? t('live') : `−${clock((seen.length - seen.at) / s.speed)}`; // what is really left, at this speed
  $('clock').title = t('left_title');
  const l = here?.loop;
  $('loop').textContent = t(!l ? 'loop_from' : l.to === null ? 'loop_to' : 'loop_off');
  $('loop').setAttribute('aria-pressed', Boolean(l));
  // Players that belong to another site are closed to us until you say so
  inner = seen || !all ? [] : [...new Set(all.flatMap(r => r.frames).map(pattern).filter(Boolean))].filter(x => x !== site);
  const allowed = await Promise.all(inner.map(o => chrome.permissions.contains({ origins: [o] })));
  inner = inner.filter((_, i) => !allowed[i]);
  const note = !all ? t('closed') : seen ? '' : inner.length ? t('framed', new URL(inner[0].slice(0, -1)).hostname) : t('nothing');
  $('note').hidden = !note;
  $('note').firstElementChild.textContent = note;
  $('allow').hidden = !inner.length;
  $('allow').textContent = t('allow');
}
$('allow').onclick = async () => { if (await chrome.permissions.request({ origins: inner })) { if (s.speed !== 1 || !s.pitch) await page('set', { speed: s.speed, pitch: s.pitch }); look(); } };
$('toggle').onclick = () => look('toggle');
$('back').onclick = () => look('seek', -10);
$('ahead').onclick = () => look('seek', 10);
$('loop').onclick = () => { tick(true); look('loop'); };
$('time').oninput = () => { seeking = true; $('time').style.setProperty('--at', $('time').value / 10 + '%'); };
$('time').onchange = async () => { await look('go', $('time').value / 1000); seeking = false; };

/* ---- Remember this site: the only thing that needs lasting access, so it is asked for here and only for this site ---- */
const { sites = {} } = await chrome.storage.local.get('sites');
$('keep').hidden = !site;
$('remember').checked = Boolean(site && sites[site]);
$('remember').onchange = async () => {
  const on = $('remember').checked;
  tick(on);
  if (on && !await chrome.permissions.request({ origins: [site] })) { $('remember').checked = false; return; }
  await send({ do: 'remember', tab: tab.id, url: tab.url, on });
  if (!on) chrome.permissions.remove({ origins: [site] }).catch(() => {});
  if (on) say(t('remembered', new URL(tab.url).hostname));
};

/* ---- Tabs ---- */
async function list() {
  const [all, state] = await Promise.all([chrome.tabs.query({}), chrome.storage.session.get(null)]);
  const of = x => ({ ...FLAT, ...state['t' + x.id] }), solo = state.solo?.tab;
  const rows = all.filter(x => x.audible || (x.mutedInfo.muted && !state.solo?.muted.includes(x.id)) || of(x).speed !== 1 || !quiet(of(x)) || x.id === solo)
    .sort((a, b) => (b.id === tab.id) - (a.id === tab.id) || b.audible - a.audible);
  $('none').hidden = rows.length > 0;
  const focus = document.activeElement?.dataset.k;
  $('list').replaceChildren(...rows.map(x => {
    const row = document.createElement('li'), go = document.createElement('button'), name = document.createElement('b'), about = document.createElement('span'), v = of(x);
    name.textContent = name.title = x.title;
    about.textContent = [v.speed !== 1 && v.speed + '×', v.volume !== 100 && v.volume + '%', x.id === tab.id ? t('this_tab') : pattern(x.url) && new URL(x.url).hostname.replace(/^www\./, '')].filter(Boolean).join(' · ');
    go.className = 'go';
    go.dataset.k = 'go' + x.id;
    go.append(name, about);
    go.onclick = async () => { await chrome.windows.update(x.windowId, { focused: true }); await chrome.tabs.update(x.id, { active: true }); };
    const chip = (k, on, act) => { const b = document.createElement('button'); b.className = 'chip'; b.dataset.k = k + x.id; b.textContent = t(k); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', t(k) + ': ' + x.title); b.onclick = async () => { tick(!on); await act(); list(); }; return b; };
    row.append(go, chip('mute', x.mutedInfo.muted, () => chrome.tabs.update(x.id, { muted: !x.mutedInfo.muted })), chip('solo', solo === x.id, () => send({ do: 'solo', tab: x.id })));
    return row;
  }));
  if (focus) document.querySelector(`[data-k="${focus}"]`)?.focus();
  const alarm = await chrome.alarms.get('sleep' + tab.id), left = alarm && Math.max(1, Math.round((alarm.scheduledTime - Date.now()) / 60000));
  $('sleep-says').textContent = left ? t('sleeping', left) : t('sleep');
  $('sleep').replaceChildren(...[15, 30, 60, ...(left ? [0] : [])].map(m => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = m ? t('minutes', m) : t('awake'); b.onclick = async () => { tick(Boolean(m)); await send({ do: 'sleep', tab: tab.id, minutes: m }); list(); }; return b; }));
}

/* ---- Views ---- */
const VIEWS = ['play', 'tone', 'tabs'];
let view;
function show(next) {
  view = next;
  VIEWS.forEach((v, i) => {
    $(v).hidden = v !== next;
    const b = document.querySelector(`[data-go=${v}]`);
    b.setAttribute('aria-selected', v === next);
    b.tabIndex = v === next ? 0 : -1;
    if (v === next) document.querySelector('nav').style.setProperty('--at', i);
  });
  if (next === 'tabs') list();
}
document.querySelector('nav').onclick = e => { const v = e.target.dataset.go; if (v && v !== view) { tick(); show(v); } };
document.querySelector('nav').onkeydown = e => {
  const d = { ArrowRight: 1, ArrowLeft: 2 }[e.key];
  if (!d) return;
  show(VIEWS[(VIEWS.indexOf(view) + d) % 3]);
  document.querySelector('[aria-selected=true]').focus();
};
show('play');
paint(true);
await look();
setInterval(() => { if (view === 'play' && !seeking) look(); else if (view === 'tabs') list(); }, 700);
