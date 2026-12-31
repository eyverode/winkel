import { chain } from './chain.js';
import { quiet } from '../lib/core.js';

const tabs = new Map(); // tab id → { stream, ctx, road, rest }
const tell = m => chrome.runtime.sendMessage({ to: 'worker', ...m }).catch(() => {});

chrome.runtime.onMessage.addListener((m, sender, reply) => {
  if (m.to !== 'sound' || sender.id !== chrome.runtime.id || sender.tab) return;
  if (m.do === 'has') { reply([...tabs.keys()]); return; }
  if (m.do === 'start') { start(m).then(() => reply({}), e => reply({ error: e.message })); return true; }
  const t = tabs.get(m.tab);
  if (m.do === 'set' && t) { t.road.set(m.values); settle(m.tab, m.values); }
  if (m.do === 'mute' && t) t.road.mute(m.on);
  if (m.do === 'stop') stop(m.tab);
  reply({});
});

async function start({ tab, id, values, muted }) {
  stop(tab, true);
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { mandatory: { chromeMediaSource: 'tab', chromeMediaSourceId: id } } });
  const ctx = new AudioContext({ latencyHint: 'interactive' }), road = chain(ctx);
  ctx.createMediaStreamSource(stream).connect(road.input);
  road.output.connect(ctx.destination);
  tabs.set(tab, { stream, ctx, road });
  stream.getAudioTracks()[0].onended = () => stop(tab);
  road.mute(muted);
  road.set(values);
  await ctx.resume();
}

// Everything back to normal: give the sound back to Chrome, unless you are still dragging past 100
function settle(tab, values) {
  const t = tabs.get(tab);
  clearTimeout(t.rest);
  if (quiet(values)) t.rest = setTimeout(() => stop(tab), 1200);
}

function stop(tab, silent) {
  const t = tabs.get(tab);
  if (!t) return;
  clearTimeout(t.rest);
  tabs.delete(tab);
  t.stream.getTracks().forEach(x => { x.onended = null; x.stop(); });
  t.ctx.close();
  if (!silent) tell({ do: 'released', tab, idle: !tabs.size });
}
