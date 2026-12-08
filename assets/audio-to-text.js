const $ = (id) => document.getElementById(id);

let selectedFile = null;
let playerUrl = null;
let ttsDownloadUrl = null;
let segments = [];
let initialSourceText = '';
let detectedLang = '';
let availableVoices = [];
let busy = false;
let aiWorker = null;
let workerReqId = 0;
const pendingWorkerJobs = new Map();

const TRANSLATION_CACHE_PREFIX = 'luumiya_tr_v1_';

const LANG_LABELS = {
  auto: 'Auto Detect (Same as Voice)',
  hi: 'Hindi (हिन्दी)',
  pa: 'Punjabi (ਪੰਜਾਬੀ)',
  en: 'English',
  bn: 'Bengali (বাংলা)',
  mr: 'Marathi (मराठी)',
  gu: 'Gujarati (ગુજરાતી)',
  ta: 'Tamil (தமிழ்)',
  te: 'Telugu (తెలుగు)',
  kn: 'Kannada (ಕನ್ನಡ)',
  ml: 'Malayalam (മലയാളം)',
  ur: 'Urdu (اردو)',
  es: 'Spanish (Español)',
  fr: 'French (Français)',
  de: 'German (Deutsch)',
  ar: 'Arabic (العربية)',
  ja: 'Japanese (日本語)',
  ko: 'Korean (한국어)',
  zh: 'Chinese (中文)',
  pt: 'Portuguese (Português)',
  ru: 'Russian (Русский)',
};

const NLLB_CODES = {
  en: 'eng_Latn',
  hi: 'hin_Deva',
  pa: 'pan_Guru',
  bn: 'ben_Beng',
  mr: 'mar_Deva',
  gu: 'guj_Gujr',
  ta: 'tam_Taml',
  te: 'tel_Telu',
  kn: 'kan_Knda',
  ml: 'mal_Mlym',
  ur: 'urd_Arab',
  es: 'spa_Latn',
  fr: 'fra_Latn',
  de: 'deu_Latn',
  ar: 'arb_Arab',
  ja: 'jpn_Jpan',
  ko: 'kor_Hang',
  zh: 'zho_Hans',
  pt: 'por_Latn',
  ru: 'rus_Cyrl',
};

const TTS_LOCALE_TO_SHORT = {
  'hi-IN': 'hi',
  'pa-IN': 'pa',
  'en-IN': 'en',
  'en-US': 'en',
  'en-GB': 'en',
  'bn-IN': 'bn',
  'mr-IN': 'mr',
  'gu-IN': 'gu',
  'ta-IN': 'ta',
  'te-IN': 'te',
  'kn-IN': 'kn',
  'ml-IN': 'ml',
  'es-ES': 'es',
  'fr-FR': 'fr',
  'de-DE': 'de',
  'ar-SA': 'ar',
  'ja-JP': 'ja',
  'ko-KR': 'ko',
  'zh-CN': 'zh',
  'pt-BR': 'pt',
  'ru-RU': 'ru',
};

const SHORT_TO_TTS_LOCALE = {
  hi: 'hi-IN',
  pa: 'pa-IN',
  en: 'en-IN',
  bn: 'bn-IN',
  mr: 'mr-IN',
  gu: 'gu-IN',
  ta: 'ta-IN',
  te: 'te-IN',
  kn: 'kn-IN',
  ml: 'ml-IN',
  es: 'es-ES',
  fr: 'fr-FR',
  de: 'de-DE',
  ar: 'ar-SA',
  ja: 'ja-JP',
  ko: 'ko-KR',
  zh: 'zh-CN',
  pt: 'pt-BR',
  ru: 'ru-RU',
};

const COMMON_WHISPER_HALLUCINATIONS = [
  'i will be there in the next video',
  'thank you for watching',
  'thanks for watching',
  'subscribe to my channel',
  'please subscribe',
  'subtitles by',
  'amara.org',
  'you',
  '.',
];

function getAiWorker() {
  if (aiWorker) return aiWorker;
  const workerCode = `
    import { pipeline } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.0.2/+esm';
    let asrPipe = null;
    let transPipe = null;

    function collapseRepeatedTokens(text) {
      if (!text) return '';
      const words = text.trim().split(/\\s+/);
      const out = [];
      let streak = 0;
      for (const w of words) {
        const prev = out[out.length - 1];
        if (prev && prev.toLowerCase() === w.toLowerCase()) {
          streak += 1;
          if (streak >= 2) continue;
        } else {
          streak = 0;
        }
        out.push(w);
      }
      return out.join(' ');
    }

    self.onmessage = async (e) => {
      const { id, type, payload } = e.data;
      try {
        if (type === 'transcribe') {
          if (!asrPipe) {
            self.postMessage({ id, type: 'status', text: 'Loading Whisper speech model (q8 quantized)…' });
            asrPipe = await pipeline('automatic-speech-recognition', 'Xenova/whisper-base', {
              dtype: 'q8',
              progress_callback: (p) => {
                if (p && p.status === 'progress' && typeof p.progress === 'number') {
                  self.postMessage({ id, type: 'progress', value: Math.round(p.progress) });
                }
              },
            });
          }
          const pcm = new Float32Array(payload.pcmBuffer);
          const opts = {
            return_timestamps: true,
            chunk_length_s: 30,
            stride_length_s: 5,
            task: 'transcribe',
            repetition_penalty: 1.25,
            no_repeat_ngram_size: 3,
          };
          if (payload.language && payload.language !== 'auto') {
            opts.language = payload.language;
          }
          const res = await asrPipe(pcm, opts);
          const chunks = (res.chunks || [])
            .map((c) => ({
              start: c.timestamp?.[0] ?? 0,
              end: c.timestamp?.[1] ?? ((c.timestamp?.[0] ?? 0) + 2.5),
              text: collapseRepeatedTokens((c.text || '').trim()),
            }))
            .filter((c) => c.text);

          const cleanText = collapseRepeatedTokens((res.text || '').trim());
          self.postMessage({
            id,
            type: 'result',
            data: { text: cleanText, chunks, language: res.language || '' },
          });
        } else if (type === 'translate') {
          if (!transPipe) {
            self.postMessage({ id, type: 'status', text: 'Loading translation model (q8 quantized)…' });
            transPipe = await pipeline('translation', 'Xenova/nllb-200-distilled-600M', {
              dtype: 'q8',
              progress_callback: (p) => {
                if (p && p.status === 'progress' && typeof p.progress === 'number') {
                  self.postMessage({ id, type: 'progress', value: Math.round(p.progress) });
                }
              },
            });
          }
          const out = await transPipe(payload.text, {
            src_lang: payload.srcNllb,
            tgt_lang: payload.tgtNllb,
          });
          const translated = Array.isArray(out) ? out[0]?.translation_text : out?.translation_text;
          self.postMessage({ id, type: 'result', data: { translated: (translated || '').trim() } });
        }
      } catch (err) {
        self.postMessage({ id, type: 'error', error: err?.message || String(err) });
      }
    };
  `;
  const blob = new Blob([workerCode], { type: 'application/javascript' });
  const url = URL.createObjectURL(blob);
  aiWorker = new Worker(url, { type: 'module' });
  setTimeout(() => URL.revokeObjectURL(url), 4000);

  aiWorker.onmessage = (ev) => {
    const { id, type, value, text, data, error } = ev.data;
    const job = pendingWorkerJobs.get(id);
    if (!job) return;
    if (type === 'progress') {
      if (job.onProgress) job.onProgress(value);
    } else if (type === 'status') {
      if (job.onStatus) job.onStatus(text);
    } else if (type === 'result') {
      pendingWorkerJobs.delete(id);
      job.resolve(data);
    } else if (type === 'error') {
      pendingWorkerJobs.delete(id);
      job.reject(new Error(error || 'Worker processing error'));
    }
  };
  return aiWorker;
}

function runWorkerTask(type, payload, transfer = [], onProgress = null, onStatus = null) {
  const worker = getAiWorker();
  const id = ++workerReqId;
  return new Promise((resolve, reject) => {
    pendingWorkerJobs.set(id, { resolve, reject, onProgress, onStatus });
    worker.postMessage({ id, type, payload }, transfer);
  });
}

const say = (msg, isError = false) => {
  if (!$('status')) return;
  $('status').textContent = msg;
  $('status').classList.toggle('error', isError);
};

const fmtBytes = (b) => (b < 1024 * 1024 ? `${(b / 1024).toFixed(1)} KB` : `${(b / (1024 * 1024)).toFixed(2)} MB`);

function countWords(taId, labelId) {
  const ta = $(taId);
  const lbl = $(labelId);
  if (!ta || !lbl) return;
  const txt = ta.value;
  const trimmed = txt.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  lbl.innerHTML = `<span>${words} words &middot; ${txt.length} characters</span>`;
}

function updateBadges() {
  if ($('audioLang') && $('detectedLangBadge')) {
    const srcSel = $('audioLang').value;
    const srcLabel = srcSel === 'auto'
      ? (detectedLang ? `Same as Voice (${LANG_LABELS[detectedLang] || detectedLang})` : 'Auto Detect (Same as Voice)')
      : (LANG_LABELS[srcSel] || srcSel);
    $('detectedLangBadge').textContent = `Language: ${srcLabel}`;
  }
  if ($('targetLang') && $('translatedLangBadge')) {
    const tgtCode = $('targetLang').value;
    $('translatedLangBadge').textContent = `Target Language: ${LANG_LABELS[tgtCode] || tgtCode}`;
  }
  if ($('ttsLang') && $('ttsLangBadge')) {
    const ttsOptText = $('ttsLang').options[$('ttsLang').selectedIndex]?.text || $('ttsLang').value;
    $('ttsLangBadge').textContent = `Voice Language: ${ttsOptText}`;
  }
  if ($('rateVal') && $('rateRange')) {
    $('rateVal').textContent = `${Number($('rateRange').value).toFixed(2)}x`;
  }
  if ($('pitchVal') && $('pitchRange')) {
    $('pitchVal').textContent = Number($('pitchRange').value).toFixed(2);
  }
}

function syncButtons() {
  const hasSource = ($('ta')?.value || '').trim().length > 0;
  const hasTranslated = ($('translatedTa')?.value || '').trim().length > 0;

  if ($('generateTextBtn')) $('generateTextBtn').disabled = !selectedFile || busy;
  if ($('copySourceBtn')) $('copySourceBtn').disabled = !hasSource;
  if ($('dlSourceTxt')) $('dlSourceTxt').disabled = !hasSource;
  if ($('dlSourceSrt')) $('dlSourceSrt').disabled = !hasSource;
  if ($('dlSourceVtt')) $('dlSourceVtt').disabled = !hasSource;

  if ($('translateBtn')) $('translateBtn').disabled = !hasSource || busy;
  if ($('copyTranslatedBtn')) $('copyTranslatedBtn').disabled = !hasTranslated;
  if ($('dlTransTxt')) $('dlTransTxt').disabled = !hasTranslated;
  if ($('dlTransSrt')) $('dlTransSrt').disabled = !hasTranslated;
  if ($('dlTransVtt')) $('dlTransVtt').disabled = !hasTranslated;
  if ($('sendToTtsBtn')) $('sendToTtsBtn').disabled = !hasTranslated;
}

function syncTtsTextFromSourcePick() {
  if (!$('ttsSourcePick') || !$('ttsTa')) return;
  const mode = $('ttsSourcePick').value;
  if (mode === 'translated' && $('translatedTa')) {
    $('ttsTa').value = $('translatedTa').value;
  } else if (mode === 'source' && $('ta')) {
    $('ttsTa').value = $('ta').value;
  }
  countWords('ttsTa', 'vwc');
}

function onAnyTextChange() {
  countWords('ta', 'wc');
  countWords('translatedTa', 'twc');
  countWords('ttsTa', 'vwc');
  syncTtsTextFromSourcePick();
  syncButtons();
}

function handleFileSelect(file) {
  if (!file) return;
  const validExt = /\.(mp3|wav|m4a|ogg|webm|mpeg|mpg)$/i.test(file.name);
  const validMime = /^(audio|video)\//i.test(file.type || '');
  if (!validExt && !validMime) {
    return say('Please choose an MP3, WAV, M4A, OGG, WEBM or MPEG audio file.', true);
  }
  if (file.size > 50 * 1024 * 1024) {
    return say('This file is larger than 50 MB. Please choose a file under 50 MB.', true);
  }

  selectedFile = file;
  if (playerUrl) URL.revokeObjectURL(playerUrl);
  playerUrl = URL.createObjectURL(file);
  if ($('player')) $('player').src = playerUrl;

  if ($('fileName')) $('fileName').textContent = file.name;
  if ($('fileSize')) $('fileSize').textContent = `(${fmtBytes(file.size)})`;
  if ($('filePill')) $('filePill').hidden = false;
  if ($('prog')) $('prog').value = 0;
  syncButtons();
  say('Audio selected. Click "Generate Text (Same Language)" to transcribe.');
}

function clearAudioSelection() {
  selectedFile = null;
  if ($('file')) $('file').value = '';
  if ($('filePill')) $('filePill').hidden = true;
  if (playerUrl) {
    URL.revokeObjectURL(playerUrl);
    playerUrl = null;
  }
  if ($('player')) $('player').removeAttribute('src');
  if ($('prog')) $('prog').value = 0;
  syncButtons();
  say('Audio cleared.');
}

function mixToMono(buf) {
  const ch = buf.numberOfChannels;
  if (ch === 1) return buf.getChannelData(0);
  const len = buf.length;
  const mono = new Float32Array(len);
  for (let c = 0; c < ch; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < len; i++) mono[i] += d[i] / ch;
  }
  return mono;
}

async function decodeToMono16k(file) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  const rawCtx = new AudioCtx();
  let decoded;
  try {
    decoded = await rawCtx.decodeAudioData(await file.arrayBuffer());
  } finally {
    await rawCtx.close().catch(() => {});
  }

  const targetSr = 16000;
  const duration = decoded.duration;
  const frameCount = Math.max(1, Math.ceil(duration * targetSr));
  const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  if (OfflineCtx) {
    const off = new OfflineCtx(1, frameCount, targetSr);
    const srcNode = off.createBufferSource();
    srcNode.buffer = decoded;
    srcNode.connect(off.destination);
    srcNode.start();
    const rendered = await off.startRendering();
    return { pcm: new Float32Array(rendered.getChannelData(0)), duration };
  }

  return { pcm: new Float32Array(mixToMono(decoded)), duration };
}

function hasSevereWordLoop(text) {
  const words = (text || '').trim().split(/\s+/).filter(Boolean);
  if (words.length < 6) return false;
  const freq = new Map();
  for (const w of words) {
    const k = w.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
    if (!k) continue;
    freq.set(k, (freq.get(k) || 0) + 1);
  }
  let maxCount = 0;
  for (const count of freq.values()) {
    if (count > maxCount) maxCount = count;
  }
  return maxCount >= 5 && maxCount / words.length > 0.45;
}

function isLikelyHallucination(text, chosenLang) {
  const clean = (text || '').trim().toLowerCase().replace(/[.!?]+$/g, '');
  if (!clean) return true;
  if (COMMON_WHISPER_HALLUCINATIONS.includes(clean)) return true;
  if (hasSevereWordLoop(text)) return true;
  if ((chosenLang === 'hi' || chosenLang === 'pa') && /^[a-z0-9\s',.-]+$/i.test(clean) && clean.split(/\s+/).length >= 3) {
    return true;
  }
  return false;
}

async function generateTextFromAudio() {
  if (!selectedFile || busy) return;
  busy = true;
  syncButtons();
  if ($('prog')) $('prog').value = 5;

  try {
    say('Decoding & resampling audio to 16 kHz…');
    const { pcm, duration } = await decodeToMono16k(selectedFile);

    let peak = 0;
    for (let i = 0; i < pcm.length; i++) {
      const abs = Math.abs(pcm[i]);
      if (abs > peak) peak = abs;
    }
    if (peak > 0 && peak < 0.25) {
      const gain = Math.min(3.5, 0.65 / peak);
      for (let i = 0; i < pcm.length; i++) {
        pcm[i] = Math.max(-1, Math.min(1, pcm[i] * gain));
      }
    }

    const chosenLang = $('audioLang')?.value || 'auto';
    detectedLang = chosenLang !== 'auto' ? chosenLang : '';

    say('Generating text in background worker…');
    const pcmCopy = pcm.slice();
    let r = await runWorkerTask(
      'transcribe',
      { pcmBuffer: pcmCopy.buffer, language: chosenLang },
      [pcmCopy.buffer],
      (v) => { if ($('prog')) $('prog').value = v; },
      (st) => say(st)
    );

    let rawText = (r?.text || '').trim();
    if ((!chosenLang || chosenLang === 'auto') && isLikelyHallucination(rawText, 'auto')) {
      say('Auto-detect had repetition/uncertainty; trying Hindi pass…');
      const hiCopy = pcm.slice();
      const hiRes = await runWorkerTask(
        'transcribe',
        { pcmBuffer: hiCopy.buffer, language: 'hi' },
        [hiCopy.buffer],
        (v) => { if ($('prog')) $('prog').value = v; }
      );
      if (hiRes?.text && !isLikelyHallucination(hiRes.text, 'hi')) {
        r = hiRes;
        detectedLang = 'hi';
        rawText = hiRes.text.trim();
      }
    }

    if (r?.language) {
      detectedLang = r.language;
    }
    updateBadges();

    if (!rawText || isLikelyHallucination(rawText, chosenLang)) {
      if ($('ta')) $('ta').value = '';
      segments = [];
      initialSourceText = '';
      onAnyTextChange();
      say('Speech was unclear or repetitive in this clip. Select Punjabi or Hindi in "Audio Language" and try again.', true);
      return;
    }

    segments = (r.chunks || []).filter((c) => c.text && !hasSevereWordLoop(c.text));
    if (!segments.length) {
      segments = [{ start: 0, end: duration || 3, text: rawText }];
    }

    initialSourceText = segments.map((s) => s.text).join(' ').trim();
    if ($('ta')) $('ta').value = initialSourceText;
    if ($('ttsSourcePick')?.value === 'source' && $('ttsTa')) {
      $('ttsTa').value = initialSourceText;
    }
    if ($('prog')) $('prog').value = 100;
    onAnyTextChange();
    const langText = LANG_LABELS[detectedLang] || 'the spoken language';
    say(`Text generated in ${langText}. You can now translate or download it.`);
  } catch (err) {
    console.error(err);
    say(`Could not generate text: ${err?.message || 'Unknown error'}`, true);
  } finally {
    busy = false;
    syncButtons();
  }
}

function guessShortLang(text) {
  if (/[\u0900-\u097F]/.test(text)) return 'hi';
  if (/[\u0A00-\u0A7F]/.test(text)) return 'pa';
  if (/[\u0980-\u09FF]/.test(text)) return 'bn';
  if (/[\u0A80-\u0AFF]/.test(text)) return 'gu';
  if (/[\u0B80-\u0BFF]/.test(text)) return 'ta';
  if (/[\u0C00-\u0C7F]/.test(text)) return 'te';
  if (/[\u0C80-\u0CFF]/.test(text)) return 'kn';
  if (/[\u0D00-\u0D7F]/.test(text)) return 'ml';
  if (/[\u0600-\u06FF]/.test(text)) return 'ar';
  if (/[\u3040-\u30FF]/.test(text)) return 'ja';
  if (/[\uAC00-\uD7AF]/.test(text)) return 'ko';
  if (/[\u4E00-\u9FFF]/.test(text)) return 'zh';
  return 'en';
}

function getCacheKey(srcCode, tgtCode, text) {
  let h = 2166136261;
  const s = `${srcCode}|${tgtCode}|${text}`;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `${TRANSLATION_CACHE_PREFIX}${(h >>> 0).toString(16)}`;
}

function readCachedTranslation(srcCode, tgtCode, text) {
  try {
    return localStorage.getItem(getCacheKey(srcCode, tgtCode, text));
  } catch (_) {
    return null;
  }
}

function writeCachedTranslation(srcCode, tgtCode, text, out) {
  try {
    localStorage.setItem(getCacheKey(srcCode, tgtCode, text), out);
  } catch (_) {}
}

function splitIntoSafeChunks(text, maxLen = 420) {
  const sentences = text.match(/[^.!?।\n]+[.!?।\n]*|[^.!?।\n]+$/g) || [text];
  const chunks = [];
  let cur = '';

  for (const rawPart of sentences) {
    const part = rawPart.trim();
    if (!part) continue;
    if (part.length > maxLen) {
      if (cur) { chunks.push(cur); cur = ''; }
      const words = part.split(/\s+/);
      let sub = '';
      for (const w of words) {
        const next = sub ? `${sub} ${w}` : w;
        if (next.length > maxLen && sub) {
          chunks.push(sub);
          sub = w;
        } else {
          sub = next;
        }
      }
      if (sub) chunks.push(sub);
      continue;
    }
    const candidate = cur ? `${cur} ${part}` : part;
    if (candidate.length > maxLen) {
      chunks.push(cur);
      cur = part;
    } else {
      cur = candidate;
    }
  }
  if (cur) chunks.push(cur);
  return chunks.length ? chunks : [text];
}

async function translatePiece(text, srcCode, tgtCode) {
  if (srcCode === tgtCode) return text;
  const cached = readCachedTranslation(srcCode, tgtCode, text);
  if (cached) return cached;

  const srcNllb = NLLB_CODES[srcCode] || 'eng_Latn';
  const tgtNllb = NLLB_CODES[tgtCode];

  if (tgtNllb) {
    try {
      const out = await runWorkerTask(
        'translate',
        { text, srcNllb, tgtNllb },
        [],
        (v) => { if ($('prog')) $('prog').value = v; },
        (st) => say(st)
      );
      if (out?.translated && out.translated.trim()) {
        const res = out.translated.trim();
        writeCachedTranslation(srcCode, tgtCode, text, res);
        return res;
      }
    } catch (e) {
      console.warn('Worker translation fallback:', e);
    }
  }

  const pairSrc = srcCode === 'auto' ? guessShortLang(text) : srcCode;
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(pairSrc)}|${encodeURIComponent(tgtCode)}`;
  const resp = await fetch(url);
  if (resp.status === 429) {
    throw new Error('Online translation rate limit reached. Try again shortly or use offline translation.');
  }
  if (!resp.ok) throw new Error('Translation service failed');
  const json = await resp.json();
  const translated = (json?.responseData?.translatedText || '').trim();
  if (!translated || /^MYMEMORY WARNING/i.test(translated)) {
    throw new Error('Online translation quota temporarily reached.');
  }
  writeCachedTranslation(srcCode, tgtCode, text, translated);
  return translated;
}

async function translateCurrentText() {
  const srcText = ($('ta')?.value || '').trim();
  if (!srcText || busy) return say('Please generate or enter text first.', true);

  busy = true;
  syncButtons();
  const tgtCode = $('targetLang')?.value || 'hi';
  let srcCode = $('audioLang')?.value || 'auto';
  if (srcCode === 'auto') {
    srcCode = detectedLang || guessShortLang(srcText);
  }

  say(`Translating into ${LANG_LABELS[tgtCode] || tgtCode}…`);
  try {
    const chunks = splitIntoSafeChunks(srcText, 420);
    const results = [];
    for (let i = 0; i < chunks.length; i++) {
      const part = chunks[i].trim();
      if (!part) continue;
      say(`Translating part ${i + 1} of ${chunks.length} into ${LANG_LABELS[tgtCode] || tgtCode}…`);
      if ($('prog')) $('prog').value = Math.round(((i + 0.5) / chunks.length) * 100);
      results.push(await translatePiece(part, srcCode, tgtCode));
    }
    const finalTranslated = results.join('\n').trim();
    if ($('translatedTa')) $('translatedTa').value = finalTranslated;

    if (SHORT_TO_TTS_LOCALE[tgtCode] && $('ttsLang')) {
      $('ttsLang').value = SHORT_TO_TTS_LOCALE[tgtCode];
      updateBadges();
    }
    if ($('ttsSourcePick')?.value === 'translated' && $('ttsTa')) {
      $('ttsTa').value = finalTranslated;
    }

    if ($('prog')) $('prog').value = 100;
    onAnyTextChange();
    say(`Translated into ${LANG_LABELS[tgtCode] || tgtCode}. You can download it or generate voice.`);
  } catch (err) {
    console.error(err);
    say(`Translation error: ${err?.message || 'Unknown error'}`, true);
  } finally {
    busy = false;
    syncButtons();
  }
}

function loadVoices() {
  if (!('speechSynthesis' in window) || !$('voiceSelect')) return;
  availableVoices = window.speechSynthesis.getVoices() || [];
  const sel = $('voiceSelect');
  const prev = sel.value;
  sel.innerHTML = '<option value="">Auto Best Voice for Selected Language</option>';
  availableVoices.forEach((v, i) => {
    const opt = document.createElement('option');
    opt.value = String(i);
    opt.textContent = `${v.name} (${v.lang})${v.default ? ' — Default' : ''}`;
    sel.appendChild(opt);
  });
  if (prev && availableVoices[Number(prev)]) {
    sel.value = prev;
  }
}

function pickVoiceForLocale(locale) {
  const idx = $('voiceSelect')?.value || '';
  if (idx !== '' && availableVoices[Number(idx)]) {
    return availableVoices[Number(idx)];
  }
  const shortLang = locale.split('-')[0].toLowerCase();
  return (
    availableVoices.find((v) => v.lang.toLowerCase() === locale.toLowerCase()) ||
    availableVoices.find((v) => v.lang.toLowerCase().startsWith(shortLang + '-')) ||
    availableVoices.find((v) => v.lang.toLowerCase() === shortLang) ||
    null
  );
}

function stopSpeech() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  if ($('stopSpeechBtn')) $('stopSpeechBtn').disabled = true;
}

async function prepareTextInTtsLanguage() {
  let text = ($('ttsTa')?.value || '').trim();
  if (!text) {
    text = (($('translatedTa')?.value || '').trim() || ($('ta')?.value || '').trim());
    if (text && $('ttsTa')) $('ttsTa').value = text;
  }
  if (!text) return '';

  const ttsLocale = $('ttsLang')?.value || 'hi-IN';
  const desiredShort = TTS_LOCALE_TO_SHORT[ttsLocale];
  const currentShort = guessShortLang(text);

  if (desiredShort && desiredShort !== currentShort && currentShort === 'en') {
    say(`Converting text into ${LANG_LABELS[desiredShort] || ttsLocale} before generating voice…`);
    const converted = await translatePiece(text, currentShort, desiredShort);
    if ($('ttsTa')) $('ttsTa').value = converted;
    countWords('ttsTa', 'vwc');
    return converted;
  }
  return text;
}

function setDownloadReady(blob, ext) {
  if (ttsDownloadUrl) URL.revokeObjectURL(ttsDownloadUrl);
  ttsDownloadUrl = URL.createObjectURL(blob);
  const btn = $('downloadVoiceBtn');
  if (btn) {
    const loc = $('ttsLang')?.value || 'voice';
    btn.href = ttsDownloadUrl;
    btn.download = `luumiya-voice-${loc}.${ext}`;
    btn.setAttribute('aria-disabled', 'false');
    btn.style.pointerEvents = 'auto';
    btn.style.opacity = '1';
  }
  if ($('ttsPlayer')) $('ttsPlayer').src = ttsDownloadUrl;
}

function floatTo16BitWav(samples, sampleRate) {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, samples.length * 2, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
    offset += 2;
  }
  return new Blob([buffer], { type: 'audio/wav' });
}

async function webmBlobToWavBlob(webmBlob) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  const ctx = new AudioCtx();
  try {
    const decoded = await ctx.decodeAudioData(await webmBlob.arrayBuffer());
    const mono = mixToMono(decoded);
    return floatTo16BitWav(mono, decoded.sampleRate);
  } finally {
    await ctx.close().catch(() => {});
  }
}

function speakChunksPromise(text, locale, voice, rate, pitch) {
  return new Promise((resolve, reject) => {
    if (!('speechSynthesis' in window)) {
      return reject(new Error('Speech synthesis is not supported in this browser.'));
    }
    stopSpeech();
    if ($('stopSpeechBtn')) $('stopSpeechBtn').disabled = false;

    const chunks = text.match(/[^.!?।\n]+[.!?।\n]*|[^.!?।\n]+$/g) || [text];
    let idx = 0;

    const next = () => {
      if (idx >= chunks.length) {
        if ($('stopSpeechBtn')) $('stopSpeechBtn').disabled = true;
        return resolve();
      }
      const part = chunks[idx++].trim();
      if (!part) return next();

      const utter = new SpeechSynthesisUtterance(part);
      utter.lang = voice?.lang || locale;
      if (voice) utter.voice = voice;
      utter.rate = rate;
      utter.pitch = pitch;

      utter.onend = next;
      utter.onerror = (e) => {
        if ($('stopSpeechBtn')) $('stopSpeechBtn').disabled = true;
        reject(new Error(e?.error || 'Could not synthesize voice.'));
      };
      window.speechSynthesis.speak(utter);
    };

    next();
  });
}

async function previewVoiceLive() {
  if (busy) return;
  busy = true;
  syncButtons();
  try {
    const text = await prepareTextInTtsLanguage();
    if (!text) return say('Please enter text to speak.', true);
    const locale = $('ttsLang')?.value || 'hi-IN';
    const voice = pickVoiceForLocale(locale);
    const rate = Number($('rateRange')?.value) || 1;
    const pitch = Number($('pitchRange')?.value) || 1;
    say(`Playing voice preview (${voice?.lang || locale})…`);
    await speakChunksPromise(text, locale, voice, rate, pitch);
    say('Voice preview finished.');
  } catch (err) {
    console.error(err);
    say(`Voice preview error: ${err?.message || 'Unknown error'}`, true);
  } finally {
    busy = false;
    syncButtons();
  }
}

async function generateAndDownloadVoice() {
  if (busy) return;
  busy = true;
  syncButtons();

  try {
    const text = await prepareTextInTtsLanguage();
    if (!text) {
      return say('Please enter or generate text first before generating voice.', true);
    }

    const format = $('audioFormat')?.value || 'wav';
    const locale = $('ttsLang')?.value || 'hi-IN';
    const voice = pickVoiceForLocale(locale);
    const rate = Number($('rateRange')?.value) || 1;
    const pitch = Number($('pitchRange')?.value) || 1;

    if (navigator.mediaDevices && typeof navigator.mediaDevices.getDisplayMedia === 'function' && typeof MediaRecorder !== 'undefined') {
      say(`Select this browser tab in the share prompt to record & export .${format.toUpperCase()} voice…`);
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: { frameRate: 5 },
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });

      const audioTracks = stream.getAudioTracks();
      if (!audioTracks.length) {
        stream.getTracks().forEach((t) => t.stop());
        throw new Error('No tab audio track captured. Please check "Share tab audio" in the browser share dialog.');
      }

      const audioOnlyStream = new MediaStream(audioTracks);
      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : (MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : '');

      const recorder = mimeType
        ? new MediaRecorder(audioOnlyStream, { mimeType })
        : new MediaRecorder(audioOnlyStream);

      const recordedChunks = [];
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) recordedChunks.push(e.data);
      };

      const stoppedPromise = new Promise((resolve) => {
        recorder.onstop = resolve;
      });

      recorder.start();
      await speakChunksPromise(text, locale, voice, rate, pitch);
      await new Promise((r) => setTimeout(r, 350));
      recorder.stop();
      await stoppedPromise;
      stream.getTracks().forEach((t) => t.stop());

      const rawWebm = new Blob(recordedChunks, { type: mimeType || 'audio/webm' });
      if (format === 'wav') {
        say('Encoding .WAV file…');
        const wavBlob = await webmBlobToWavBlob(rawWebm);
        setDownloadReady(wavBlob, 'wav');
      } else {
        setDownloadReady(rawWebm, 'webm');
      }
      say(`Voice generated in ${locale}. Ready to play and download as .${format.toUpperCase()}!`);
    } else {
      say('Playing voice in browser…');
      await speakChunksPromise(text, locale, voice, rate, pitch);
      say('Voice played. For file export, use a desktop browser supporting tab audio capture.');
    }
  } catch (err) {
    console.error(err);
    say(`Could not generate downloadable voice: ${err?.message || 'Unknown error'}`, true);
  } finally {
    stopSpeech();
    busy = false;
    syncButtons();
  }
}

const pad = (n, l = 2) => String(Math.max(0, Math.floor(n))).padStart(l, '0');
function ts(sec, sep) {
  const ms = Math.max(0, Math.round(sec * 1000));
  return `${pad(Math.floor(ms / 3600000))}:${pad(Math.floor((ms % 3600000) / 60000))}:${pad(Math.floor((ms % 60000) / 1000))}${sep}${pad(ms % 1000, 3)}`;
}

function buildSegmentsForText(text, isSource) {
  const clean = (text || '').trim();
  if (!clean) return [];
  if (isSource && clean === initialSourceText && segments.length) {
    return segments;
  }
  const lines = clean.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  const startBase = segments.length ? segments[0].start : 0;
  const endBase = segments.length ? segments[segments.length - 1].end : Math.max(2, lines.length * 3);
  const step = Math.max(1, endBase - startBase) / lines.length;
  return lines.map((line, i) => ({
    start: startBase + i * step,
    end: startBase + (i + 1) * step,
    text: line,
  }));
}

function toSRT(text, isSource) {
  return buildSegmentsForText(text, isSource)
    .map((s, i) => `${i + 1}\n${ts(s.start, ',')} --> ${ts(s.end, ',')}\n${s.text}\n`)
    .join('\n');
}

function toVTT(text, isSource) {
  return 'WEBVTT\n\n' + buildSegmentsForText(text, isSource)
    .map((s) => `${ts(s.start, '.')} --> ${ts(s.end, '.')}\n${s.text}\n`)
    .join('\n');
}

function downloadTextFile(filename, content, mime = 'text/plain;charset=utf-8') {
  if (!content || !content.trim()) return;
  const url = URL.createObjectURL(new Blob([content], { type: mime }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1200);
}

async function copyText(text, doneMsg) {
  if (!text.trim()) return;
  try {
    await navigator.clipboard.writeText(text);
    say(doneMsg);
  } catch {
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    el.remove();
    say(doneMsg);
  }
}

$('file')?.addEventListener('change', (e) => handleFileSelect(e.target.files[0]));
$('clearAudioBtn')?.addEventListener('click', clearAudioSelection);
$('generateTextBtn')?.addEventListener('click', generateTextFromAudio);
$('audioLang')?.addEventListener('change', updateBadges);
$('targetLang')?.addEventListener('change', updateBadges);
$('ttsLang')?.addEventListener('change', updateBadges);
$('ttsSourcePick')?.addEventListener('change', syncTtsTextFromSourcePick);

$('ta')?.addEventListener('input', onAnyTextChange);
$('translatedTa')?.addEventListener('input', onAnyTextChange);
$('ttsTa')?.addEventListener('input', () => countWords('ttsTa', 'vwc'));

$('translateBtn')?.addEventListener('click', translateCurrentText);
$('sendToTtsBtn')?.addEventListener('click', () => {
  if ($('ttsSourcePick')) $('ttsSourcePick').value = 'translated';
  if ($('ttsTa') && $('translatedTa')) $('ttsTa').value = $('translatedTa').value;
  const code = $('targetLang')?.value;
  if (code && SHORT_TO_TTS_LOCALE[code] && $('ttsLang')) {
    $('ttsLang').value = SHORT_TO_TTS_LOCALE[code];
  }
  updateBadges();
  countWords('ttsTa', 'vwc');
  say('Translated text sent to Text-to-Voice generator.');
});

$('copySourceBtn')?.addEventListener('click', () => copyText($('ta')?.value || '', 'Original text copied.'));
$('copyTranslatedBtn')?.addEventListener('click', () => copyText($('translatedTa')?.value || '', 'Translated text copied.'));

$('dlSourceTxt')?.addEventListener('click', () => downloadTextFile('transcript-original.txt', $('ta')?.value || ''));
$('dlSourceSrt')?.addEventListener('click', () => downloadTextFile('subtitles-original.srt', toSRT($('ta')?.value || '', true), 'application/x-subrip;charset=utf-8'));
$('dlSourceVtt')?.addEventListener('click', () => downloadTextFile('subtitles-original.vtt', toVTT($('ta')?.value || '', true), 'text/vtt;charset=utf-8'));

$('dlTransTxt')?.addEventListener('click', () => downloadTextFile(`transcript-${$('targetLang')?.value || 'translated'}.txt`, $('translatedTa')?.value || ''));
$('dlTransSrt')?.addEventListener('click', () => downloadTextFile(`subtitles-${$('targetLang')?.value || 'translated'}.srt`, toSRT($('translatedTa')?.value || '', false), 'application/x-subrip;charset=utf-8'));
$('dlTransVtt')?.addEventListener('click', () => downloadTextFile(`subtitles-${$('targetLang')?.value || 'translated'}.vtt`, toVTT($('translatedTa')?.value || '', false), 'text/vtt;charset=utf-8'));

$('rateRange')?.addEventListener('input', updateBadges);
$('pitchRange')?.addEventListener('input', updateBadges);
$('previewVoiceBtn')?.addEventListener('click', previewVoiceLive);
$('generateVoiceBtn')?.addEventListener('click', generateAndDownloadVoice);
$('stopSpeechBtn')?.addEventListener('click', stopSpeech);

if ('speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

window.addEventListener('pagehide', () => {
  stopSpeech();
  if (playerUrl) URL.revokeObjectURL(playerUrl);
  if (ttsDownloadUrl) URL.revokeObjectURL(ttsDownloadUrl);
  if (aiWorker) {
    aiWorker.terminate();
    aiWorker = null;
  }
});

updateBadges();
onAnyTextChange();
