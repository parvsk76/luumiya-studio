const $ = (id) => document.getElementById(id);
let src = null, cleanedUrl = null;
const say = (m, err = false) => { $('status').textContent = m; $('status').classList.toggle('error', err); };

['nr', 'clar'].forEach((id) => $(id).addEventListener('input', () => ($(id + 'v').textContent = $(id).value)));
$('file').addEventListener('change', (e) => load(e.target.files[0]));
$('go').addEventListener('click', clean);

async function load(file) {
  if (!file) return;
  if (!/\.(mp3|wav|ogg|m4a)$/i.test(file.name)) return say('Please choose an MP3, WAV, OGG or M4A file.', true);
  if (file.size > 100 * 1024 * 1024) return say('This file is larger than 100 MB. Please choose a shorter recording.', true);
  $('orig').src = URL.createObjectURL(file);
  $('go').disabled = true;
  try {
    const ctx = new AudioContext();
    src = await ctx.decodeAudioData(await file.arrayBuffer());
    await ctx.close();
    $('go').disabled = false;
    say('Ready. Adjust the sliders, then press Clean voice.');
  } catch (err) {
    console.error(err);
    say('This file could not be decoded. Try another format or re-export it.', true);
  }
}

async function clean() {
  if (!src) return;
  $('go').disabled = true;
  say('Cleaning on your device…');
  const nr = $('nr').value / 100, clar = $('clar').value / 100;
  try {
    const off = new OfflineAudioContext(src.numberOfChannels, src.length, src.sampleRate);
    const node = off.createBufferSource();
    node.buffer = src;
    const hp = off.createBiquadFilter();
    hp.type = 'highpass'; hp.frequency.value = 60 + nr * 120; hp.Q.value = 0.7;
    const eq = off.createBiquadFilter();
    eq.type = 'peaking'; eq.frequency.value = 3000; eq.Q.value = 1; eq.gain.value = clar * 6;
    const comp = off.createDynamicsCompressor();
    comp.threshold.value = -24; comp.ratio.value = 3 + nr * 3; comp.attack.value = 0.01; comp.release.value = 0.2;
    node.connect(hp).connect(eq).connect(comp).connect(off.destination);
    node.start();
    const out = gate(await off.startRendering(), nr);
    const url = URL.createObjectURL(wav(out));
    if (cleanedUrl) URL.revokeObjectURL(cleanedUrl);
    cleanedUrl = url;
    $('clean').src = url;
    $('dl').href = url;
    $('dl').hidden = false;
    say('Done. Compare the original and cleaned players.');
  } catch (err) {
    console.error(err);
    say('Cleaning failed in this browser. Try a shorter file.', true);
  }
  $('go').disabled = false;
}

// Simple adaptive noise gate: frames quieter than an estimated noise floor get attenuated.
function gate(buf, nr) {
  const sr = buf.sampleRate, n = buf.length, ch = buf.numberOfChannels;
  const out = new AudioBuffer({ length: n, numberOfChannels: ch, sampleRate: sr });
  const frame = Math.round(0.02 * sr);
  const data = [...Array(ch)].map((_, c) => buf.getChannelData(c));
  const rms = [];
  for (let f = 0; f * frame < n; f++) {
    let s = 0; const end = Math.min(n, (f + 1) * frame);
    for (let i = f * frame; i < end; i++) s += data[0][i] * data[0][i];
    rms.push(Math.sqrt(s / (end - f * frame)));
  }
  const sorted = [...rms].sort((a, b) => a - b);
  const floor = sorted[Math.floor(sorted.length * 0.1)] || 0;
  const threshold = floor * (1.5 + nr * 4);
  const reduction = 1 - nr * 0.9;
  let g = 1;
  for (let f = 0; f < rms.length; f++) {
    const target = rms[f] < threshold ? reduction : 1;
    g = g * 0.8 + target * 0.2;
    const end = Math.min(n, (f + 1) * frame);
    for (let c = 0; c < ch; c++) {
      const src = data[c], dst = out.getChannelData(c);
      for (let i = f * frame; i < end; i++) dst[i] = src[i] * g;
    }
  }
  return out;
}

function wav(b) {
  const ch = b.numberOfChannels, sr = b.sampleRate, n = b.length;
  const view = new DataView(new ArrayBuffer(44 + n * ch * 2));
  const put = (o, s) => { for (let i = 0; i < s.length; i++) view.setUint8(o + i, s.charCodeAt(i)); };
  put(0, 'RIFF'); view.setUint32(4, 36 + n * ch * 2, true); put(8, 'WAVE');
  put(12, 'fmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true);
  view.setUint16(22, ch, true); view.setUint32(24, sr, true); view.setUint32(28, sr * ch * 2, true);
  view.setUint16(32, ch * 2, true); view.setUint16(34, 16, true);
  put(36, 'data'); view.setUint32(40, n * ch * 2, true);
  const chans = [...Array(ch)].map((_, i) => b.getChannelData(i));
  let o = 44;
  for (let i = 0; i < n; i++) for (let c = 0; c < ch; c++) {
    const s = Math.max(-1, Math.min(1, chans[c][i]));
    view.setInt16(o, s < 0 ? s * 0x8000 : s * 0x7fff, true); o += 2;
  }
  return new Blob([view], { type: 'audio/wav' });
}
