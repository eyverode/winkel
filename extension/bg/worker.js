import { FLAT, clean, quiet, plain, step, pattern } from '../lib/core.js';

const HERE = chrome.runtime.getURL('');
const key = tab => 't' + tab;
const read = async tab => ({ ...FLAT, ...(await chrome.storage.session.get(key(tab)))[key(tab)] });
const lines = new Map(); // one change at a time per tab: a drag sends dozens
const queue = (tab, job) => {
  const next = (lines.get(tab) ?? Promise.resolve()).catch(() => {}).then(job);
  lines.set(tab, next);
  next.catch(() => {}).finally(() => lines.get(tab) === next && lines.delete(tab));
  return next;
};

/* ---- Speed: a small script in the page ---- */
async function page(tab, what, value) {
  const target = { tabId: tab, allFrames: true };
  await chrome.scripting.executeScript({ target, world: 'MAIN', injectImmediately: true, files: ['media/media.js'] });
  const all = await chrome.scripting.executeScript({ target, world: 'MAIN', injectImmediately: true, func: (w, v) => globalThis.__winkel?.(w, v), args: [what, value ?? null] });
  return all.map(r => r.result).filter(r => r && typeof r === 'object');
}

/* ---- Sound: Chrome hands over the tab's sound and a hidden page plays it back changed ---- */
let opening;
async function room() {
  if (await chrome.offscreen.hasDocument()) return;
  await (opening ??= chrome.offscreen.createDocument({ url: 'sound/sound.html', reasons: ['USER_MEDIA'], justification: 'Plays the tab’s sound at the volume and tone you chose' }).finally(() => { opening = null; }));
}
const sound = m => chrome.runtime.sendMessage({ to: 'sound', ...m });
const held = async () => await chrome.offscreen.hasDocument() ? await sound({ do: 'has' }) ?? [] : [];

async function hear(tab, values) {
  if ((await held()).includes(tab)) return sound({ do: 'set', tab, values });
  if (quiet(values)) return;
  const id = await chrome.tabCapture.getMediaStreamId({ targetTabId: tab });
  await room();
  const { muted } = (await chrome.tabs.get(tab)).mutedInfo;
  const { error } = await sound({ do: 'start', tab, id, values, muted });
  if (error) throw new Error(error);
  chrome.scripting.executeScript({ target: { tabId: tab, allFrames: true }, files: ['media/full.js'] }).catch(() => {});
}

/* ---- One entry point for every change ---- */
const set = (tab, patch) => queue(tab, async () => {
  const before = await read(tab), after = { ...before, ...clean(patch) };
  if (after.speed !== before.speed && before.speed !== 1) after.last = before.speed;
  const did = {};
  if (after.speed !== before.speed || after.pitch !== before.pitch) {
    try { await page(tab, 'set', { speed: after.speed, pitch: after.pitch }); }
    catch { Object.assign(after, { speed: before.speed, pitch: before.pitch }); did.error = 'closed'; }
  }
  if (Object.keys(FLAT).some(k => k !== 'speed' && k !== 'pitch' && after[k] !== before[k])) {
    try { await hear(tab, after); }
    catch (e) {
      for (const k in FLAT) if (k !== 'speed' && k !== 'pitch') after[k] = before[k];
      did.error = /active stream/i.test(e.message) ? 'busy' : 'sound';
    }
  }
  await chrome.storage.session.set({ [key(tab)]: after });
  await badge(tab, after);
  return { ...did, state: after };
});

async function badge(tab, s) {
  const text = !plain(s) ? String(s.speed).slice(0, 4) : s.volume !== 100 ? String(s.volume) : '';
  await Promise.all([
    chrome.action.setBadgeText({ tabId: tab, text }),
    chrome.action.setBadgeBackgroundColor({ tabId: tab, color: BADGE[0] }),
    chrome.action.setBadgeTextColor({ tabId: tab, color: BADGE[1] }),
  ]).catch(() => {}); // the tab closed meanwhile
}
const BADGE = ['#190d3b', '#c8baff'];

/* ---- Tabs ---- */
async function solo(tab) {
  const { solo: old } = await chrome.storage.session.get('solo');
  if (old) {
    await Promise.all(old.muted.map(id => chrome.tabs.update(id, { muted: false }).catch(() => {})));
    await chrome.storage.session.remove('solo');
    if (old.tab === tab) return { solo: null };
  }
  const muted = (await chrome.tabs.query({})).filter(t => t.id !== tab && !t.mutedInfo.muted).map(t => t.id);
  await chrome.storage.session.set({ solo: { tab, muted } });
  await Promise.all([chrome.tabs.update(tab, { muted: false }), ...muted.map(id => chrome.tabs.update(id, { muted: true }).catch(() => {}))]);
  return { solo: tab };
}

async function sleep(tab, minutes) {
  const name = 'sleep' + tab;
  await chrome.alarms.clear(name);
  if (minutes) await chrome.alarms.create(name, { delayInMinutes: minutes });
}
chrome.alarms.onAlarm.addListener(async ({ name }) => {
  const tab = Number(name.slice(5));
  if (!name.startsWith('sleep')) return;
  try { if (!(await page(tab, 'pause')).some(r => r.count)) throw 0; }
  catch { await chrome.tabs.update(tab, { muted: true }).catch(() => {}); } // out of reach by now: silence is the next best thing
});

const REMEMBER = 'sites'; // in storage.local: site → { speed, pitch }
async function remember(tab, url, on) {
  const where = pattern(url), { [REMEMBER]: sites = {} } = await chrome.storage.local.get(REMEMBER);
  if (!where) return;
  const { speed, pitch } = await read(tab);
  if (on) sites[where] = { speed, pitch }; else delete sites[where];
  await chrome.storage.local.set({ [REMEMBER]: sites });
}

/* ---- Messages: only our own pages give orders. A page's script may just say it went full screen ---- */
chrome.runtime.onMessage.addListener((m, sender, reply) => {
  if (sender.id !== chrome.runtime.id || m?.to === 'sound') return;
  if (m.do === 'full' && sender.tab) { full(sender.tab, m.on === true); return; }
  if (!sender.url?.startsWith(HERE)) return;
  const job = {
    released: () => released(m),
    set: () => set(m.tab, m.patch),
    page: () => page(m.tab, m.what, m.value),
    solo: () => solo(m.tab),
    sleep: () => sleep(m.tab, m.minutes),
    remember: () => remember(m.tab, m.url, m.on),
  }[m.do];
  if (!job) return;
  job().then(value => reply({ value }), e => reply({ error: e.message }));
  return true;
});

async function released({ tab, idle }) {
  await queue(tab, async () => {
    const s = await read(tab);
    if (!quiet(s)) { // Chrome took the sound back (the tab crashed, or you stopped it from Chrome)
      for (const k in FLAT) if (k !== 'speed' && k !== 'pitch') s[k] = FLAT[k];
      await chrome.storage.session.set({ [key(tab)]: s });
      await badge(tab, s);
    }
  });
  if (idle && !(await held()).length) await chrome.offscreen.closeDocument().catch(() => {});
}

async function full({ id, windowId }, on) {
  if (!(await held()).includes(id)) return;
  const name = 'w' + windowId, was = (await chrome.storage.session.get(name))[name];
  if (on && !was) {
    const { state } = await chrome.windows.get(windowId);
    if (state === 'fullscreen') return;
    await chrome.storage.session.set({ [name]: state });
    await chrome.windows.update(windowId, { state: 'fullscreen' });
  } else if (!on && was) {
    await chrome.storage.session.remove(name);
    await chrome.windows.update(windowId, { state: was });
  }
}

/* ---- A tab keeps its settings while you move inside the site ---- */
chrome.tabs.onUpdated.addListener((tab, change, info) => {
  if (change.mutedInfo) chrome.offscreen.hasDocument().then(yes => yes && sound({ do: 'mute', tab, on: change.mutedInfo.muted })).catch(() => {});
  if (!change.status) return;
  queue(tab, async () => {
    const s = await read(tab), where = pattern(info.url); // the address is only readable on sites you allowed
    if (change.status === 'loading' && where) {
      const { [REMEMBER]: sites = {} } = await chrome.storage.local.get(REMEMBER);
      if (sites[where] && plain(s)) Object.assign(s, sites[where]);
    }
    if (!plain(s) || !s.pitch) {
      try { await page(tab, 'set', { speed: s.speed, pitch: s.pitch }); }
      catch { if (change.status === 'complete') Object.assign(s, { speed: 1, pitch: true }); } // another site: your click there comes first
      await chrome.storage.session.set({ [key(tab)]: s });
    }
    if (change.status === 'complete' && !quiet(s)) chrome.scripting.executeScript({ target: { tabId: tab, allFrames: true }, files: ['media/full.js'] }).catch(() => {});
    if (!plain(s) || !quiet(s)) await badge(tab, s);
  });
});
chrome.tabs.onRemoved.addListener(async tab => {
  chrome.alarms.clear('sleep' + tab);
  await chrome.storage.session.remove(key(tab));
  const { solo: old } = await chrome.storage.session.get('solo');
  if (old?.tab === tab) await solo(tab);
});

/* ---- Shortcuts ---- */
chrome.commands.onCommand.addListener(async (command, tab) => {
  if (!tab?.id) return;
  const s = await read(tab.id);
  const patch = {
    faster: () => ({ speed: step(s.speed, 1, .1) }),
    slower: () => ({ speed: step(s.speed, -1, .1) }),
    swap: () => ({ speed: s.speed === 1 ? s.last ?? 1.5 : 1 }),
    louder: () => ({ volume: step(s.volume, 1, 10) }),
    softer: () => ({ volume: step(s.volume, -1, 10) }),
  }[command];
  if (patch) return set(tab.id, patch());
  if (command === 'mute') return chrome.tabs.update(tab.id, { muted: !tab.mutedInfo.muted });
  const act = { back: ['seek', -10], ahead: ['seek', 10], loop: ['loop'] }[command];
  if (act) await page(tab.id, ...act).catch(() => {});
});

/* ---- The panel. Chrome draws its popup as a square window that nothing can round, so Winkel floats over the page.
   Where Chrome lets no extension in (its own pages, the store) the normal popup opens ---- */
chrome.action.onClicked.addListener(async tab => {
  const token = crypto.randomUUID();
  await chrome.storage.session.set({ panel: token });
  try {
    const [{ result }] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: float, args: [chrome.runtime.getURL('popup/popup.html') + '?panel=' + token] });
    if (result) return;
  } catch { /* a page extensions can't touch */ }
  await chrome.action.setPopup({ tabId: tab.id, popup: 'popup/popup.html' });
  try { await chrome.action.openPopup({ windowId: tab.windowId }); }
  finally { await chrome.action.setPopup({ tabId: tab.id, popup: '' }); }
});

/** Runs in the page. Shows the panel, or hides it if it was open. False if the page didn't let it load. */
function float(url) {
  if (globalThis.winkelClose) { globalThis.winkelClose(); return true; }
  return new Promise(done => {
    const host = document.createElement('div'), frame = document.createElement('iframe'), off = new AbortController(), { signal } = off;
    host.popover = 'manual';
    host.style.cssText = 'all:initial;position:fixed;inset:12px 12px auto auto;width:360px;height:0;margin:0;padding:0;border:0;background:none;overflow:visible;opacity:0;color-scheme:light dark';
    // Chrome freezes frames with no size, so it starts tall and unseen until it says how tall it is
    frame.style.cssText = 'display:block;width:360px;height:480px;max-height:calc(100vh - 24px);border:0;border-radius:28px;color-scheme:light dark;box-shadow:0 24px 60px -12px #0009,0 4px 14px #0004';
    frame.title = 'Winkel';
    frame.src = url;
    const close = globalThis.winkelClose = () => { off.abort(); delete globalThis.winkelClose; host.remove(); };
    const late = setTimeout(() => { close(); done(false); }, 2500);
    addEventListener('message', e => {
      if (e.source !== frame.contentWindow || e.origin !== new URL(url).origin) return;
      if (e.data.close) return close();
      frame.style.height = e.data.height + 'px';
      if (host.style.opacity !== '0') return;
      clearTimeout(late);
      host.style.opacity = 1;
      frame.focus();
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        frame.style.transformOrigin = '88% 0';
        frame.animate([{ opacity: 0, transform: 'translateY(-10px) scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,1.2,.4,1)' });
      }
      done(true);
    }, { signal });
    addEventListener('pointerdown', close, { signal, capture: true }); // presses inside the frame never reach the page
    addEventListener('keydown', e => e.key === 'Escape' && close(), { signal, capture: true });
    document.addEventListener('visibilitychange', () => document.hidden && close(), { signal });
    host.attachShadow({ mode: 'closed' }).append(frame);
    document.documentElement.append(host);
    host.showPopover();
  });
}
