/* ============================================================
   Horex IT Solutions – Free WhatsApp Chat Link & QR Maker
   Route: /walink   View: #view-walink
   100 % client-side. Number is never stored or transmitted.
   ============================================================ */
(function () {
  'use strict';

  /* ── QR renderer (uses QR global from 09-qr-poster.js) ───── */
  function drawQR(canvas, text) {
    if (!window.QR) return false;
    try {
      const mat  = QR.matrix(text, 'M');
      const size = mat.length;
      const cell = Math.floor(canvas.width / (size + 8));
      const off  = Math.floor((canvas.width - cell * size) / 2);
      const ctx  = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#003366';
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (mat[r][c]) ctx.fillRect(off + c * cell, off + r * cell, cell, cell);
        }
      }
      return true;
    } catch (e) { return false; }
  }

  /* ── DOM refs ─────────────────────────────────────────────── */
  const $ = id => document.getElementById(id);

  /* ── State ────────────────────────────────────────────────── */
  let lastLink = '';

  /* ── Build wa.me link ────────────────────────────────────── */
  function buildLink(cc, num, msg) {
    const digits = (cc + num).replace(/\D/g, '');
    if (!digits || num.trim().length < 5) return '';
    return 'https://wa.me/' + digits + (msg.trim() ? '?text=' + encodeURIComponent(msg.trim()) : '');
  }

  /* ── Render output panel ──────────────────────────────────── */
  function render() {
    const cc    = ($('wa-cc') || {}).value  || '91';
    const num   = ($('wa-num') || {}).value  || '';
    const msg   = ($('wa-msg') || {}).value  || '';
    const label = ($('wa-label') || {}).value || '';
    const link  = buildLink(cc, num, msg);

    const empty  = $('wa-empty');
    const output = $('wa-output');
    if (!empty || !output) return;

    if (!link) {
      empty.classList.remove('hidden');
      output.classList.add('hidden');
      lastLink = '';
      return;
    }

    empty.classList.add('hidden');
    output.classList.remove('hidden');
    lastLink = link;

    /* Link text */
    const linkEl = $('wa-link');
    if (linkEl) { linkEl.href = link; linkEl.textContent = link; }

    /* QR */
    const canvas = $('wa-canvas');
    if (canvas) {
      drawQR(canvas, link);
      /* Label below QR */
      const labelEl = $('wa-qlabel');
      if (labelEl) {
        labelEl.textContent = label || '';
        labelEl.classList.toggle('hidden', !label.trim());
      }
    }

    /* Copy button reset */
    const copyBtn = $('wa-copy');
    if (copyBtn && copyBtn.dataset.copied) {
      copyBtn.dataset.copied = '';
      copyBtn.textContent = copyBtn.dataset.orig || 'Copy link';
    }
  }

  /* ── Wire inputs ──────────────────────────────────────────── */
  function wireInputs() {
    ['wa-cc','wa-num','wa-msg','wa-label'].forEach(id => {
      const el = $(id);
      if (el) el.addEventListener('input', render);
    });

    /* Preset message chips */
    document.querySelectorAll('#wa-presets button').forEach(btn => {
      btn.addEventListener('click', () => {
        const msgEl = $('wa-msg');
        if (!msgEl) return;
        msgEl.value = btn.dataset.msg;
        msgEl.dispatchEvent(new Event('input'));
      });
    });

    /* Copy link */
    const copyBtn = $('wa-copy');
    if (copyBtn) {
      copyBtn.dataset.orig = copyBtn.textContent;
      copyBtn.addEventListener('click', () => {
        if (!lastLink) return;
        navigator.clipboard.writeText(lastLink).then(() => {
          copyBtn.dataset.copied = '1';
          const prev = copyBtn.textContent;
          copyBtn.textContent = window.LANG === 'hi' ? 'कॉपी हो गया ✓' : 'Copied ✓';
          setTimeout(() => {
            if (copyBtn.dataset.copied) copyBtn.textContent = prev;
          }, 2000);
        }).catch(() => {
          /* Fallback for older browsers */
          const ta = document.createElement('textarea');
          ta.value = lastLink; ta.style.position = 'fixed'; ta.style.opacity = '0';
          document.body.appendChild(ta); ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          copyBtn.textContent = window.LANG === 'hi' ? 'कॉपी हो गया ✓' : 'Copied ✓';
          setTimeout(() => { copyBtn.textContent = copyBtn.dataset.orig || 'Copy link'; }, 2000);
        });
      });
    }

    /* Download QR */
    const dlBtn = $('wa-dl');
    if (dlBtn) {
      dlBtn.addEventListener('click', () => {
        const canvas = $('wa-canvas');
        if (!canvas || !lastLink) return;
        const label = ($('wa-label') || {}).value || '';
        /* Compose final image with optional label */
        const out = document.createElement('canvas');
        const pad = label.trim() ? 60 : 0;
        out.width = canvas.width; out.height = canvas.height + pad;
        const ctx = out.getContext('2d');
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, out.width, out.height);
        ctx.drawImage(canvas, 0, 0);
        if (label.trim()) {
          ctx.fillStyle = '#003366';
          ctx.font = 'bold 28px Arial, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(label.trim().slice(0, 40), out.width / 2, canvas.height + 42);
        }
        const a = document.createElement('a');
        a.href = out.toDataURL('image/png');
        a.download = 'whatsapp-qr.png';
        a.click();
      });
    }

    /* Audit lead CTA */
    const leadBtn = $('wa-lead');
    if (leadBtn) {
      leadBtn.addEventListener('click', async () => {
        if (!window.HorexForm || window.HorexForm.isBusy(leadBtn)) return;
        const contact = ($('wa-lead-contact') || {}).value || '';
        const errEl   = $('wa-lead-err');
        const okEl    = $('wa-lead-ok');
        if (!contact.trim() || (contact.trim().length < 6)) {
          if (errEl) { errEl.textContent = window.LANG === 'hi'
            ? 'कृपया सही ईमेल पता या 10 अंकों का मोबाइल नंबर लिखिए।'
            : 'Please type a valid email address or 10-digit mobile number.';
            errEl.classList.remove('hidden'); }
          return;
        }
        if (errEl) errEl.classList.add('hidden');
        window.HorexForm.busy(leadBtn, true);
        const res = await window.HorexForm.send('WhatsApp Tool Lead', {
          name: '', contact: contact.trim(), businessName: '',
          message: window.HorexForm.lines([
            ['Contact', contact.trim()],
            ['Contact Type', contact.includes('@') ? 'Email' : 'Mobile'],
            ['Tool', 'WhatsApp Link and QR Maker']
          ])
        });
        window.HorexForm.busy(leadBtn, false);
        if (!res.ok) {
          if (errEl) { errEl.textContent = window.HorexForm.ERROR_MSG; errEl.classList.remove('hidden'); }
          return;
        }
        if (errEl) errEl.classList.add('hidden');
        if (okEl)  { okEl.textContent = window.LANG === 'hi'
          ? 'धन्यवाद! हम आपसे आपके फ्री ऑडिट के बारे में संपर्क करेंगे।'
          : 'Thank you! We will contact you about your free audit.';
          okEl.classList.remove('hidden');
        if (typeof gtag === 'function') gtag('event', 'generate_lead', { form_name: 'whatsapp_tool_lead', page_location: window.location.href }); }
        const inp = $('wa-lead-contact'); if (inp) inp.value = '';
      });
    }

    /* Reset on route change */
    const prevOnView = window.onView;
    window.onView = function (v) {
      if (prevOnView) prevOnView(v);
      if (v === 'walink') render();
    };
  }

  /* ── Boot after DOM ready ──────────────────────────────────── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireInputs);
  } else {
    wireInputs();
  }
})();
