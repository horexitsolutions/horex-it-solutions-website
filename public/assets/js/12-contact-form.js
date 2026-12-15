/* Contact page (/contact): request form with 15 service chips (pick up to 3), city quick-fill, Pali hub map,
   note drawer, live summary, masked headings and reveal motion for #view-contact.
   Markup and CSS live in index.html (#view-contact; every rule is scoped under it and every class carries the cx- prefix).
   Hidden "before" states exist only under html.cx-js, which this script adds after everything is rendered,
   so if anything here fails the page stays fully visible. Reduced motion shows the final state directly.
   Sending, validation messages, the generate_lead event, the admin-editable email and the "fresh form on return" rule
   behave exactly as before. */
(function () {
  var root = document.getElementById('view-contact');
  if (!root || !root.querySelector('#ct-form')) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return root.querySelector(s); };

  /* class prefix: everything written below is namespaced "cx-" (state classes stay plain) */
  var STATE = { 'in': 1, on: 1, open: 1, bad: 1, bump: 1, full: 1, dis: 1, off: 1 };
  function P(h) {
    return h.replace(/class="([^"]*)"/g, function (m, c) {
      return 'class="' + c.split(/\s+/).filter(Boolean).map(function (x) { return STATE[x] ? x : 'cx-' + x; }).join(' ') + '"';
    });
  }

  /* ---------- contact email: admin setting (hx_settings) first, else the default ---------- */
  var CONTACT_EMAIL_DEFAULT = 'hello@horexitsolutions.com';
  function getContactEmail() {
    try { var s = JSON.parse(localStorage.getItem('hx_settings') || '{}'); return (s.email || '').trim() || CONTACT_EMAIL_DEFAULT; }
    catch (e) { return CONTACT_EMAIL_DEFAULT; }
  }
  function renderCtEmail() {
    var email = getContactEmail(), a = $('#ct-email-link'), n = $('#ct-email-none');
    if (email) { a.hidden = false; a.href = 'mailto:' + email; a.textContent = email; n.hidden = true; }
    else { a.hidden = true; n.hidden = false; }
  }
  window.renderCtEmail = renderCtEmail; /* exposed for the admin panel live update */
  renderCtEmail();

  /* ---------- toast ---------- */
  var tt, toastEl = $('#cxToast');
  function toast(m) { toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove('on'); }, 2400); }

  /* ---------- jump links ---------- */
  [].forEach.call(root.querySelectorAll('[data-cx-jump]'), function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      var t = document.getElementById(a.getAttribute('data-cx-jump'));
      if (t) t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
    });
  });

  /* ---------- cities + Pali hub map ---------- */
  var CITIES = ['Pali', 'Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer', 'Bikaner', 'Alwar', 'Sikar'];
  var POS = { Pali: [46, 64], Jodhpur: [24, 46], Bikaner: [20, 14], Sikar: [56, 16], Alwar: [84, 20], Jaipur: [76, 42], Ajmer: [56, 42], Kota: [80, 76], Udaipur: [34, 88] };
  var map = $('#cxMap'), lines = $('#cxMapLines'), ls = '', mi = 0;
  [].forEach.call(map.querySelectorAll('.cx-city'), function (n) { n.parentNode.removeChild(n); }); /* a prerendered snapshot already has them */
  CITIES.forEach(function (c) {
    var p = POS[c], hub = c === 'Pali';
    if (!hub) ls += '<line class="cx-dash" x1="' + POS.Pali[0] + '" y1="' + POS.Pali[1] * .72 + '" x2="' + p[0] + '" y2="' + p[1] * .72 + '" stroke="#009A49" stroke-width=".5" stroke-dasharray="1.6 1.6" opacity=".75" vector-effect="non-scaling-stroke"/>';
    var b = document.createElement('button'); b.type = 'button'; b.className = 'cx-city' + (hub ? ' cx-hub' : ''); b.dataset.c = c; b.textContent = c;
    b.style.left = p[0] + '%'; b.style.top = p[1] + '%'; b.style.setProperty('--i', mi++);
    if (hub) b.setAttribute('aria-label', 'Pali, our base');
    map.appendChild(b);
  });
  lines.innerHTML = ls;

  /* ---------- form ---------- */
  var OPTS = [['website', 'Website'], ['app', 'App'], ['uiux', 'UI/UX Design'], ['gbp', 'Google Business Profile'], ['seo', 'SEO'], ['meta', 'Meta Ads'], ['social', 'Social Media'], ['chatbot', 'Chatbot'], ['whatsapp', 'WhatsApp Agent'], ['voice', 'Voice Agent'], ['followup', 'Lead Follow-up'], ['booking', 'Booking and reminders'], ['invoices', 'Invoices and payment reminders'], ['orders', 'Online orders'], ['dash', 'Dashboards']];
  var MAX = 3, sel = [], done = false;
  $('#ct-pills').innerHTML = P(OPTS.map(function (o) { return '<button type="button" class="chip" data-id="' + o[0] + '" aria-pressed="false">' + o[1] + '</button>'; }).join(''));
  $('#ct-cities').innerHTML = P(CITIES.map(function (c) { return '<button type="button" class="chip small" data-c="' + c + '" aria-pressed="false">' + c + '</button>'; }).join(''));
  var val = function (id) { return $(id).value.trim(); };
  function setS(id, t) { var e = $('#ct-s-' + id); e.textContent = t || '—'; e.classList.toggle('cx-empty', !t); }
  function mobileOk() { return /^[6-9]\d{9}$/.test(val('#ct-mobile').replace(/[\s-]/g, '').replace(/^(\+91|0)/, '')); }
  function render() {
    [].forEach.call(root.querySelectorAll('#ct-pills .cx-chip'), function (b) { var on = sel.indexOf(b.dataset.id) > -1; b.setAttribute('aria-pressed', on); b.classList.toggle('dis', !on && sel.length >= MAX); });
    var c = $('#ct-count'); c.textContent = sel.length + '/' + MAX; c.classList.toggle('full', sel.length >= MAX);
    c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
    var city = val('#ct-city');
    [].forEach.call(root.querySelectorAll('#ct-cities .cx-chip'), function (b) { b.setAttribute('aria-pressed', b.dataset.c.toLowerCase() === city.toLowerCase()); });
    [].forEach.call(map.querySelectorAll('.cx-city'), function (m) { m.classList.toggle('on', !m.classList.contains('cx-hub') && m.dataset.c.toLowerCase() === city.toLowerCase()); });
    var names = {}; OPTS.forEach(function (o) { names[o[0]] = o[1]; });
    setS('name', val('#ct-name')); setS('mobile', val('#ct-mobile')); setS('city', city);
    setS('needs', sel.map(function (k) { return names[k]; }).join(', ')); setS('budget', $('#ct-budget').value); setS('start', $('#ct-start').value);
    var n = [val('#ct-name') !== '', mobileOk(), city !== ''].filter(Boolean).length;
    var pt = n + ' of 3 required'; $('#ct-progT').textContent = (window.LANG === 'hi' && typeof HI !== 'undefined' && HI[pt]) || pt; $('#ct-progB').style.transform = 'scaleX(' + (n / 3) + ')';
  }
  function showErr(m, el) {
    $('#ct-errT').textContent = m; $('#ct-err').classList.add('on');
    if (el) { el.classList.remove('bad'); void el.offsetWidth; el.classList.add('bad'); el.focus(); }
  }
  function hideErr() { $('#ct-err').classList.remove('on'); }
  $('#ct-pills').addEventListener('click', function (e) {
    var b = e.target.closest('.cx-chip'); if (!b) return;
    var id = b.dataset.id, i = sel.indexOf(id); hideErr();
    if (i > -1) { sel.splice(i, 1); $('#ct-limit').classList.remove('on'); }
    else if (sel.length >= MAX) { $('#ct-limit').classList.add('on'); var c = $('#ct-count'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); return; }
    else sel.push(id);
    render();
  });
  $('#ct-cities').addEventListener('click', function (e) { var b = e.target.closest('.cx-chip'); if (!b) return; $('#ct-city').value = b.dataset.c; hideErr(); render(); });
  map.addEventListener('click', function (e) {
    var b = e.target.closest('.cx-city'); if (!b || b.classList.contains('cx-hub')) return;
    $('#ct-city').value = b.dataset.c; render();
    toast(b.dataset.c + ' ' + (window.LANG === 'hi' ? 'फ़ॉर्म में जोड़ दिया गया' : 'added to the form'));
  });
  ['#ct-name', '#ct-mobile', '#ct-city', '#ct-biz', '#ct-note'].forEach(function (s) {
    $(s).addEventListener('input', function () { hideErr(); $(s).classList.remove('bad'); render(); });
  });
  ['#ct-budget', '#ct-start'].forEach(function (s) { $(s).addEventListener('change', render); });
  $('#ct-noteBtn').addEventListener('click', function () {
    var d = $('#ct-drawer'), o = !d.classList.contains('open');
    d.classList.toggle('open', o); this.textContent = o ? '− Hide note' : '+ Add a note'; this.setAttribute('aria-expanded', o);
    if (o) setTimeout(function () { $('#ct-note').focus({ preventScroll: true }); }, RM ? 0 : 350);
    if (window.LANG === 'hi' && window.applyLang) window.applyLang();
  });
  $('#ct-go').addEventListener('click', async function () {
    var btn = $('#ct-go'); if (HorexForm.isBusy(btn)) return;
    if (!val('#ct-name')) return showErr('Please type your name.', $('#ct-name'));
    if (!mobileOk()) return showErr('Please type a valid 10-digit mobile number.', $('#ct-mobile'));
    if (!val('#ct-city')) return showErr('Please tell us your city.', $('#ct-city'));
    if (!sel.length && !val('#ct-note')) return showErr('Please tick a service or tell us about your project.');
    var names = {}; OPTS.forEach(function (o) { names[o[0]] = o[1]; });
    var data = { name: val('#ct-name'), mobile: val('#ct-mobile'), business: val('#ct-biz'), city: val('#ct-city'), services: sel.map(function (id) { return names[id]; }), budget: $('#ct-budget').value, start: $('#ct-start').value, note: val('#ct-note') };
    hideErr(); HorexForm.busy(btn, true);
    var res = await HorexForm.send('Contact', {
      name: data.name, contact: data.mobile, businessName: data.business,
      message: HorexForm.lines([['Name', data.name], ['Mobile', data.mobile], ['Business Name', data.business], ['City', data.city], ['Services', data.services],
        ['Budget', data.budget], ['When To Start', data.start], ['Note', data.note]])
    });
    HorexForm.busy(btn, false);
    if (!res.ok) return showErr(HorexForm.ERROR_MSG);
    window.contactData = data;
    $('#ct-doneName').textContent = data.name.split(' ')[0]; $('#ct-body').classList.add('off'); $('#ct-done').classList.add('on'); done = true;
    $('#cxFormc').scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
    if (typeof gtag === 'function') gtag('event', 'generate_lead', { form_name: 'contact', page_location: window.location.href });
  });
  function freshForm() {
    done = false; $('#ct-done').classList.remove('on'); $('#ct-body').classList.remove('off');
    ['#ct-name', '#ct-mobile', '#ct-biz', '#ct-city', '#ct-note'].forEach(function (s) { $(s).value = ''; });
    $('#ct-budget').value = ''; $('#ct-start').value = ''; sel.length = 0; $('#ct-limit').classList.remove('on'); hideErr();
    $('#ct-drawer').classList.remove('open'); $('#ct-noteBtn').textContent = '+ Add a note'; $('#ct-noteBtn').setAttribute('aria-expanded', 'false'); render();
  }
  $('#ct-again').addEventListener('click', freshForm);

  /* ---------- masked headings (Hindi swaps them for plain text, see cxLang) ---------- */
  function maskify(h) {
    if (h.getAttribute('data-masked')) return;
    var t = h.getAttribute('data-en') || h.textContent.trim().replace(/\s+/g, ' ');
    h.setAttribute('data-en', t); h.setAttribute('data-masked', '1'); h.setAttribute('aria-label', t);
    h.textContent = '';
    t.split(' ').forEach(function (x, k) {
      var o = document.createElement('span'); o.className = 'cx-w'; o.setAttribute('aria-hidden', 'true');
      var i = document.createElement('span'); i.style.setProperty('--k', k); i.textContent = x; o.appendChild(i); h.appendChild(o); h.appendChild(document.createTextNode(' '));
    });
  }
  [].forEach.call(root.querySelectorAll('.cx-mk'), maskify);

  /* ---------- reveal on scroll ---------- */
  var els = [].slice.call(root.querySelectorAll('.cx-mk,.cx-rv'));
  try {
    if (RM || !('IntersectionObserver' in window)) els.forEach(function (e) { e.classList.add('in'); });
    else {
      var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
      els.forEach(function (e) { io.observe(e); });
    }
    if (RM) [].forEach.call(root.querySelectorAll('animateMotion'), function (a) { a.parentNode.removeChild(a); });
    document.documentElement.classList.add('cx-js');
  } catch (err) { document.documentElement.classList.remove('cx-js'); }


  /* ---------- extra motion: form fields stagger in, hero card tilts with the pointer ---------- */
  if (!RM && 'IntersectionObserver' in window) {
    var fc = $('#cxFormc');
    [].forEach.call(fc.querySelectorAll('#ct-body>*'), function (e, i) { e.style.setProperty('--n', i); });
    var fo = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { fc.classList.add('cx-stg'); setTimeout(function () { fc.classList.remove('cx-stg'); }, 1900); fo.disconnect(); } }); }, { threshold: .15 });
    fo.observe(fc);
    var hero = $('.cx-hero'), fr = $('.cx-frame svg.cx-main');
    if (hero && fr && window.matchMedia('(hover:hover)').matches) {
      hero.addEventListener('pointermove', function (e) { var r = fr.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; fr.style.setProperty('--ry', (Math.max(-.7, Math.min(.7, x)) * 9) + 'deg'); fr.style.setProperty('--rx', (Math.max(-.7, Math.min(.7, y)) * -7) + 'deg'); });
      hero.addEventListener('pointerleave', function () { fr.style.setProperty('--ry', '0deg'); fr.style.setProperty('--rx', '0deg'); });
    }
  }

  render();

  /* router hooks: a fresh form when coming back after sending, and the admin/quote re-render chain */
  var prevView = window.onView;
  window.onView = function (v) {
    if (prevView) prevView(v);
    if (v === 'contact' && done) freshForm();
  };
  var prevRender = window.quoteRender;
  window.quoteRender = function () { if (prevRender) prevRender(); render(); renderCtEmail(); };

  /* ---------- Hindi: called by the language switcher in 19-language-and-router.js ---------- */
  window.cxLang = function (hi) {
    [].slice.call(root.querySelectorAll('.cx-mk')).forEach(function (el) {
      var en = el.getAttribute('data-en') || el.textContent;
      if (hi) {
        var h = (typeof HI !== 'undefined') && HI[en.replace(/\s+/g, ' ').trim()];
        if (h && el.getAttribute('data-hi-on') !== '1') { el.setAttribute('data-hi-on', '1'); el.removeAttribute('data-masked'); el.removeAttribute('aria-label'); el.textContent = h; el.classList.add('in'); }
      } else if (el.getAttribute('data-hi-on') === '1') {
        el.removeAttribute('data-hi-on'); el.removeAttribute('data-masked'); el.textContent = en; maskify(el); el.classList.add('in');
      }
    });
  };
})();
