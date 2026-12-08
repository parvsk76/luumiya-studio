<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Free AI Background Remover — Private Browser-Local Photo Cutouts | Luumiya Studio</title>
<meta name="description" content="Remove photo backgrounds directly in your browser with zero uploads. Export transparent PNGs or solid studio backdrops for free.">
<meta name="keywords" content="AI background remover, remove image background browser, transparent PNG maker, studio backdrop tool, offline background remover">
<meta name="author" content="Parveen Kumar">
<link rel="canonical" href="https://studio.luumiya.com/background-remover/">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<meta property="og:title" content="Free AI Background Remover — Private Browser-Local Photo Cutouts | Luumiya Studio">
<meta property="og:description" content="Remove photo backgrounds directly in your browser with zero uploads. Export transparent PNGs or solid studio backdrops for free.">
<meta property="og:url" content="https://studio.luumiya.com/background-remover/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Luumiya Studio">
<meta property="og:image" content="https://studio.luumiya.com/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">

<script type="application/ld+json">{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://studio.luumiya.com/"},{"@type":"ListItem","position":2,"name":"Background Remover","item":"https://studio.luumiya.com/background-remover/"}]}</script>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Luumiya AI Background Remover","applicationCategory":"MultimediaApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}</script>
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Are my photos uploaded to a server?", "acceptedAnswer": {"@type": "Answer", "text": "No. The model runs in your browser, and your image stays on your device during processing."}}, {"@type": "Question", "name": "Which file formats can I use?", "acceptedAnswer": {"@type": "Answer", "text": "You can upload PNG, JPG and WEBP files up to 25 MB. The result always downloads as PNG."}}, {"@type": "Question", "name": "Why does the first run take longer?", "acceptedAnswer": {"@type": "Answer", "text": "The background-removal model downloads once and your browser caches it. Later runs start faster."}}, {"@type": "Question", "name": "Will every background be removed perfectly?", "acceptedAnswer": {"@type": "Answer", "text": "No. Fine hair, glass, smoke and busy patterns can leave soft or rough edges, so review the result before you publish it."}}]}</script>
<style>/* Luumiya Studio – Ultimate Animated & SEO Studio Theme */
:root{
  --bg:#050711;
  --bg-2:#0a0e1d;
  --surface:rgba(16,21,39,.88);
  --surface-solid:#101527;
  --surface-2:rgba(24,31,56,.92);
  --surface-3:#232d52;
  --topbar-bg:linear-gradient(90deg,#1e1b4b 0%,#3b0764 50%,#0f172a 100%);
  --header-bg:rgba(7,10,20,.86);
  --text:#f8fafc;
  --muted:#cbd5e1;
  --subtle:#94a3b8;
  --accent:#6366f1;
  --accent-pink:#ec4899;
  --accent-cyan:#06b6d4;
  --accent-emerald:#10b981;
  --accent-amber:#f59e0b;
  --border:rgba(129,140,248,.24);
  --border-strong:rgba(165,180,252,.42);
  --danger:#fb7185;
  --ring:#38bdf8;
  --radius:20px;
  --radius-sm:13px;
  --shadow:0 24px 55px -20px rgba(0,0,0,.85);
  --glow:0 0 45px -10px rgba(99,102,241,.48);
  --grad:linear-gradient(135deg,#38bdf8 0%,#818cf8 45%,#ec4899 100%);
  --grad-btn:linear-gradient(135deg,#4f46e5 0%,#9333ea 52%,#ec4899 100%);
  --grad-cyan:linear-gradient(135deg,#06b6d4 0%,#3b82f6 100%);
  --grad-pink:linear-gradient(135deg,#ec4899 0%,#f59e0b 100%);
  --grad-emerald:linear-gradient(135deg,#10b981 0%,#06b6d4 100%);
  --grad-violet:linear-gradient(135deg,#8b5cf6 0%,#ec4899 100%);
  --ease:cubic-bezier(.22,1,.36,1);
}

html[data-theme="light"]{
  --bg:#f4f7ff;
  --bg-2:#eef2ff;
  --surface:rgba(255,255,255,.96);
  --surface-solid:#ffffff;
  --surface-2:#eef2ff;
  --surface-3:#e0e7ff;
  --topbar-bg:linear-gradient(90deg,#1e1b4b 0%,#4c1d95 50%,#1e3a8a 100%);
  --header-bg:rgba(255,255,255,.93);
  --text:#0f172a;
  --muted:#334155;
  --subtle:#475569;
  --border:rgba(79,70,229,.20);
  --border-strong:rgba(79,70,229,.36);
  --shadow:0 20px 45px -20px rgba(30,27,75,.14);
  --glow:0 12px 35px -12px rgba(79,70,229,.22);
}

*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth}
body{
  margin:0;
  min-height:100vh;
  line-height:1.72;
  color:var(--text);
  font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans Devanagari",sans-serif;
  background-color:var(--bg);
  background-image:
    radial-gradient(920px 540px at 10% 6%,rgba(56,189,248,.16),transparent 60%),
    radial-gradient(880px 540px at 90% 10%,rgba(236,72,153,.16),transparent 60%),
    radial-gradient(820px 520px at 50% 88%,rgba(99,102,241,.14),transparent 65%);
  background-attachment:fixed;
  overflow-x:hidden;
}

.bg-orbs{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
.bg-orbs span{position:absolute;border-radius:50%;filter:blur(90px);opacity:.32;animation:orbFloat 18s ease-in-out infinite alternate}
.bg-orbs span:nth-child(1){width:430px;height:430px;top:-110px;left:-90px;background:radial-gradient(circle,#38bdf8,transparent 70%)}
.bg-orbs span:nth-child(2){width:470px;height:470px;top:15%;right:-120px;background:radial-gradient(circle,#ec4899,transparent 70%);animation-delay:-6s}
.bg-orbs span:nth-child(3){width:390px;height:390px;bottom:-100px;left:35%;background:radial-gradient(circle,#8b5cf6,transparent 70%);animation-delay:-12s}

a:not(.btn):not(.brand):not(.mini-item):not(.more):not(.guide-card-link){color:#38bdf8;text-underline-offset:3px;transition:color .2s var(--ease)}
html[data-theme="light"] a:not(.btn):not(.brand):not(.mini-item):not(.more):not(.guide-card-link){color:#4338ca}
a:not(.btn):not(.brand):not(.mini-item):hover{color:var(--text)}

.wrap{max-width:1180px;margin:0 auto;padding:0 22px}
:focus-visible{outline:3px solid var(--ring);outline-offset:3px;border-radius:8px}
.skip{position:absolute;left:-9999px}
.skip:focus{left:14px;top:14px;background:var(--surface-solid);color:var(--text);padding:10px 16px;border-radius:10px;z-index:60;box-shadow:var(--shadow);font-weight:700}

/* Top Utility Bar */
.topbar{
  background:var(--topbar-bg);
  background-size:200% 200%;
  animation:gradShift 10s ease infinite;
  border-bottom:1px solid rgba(255,255,255,.14);
  font-size:.82rem;
  color:#f1f5f9;
}
.topbar-inner{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:38px;padding:6px 0;flex-wrap:wrap}
.topbar-pills{display:flex;align-items:center;gap:10px 18px;flex-wrap:wrap}
.topbar-pill{display:inline-flex;align-items:center;gap:7px;font-weight:600;color:#f8fafc}
.topbar-pill .dot{width:8px;height:8px;border-radius:50%;background:#34d399;box-shadow:0 0 0 0 rgba(52,211,153,.7);animation:pulseDot 2s infinite}
.topbar-links{display:flex;align-items:center;gap:16px}
.topbar .topbar-links a,html[data-theme="light"] .topbar .topbar-links a{color:#e0e7ff !important;text-decoration:none;font-weight:600}
.topbar .topbar-links a:hover,html[data-theme="light"] .topbar .topbar-links a:hover{color:#ffffff !important;text-decoration:underline}

/* Sticky Glass Header */
header.site{
  position:sticky;top:0;z-index:40;
  background:var(--header-bg);
  backdrop-filter:saturate(1.6) blur(16px);
  -webkit-backdrop-filter:saturate(1.6) blur(16px);
  border-bottom:1px solid var(--border);
  box-shadow:0 10px 30px -18px rgba(0,0,0,.5);
}
.bar{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:12px 0}
.brand{display:inline-flex;align-items:center;gap:10px;font-weight:800;font-size:1.15rem;letter-spacing:-.02em;text-decoration:none;color:var(--text);flex-shrink:0}
.brand:hover{color:var(--text)}
.brand-badge{
  width:38px;height:38px;border-radius:12px;
  background:var(--grad);background-size:200% 200%;animation:gradShift 6s ease infinite;
  display:grid;place-items:center;box-shadow:0 8px 22px -6px rgba(236,72,153,.55);flex-shrink:0;
}
.brand-badge svg{width:20px;height:20px;stroke:#fff;fill:none;stroke-width:2.2}
.brand-text{background:var(--grad);background-size:200% auto;animation:gradShift 7s linear infinite;-webkit-background-clip:text;background-clip:text;color:transparent}
.brand-tag{
  font-size:.66rem;font-weight:800;text-transform:uppercase;letter-spacing:.07em;
  padding:3px 8px;border-radius:999px;
  background:linear-gradient(135deg,rgba(56,189,248,.18),rgba(236,72,153,.18));
  border:1px solid var(--border-strong);color:var(--text);
}
.nav-wrap{display:flex;align-items:center;gap:8px}
nav.primary-nav ul{list-style:none;display:flex;align-items:center;gap:3px;margin:0;padding:0}
nav.primary-nav a{
  display:inline-flex;align-items:center;gap:5px;padding:8px 12px;border-radius:999px;
  color:var(--muted) !important;text-decoration:none;font-size:.9rem;font-weight:600;
  transition:all .22s var(--ease);white-space:nowrap;
}
nav.primary-nav a:hover{background:var(--surface-2);color:var(--text) !important;transform:translateY(-1px)}
nav.primary-nav a[aria-current="page"]{
  background:linear-gradient(135deg,rgba(99,102,241,.24),rgba(236,72,153,.20));
  color:var(--text) !important;box-shadow:inset 0 0 0 1px var(--border-strong);
}
.theme-btn{
  width:38px;height:38px;border-radius:11px;border:1px solid var(--border-strong);
  background:var(--surface-2);color:var(--text);display:inline-flex;align-items:center;justify-content:center;
  cursor:pointer;transition:all .2s var(--ease);flex-shrink:0;
}
.theme-btn:hover{border-color:#ec4899;transform:rotate(12deg)}
.theme-btn svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:2}
.header-cta{padding:9px 15px;font-size:.86rem;border-radius:11px;white-space:nowrap}
.nav-toggle{
  display:none;align-items:center;justify-content:center;width:42px;height:42px;
  border-radius:11px;border:1px solid var(--border-strong);background:var(--surface-2);color:var(--text);cursor:pointer;
}
.nav-toggle svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:2.2}

/* Mobile Drawer */
.mobile-drawer{border-top:1px solid var(--border);background:var(--surface-solid);padding:14px 22px 22px;box-shadow:var(--shadow)}
.mobile-drawer ul{list-style:none;margin:0;padding:0;display:grid;gap:7px}
.mobile-drawer a:not(.btn){
  display:flex;justify-content:space-between;align-items:center;padding:11px 14px;border-radius:12px;
  text-decoration:none;color:var(--text) !important;font-weight:600;background:var(--surface-2);border:1px solid transparent;
}
.mobile-drawer a:not(.btn)[aria-current="page"]{border-color:#ec4899;background:linear-gradient(135deg,rgba(99,102,241,.2),rgba(236,72,153,.18))}
.mobile-drawer .drawer-cta{margin-top:12px;width:100%;justify-content:center}

/* Typography & Layout */
main{padding:34px 0 30px}
h1{font-size:clamp(2.1rem,4.4vw,3.3rem);line-height:1.12;letter-spacing:-.03em;margin:.5rem 0 .9rem;font-weight:800}
h2{font-size:1.58rem;letter-spacing:-.018em;margin:2.6rem 0 .9rem;font-weight:800}
h3{font-size:1.15rem;margin:1.3rem 0 .45rem;font-weight:700}
p,li{color:var(--text)}
.lead{color:var(--muted);font-size:1.12rem;max-width:66ch}
.gradient{background:var(--grad);background-size:200% auto;animation:gradShift 6s linear infinite;-webkit-background-clip:text;background-clip:text;color:transparent}

.crumbs{
  display:inline-flex;align-items:center;gap:8px;font-size:.85rem;color:var(--muted);
  background:var(--surface);border:1px solid var(--border);padding:6px 14px;border-radius:999px;margin-bottom:12px;flex-wrap:wrap;
}
.crumbs a{color:var(--muted) !important;text-decoration:none;font-weight:600}
.crumbs a:hover{color:var(--text) !important}

.eyebrow{
  display:inline-flex;align-items:center;gap:8px;padding:6px 15px;border:1px solid var(--border-strong);border-radius:999px;
  font-size:.84rem;font-weight:700;color:var(--text);
  background:linear-gradient(135deg,rgba(56,189,248,.14),rgba(236,72,153,.14));
}
.eyebrow::before{content:"";width:8px;height:8px;border-radius:50%;background:#38bdf8;box-shadow:0 0 0 0 rgba(56,189,248,.7);animation:pulseDot 2s infinite}

/* Cards & Grids */
.grid{display:grid;gap:22px;grid-template-columns:repeat(auto-fit,minmax(280px,1fr))}
.card{
  position:relative;background:var(--surface);backdrop-filter:blur(12px);
  border:1px solid var(--border);border-radius:var(--radius);padding:26px;
  box-shadow:var(--shadow);transition:transform .32s var(--ease),border-color .32s var(--ease),box-shadow .32s var(--ease);
  overflow:hidden;
}
.card::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:var(--grad);opacity:.78;transition:opacity .3s}
.card:hover{transform:translateY(-5px);border-color:var(--border-strong);box-shadow:var(--shadow),var(--glow)}
.card:hover::before{opacity:1}
.card h3{margin-top:12px}
.card h3 a{color:var(--text) !important;text-decoration:none}
.card h3 a:hover{color:#38bdf8 !important}
html[data-theme="light"] .card h3 a:hover{color:#4f46e5 !important}
.card p{color:var(--muted);margin:.4rem 0 .8rem}

/* Interactive Accordion FAQ */
.faq-list{display:grid;gap:12px;margin-top:14px}
details.faq-item{
  background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-sm);
  padding:16px 20px;transition:border-color .25s var(--ease),box-shadow .25s var(--ease);
}
details.faq-item[open]{border-color:#ec4899;box-shadow:0 12px 30px -18px rgba(236,72,153,.45)}
details.faq-item summary{
  cursor:pointer;font-weight:700;font-size:1.03rem;list-style:none;
  display:flex;justify-content:space-between;align-items:center;gap:12px;color:var(--text);
}
details.faq-item summary::-webkit-details-marker{display:none}
details.faq-item summary::after{
  content:"+";font-size:1.3rem;font-weight:800;color:#38bdf8;transition:transform .25s var(--ease);
}
details.faq-item[open] summary::after{content:"−";color:#ec4899}
details.faq-item p{margin:12px 0 2px;color:var(--muted);font-size:.96rem}

/* Buttons — High-Contrast Guaranteed in Both Dark & Light Mode */
.btn,a.btn,button.btn,html[data-theme="light"] .btn,html[data-theme="light"] a.btn,html[data-theme="light"] button.btn{
  display:inline-flex;align-items:center;justify-content:center;gap:8px;
  background:var(--grad-btn);background-size:200% auto;
  color:#ffffff !important;-webkit-text-fill-color:#ffffff;text-shadow:0 1px 2px rgba(0,0,0,.28);
  border:1px solid rgba(255,255,255,.18);border-radius:12px;
  padding:12px 21px;font:inherit;font-weight:700;font-size:.95rem;
  cursor:pointer;text-decoration:none;box-shadow:0 12px 26px -12px rgba(236,72,153,.65);
  transition:all .22s var(--ease);
}
.btn:hover,a.btn:hover,button.btn:hover,html[data-theme="light"] .btn:hover,html[data-theme="light"] a.btn:hover,html[data-theme="light"] button.btn:hover{
  background-position:right center;transform:translateY(-2px);
  color:#ffffff !important;-webkit-text-fill-color:#ffffff;box-shadow:0 16px 32px -12px rgba(99,102,241,.8);
}
.btn:active{transform:scale(.98)}
.btn:disabled{opacity:.5;cursor:not-allowed;transform:none;box-shadow:none}

.btn-ghost{
  display:inline-flex;align-items:center;justify-content:center;gap:6px;
  background:var(--surface-2);color:var(--text);border:1px solid var(--border-strong);
  border-radius:11px;padding:10px 15px;font:inherit;font-weight:700;font-size:.9rem;
  cursor:pointer;transition:all .2s var(--ease);
}
.btn-ghost:hover:not(:disabled){border-color:var(--danger);color:var(--danger);transform:translateY(-1px)}
.btn-ghost:disabled{opacity:.45;cursor:not-allowed}

/* Selected File Pill */
.file-chip{
  display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;
  margin-top:14px;padding:11px 15px;border-radius:12px;
  background:var(--surface-2);border:1px solid var(--border-strong);font-size:.9rem;
}
.file-chip-meta{color:var(--muted);font-size:.84rem}
.file-chip-name{font-weight:700;color:var(--text);word-break:break-word}

.speed-opt{
  display:inline-flex;align-items:center;gap:8px;font-weight:600;font-size:.88rem;color:var(--muted);
  margin:0;cursor:pointer;user-select:none;
}
.speed-opt input{width:auto;max-width:none;margin:0;accent-color:var(--accent);cursor:pointer}

/* Tool Controls & Forms */
label{display:block;font-weight:700;margin:14px 0 6px;font-size:.95rem}
input,select,textarea{
  font:inherit;padding:11px 14px;border-radius:11px;border:1px solid var(--border-strong);
  background:var(--surface-2);color:var(--text);width:100%;max-width:460px;transition:border-color .2s,box-shadow .2s;
}
input:focus,select:focus,textarea:focus{outline:none;border-color:#38bdf8;box-shadow:0 0 0 4px rgba(56,189,248,.22)}
progress{width:100%;height:10px;margin:14px 0;accent-color:#ec4899;border-radius:999px}
.dropzone{
  border:2px dashed var(--border-strong);border-radius:var(--radius);padding:32px 22px;text-align:center;
  background:linear-gradient(135deg,rgba(56,189,248,.06),rgba(236,72,153,.06));transition:all .25s var(--ease);
}
.dropzone:hover,.dropzone.over{border-color:#ec4899;background:linear-gradient(135deg,rgba(56,189,248,.14),rgba(236,72,153,.14));transform:scale(1.01)}
.dropzone label{margin-top:0}
.status{min-height:1.5em;margin:10px 0;color:var(--muted);font-size:.94rem}
.error{color:var(--danger);font-weight:700}
.preview{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:20px}
.preview figure{margin:0;background:var(--surface-2);border:1px solid var(--border);border-radius:14px;padding:14px}
.preview figcaption{font-weight:700;margin-bottom:10px;color:var(--muted);font-size:.9rem}
.preview img{border-radius:10px;display:block;max-width:100%;height:auto}
.stage{position:relative;border-radius:10px;padding:10px;min-height:180px;display:flex;align-items:center;justify-content:center;overflow:hidden}
.checker{
  background-color:#e5e7eb;
  background-image:linear-gradient(45deg,#c7cbd3 25%,transparent 25%),linear-gradient(-45deg,#c7cbd3 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#c7cbd3 75%),linear-gradient(-45deg,transparent 75%,#c7cbd3 75%);
  background-size:20px 20px;background-position:0 0,0 10px,10px -10px,-10px 0;
}

/* Colorful Processing Symbol Inside Result Box */
.result-loader{
  position:absolute;inset:0;z-index:2;
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;
  padding:18px;text-align:center;
  background:radial-gradient(circle at center,rgba(15,23,42,.82),rgba(15,23,42,.92));
  backdrop-filter:blur(6px);border-radius:10px;
}
html[data-theme="light"] .result-loader{
  background:radial-gradient(circle at center,rgba(255,255,255,.88),rgba(238,242,255,.95));
}
.rainbow-ring{
  width:56px;height:56px;border-radius:50%;
  background:conic-gradient(#38bdf8,#818cf8,#ec4899,#f59e0b,#10b981,#38bdf8);
  -webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 6px),#000 calc(100% - 5px));
  mask:radial-gradient(farthest-side,transparent calc(100% - 6px),#000 calc(100% - 5px));
  animation:spinRing .85s linear infinite;
  box-shadow:0 0 24px rgba(236,72,153,.45);
}
.loader-label{font-weight:800;font-size:.94rem;background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}
.loader-sub{font-size:.82rem;color:var(--muted)}
@keyframes spinRing{to{transform:rotate(360deg)}}

.row{display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end;margin-top:16px}
section.card{margin-top:12px}
.ad-slot{min-height:96px;margin:48px 0;display:flex;align-items:center;justify-content:center}
[hidden]{display:none!important}

/* Multi-Column Footer */
footer.site{border-top:1px solid var(--border);background:var(--surface-solid);color:var(--muted);font-size:.9rem;margin-top:64px}
.footer-top{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:28px;padding:46px 0 34px}
.footer-brand-desc{color:var(--muted);font-size:.9rem;margin:12px 0 14px;max-width:36ch}
.footer-meta{font-size:.84rem;color:var(--subtle);margin:0}
.footer-col h4{margin:0 0 12px;font-size:.84rem;text-transform:uppercase;letter-spacing:.07em;color:var(--text)}
.footer-col ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.footer-col a{color:var(--muted) !important;text-decoration:none;font-size:.9rem}
.footer-col a:hover{color:#38bdf8 !important}
html[data-theme="light"] .footer-col a:hover{color:#4f46e5 !important}
.footer-bottom{border-top:1px solid var(--border);padding:18px 0;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;font-size:.84rem;color:var(--subtle)}
.footer-bottom-links{display:flex;gap:16px;flex-wrap:wrap}
.footer-bottom-links a{color:var(--muted) !important;text-decoration:none}
.footer-bottom-links a:hover{color:var(--text) !important}

/* Animations */
@keyframes gradShift{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes orbFloat{0%{transform:translate(0,0) scale(1)}100%{transform:translate(40px,30px) scale(1.12)}}
@keyframes pulseDot{0%{box-shadow:0 0 0 0 rgba(52,211,153,.7)}70%{box-shadow:0 0 0 9px rgba(52,211,153,0)}100%{box-shadow:0 0 0 0 rgba(52,211,153,0)}}
.js .reveal{opacity:0;transform:translateY(22px);transition:opacity .65s var(--ease),transform .65s var(--ease)}
.js .reveal.in{opacity:1;transform:none}

@media (max-width:960px){
  .footer-top{grid-template-columns:1fr 1fr}
}
@media (max-width:880px){
  nav.primary-nav,.header-cta{display:none}
  .nav-toggle{display:inline-flex}
  .brand-tag{display:none}
}
@media (max-width:640px){
  .preview{grid-template-columns:1fr}
  h1{font-size:1.95rem}
  .footer-top{grid-template-columns:1fr;gap:22px;padding:32px 0 24px}
}
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .js .reveal{opacity:1;transform:none}
}
</style>
</head>
<body>
<div class="bg-orbs" aria-hidden="true"><span></span><span></span><span></span></div>
<a class="skip" href="#main-content">Skip to main content</a>
<div class="topbar" role="region" aria-label="Studio status and quick links">
  <div class="wrap topbar-inner">
    <div class="topbar-pills">
      <span class="topbar-pill"><span class="dot" aria-hidden="true"></span>100% Browser-Local AI Processing</span>
      <span class="topbar-pill">Zero File Uploads &middot; Free Forever</span>
    </div>
    <div class="topbar-links">
      <a href="/guides/">Guides</a>
      <a href="/privacy-policy/">Privacy First</a>
      <a href="/contact/">Support</a>
    </div>
  </div>
</div>
<header class="site">
  <div class="wrap bar">
    <a class="brand" href="/" aria-label="Luumiya Studio Home">
      <span class="brand-badge" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 3l2.4 5.2L20 10.6l-5.6 2.4L12 18.2l-2.4-5.2L4 10.6l5.6-2.4L12 3z"/><path d="M19 16l1 2.2L22 19l-2 .8L19 22l-1-2.2L16 19l2-.8L19 16z"/></svg>
      </span>
      <span class="brand-text">Luumiya Studio</span>
      <span class="brand-tag">AI Suite</span>
    </a>
    <div class="nav-wrap">
      <nav class="primary-nav" aria-label="Main navigation">
        <ul><li><a href="/">Home</a></li><li><a href="/background-remover/" aria-current="page">Background Remover</a></li><li><a href="/image-studio/">Image Studio</a></li><li><a href="/voice-cleaner/">Voice Cleaner</a></li><li><a href="/guides/">Guides</a></li><li><a href="/about/">About</a></li><li><a href="/contact/">Contact</a></li></ul>
      </nav>
      <button id="themeToggle" class="theme-btn" type="button" aria-label="Switch light or dark mode" title="Toggle Light/Dark Mode">
        <svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
      </button>
      <a class="btn header-cta" href="/background-remover/">Launch Studio</a>
      <button id="navToggle" class="nav-toggle" type="button" aria-expanded="false" aria-controls="mobileDrawer" aria-label="Toggle menu">
        <svg width="20" height="20" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round"/></svg>
      </button>
    </div>
  </div>
  <div id="mobileDrawer" class="mobile-drawer" hidden>
    <ul><li><a href="/">Home<span>&rsaquo;</span></a></li><li><a href="/background-remover/" aria-current="page">Background Remover<span>&rsaquo;</span></a></li><li><a href="/image-studio/">Image Studio<span>&rsaquo;</span></a></li><li><a href="/voice-cleaner/">Voice Cleaner<span>&rsaquo;</span></a></li><li><a href="/guides/">Guides<span>&rsaquo;</span></a></li><li><a href="/about/">About<span>&rsaquo;</span></a></li><li><a href="/contact/">Contact<span>&rsaquo;</span></a></li></ul>
    <a class="btn drawer-cta" href="/background-remover/">Launch AI Tools</a>
  </div>
</header>
<main id="main-content"><div class="wrap">
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>Background Remover</span></nav>
<span class="eyebrow">Local Segmentation AI &middot; Transparent PNG</span>
<h1>AI Background Remover &amp; Photo Studio</h1>
<p class="lead">Upload a photo, remove its background, then preview it on a colour of your choice.</p>
<section class="card" aria-labelledby="tool">
<h2 id="tool">Your image</h2>
<div id="dz" class="dropzone">
<p><label for="file">Choose a PNG, JPG or WEBP image (max 25 MB)</label></p>
<input id="file" type="file" accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp">
<p>or drag and drop it here</p>
</div>
<div id="fileInfo" class="file-chip" hidden>
  <div>
    <div id="fileName" class="file-chip-name"></div>
    <div id="fileMeta" class="file-chip-meta"></div>
  </div>
  <button class="btn-ghost" id="removeImg" type="button">Remove Image</button>
</div>
<div class="status" id="status" aria-live="polite"></div>
<progress id="prog" max="100" value="0" aria-label="Processing progress"></progress>
<div class="row">
<div><label for="bg">Background</label>
<select id="bg"><option value="transparent">Transparent</option><option value="#ffffff">White</option><option value="#1e293b">Slate</option><option value="#fde68a">Soft yellow</option><option value="#bfdbfe">Sky blue</option></select></div>
<label class="speed-opt"><input id="fastMode" type="checkbox" checked> Turbo mode (auto-resize &gt; 768px for fast runs)</label>
<button class="btn" id="dl" type="button" disabled>Download PNG</button>
</div>
<div class="preview">
<figure><figcaption>Original</figcaption><img id="before" alt="Original image preview" width="400" height="300"></figure>
<figure>
  <figcaption>Result</figcaption>
  <div id="stage" class="stage checker">
    <div id="resultLoader" class="result-loader" hidden>
      <div class="rainbow-ring" aria-hidden="true"></div>
      <div id="loaderTitle" class="loader-label">Removing background…</div>
      <div id="loaderSub" class="loader-sub">0.0s elapsed</div>
    </div>
    <img id="out" alt="Image with background removed" width="400" height="300">
  </div>
</figure>
</div>
</section>
<section class="reveal" aria-labelledby="how"><h2 id="how">How to use the background remover</h2>
<ol>
<li>Drop a photo into the box or pick one with the file picker. PNG, JPG and WEBP files up to 25 MB work well. Sharp, evenly lit photos with a clear subject separate most cleanly.</li>
<li>Wait for the progress bar. The first run downloads the background-removal model once, and your browser keeps a cached copy. Later runs start faster.</li>
<li>Compare the Original and Result panels. Check edges around hair, fur, glasses and transparent objects.</li>
<li>Choose a background: Transparent (shown on a checkerboard), White, Slate, Soft yellow or Sky blue.</li>
<li>Press Download PNG. A solid colour is added to the file, while a transparent result keeps its alpha channel.</li>
</ol></section>
<section class="reveal" aria-labelledby="features"><h2 id="features">Key features and supported formats</h2>
<p>The tool accepts PNG, JPG and WEBP images up to 25 MB. The result always downloads as PNG, so transparency is preserved whenever you need it. Segmentation runs on your device with a browser-based AI model, which means the photo never has to leave your computer or phone.</p>
<p>The preview shows the subject on a checkerboard pattern, so you can judge transparency at a glance. Background colour changes appear instantly in the preview and are applied to the file when you download it. Nothing is stored on our servers, and nothing needs an account.</p></section>
<section class="reveal" aria-labelledby="use-cases"><h2 id="use-cases">Practical use cases</h2>
<h3>E-commerce sellers</h3>
<p>Product photos on a plain white or soft colour background tend to look tidy on marketplaces and small storefronts. Take a shot on a kitchen table, remove the background, then place every item on the same colour so the whole catalogue looks consistent.</p>
<h3>YouTubers and thumbnail designers</h3>
<p>Cut a presenter out of a webcam still and place them over a bold colour or a scene you designed yourself. Only edit images you took or have permission to use. Keep your thumbnail text large and readable on a phone screen.</p>
<h3>Teachers and students</h3>
<p>Prepare clean diagrams, specimen photos or portraits for slides, posters and assignments. A transparent PNG sits neatly on a presentation template without a distracting box around it.</p>
<h3>Small businesses and freelancers</h3>
<p>Create profile photos, staff headshots and simple flyers without booking a studio session. A consistent background across a team page makes a small business look more established.</p></section>
<section class="reveal" aria-labelledby="tips"><h2 id="tips">Tips for best results and browser performance</h2>
<ul>
<li>Pick photos where the subject contrasts clearly with the background. A dark jacket against a pale wall works far better than a subject that blends into the scene.</li>
<li>Crop tightly before uploading very large camera files. A 4000-pixel photo takes longer on a phone than a cropped version.</li>
<li>Close heavy tabs while processing, especially on older laptops, and keep the page open until the progress bar finishes.</li>
<li>Check the result at full zoom before using it for anything important, since edges are where small errors show up.</li>
<li>Avoid relying on automatic output alone for legal, medical or identification images. Review them yourself first.</li>
</ul></section>
<section class="reveal" aria-labelledby="faq"><h2 id="faq">Frequently asked questions</h2>
<div class="faq-list">
  <details class="faq-item" open>
    <summary>Are my photos uploaded to a server?</summary>
    <p>No. The model runs in your browser, and your image stays on your device during processing.</p>
  </details>
  <details class="faq-item">
    <summary>Which file formats can I use?</summary>
    <p>You can upload PNG, JPG and WEBP files up to 25 MB. The result always downloads as PNG.</p>
  </details>
  <details class="faq-item">
    <summary>Why does the first run take longer?</summary>
    <p>The background-removal model downloads once and your browser caches it. Later runs start faster.</p>
  </details>
  <details class="faq-item">
    <summary>Will every background be removed perfectly?</summary>
    <p>No. Fine hair, glass, smoke and busy patterns can leave soft or rough edges, so review the result before you publish it.</p>
  </details>
</div></section>
<div class="ad-slot" aria-hidden="true"></div>

<section class="reveal">
  <h2>Pro tips for crisp edges &amp; studio-grade cutouts</h2>
  <div class="grid">
    <article class="card">
      <h3>High subject-to-background contrast</h3>
      <p>Photos where the subject stands clearly apart from the wall or backdrop yield cleaner alpha edges around hair, glasses, and clothing folds.</p>
    </article>
    <article class="card">
      <h3>Preview on solid colours before exporting</h3>
      <p>Toggle between the transparent checkerboard and solid studio colours to spot faint halo edges before downloading your final PNG.</p>
    </article>
    <article class="card">
      <h3>Read the full step-by-step guide</h3>
      <p>Want lighting and product photography tips? Read <a href="/guides/remove-image-background-privately/">How to Remove Image Backgrounds Privately</a> or compress and resize your cutouts in <a href="/image-studio/">Image Studio</a>.</p>
    </article>
  </div>
</section>

</div></main>
<footer class="site">
  <div class="wrap">
    <div class="footer-top">
      <div>
        <a class="brand" href="/">
          <span class="brand-badge" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 3l2.4 5.2L20 10.6l-5.6 2.4L12 18.2l-2.4-5.2L4 10.6l5.6-2.4L12 3z"/></svg>
          </span>
          <span class="brand-text">Luumiya Studio</span>
        </a>
        <p class="footer-brand-desc">Privacy-first browser tools for AI background removal, image compression &amp; resizing, and voice enhancement. Everything runs locally on your device with zero server uploads.</p>
        <p class="footer-meta">Publisher: Parveen Kumar &middot; Hansi, Haryana, India</p>
      </div>
      <div class="footer-col">
        <h4>AI Tools</h4>
        <ul>
          <li><a href="/background-remover/">AI Background Remover</a></li>
          <li><a href="/image-studio/">Image Compressor &amp; Resizer</a></li>
          <li><a href="/voice-cleaner/">AI Voice Cleaner</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Guides &amp; Studio</h4>
        <ul>
          <li><a href="/guides/">Creator Guides Hub</a></li>
          <li><a href="/guides/remove-image-background-privately/">Background Removal Guide</a></li>
          <li><a href="/guides/compress-resize-convert-images/">Image Compression Guide</a></li>
          <li><a href="/guides/clean-podcast-voice-recordings/">Voice Cleaning Guide</a></li>
          <li><a href="/about/">About Luumiya Studio</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Legal &amp; Support</h4>
        <ul>
          <li><a href="/contact/">Contact Us</a></li>
          <li><a href="/privacy-policy/">Privacy Policy</a></li>
          <li><a href="/terms/">Terms of Service</a></li>
          <li><a href="/disclaimer/">Disclaimer</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>&copy; 2026 Luumiya Studio. All rights reserved.</span>
      <div class="footer-bottom-links">
        <a href="/guides/">Guides</a>
        <a href="/about/">About</a>
        <a href="/privacy-policy/">Privacy</a>
        <a href="/terms/">Terms</a>
        <a href="/disclaimer/">Disclaimer</a>
        <a href="/contact/">Contact</a>
      </div>
    </div>
  </div>
</footer>
<script>
(() => {
  const origWarn = console.warn.bind(console);
  console.warn = (...args) => {
    const joined = args.map((a) => String(a ?? '')).join(' ');
    if (joined.includes('env.wasm.numThreads') || joined.includes('crossOriginIsolated')) return;
    origWarn(...args);
  };
})();
</script>
<script type="module">
const $ = (id) => document.getElementById(id);
const status = $('status'), prog = $('prog'), dz = $('dz'), out = $('out'), before = $('before'), dl = $('dl');
const fileInfo = $('fileInfo'), fileNameEl = $('fileName'), fileMetaEl = $('fileMeta'), removeImgBtn = $('removeImg'), fastModeEl = $('fastMode');
const resultLoader = $('resultLoader'), loaderTitle = $('loaderTitle'), loaderSub = $('loaderSub');

let beforeUrl = null, resultUrl = null, hfSegmenter = null, imglyRemover = null;
let baseName = 'luumiya-background-removed', busy = false, jobId = 0, timerId = null;

const say = (msg, isError = false) => { status.textContent = msg; status.classList.toggle('error', isError); };
const fmtBytes = (bytes) => bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(1)} KB` : `${(bytes / (1024 * 1024)).toFixed(2)} MB`;

function setResultLoading(active, title = 'Removing background…', sub = '') {
  resultLoader.hidden = !active;
  loaderTitle.textContent = title;
  if (sub) loaderSub.textContent = sub;
}

function stopElapsedTimer() {
  if (timerId) { clearInterval(timerId); timerId = null; }
}

function startElapsedTimer(startedAt, currentJob) {
  stopElapsedTimer();
  timerId = setInterval(() => {
    if (currentJob !== jobId || !busy) return stopElapsedTimer();
    const sec = ((performance.now() - startedAt) / 1000).toFixed(1);
    loaderSub.textContent = `${sec}s elapsed`;
  }, 200);
}

async function inspectImage(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    return { width: img.naturalWidth, height: img.naturalHeight };
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function maybeDownscaleForSpeed(file, maxDim = 768) {
  if (!fastModeEl?.checked) return file;
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const { naturalWidth: w, naturalHeight: h } = img;
    if (Math.max(w, h) <= maxDim) return file;
    const scale = maxDim / Math.max(w, h);
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(w * scale));
    canvas.height = Math.max(1, Math.round(h * scale));
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const resizedBlob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.9));
    return resizedBlob || file;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function clearSelection() {
  jobId += 1;
  busy = false;
  stopElapsedTimer();
  setResultLoading(false);
  $('file').value = '';
  $('file').disabled = false;
  if (beforeUrl) { URL.revokeObjectURL(beforeUrl); beforeUrl = null; }
  if (resultUrl) { URL.revokeObjectURL(resultUrl); resultUrl = null; }
  before.removeAttribute('src');
  out.removeAttribute('src');
  fileInfo.hidden = true;
  fileNameEl.textContent = '';
  fileMetaEl.textContent = '';
  prog.max = 100;
  prog.value = 0;
  dl.disabled = true;
  say('');
}

async function removeWithTransformers(file, currentJob) {
  const { pipeline, RawImage, env } = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.0.2/+esm');
  if (env?.backends?.onnx?.wasm) {
    env.backends.onnx.wasm.numThreads = 1;
    env.backends.onnx.wasm.proxy = false;
  }
  hfSegmenter ??= await pipeline('image-segmentation', 'briaai/RMBG-1.4', {
    device: 'wasm',
    progress_callback: (p) => {
      if (currentJob !== jobId) return;
      if (p?.status === 'progress' && typeof p.progress === 'number') {
        prog.max = 100;
        prog.value = Math.max(prog.value, Math.min(85, Math.round(p.progress)));
      }
      loaderTitle.textContent = 'Loading AI segmentation model…';
      say('Loading AI segmentation model…');
    },
  });

  const fileUrl = URL.createObjectURL(file);
  try {
    const image = await RawImage.fromURL(fileUrl);
    if (currentJob !== jobId) return null;
    loaderTitle.textContent = 'Removing background…';
    say('Removing background on your device…');
    prog.value = Math.max(prog.value, 88);
    const segResults = await hfSegmenter(image);
    if (currentJob !== jobId) return null;

    const chosen = Array.isArray(segResults)
      ? (segResults.find((r) => /foreground|subject|person|object/i.test(r.label || '')) || segResults[0])
      : segResults;
    const mask = chosen?.mask;
    if (!mask) throw new Error('Segmentation mask not returned');

    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(image.toCanvas(), 0, 0);

    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const maskData = mask.data;
    const step = mask.channels || 1;
    for (let i = 0, p = 0; i < imgData.data.length; i += 4, p += step) {
      const rawVal = step === 4 ? maskData[p + 3] : maskData[p];
      const alphaVal = rawVal <= 1 ? rawVal * 255 : rawVal;
      imgData.data[i + 3] = Math.max(0, Math.min(255, Math.round(alphaVal)));
    }
    ctx.putImageData(imgData, 0, 0);
    return await new Promise((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Failed to create PNG blob'))), 'image/png');
    });
  } finally {
    URL.revokeObjectURL(fileUrl);
  }
}

async function removeWithImglyFallback(file, currentJob, startedAt) {
  if (!imglyRemover) {
    try {
      const mod = await import('https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.5.5/+esm');
      imglyRemover = mod.removeBackground || mod.default;
    } catch {
      const mod = await import('https://esm.sh/@imgly/background-removal@1.5.5?bundle');
      imglyRemover = mod.removeBackground || mod.default;
    }
  }
  return imglyRemover(file, {
    debug: false,
    model: 'isnet_quint8',
    output: { format: 'image/png', quality: 0.9 },
    onnxruntime: { numThreads: 1, simd: true },
    progress: (_key, current, total) => {
      if (currentJob !== jobId) return;
      if (total > 0) {
        prog.max = total;
        prog.value = Math.max(prog.value, current);
      }
      const elapsed = ((performance.now() - startedAt) / 1000).toFixed(1);
      say(`Processing on your device… (${elapsed}s)`);
    },
  });
}

$('file').addEventListener('change', (e) => {
  const f = e.target.files[0];
  e.target.value = '';
  handle(f);
});
removeImgBtn.addEventListener('click', clearSelection);
['dragenter', 'dragover'].forEach((t) => dz.addEventListener(t, (e) => { e.preventDefault(); dz.classList.add('over'); }));
['dragleave', 'drop'].forEach((t) => dz.addEventListener(t, (e) => { e.preventDefault(); dz.classList.remove('over'); }));
dz.addEventListener('drop', (e) => handle(e.dataTransfer.files[0]));

$('bg').addEventListener('change', applyBackground);
dl.addEventListener('click', download);
window.addEventListener('pagehide', () => {
  stopElapsedTimer();
  if (beforeUrl) URL.revokeObjectURL(beforeUrl);
  if (resultUrl) URL.revokeObjectURL(resultUrl);
});

function applyBackground() {
  const value = $('bg').value;
  const stage = $('stage');
  stage.classList.toggle('checker', value === 'transparent');
  stage.style.background = value === 'transparent' ? '' : value;
}

async function handle(file) {
  if (!file || busy) return;
  const validExt = /\.(png|jpe?g|webp)$/i.test(file.name);
  const validMime = ['image/png', 'image/jpeg', 'image/webp'].includes(file.type);
  if (!validExt && !validMime) return say('Please choose a PNG, JPG or WEBP image.', true);
  if (file.size > 25 * 1024 * 1024) return say('This file is larger than 25 MB. Please choose a smaller image.', true);

  const currentJob = ++jobId;
  busy = true;
  $('file').disabled = true;
  baseName = (file.name.replace(/\.[^.]+$/, '') || 'luumiya-cutout').replace(/[^a-z0-9-_]+/gi, '-').toLowerCase();

  if (beforeUrl) URL.revokeObjectURL(beforeUrl);
  beforeUrl = URL.createObjectURL(file);
  before.src = beforeUrl;
  if (resultUrl) { URL.revokeObjectURL(resultUrl); resultUrl = null; }
  out.removeAttribute('src');

  let dimsText = '';
  try {
    const dims = await inspectImage(file);
    dimsText = ` · ${dims.width}×${dims.height} px`;
  } catch {}
  if (currentJob !== jobId) return;

  fileNameEl.textContent = file.name;
  fileMetaEl.textContent = `${fmtBytes(file.size)}${dimsText}`;
  fileInfo.hidden = false;

  prog.max = 100;
  prog.value = 10;
  dl.disabled = true;
  const startedAt = performance.now();
  setResultLoading(true, 'Preparing AI…', '0.0s elapsed');
  startElapsedTimer(startedAt, currentJob);

  try {
    say('Optimizing image & running local background removal…');
    const inputForModel = await maybeDownscaleForSpeed(file, 768);
    if (currentJob !== jobId) return;

    let blob;
    try {
      blob = await removeWithTransformers(inputForModel, currentJob);
    } catch (fastErr) {
      if (currentJob !== jobId) return;
      console.warn('Primary segmenter unavailable, trying backup model:', fastErr);
      loaderTitle.textContent = 'Running backup model…';
      blob = await removeWithImglyFallback(inputForModel, currentJob, startedAt);
    }

    if (!blob || currentJob !== jobId) return;
    resultUrl = URL.createObjectURL(blob);
    out.src = resultUrl;
    prog.max = 100;
    prog.value = 100;
    applyBackground();
    dl.disabled = false;
    const totalSec = ((performance.now() - startedAt) / 1000).toFixed(1);
    say(`Done in ${totalSec}s. Your image never left this device.`);
  } catch (err) {
    if (currentJob !== jobId) return;
    console.error(err);
    say(`Could not process this image: ${err?.message || 'Unknown error'}`, true);
  } finally {
    stopElapsedTimer();
    setResultLoading(false);
    if (currentJob === jobId) {
      busy = false;
      $('file').disabled = false;
    }
  }
}

async function download() {
  if (!resultUrl) return;
  const value = $('bg').value;
  let href = resultUrl;
  let revokeAfter = false;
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
    const compositedBlob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (compositedBlob) {
      href = URL.createObjectURL(compositedBlob);
      revokeAfter = true;
    } else {
      href = canvas.toDataURL('image/png');
    }
  }
  const a = document.createElement('a');
  a.href = href;
  a.download = `${baseName}-no-bg.png`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  if (revokeAfter) setTimeout(() => URL.revokeObjectURL(href), 1500);
}
</script>
<script>
document.documentElement.classList.add('js');
(function(){
  const saved = localStorage.getItem('luumiya-theme');
  if (saved === 'light' || saved === 'dark') {
    document.documentElement.setAttribute('data-theme', saved);
  }
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('in'));
  }
  const btn = document.getElementById('navToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (btn && drawer) {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      drawer.hidden = expanded;
    });
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        btn.setAttribute('aria-expanded', 'false');
        drawer.hidden = true;
      });
    });
  }
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      const next = cur === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('luumiya-theme', next);
    });
  }
})();
</script>
</body>
</html>
