const $ = (id) => document.getElementById(id);
const status = $('status'), prog = $('prog'), dz = $('dz'), out = $('out'), before = $('before'), dl = $('dl');
let resultUrl = null, lib = null;

const say = (msg, isError = false) => { status.textContent = msg; status.classList.toggle('error', isError); };

$('file').addEventListener('change', (e) => handle(e.target.files[0]));
['dragenter', 'dragover'].forEach((t) => dz.addEventListener(t, (e) => { e.preventDefault(); dz.classList.add('over'); }));
['dragleave', 'drop'].forEach((t) => dz.addEventListener(t, (e) => { e.preventDefault(); dz.classList.remove('over'); }));
dz.addEventListener('drop', (e) => handle(e.dataTransfer.files[0]));

$('bg').addEventListener('change', applyBackground);
dl.addEventListener('click', download);

function applyBackground() {
  const value = $('bg').value;
  const stage = $('stage');
  stage.classList.toggle('checker', value === 'transparent');
  stage.style.background = value === 'transparent' ? '' : value;
}

async function handle(file) {
  if (!file) return;
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) return say('Please choose a PNG, JPG or WEBP image.', true);
  if (file.size > 25 * 1024 * 1024) return say('This file is larger than 25 MB. Please choose a smaller image.', true);

  before.src = URL.createObjectURL(file);
  dl.disabled = true;
  try {
    say('Loading the AI model. The first run downloads it once and then it is cached.');
    lib ??= await import('https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.4.5/+esm');
    const blob = await lib.removeBackground(file, {
      progress: (key, current, total) => {
        prog.max = total;
        prog.value = current;
        say('Processing on your device…');
      },
    });
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    resultUrl = URL.createObjectURL(blob);
    out.src = resultUrl;
    applyBackground();
    dl.disabled = false;
    say('Done. Your image never left this device.');
  } catch (err) {
    console.error(err);
    say('Could not process this image. Check your connection and try again, or use a smaller image.', true);
  }
}

async function download() {
  if (!resultUrl) return;
  const value = $('bg').value;
  let href = resultUrl;
  if (value !== 'transparent') {
    const img = new Image();
    img.src = resultUrl;
    await img.decode();
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = value;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);
    href = canvas.toDataURL('image/png');
  }
  const a = document.createElement('a');
  a.href = href;
  a.download = 'luumiya-background-removed.png';
  document.body.appendChild(a);
  a.click();
  a.remove();
}
