/*!
 * Luumiya Studio – cookie consent, Google Consent Mode v2 defaults and
 * twice-a-day reminder notifications (morning + evening).
 *
 * HOW TO ENABLE ADSENSE
 *   1. Put your publisher ID below, e.g. "ca-pub-1234567890123456".
 *   2. Add the same ID to /ads.txt.
 * Leave it empty until your AdSense account is approved: nothing from Google
 * is loaded while it is empty.
 */
(function () {
  'use strict';

  var CONFIG = {
    adsenseClient: '',               // <- your AdSense publisher ID (ca-pub-...)
    storageKey: 'luumiya-consent-v1',
    remindKey: 'luumiya-remind-v1',
    cookieName: 'luumiya_consent',
    version: 1,
    morning: [5, 12],                // 05:00-11:59 local time
    evening: [16, 24]                // 16:00-23:59 local time
  };

  /* ---------- Google Consent Mode v2: everything denied until the visitor chooses ---------- */
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    analytics_storage: 'denied', functionality_storage: 'granted', security_storage: 'granted',
    wait_for_update: 500
  });

  /* ---------- tiny helpers ---------- */
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function readState() {
    var raw = lsGet(CONFIG.storageKey);
    if (!raw) {
      var m = document.cookie.match(new RegExp('(?:^|; )' + CONFIG.cookieName + '=([^;]*)'));
      raw = m ? decodeURIComponent(m[1]) : null;
    }
    if (!raw) return null;
    try { var s = JSON.parse(raw); return s && s.v === CONFIG.version ? s : null; } catch (e) { return null; }
  }
  function writeState(s) {
    s.v = CONFIG.version; s.ts = new Date().toISOString();
    var json = JSON.stringify(s);
    lsSet(CONFIG.storageKey, json);
    var secure = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = CONFIG.cookieName + '=' + encodeURIComponent(json) +
      '; Max-Age=' + 60 * 60 * 24 * 365 + '; Path=/; SameSite=Lax' + secure;
  }
  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    for (var k in (attrs || {})) n.setAttribute(k, attrs[k]);
    if (html) n.innerHTML = html;
    return n;
  }

  /* ---------- advertising ---------- */
  var adsLoaded = false;
  function applyAds(granted) {
    gtag('consent', 'update', {
      ad_storage: granted ? 'granted' : 'denied',
      ad_user_data: granted ? 'granted' : 'denied',
      ad_personalization: granted ? 'granted' : 'denied'
    });
    if (!CONFIG.adsenseClient || adsLoaded) {
      if (adsLoaded) (window.adsbygoogle = window.adsbygoogle || []).requestNonPersonalizedAds = granted ? 0 : 1;
      return;
    }
    adsLoaded = true;
    (window.adsbygoogle = window.adsbygoogle || []).requestNonPersonalizedAds = granted ? 0 : 1;
    var s = document.createElement('script');
    s.async = true; s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(CONFIG.adsenseClient);
    document.head.appendChild(s);
  }

  /* ---------- notifications ---------- */
  var MESSAGES = {
    morning: [
      ['Good morning from Luumiya Studio', 'Shrink today’s photos for faster uploads with the private Image Compressor.', '/image-studio/'],
      ['Start the day with a cleaner look', 'Remove a photo background in seconds. Nothing leaves your device.', '/background-remover/'],
      ['Morning tip: tidy your voice notes', 'Cut hiss and hum from a recording with the free Voice Cleaner.', '/voice-cleaner/'],
      ['New to Luumiya Studio?', 'Read our step-by-step guide to compressing images without visible quality loss.', '/guides/compress-resize-convert-images/'],
      ['Morning reminder', 'Resize a photo to exact pixels for forms, thumbnails and product listings.', '/image-studio/']
    ],
    evening: [
      ['Good evening from Luumiya Studio', 'Batch-compress today’s camera roll and free up phone storage.', '/image-studio/'],
      ['Evening tip: polish a podcast take', 'Normalize, filter and export a crisp WAV in your browser.', '/voice-cleaner/'],
      ['Before you wrap up', 'Create a transparent PNG cutout for tomorrow’s post or listing.', '/background-remover/'],
      ['Evening read', 'Learn how to get clean edges when removing image backgrounds privately.', '/guides/remove-image-background-privately/'],
      ['Quick evening reminder', 'Convert PNG or JPG to WebP so your pages load faster.', '/image-studio/']
    ]
  };
  function todayKey() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function currentSlot() {
    var h = new Date().getHours();
    if (h >= CONFIG.morning[0] && h < CONFIG.morning[1]) return 'morning';
    if (h >= CONFIG.evening[0] && h < CONFIG.evening[1]) return 'evening';
    return null;
  }
  function dayOfYear() { var n = new Date(), s = new Date(n.getFullYear(), 0, 0); return Math.floor((n - s) / 864e5); }
  function notifySupported() { return 'Notification' in window && 'serviceWorker' in navigator; }

  function checkReminder() {
    var st = readState();
    if (!st || !st.remind || !notifySupported() || Notification.permission !== 'granted') return;
    if (navigator.onLine === false) return;
    var slot = currentSlot(); if (!slot) return;
    var rec; try { rec = JSON.parse(lsGet(CONFIG.remindKey) || '{}'); } catch (e) { rec = {}; }
    var today = todayKey();
    if (rec.day !== today) rec = { day: today };
    if (rec[slot]) return;                       // already sent for this slot today
    rec[slot] = true; lsSet(CONFIG.remindKey, JSON.stringify(rec));  // set first: never twice
    var pool = MESSAGES[slot], m = pool[dayOfYear() % pool.length];
    var opts = { body: m[1], icon: '/icon-192x192.png', badge: '/favicon-48x48.png', tag: 'luumiya-' + slot, data: { url: m[2] } };
    navigator.serviceWorker.register('/sw.js').then(function () { return navigator.serviceWorker.ready; })
      .then(function (reg) { return reg.showNotification(m[0], opts); })
      .catch(function () { try { new Notification(m[0], opts); } catch (e) {} });
  }
  var timer;
  function startReminderWatch() {
    checkReminder();
    window.addEventListener('online', checkReminder);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) checkReminder(); });
    clearInterval(timer); timer = setInterval(checkReminder, 5 * 60 * 1000);
  }

  /* ---------- UI ---------- */
  var css = '' +
    '.lc-banner,.lc-modal{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#f8fafc}' +
    '.lc-banner{position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;max-width:760px;margin:0 auto;background:#101527;border:1px solid #3b4670;border-radius:16px;padding:18px 20px;box-shadow:0 18px 50px rgba(0,0,0,.55)}' +
    '.lc-banner h2{margin:0 0 6px;font-size:1.05rem}.lc-banner p{margin:0 0 14px;font-size:.9rem;line-height:1.55;color:#cbd5e1}' +
    '.lc-banner a,.lc-modal a{color:#7dd3fc}' +
    '.lc-row{display:flex;gap:10px;flex-wrap:wrap}' +
    '.lc-btn{appearance:none;border:1px solid #4f5f9a;background:#1a2342;color:#f8fafc;border-radius:10px;padding:10px 16px;font:600 .9rem system-ui,sans-serif;cursor:pointer;flex:1 1 140px}' +
    '.lc-btn:hover{background:#26325e}.lc-btn:focus-visible,.lc-switch input:focus-visible{outline:3px solid #7dd3fc;outline-offset:2px}' +
    '.lc-btn.lc-pri{background:linear-gradient(90deg,#6366f1,#9333ea);border-color:transparent}' +
    '.lc-overlay{position:fixed;inset:0;background:rgba(2,6,23,.72);z-index:2147483001;display:flex;align-items:center;justify-content:center;padding:16px}' +
    '.lc-modal{background:#101527;border:1px solid #3b4670;border-radius:18px;max-width:620px;width:100%;max-height:90vh;overflow:auto;padding:22px}' +
    '.lc-modal h2{margin:0 0 6px;font-size:1.2rem}.lc-modal>p{font-size:.9rem;line-height:1.55;color:#cbd5e1;margin:0 0 14px}' +
    '.lc-cat{border:1px solid #2b3560;border-radius:12px;padding:12px 14px;margin:0 0 10px;background:rgba(24,31,56,.7)}' +
    '.lc-cat-top{display:flex;justify-content:space-between;align-items:center;gap:12px}.lc-cat strong{font-size:.95rem}' +
    '.lc-cat p{margin:6px 0 0;font-size:.84rem;line-height:1.5;color:#cbd5e1}' +
    '.lc-switch{position:relative;display:inline-block;width:46px;height:26px;flex:none}' +
    '.lc-switch input{position:absolute;inset:0;opacity:0;width:100%;height:100%;margin:0;cursor:pointer}' +
    '.lc-switch span{position:absolute;inset:0;background:#475569;border-radius:26px;transition:.2s;pointer-events:none}' +
    '.lc-switch span:before{content:"";position:absolute;width:20px;height:20px;left:3px;top:3px;background:#fff;border-radius:50%;transition:.2s}' +
    '.lc-switch input:checked+span{background:#6366f1}.lc-switch input:checked+span:before{transform:translateX(20px)}' +
    '.lc-switch input:disabled{cursor:not-allowed}.lc-switch input:disabled+span{opacity:.6}' +
    '.lc-note{font-size:.8rem;color:#fbbf24;margin:4px 0 0}' +
    '@media (prefers-reduced-motion:reduce){.lc-switch span,.lc-switch span:before{transition:none}}';

  var bannerEl, overlayEl, lastFocus;

  function removeBanner() { if (bannerEl) { bannerEl.remove(); bannerEl = null; } }

  function showBanner() {
    if (bannerEl) return;
    bannerEl = el('div', { 'class': 'lc-banner', role: 'dialog', 'aria-live': 'polite', 'aria-labelledby': 'lc-b-title' },
      '<h2 id="lc-b-title">Your privacy choices</h2>' +
      '<p>We use essential storage to run the site and remember your theme. With your permission we also use cookies from Google to show ads and, if you switch it on, send two helpful reminders a day. ' +
      'You can accept, reject or customize. Read our <a href="/cookie-policy/">Cookie Policy</a> and <a href="/privacy-policy/">Privacy Policy</a>.</p>' +
      '<div class="lc-row"><button type="button" class="lc-btn" data-lc="reject">Reject non-essential</button>' +
      '<button type="button" class="lc-btn" data-lc="custom">Customize</button>' +
      '<button type="button" class="lc-btn lc-pri" data-lc="accept">Accept all</button></div>');
    document.body.appendChild(bannerEl);
    bannerEl.addEventListener('click', function (e) {
      var a = e.target.getAttribute && e.target.getAttribute('data-lc');
      if (a === 'accept') save({ ads: true, remind: true }, true);
      else if (a === 'reject') save({ ads: false, remind: false }, false);
      else if (a === 'custom') openModal();
    });
  }

  function openModal() {
    if (overlayEl) return;
    var st = readState() || { ads: false, remind: false };
    lastFocus = document.activeElement;
    var supportMsg = notifySupported() ? '' : '<p class="lc-note">Your browser does not support notifications, so reminders are unavailable.</p>';
    overlayEl = el('div', { 'class': 'lc-overlay' },
      '<div class="lc-modal" role="dialog" aria-modal="true" aria-labelledby="lc-m-title">' +
      '<h2 id="lc-m-title">Cookie &amp; reminder settings</h2>' +
      '<p>Choose what you are comfortable with. You can change this at any time from the footer link “Cookie &amp; Reminder Settings”. Details are in our <a href="/cookie-policy/">Cookie Policy</a>.</p>' +
      '<div class="lc-cat"><div class="lc-cat-top"><strong>Strictly necessary &amp; functional</strong><label class="lc-switch"><input type="checkbox" checked disabled aria-label="Strictly necessary, always on"><span></span></label></div>' +
      '<p>Stores your consent choice and the light/dark theme you pick. The site cannot work as intended without these. Always on.</p></div>' +
      '<div class="lc-cat"><div class="lc-cat-top"><strong>Advertising (Google AdSense)</strong><label class="lc-switch"><input type="checkbox" id="lc-ads" ' + (st.ads ? 'checked' : '') + ' aria-label="Advertising cookies"><span></span></label></div>' +
      '<p>Lets Google and its partners use cookies to personalize ads and measure them. If you leave this off, ads that appear are non-personalized and do not use advertising cookies for profiling.</p></div>' +
      '<div class="lc-cat"><div class="lc-cat-top"><strong>Morning &amp; evening reminders</strong><label class="lc-switch"><input type="checkbox" id="lc-rem" ' + (st.remind ? 'checked' : '') + (notifySupported() ? '' : ' disabled') + ' aria-label="Daily reminder notifications"><span></span></label></div>' +
      '<p>Up to two browser notifications a day (one morning, one evening) with a tool tip, sent when you open or return to the site while online. Needs your browser’s notification permission. Turn off anytime.</p>' + supportMsg + '</div>' +
      '<div class="lc-row"><button type="button" class="lc-btn" data-lc="reject">Reject non-essential</button>' +
      '<button type="button" class="lc-btn" data-lc="save">Save my choices</button>' +
      '<button type="button" class="lc-btn lc-pri" data-lc="accept">Accept all</button></div></div>');
    document.body.appendChild(overlayEl);
    var modal = overlayEl.querySelector('.lc-modal');
    overlayEl.addEventListener('click', function (e) {
      if (e.target === overlayEl) closeModal();
      var a = e.target.getAttribute && e.target.getAttribute('data-lc');
      if (a === 'accept') save({ ads: true, remind: true }, true);
      else if (a === 'reject') save({ ads: false, remind: false }, false);
      else if (a === 'save') save({ ads: overlayEl.querySelector('#lc-ads').checked, remind: overlayEl.querySelector('#lc-rem').checked }, true);
    });
    overlayEl.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeModal(); return; }
      if (e.key === 'Tab') {                      // keep focus inside the dialog
        var f = modal.querySelectorAll('a,button,input:not([disabled])');
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    modal.querySelector('input:not([disabled]),button').focus();
  }
  function closeModal() {
    if (overlayEl) { overlayEl.remove(); overlayEl = null; }
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
  }

  function save(choice, askPermission) {
    var wantRemind = !!choice.remind;
    function finish(remindOk) {
      var s = { ads: !!choice.ads, remind: !!remindOk };
      writeState(s); applyAds(s.ads);
      removeBanner(); closeModal();
      if (s.remind) startReminderWatch();
      else if (wantRemind) toast('Notifications are blocked in your browser, so reminders are off. You can allow them in your browser’s site settings and enable reminders again.');
    }
    if (wantRemind && notifySupported() && askPermission) {
      if (Notification.permission === 'granted') return finish(true);
      if (Notification.permission === 'denied') return finish(false);
      try {
        var p = Notification.requestPermission(function (r) { finish(r === 'granted'); });
        if (p && p.then) p.then(function (r) { finish(r === 'granted'); }, function () { finish(false); });
      } catch (e) { finish(false); }
    } else finish(wantRemind && notifySupported() && Notification.permission === 'granted');
  }

  function toast(msg) {
    var t = el('div', { 'class': 'lc-banner', role: 'status' }, '<p style="margin:0">' + msg + '</p>');
    document.body.appendChild(t); setTimeout(function () { t.remove(); }, 7000);
  }

  function init() {
    document.head.appendChild(el('style', {}, css));
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-cookie-settings]');
      if (t) { e.preventDefault(); openModal(); }
    });
    var st = readState();
    if (st) { applyAds(!!st.ads); if (st.remind) startReminderWatch(); }
    else showBanner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
