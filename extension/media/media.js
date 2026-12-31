// Runs inside the page, and only after you ask: the panel, a shortcut or a site you chose to remember.
// It sits in the page's own world because players often keep their <audio> out of the document, where nobody else can see it.
(() => {
  const KEY = '__winkel';
  if (globalThis[KEY]) return;
  const loose = new Set(), known = new WeakSet(), tries = new WeakMap(); // loose: players the document doesn't show
  const rate = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, 'playbackRate');
  let want = null, loop = null;

  const walk = (root, out) => {
    out.push(...root.querySelectorAll('video, audio'));
    for (const e of root.querySelectorAll('*')) if (e.shadowRoot) walk(e.shadowRoot, out);
    return out;
  };
  const all = () => {
    const found = new Set(walk(document, []));
    for (const ref of loose) { const e = ref.deref(); if (e) found.add(e); else loose.delete(ref); }
    return [...found];
  };
  // The one you are watching: playing first, then the longest
  const main = () => all().filter(e => e.readyState || e.currentSrc).sort((a, b) => a.paused - b.paused || (b.duration || 0) - (a.duration || 0))[0];

  function hold(e, fought) {
    if (!known.has(e)) {
      known.add(e);
      e.addEventListener('ratechange', () => want && rate.get.call(e) !== want.speed && hold(e, true));
      e.addEventListener('timeupdate', () => { if (loop?.e === e && loop.to !== undefined && (e.currentTime >= loop.to || e.currentTime < loop.from - 1)) e.currentTime = loop.from; });
    }
    if (!want) return;
    if (rate.get.call(e) !== want.speed) {
      // Some sites put their speed back at once. After a few rounds the site gets a speed of its own to look at, and yours stays.
      const now = performance.now(), t = tries.get(e) ?? { n: 0, since: now };
      if (now - t.since > 2000) { t.n = 0; t.since = now; }
      tries.set(e, t);
      if (fought && ++t.n > 4 && !Object.hasOwn(e, 'playbackRate')) {
        let theirs = 1;
        Object.defineProperty(e, 'playbackRate', { configurable: true, get: () => theirs, set: v => { theirs = v; } });
      }
      try { e.defaultPlaybackRate = want.speed; rate.set.call(e, want.speed); } catch { /* a speed this player refuses */ }
    }
    e.preservesPitch = want.pitch;
  }

  const see = e => { const t = e.composedPath?.()[0] ?? e.target; if (t instanceof HTMLMediaElement) hold(t); };
  for (const type of ['loadedmetadata', 'play', 'playing']) document.addEventListener(type, see, true);
  const { play } = HTMLMediaElement.prototype;
  HTMLMediaElement.prototype.play = function () {
    if (this instanceof HTMLMediaElement && !known.has(this)) { if (!document.contains(this)) loose.add(new WeakRef(this)); hold(this); }
    return Reflect.apply(play, this, arguments);
  };

  const act = {
    set(v) {
      const back = v.speed === 1 && v.pitch;
      want = v;
      all().forEach(e => hold(e));
      if (back) { want = null; all().forEach(e => delete e.playbackRate); } // at normal speed the site is in charge again
    },
    toggle() { const e = main(); if (e) e.paused ? e.play().catch(() => {}) : e.pause(); },
    pause() { all().forEach(e => e.pause()); },
    seek(v) { const e = main(); if (e) e.currentTime = Math.max(0, Math.min(e.duration || Infinity, e.currentTime + v)); },
    go(v) { const e = main(); if (e && Number.isFinite(e.duration)) e.currentTime = v * e.duration; },
    // First press marks the start, the second the end, the third lets go
    loop() {
      const e = main();
      if (!e) return;
      if (loop?.e !== e || loop.to !== undefined) loop = loop?.e === e ? null : { e, from: e.currentTime };
      else if (e.currentTime > loop.from + .2) { loop.to = e.currentTime; hold(e); e.currentTime = loop.from; }
      else loop = null;
    },
  };
  Object.defineProperty(globalThis, KEY, { value: (what, v) => {
    if (Object.hasOwn(act, what)) act[what](v);
    const e = main();
    return {
      count: all().length,
      now: e ? { at: e.currentTime, length: e.duration === Infinity ? -1 : e.duration || 0, paused: e.paused, rate: rate.get.call(e) } : null,
      loop: loop && { from: loop.from, to: loop.to ?? null },
      frames: [...document.querySelectorAll('iframe[src]')].filter(f => f.offsetWidth > 200 && f.offsetHeight > 100).map(f => f.src),
    };
  } });
})();
