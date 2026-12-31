// The website's panel is the extension's own, file by file. Only Chrome is missing here, so this stands in for it:
// a song of this page plays the part of the tab, and it goes through the same sound chain the extension uses.
(() => {
  const TEXT = /*TEXT*/, es = new URLSearchParams(location.search).get('lang') === 'es', lang = es ? 'es' : 'en';
  const FLAT = { speed: 1, volume: 100, bass: 0, treble: 0, balance: 0, voice: false, night: false, mono: false, pitch: true };
  const song = new Audio('../../song.mp3'); song.loop = true; song.preload = 'metadata';
  let ctx, road, loop = null, solo = null, muted = false, quiet = false, sleep = null; const listeners = [], state = {}, others = [];
  const tabs = [
    { id: 1, title: 'Winkel', url: 'https://eyver.top/winkel/', audible: true, windowId: 1, mutedInfo: { muted: false } },
    { id: 2, title: es ? 'Clase 4: Derivadas' : 'Lecture 4: Derivatives', url: 'https://lectures.example/4', audible: true, windowId: 1, mutedInfo: { muted: false } },
    { id: 3, title: es ? 'Lo-fi para dormir' : 'Lo-fi to fall asleep to', url: 'https://lofi.example/', audible: true, windowId: 1, mutedInfo: { muted: false } },
  ];
  const now = () => ({ ...FLAT, ...state.t1 });
  const apply = () => { song.playbackRate = Math.min(16, Math.max(.07, now().speed)); song.preservesPitch = now().pitch; road?.set(now()); road?.mute(muted || tabs[0].mutedInfo.muted); };
  const wire = async () => {
    if (!ctx) {
      ctx = new AudioContext();
      const { chain } = await import('../sound/chain.js');
      road = chain(ctx); ctx.createMediaElementSource(song).connect(road.input); road.output.connect(ctx.destination);
    }
    apply(); await ctx.resume();
  };
  const play = async on => { if (on) { await wire(); await song.play(); } else song.pause(); others.forEach(f => f()); };
  const set = patch => { state.t1 = { ...now(), ...patch }; apply(); const c = { t1: { newValue: state.t1 } }; listeners.forEach(f => f(c)); others.forEach(f => f()); return { state: state.t1 }; };
  song.ontimeupdate = () => { if (loop?.to && song.currentTime >= loop.to) song.currentTime = loop.from; };
  const page = async (what, v) => {
    if (what === 'toggle') await play(song.paused);
    if (what === 'seek') song.currentTime = Math.max(0, Math.min(song.duration - .1, song.currentTime + v));
    if (what === 'go') song.currentTime = v * song.duration;
    if (what === 'loop') loop = !loop ? { from: song.currentTime, to: null } : loop.to === null && song.currentTime > loop.from + .2 ? { ...loop, to: song.currentTime } : null;
    return [{ count: 1, now: { paused: song.paused, at: song.currentTime, length: song.duration || 38 }, loop, frames: [] }];
  };
  const does = {
    set: m => set(m.patch), page: m => page(m.what, m.value), remember: () => true,
    solo: m => { solo = solo?.tab === m.tab ? null : { tab: m.tab, muted: tabs.filter(t => t.id !== m.tab).map(t => t.id) }; tabs.forEach(t => { t.mutedInfo.muted = Boolean(solo && t.id !== m.tab); }); state.solo = solo ?? undefined; apply(); },
    sleep: m => { clearTimeout(sleep?.id); sleep = m.minutes ? { scheduledTime: Date.now() + m.minutes * 6e4, id: setTimeout(() => { play(false); sleep = null; }, m.minutes * 6e4) } : null; },
  };
  const nothing = async () => {};
  window.chrome = {
    i18n: { getMessage: (k, a = []) => { const m = TEXT[lang][k]; return m ? m.message.replace(/\$\w+\$/g, () => a[0] ?? '') : ''; }, getUILanguage: () => lang },
    runtime: { sendMessage: async m => ({ value: await does[m.do]?.(m) }) },
    storage: { session: { get: async k => k === 'panel' ? { panel: 'demo' } : k ? { [k]: state[k] } : { ...state }, remove: nothing, onChanged: { addListener: f => listeners.push(f) } }, local: { get: async () => ({}) } },
    tabs: { query: async q => q.active ? [tabs[0]] : tabs, update: async (id, p) => { if ('muted' in p) { tabs.find(t => t.id === id).mutedInfo.muted = p.muted; apply(); } } },
    windows: { update: nothing }, alarms: { get: async () => sleep }, permissions: { contains: async () => true, request: async () => true, remove: nothing },
  };
  // “Sound off” on the website also silences the panel's ticks
  const Osc = window.OscillatorNode; window.OscillatorNode = function (...a) { if (quiet) throw new Error('quiet'); return new Osc(...a); };
  window.demo = { get: now, set, play, get on() { return !song.paused; }, hush(on) { quiet = muted = on; apply(); }, listen: f => others.push(f), show: v => document.querySelector(`[data-go=${v}]`)?.click() };
})();
