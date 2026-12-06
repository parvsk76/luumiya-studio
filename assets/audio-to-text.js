import { pipeline } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.0.2/+esm';
const $ = (id) => document.getElementById(id);
let asr = null, segments = [];
const say = (m, err = false) => { $('status').textContent = m; $('status').classList.toggle('error', err); };

$('file').addEventListener('change', (e) => load(e.target.files[0]));
$('ta').addEventListener('input', count);
$('copy').addEventListener('click', async () => { await navigator.clipboard.writeText($('ta').value); say('Transcript copied.'); });
$('dtxt').addEventListener('click', () => save('transcript.txt', $('ta').value, 'text/plain'));
$('dsrt').addEventListener('click', () => save('subtitles.srt', toSRT(), 'application/x-subrip'));
$('dvtt').addEventListener('click', () => save('subtitles.vtt', toVTT(), 'text/vtt'));

function count() {
  const t = $('ta').value.trim();
  $('wc').textContent = `${t ? t.split(/\s+/).length : 0} words \u00b7 ${$('ta').value.length} characters`;
}

async function load(file) {
  if (!file) return;
  if (!/\.(mp3|wav|m4a|ogg|webm)$/i.test(file.name)) return say('Please choose an MP3, WAV, M4A, OGG or WEBM file.', true);
  if (file.size > 50 * 1024 * 1024) return say('This file is larger than 50 MB. Please choose a shorter recording.', true);
  $('player').src = URL.createObjectURL(file);
  ['copy', 'dtxt', 'dsrt', 'dvtt'].forEach((id) => ($(id).disabled = true));
  try {
    say('Loading the speech model. The first run downloads it once.');
    asr ??= await pipeline('automatic-speech-recognition', 'Xenova/whisper-tiny.en', {
      progress_callback: (p) => { if (p.status === 'progress') { $('prog').value = Math.round(p.progress); } },
    });
    say('Decoding audio on your device…');
    const ctx = new AudioContext({ sampleRate: 16000 });
    const buf = await ctx.decodeAudioData(await file.arrayBuffer());
    const pcm = buf.getChannelData(0);
    const duration = buf.duration;
    await ctx.close();
    say('Transcribing on your device. This may take a while for long files.');
    const r = await asr(pcm, { return_timestamps: true, chunk_length_s: 30, stride_length_s: 5 });
    segments = (r.chunks || [])
      .map((c) => ({ start: c.timestamp[0] ?? 0, end: c.timestamp[1] ?? (c.timestamp[0] ?? 0) + 2, text: c.text.trim() }))
      .filter((s) => s.text);
    if (!segments.length && r.text.trim()) segments = [{ start: 0, end: duration, text: r.text.trim() }];
    $('ta').value = segments.map((s) => s.text).join(' ');
    count();
    ['copy', 'dtxt', 'dsrt', 'dvtt'].forEach((id) => ($(id).disabled = false));
    $('prog').value = 100;
    say('Done. Your audio never left this device.');
  } catch (err) {
    console.error(err);
    say('Could not transcribe this file. Check your connection and try again, or use a shorter file.', true);
  }
}

const pad = (n, l = 2) => String(n).padStart(l, '0');
function ts(sec, sep) {
  const ms = Math.round(sec * 1000);
  return `${pad(Math.floor(ms / 3600000))}:${pad(Math.floor((ms % 3600000) / 60000))}:${pad(Math.floor((ms % 60000) / 1000))}${sep}${pad(ms % 1000, 3)}`;
}
function toSRT() {
  return segments.map((s, i) => `${i + 1}\n${ts(s.start, ',')} --> ${ts(s.end, ',')}\n${s.text}\n`).join('\n');
}
function toVTT() {
  return 'WEBVTT\n\n' + segments.map((s) => `${ts(s.start, '.')} --> ${ts(s.end, '.')}\n${s.text}\n`).join('\n');
}
function save(name, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
