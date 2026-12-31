// Chrome with Winkel loaded, two local sites and a known tone to listen to.
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

export const EXT = fileURLToPath(new URL('../../extension', import.meta.url));
const RATE = 24000, SECONDS = 60;
const tone = (() => { // a WAV: 440 Hz on the left, 660 Hz on the right, at a quarter of full scale
  const n = RATE * SECONDS, b = Buffer.alloc(44 + n * 4);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 4, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22);
  b.writeUInt32LE(RATE, 24); b.writeUInt32LE(RATE * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) [440, 660].forEach((hz, c) => b.writeInt16LE(Math.round(Math.sin(2 * Math.PI * hz * i / RATE) * 8192), 44 + i * 4 + c * 2));
  return b;
})();
const PAGES = {
  '/plain': '<title>Plain</title><audio src="/tone.wav" autoplay loop controls></audio>',
  '/next': '<title>Next</title><audio src="/tone.wav" autoplay loop controls></audio>',
  '/loose': '<title>Loose</title><button onclick="go()">play</button><script>let a; function go(){ a ??= new Audio("/tone.wav"); a.loop = true; a.play(); } window.rate = () => a?.playbackRate; go()</script>',
  '/shadow': '<title>Shadow</title><div id=h></div><script>h.attachShadow({mode:"open"}).innerHTML=\'<audio src="/tone.wav" autoplay loop></audio>\'</script>',
  '/stubborn': '<title>Stubborn</title><audio src="/tone.wav" autoplay loop></audio><script>const a=document.querySelector("audio");a.addEventListener("ratechange",()=>{ if(a.playbackRate!==1) setTimeout(()=>{a.playbackRate=1},20) });</script>',
  '/late': '<title>Late</title><script>setTimeout(()=>{document.body.innerHTML=\'<audio src="/tone.wav" autoplay loop></audio>\'},1500)</script>',
  '/framed': '<title>Framed</title><iframe src="http://127.0.0.1:8124/plain" width=500 height=300 allow=autoplay></iframe>',
  '/empty': '<title>Empty</title><p>nothing here</p>',
};
const serve = port => new Promise(ok => {
  const s = createServer((q, r) => {
    const path = q.url.split('?')[0];
    if (path === '/tone.wav') {
      const m = /bytes=(\d+)-(\d*)/.exec(q.headers.range ?? '');
      if (!m) { r.writeHead(200, { 'content-type': 'audio/wav', 'accept-ranges': 'bytes', 'content-length': tone.length }); return r.end(tone); }
      const from = +m[1], to = m[2] ? +m[2] : tone.length - 1;
      r.writeHead(206, { 'content-type': 'audio/wav', 'accept-ranges': 'bytes', 'content-range': `bytes ${from}-${to}/${tone.length}`, 'content-length': to - from + 1 });
      return r.end(tone.subarray(from, to + 1));
    }
    r.writeHead(PAGES[path] ? 200 : path === '/favicon.ico' ? 204 : 404, { 'content-type': 'text/html' }); r.end('<!doctype html>' + (PAGES[path] ?? 'no'));
  }).listen(port, '127.0.0.1', () => ok(s));
});

export async function lab({ headless = true, args = [], ext = EXT, ...rest } = {}) {
  const sites = await Promise.all([serve(8123), serve(8124)]);
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME ?? (process.platform === 'win32' ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : '/usr/bin/google-chrome'),
    headless, pipe: true, enableExtensions: [ext], args: ['--autoplay-policy=no-user-gesture-required', ...args], ...rest,
  });
  const worker = await browser.waitForTarget(t => t.type() === 'service_worker' && t.url().endsWith('worker.js'));
  const id = new URL(worker.url()).host, cdp = await browser.target().createCDPSession();
  const open = async path => { const p = await browser.newPage(); await p.goto('http://localhost:8123' + path); await p.bringToFront(); return p; };
  /** Presses the toolbar icon on that page: the only thing that gives Winkel its access. */
  const press = async page => {
    await page.bringToFront();
    const { targetInfos } = await cdp.send('Target.getTargets', { filter: [{ type: 'tab' }] });
    const tab = targetInfos.find(t => t.url === page.url());
    await cdp.send('Extensions.triggerAction', { id, targetId: tab.targetId });
  };
  const sw = await worker.worker();
  const tabOf = page => sw.evaluate(async url => (await chrome.tabs.query({})).find(t => t.url === url)?.id, page.url());
  const desk = await browser.newPage();
  await desk.goto(`chrome-extension://${id}/manifest.json`); // an extension page to give orders from
  const send = m => desk.evaluate(m => chrome.runtime.sendMessage(m), m);
  return { browser, id, sw, cdp, open, press, tabOf, send, close: async () => { await browser.close(); sites.forEach(s => { s.closeAllConnections(); s.close(); }); } };
}
export const wait = ms => new Promise(r => setTimeout(r, ms));
