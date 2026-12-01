/* ============================================================
   Horex IT Solutions – Free WhatsApp chat link + QR maker
   Route: /walink   View: #view-walink
   100% client-side: the number is never stored or transmitted
   (the only network call on this page is the optional audit
   lead box, which sends just what the visitor types there).
   ============================================================ */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  let lastLink = '';

  /* ---- number -> wa.me link ---------------------------------- */
  // Returns '' when the number is not usable yet.
  function buildLink(cc, rawNum, msg) {
    let n = String(rawNum).replace(/\D/g, '').replace(/^0+/, '');
    if (cc === '91') { if (n.length === 12 && n.indexOf('91') === 0) n = n.slice(2); if (n.length !== 10) return ''; }
    else if (n.length < 6) return '';
    if ((cc + n).length > 15) return '';          // E.164 maximum
    msg = String(msg || '').trim();
    return 'https://wa.me/' + cc + n + (msg ? '?text=' + encodeURIComponent(msg) : '');
  }

  /* ---- QR drawing (reuses the encoder from 09-qr-poster.js) --- */
  // Returns 'ok' | 'too_long' | 'unavailable'
  function drawQR(canvas, text) {
    const tools = window.__qrTools;
    if (!tools || !tools.QR) return 'unavailable';
    let q; try { q = tools.QR.encode(text); } catch (e) { return 'too_long'; }
    const n = q.size, W = canvas.width;
    const mod = Math.max(1, Math.floor(W / (n + 8)));       // 4-module quiet zone each side
    const off = Math.floor((W - mod * n) / 2);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, canvas.height);
    ctx.fillStyle = '#003366';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.m[r][c]) ctx.fillRect(off + c * mod, off + r * mod, mod, mod);
    return 'ok';
  }

  /* ---- render the output panel ------------------------------- */
  function render() {
    const cc = ($('wa-cc') || {}).value || '91', num = ($('wa-num') || {}).value || '';
    const msg = ($('wa-msg') || {}).value || '', label = ($('wa-label') || {}).value || '';
    const empty = $('wa-empty'), out = $('wa-output'); if (!empty || !out) return;
    const link = buildLink(cc, num, msg);
    lastLink = '';
    if (!link) { empty.classList.remove('hidden'); out.classList.add('hidden'); return; }

    const canvas = $('wa-canvas'), qerr = $('wa-qerr'), qlabel = $('wa-qlabel'), dl = $('wa-dl');
    const status = drawQR(canvas, link);
    empty.classList.add('hidden'); out.classList.remove('hidden');
    lastLink = link;
    $('wa-link').href = link; $('wa-link').textContent = link; $('wa-open').href = link;

    const ok = status === 'ok';
    canvas.classList.toggle('hidden', !ok); dl.classList.toggle('hidden', !ok);
    qerr.classList.toggle('hidden', ok);
    if (!ok) qerr.textContent = status === 'too_long'
      ? 'This message is too long for a QR code. Please shorten the first message.'
      : 'The QR maker is still loading. Please try again in a moment.';
    qlabel.textContent = label.trim(); qlabel.classList.toggle('hidden', !ok || !label.trim());
  }

  function composePng() {              // QR + optional name, as one PNG data URL
    const src = $('wa-canvas'), label = (($('wa-label') || {}).value || '').trim();
    const extra = label ? Math.round(src.width * 0.14) : 0;
    const out = document.createElement('canvas'); out.width = src.width; out.height = src.height + extra;
    const ctx = out.getContext('2d'); ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(src, 0, 0);
    if (label) {
      ctx.fillStyle = '#003366'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      let size = Math.round(src.width * 0.07); ctx.font = '700 ' + size + 'px Arial, sans-serif';
      while (ctx.measureText(label).width > out.width * 0.9 && size > 12) { size -= 2; ctx.font = '700 ' + size + 'px Arial, sans-serif'; }
      ctx.fillText(label, out.width / 2, src.height + extra / 2 - Math.round(size * 0.2));
    }
    return out.toDataURL('image/png');
  }

  function setText(el, txt) { el.textContent = txt; }   // English only; the language switcher translates it

  function wire() {
    ['wa-cc', 'wa-num', 'wa-msg', 'wa-label'].forEach(id => { const el = $(id); if (el) el.addEventListener('input', render); });

    document.querySelectorAll('#wa-presets button').forEach(btn => btn.addEventListener('click', () => {
      const m = $('wa-msg'); m.value = btn.dataset.msg; render();
    }));

    const copy = $('wa-copy');
    copy.addEventListener('click', async () => {
      if (!lastLink) return;
      let done = false;
      try { await navigator.clipboard.writeText(lastLink); done = true; } catch (e) {
        try { const t = document.createElement('textarea'); t.value = lastLink; t.style.cssText = 'position:fixed;opacity:0';
          document.body.appendChild(t); t.select(); done = document.execCommand('copy'); document.body.removeChild(t); } catch (e2) {}
      }
      setText(copy, done ? 'Copied ✓' : 'Press and hold the link to copy it');
      setTimeout(() => setText(copy, 'Copy link'), 2200);
    });

    $('wa-dl').addEventListener('click', () => {
      if (!lastLink) return;
      const a = document.createElement('a'); a.href = composePng(); a.download = 'whatsapp-qr.png';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    });

    /* Optional audit lead box -> same Google Sheet flow as the other free tools */
    const btn = $('wa-lead'), err = $('wa-lead-err'), ok = $('wa-lead-ok'), inp = $('wa-lead-contact');
    btn.addEventListener('click', async () => {
      if (!window.HorexForm || HorexForm.isBusy(btn)) return;
      const v = inp.value.trim(), mob = v.replace(/[\s\-]/g, '').replace(/^(\+?91)/, '');
      if (!(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || /^[6-9]\d{9}$/.test(mob))) {
        setText(err, 'Please type a valid email address or 10-digit mobile number.'); err.classList.remove('hidden'); return;
      }
      err.classList.add('hidden'); HorexForm.busy(btn, true);
      // Only what the visitor typed in THIS box is sent. The WhatsApp number/message above is never included.
      const res = await HorexForm.send('WhatsApp Tool Lead', { name: '', contact: v, businessName: '',
        message: HorexForm.lines([['Contact', v], ['Contact Type', v.includes('@') ? 'Email' : 'Mobile'], ['Tool', 'WhatsApp Link and QR Maker']]) });
      HorexForm.busy(btn, false);
      if (!res.ok) { setText(err, HorexForm.ERROR_MSG); err.classList.remove('hidden'); return; }
      setText(ok, 'Thank you! We will contact you about your free audit.'); ok.classList.remove('hidden'); inp.value = '';
      if (typeof gtag === 'function') gtag('event', 'generate_lead', { form_name: 'whatsapp_tool_lead', page_location: window.location.href });
    });

    const prev = window.onView;
    window.onView = v => { if (prev) prev(v); if (v === 'walink') render(); };
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire); else wire();
})();
