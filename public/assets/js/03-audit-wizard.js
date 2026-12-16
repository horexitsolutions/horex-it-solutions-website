/* Free audit page (/audit): hero, 8-question wizard with progress bar and animated step changes, sample report with
   SEO, speed and local competitor comparison, "Before you start" accordion, masked headings and reveal motion for #view-audit.
   Markup and CSS live in index.html (#view-audit; every rule is scoped under it and every class carries the au- prefix).
   Hidden "before" states exist only under html.au-js, which this script adds after everything is rendered,
   so if anything here fails the page stays fully visible. Reduced motion shows the final state directly.
   Questions, options, validation messages, the send payload (window.userData / window.auditData for the report page),
   the generate_lead event and the "form comes back after sending" rule behave exactly as before. */
(function () {
  var root = document.getElementById('view-audit');
  if (!root || !root.querySelector('#wizard')) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return root.querySelector(s); }, $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };

  /* class prefix: everything written below is namespaced "au-" (state classes stay plain) */
  var STATE = { 'in': 1, on: 1, open: 1, bad: 1, show: 1, cur: 1 };
  function P(h) {
    return h.replace(/class="([^"]*)"/g, function (m, c) {
      return 'class="' + c.split(/\s+/).filter(Boolean).map(function (x) { return STATE[x] ? x : 'au-' + x; }).join(' ') + '"';
    });
  }
  var hiOn = function () { return window.LANG === 'hi' && typeof HI !== 'undefined'; };

  /* ---------- option chips (a prerendered snapshot already has them, so clear first) ---------- */
  $$('[data-chips]').forEach(function (box) {
    var multi = box.hasAttribute('data-multi');
    box.innerHTML = '';
    box.dataset.opts.split('|').forEach(function (o) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'au-chip'; b.textContent = o; b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        if (!multi) $$('[data-chips="' + box.dataset.chips + '"] .au-chip').forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', multi ? b.getAttribute('aria-pressed') !== 'true' : true);
        if (box.dataset.chips === 'hasSite') $('#urlWrap').classList.toggle('open', get('hasSite')[0] === 'Yes');
        hideErr();
      });
      box.appendChild(b);
    });
  });
  var CITIES = ['Pali', 'Jaipur', 'Jodhpur', 'Udaipur', 'Kota'];
  $('#auCities').innerHTML = P(CITIES.map(function (c) { return '<button type="button" class="chip small" data-c="' + c + '" aria-pressed="false">' + c + '</button>'; }).join(''));
  function syncCity() { var v = $('#city').value.trim().toLowerCase(); $$('#auCities .au-chip').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.c.toLowerCase() === v); }); }
  $('#auCities').addEventListener('click', function (e) { var b = e.target.closest('.au-chip'); if (!b) return; $('#city').value = b.dataset.c; hideErr(); syncCity(); });
  $('#city').addEventListener('input', function () { syncCity(); hideErr(); this.classList.remove('bad'); });
  ['bname', 'url', 'name', 'mobile', 'email'].forEach(function (id) { $('#' + id).addEventListener('input', function () { hideErr(); this.classList.remove('bad'); }); });
  $('#type').addEventListener('change', function () { hideErr(); });
  $('#consent').addEventListener('change', function () { hideErr(); });

  var get = function (n) { return n === 'type' ? ($('#type').value ? [$('#type').value] : []) : $$('[data-chips="' + n + '"] .au-chip[aria-pressed="true"]').map(function (c) { return c.textContent; }); };
  var v = function (id) { return $('#' + id).value.trim(); };
  function showErr(m, el) {
    $('#auErrT').textContent = (hiOn() && HI[m]) ? HI[m] : m; $('#err').classList.add('on');
    if (el) { el.classList.remove('bad'); void el.offsetWidth; el.classList.add('bad'); el.focus({ preventScroll: true }); }
  }
  function hideErr() { $('#err').classList.remove('on'); }

  function validate(s) {
    if (s === 1) {
      if (!v('bname')) return ['Please tell us your business name.', $('#bname')];
      if (!v('city')) return ['Please tell us your city.', $('#city')];
      if (!get('type').length) return ['Please pick the kind of business.', $('#type')];
    }
    if (s === 2 && !get('sell').length) return ['Please choose how you sell.'];
    if (s === 3) {
      if (!get('hasSite').length) return ['Please choose Yes or No.'];
      if (get('hasSite')[0] === 'Yes' && !/^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(v('url'))) return ['Please type your website address, like www.yourbusiness.com.', $('#url')];
    }
    if (s === 4 && !(get('insta').length && get('fb').length && get('gmaps').length)) return ['Please answer all three questions.'];
    if (s === 5 && !get('pay').length) return ['Please tick at least one way customers pay you.'];
    if (s === 6 && !(get('enq').length && get('sales').length)) return ['Please answer both questions.'];
    if (s === 7 && !get('problem').length) return ['Please pick your biggest problem.'];
    if (s === 8) {
      if (!v('name')) return ['Please type your name.', $('#name')];
      if (!/^[6-9]\d{9}$/.test(v('mobile').replace(/[\s-]/g, '').replace(/^(\+91|0)/, ''))) return ['Please type a valid 10-digit mobile number.', $('#mobile')];
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) return ['Please type a valid email address.', $('#email')];
      if (!$('#consent').checked) return ['Please tick the box so we can email you your audit.'];
    }
    return null;
  }

  /* ---------- wizard ---------- */
  var TOTAL = 8, step = 1;
  $('#auDots').innerHTML = new Array(TOTAL + 1).join('<b></b>');
  function render(dir) {
    $$('.au-step').forEach(function (el) {
      var on = +el.dataset.step === step;
      if (on && !el.classList.contains('on')) { el.style.setProperty('--dx', (dir < 0 ? -30 : 30) + 'px'); el.classList.add('on'); }
      else if (!on) el.classList.remove('on');
    });
    var p = Math.round(step / TOTAL * 100);
    $('#bar').style.transform = 'scaleX(' + (step / TOTAL) + ')'; $('#pct').textContent = p + '%'; $('#auTrack').setAttribute('aria-valuenow', p);
    $('#qLabel').textContent = hiOn() ? 'सवाल ' + step + ' / ' + TOTAL : 'Question ' + step + ' of ' + TOTAL;
    $$('#auDots b').forEach(function (b, i) { b.classList.toggle('on', i < step); b.classList.toggle('cur', i === step - 1); });
    $('#back').classList.toggle('show', step > 1); $('#next').hidden = step === TOTAL; $('#submit').hidden = step !== TOTAL;
    hideErr();
  }
  function go(d) {
    if (d > 0) { var m = validate(step); if (m) return showErr(m[0], m[1]); }
    step = Math.min(TOTAL, Math.max(1, step + d)); render(d);
    var w = $('#wizard'), r = w.getBoundingClientRect(); if (r.top < 70) w.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
  }
  $('#next').addEventListener('click', function () { go(1); });
  $('#back').addEventListener('click', function () { go(-1); });
  $('#form').addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'checkbox') { e.preventDefault(); step < TOTAL ? go(1) : $('#submit').click(); }
  });

  /* after a successful send the wizard is replaced by the "Thank you" panel; coming back to this page restores the form */
  function auditDone(on) { $('#auBody').hidden = on; $('#done').classList.toggle('on', on); window.__auditShown = on; }
  var prevOnView = window.onView;
  window.onView = function (view) { if (prevOnView) prevOnView(view); if (view === 'audit' && window.__auditShown) { auditDone(false); render(1); } };

  $('#submit').addEventListener('click', async function () {
    var btn = $('#submit'); if (HorexForm.isBusy(btn)) return;
    var m = validate(8); if (m) return showErr(m[0], m[1]);
    var data = { business: v('bname'), city: v('city'), type: get('type')[0], sell: get('sell')[0], hasWebsite: get('hasSite')[0], website: v('url'),
      instagram: get('insta')[0], facebook: get('fb')[0], googleMaps: get('gmaps')[0], payments: get('pay'), enquiries: get('enq')[0], sales: get('sales')[0],
      problem: get('problem')[0], name: v('name'), mobile: v('mobile'), email: v('email'), consent: $('#consent').checked };
    hideErr(); HorexForm.busy(btn, true);
    var res = await HorexForm.send('Free Audit', {
      name: data.name, contact: HorexForm.contact(data.mobile, data.email), businessName: data.business,
      message: HorexForm.lines([['Name', data.name], ['Business Name', data.business], ['City', data.city], ['Business Type', data.type], ['How They Sell', data.sell],
        ['Has Website', data.hasWebsite], ['Website Address', data.website], ['Instagram', data.instagram], ['Facebook', data.facebook], ['Google Maps Listing', data.googleMaps],
        ['Payments Accepted', data.payments], ['Enquiries Per Month', data.enquiries], ['Monthly Sales', data.sales], ['Biggest Problem', data.problem],
        ['Mobile', data.mobile], ['Email', data.email], ['OK To Email The Audit', data.consent]])
    });
    HorexForm.busy(btn, false);
    if (!res.ok) return showErr(HorexForm.ERROR_MSG);
    $('#doneName').textContent = data.name.split(' ')[0]; $('#doneBiz').textContent = data.business; $('#doneMail').textContent = data.email;
    window.userData = window.auditData = data; auditDone(true);
    if (typeof gtag === 'function') gtag('event', 'generate_lead', { form_name: 'free_audit', page_location: window.location.href });
    $('#wizard').scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
  });
  $('#auAgain').addEventListener('click', function () {
    auditDone(false);
    $$('#form input[type=text],#form input[type=tel],#form input[type=email]').forEach(function (i) { i.value = ''; });
    $('#type').selectedIndex = 0; $('#consent').checked = false;
    $$('#form .au-chip').forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
    $('#urlWrap').classList.remove('open'); step = 1; render(-1);
  });

  /* ---------- sample report ---------- */
  var sbtn = $('#sampleBtn');
  sbtn.addEventListener('click', function () {
    var s = $('#sample'), o = !s.classList.contains('open'); s.classList.toggle('open', o); sbtn.setAttribute('aria-expanded', o);
    sbtn.textContent = o ? 'Hide the sample report ↑' : 'See a sample report first →';
    if (hiOn() && window.applyLang) window.applyLang();
    if (o && !RM) setTimeout(function () { var r = s.getBoundingClientRect(); if (r.bottom > innerHeight - 10) window.scrollBy({ top: r.bottom - innerHeight + 30, behavior: 'smooth' }); }, 350);
  });

  /* ---------- FAQ (FAQPage JSON-LD is built from this markup by 21-schema.js) ---------- */
  var FAQ = [['Will you post or change anything without asking me?', 'No. Nothing goes live without your OK. The audit only looks at your public presence.'], ['Is my data safe?', 'We use your details only to send your audit and to answer your questions about it.'], ['What if I do not like what you make?', 'Just tell us what to change. You get a clear written price first, and work starts only after you say yes.'], ['Do I need technical skills?', 'Not at all! Tell us about your business in simple words, and we handle all the tech work.'], ['Can I cancel?', 'Yes. The audit is free, and nothing starts until you say yes.']];
  var plus = '<span class="pl"><svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10" stroke="#007D3B" stroke-width="2" stroke-linecap="round"/><path d="M7 2v10" stroke="#007D3B" stroke-width="2" stroke-linecap="round"/></svg></span>';
  $('#faqs').innerHTML = P(FAQ.map(function (f, i) {
    return '<div class="faq rv' + (i === 0 ? ' open' : '') + '" style="--d:' + i + '"><button type="button" aria-expanded="' + (i === 0) + '" aria-controls="auFb' + i + '"><span>' + f[0] + '</span>' + plus + '</button><div class="body" id="auFb' + i + '" role="region"><div><p>' + f[1] + '</p></div></div></div>';
  }).join(''));
  $('#faqs').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var f = b.parentNode, o = !f.classList.contains('open');
    $$('#faqs .au-faq').forEach(function (x) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
    if (o) { f.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
  });

  /* ---------- masked headings (Hindi swaps them for plain text, see auLang) ---------- */
  function maskify(h) {
    if (h.getAttribute('data-masked')) return;
    var t = h.getAttribute('data-en') || h.textContent.trim().replace(/\s+/g, ' ');
    h.setAttribute('data-en', t); h.setAttribute('data-masked', '1'); h.setAttribute('aria-label', t);
    h.textContent = '';
    t.split(' ').forEach(function (x, k) {
      var o = document.createElement('span'); o.className = 'au-w'; o.setAttribute('aria-hidden', 'true');
      var i = document.createElement('span'); i.style.setProperty('--k', k); i.textContent = x; o.appendChild(i); h.appendChild(o); h.appendChild(document.createTextNode(' '));
    });
  }
  $$('.au-mk').forEach(maskify);

  /* ---------- reveal on scroll ---------- */
  var els = $$('.au-mk,.au-rv');
  try {
    if (RM || !('IntersectionObserver' in window)) els.forEach(function (e) { e.classList.add('in'); });
    else {
      var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
      els.forEach(function (e) { io.observe(e); });
    }
    document.documentElement.classList.add('au-js');
  } catch (err) { document.documentElement.classList.remove('au-js'); }

  /* hero card tilts with the pointer (fine pointers only) */
  var hero = $('.au-hero'), fr = $('.au-frame svg.au-main');
  if (!RM && hero && fr && window.matchMedia('(hover:hover)').matches) {
    hero.addEventListener('pointermove', function (e) { var r = fr.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; fr.style.setProperty('--ry', (Math.max(-.7, Math.min(.7, x)) * 9) + 'deg'); fr.style.setProperty('--rx', (Math.max(-.7, Math.min(.7, y)) * -7) + 'deg'); });
    hero.addEventListener('pointerleave', function () { fr.style.setProperty('--ry', '0deg'); fr.style.setProperty('--rx', '0deg'); });
  }

  render(1);

  /* the language switcher calls this after every text change; render() hides the error box, so keep a visible one visible */
  window.auditRender = function () { var err = $('#err').classList.contains('on'); render(1); if (err) $('#err').classList.add('on'); };

  /* ---------- Hindi: called by the language switcher in 19-language-and-router.js ---------- */
  window.auLang = function (hi) {
    $$('.au-mk').forEach(function (el) {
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
