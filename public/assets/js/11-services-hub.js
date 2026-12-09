/* Services hub (/services): service groups, group filter, FAQ accordion and motion for #view-services.
   Markup and CSS live in index.html (#view-services, every rule scoped under it, classes prefixed sv-).
   Hidden "before" states exist only under html.sv-js, which this script adds after everything is rendered,
   so if anything here fails the page stays fully visible. Reduced motion shows the final state directly. */
(function () {
  var groupsEl = document.getElementById('hubLists'), tabsEl = document.getElementById('svTabs');
  if (!groupsEl || !tabsEl) return;
  var root = document.getElementById('view-services');
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var IC = {
    web: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18M7 21h10"/>',
    app: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    map: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/>',
    ux: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    seo: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
    ads: '<path d="M4 10v4l10 4V6z"/><path d="M14 9.5a3 3 0 0 1 0 5M7 14l1 5"/>',
    soc: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.8"/><circle cx="17" cy="7" r=".6"/>',
    bot: '<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 7V4M9 12.5h.01M15 12.5h.01M9.5 16h5"/>',
    wa: '<path d="M4 20l1.4-4.2A8 8 0 1 1 8.3 18.7z"/><path d="M9 9.5c.4 2.4 2.2 4.2 4.6 4.8l1.2-1.3-2-1-.8.7"/>',
    voice: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    follow: '<path d="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5"/>',
    book: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    inv: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    ord: '<path d="M5 7h14l-1.5 11h-11z"/><path d="M9 7a3 3 0 0 1 6 0"/>',
    dash: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'
  };
  /* [route, icon, title, text, has "Learn more" page, has free demo button] */
  var LISTS = [
    ['Get Online', 'A credible online presence, built to convert.', [
      ['website', 'web', 'Custom website', 'A fast, mobile-friendly business website for shops, clinics and institutes that builds trust and brings inquiries.', 1, 1],
      ['app', 'app', 'Mobile app', 'Mobile app development in Pali: an Android and iOS app for customer booking or ordering.', 1],
      ['gbp', 'map', 'Google Maps and Business Profile', 'Be the trusted name on Google Maps in Pali and across Rajasthan.', 1],
      ['uiux', 'ux', 'UI/UX design', 'Clean, easy-to-use website and app design that gets visitors to take action.', 1]]],
    ['Get Customers', 'Reach the right buyers on Google, Instagram and Facebook.', [
      ['seo', 'seo', 'Website SEO and free audit', 'A free website SEO audit and speed checkup, so people ready to buy can find you on Google.', 1],
      ['meta', 'ads', 'Meta ads', 'Instagram and Facebook ads built to bring qualified leads.', 1],
      ['social', 'soc', 'Social media', 'A steady brand presence, planned and published for you.', 1]]],
    ['Talk to customers automatically', 'Every lead answered fast, at any hour.', [
      ['chatbot', 'bot', 'AI chatbot', 'A WhatsApp AI chatbot that answers customer questions and collects inquiries on your website too.', 1],
      ['whatsapp', 'wa', 'WhatsApp agent', 'Replies to customers on WhatsApp for you.', 1],
      ['voice', 'voice', 'Voice agent', 'Calls and follows up leads in their own language.', 1]]],
    ['Save time', 'Let software handle the daily routine.', [
      ['followup', 'follow', 'Lead follow-up', 'Every enquiry gets a reply without you chasing.', 1],
      ['booking', 'book', 'Booking and reminders', 'Customers book alone and never forget.', 1],
      ['invoices', 'inv', 'Invoices and payment reminders', 'Bills go out and dues get chased for you.', 0],
      ['orders', 'ord', 'Online orders', 'Take orders from your site or WhatsApp.', 0],
      ['dash', 'dash', 'Dashboards', 'See sales and leads on one screen.', 1]]]
  ];
  var total = LISTS.reduce(function (n, g) { return n + g[2].length; }, 0);
  var cur = 'all';

  /* tabs: "All services" plus one per group */
  var tdef = [['all', 'All services', total]].concat(LISTS.map(function (g, i) { return [String(i), g[0], g[2].length]; }));
  tabsEl.innerHTML = tdef.map(function (t, i) {
    return '<button class="sv-tab" role="tab" type="button" data-k="' + t[0] + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + t[1] + '<em>' + t[2] + '</em></button>';
  }).join('');

  /* groups and cards (Learn more and demo links keep data-go; quote buttons keep data-pick, handled in 06-website-page.js) */
  groupsEl.innerHTML = LISTS.map(function (g, n) {
    return '<section class="sv-grp" data-g="' + n + '" aria-labelledby="svg' + n + '"><div class="sv-group-h sv-rv"><span class="sv-num">' + (n + 1) + '</span><div><h2 id="svg' + n + '">' + g[0] + '</h2><p>' + g[1] + '</p></div></div><div class="sv-grid">' +
      g[2].map(function (i, k) {
        var low = i[2].toLowerCase();
        return '<article class="sv-card sv-cardin" style="--i:' + k + '"><span class="sv-ico" aria-hidden="true"><svg viewBox="0 0 24 24">' + IC[i[1]] + '</svg></span><h3>' + i[2] + '</h3><p>' + i[3] + '</p><div class="sv-acts">' +
          (i[4] ? '<a href="/' + i[0] + '" data-go="' + i[0] + '" class="sv-more">Learn more<span class="sv-sr"> about ' + low + '</span></a>' : '') +
          (i[5] ? '<a href="/demo" data-go="demo" class="sv-btn sv-btn-line sv-btn-sm">Get a free demo website</a>' : '') +
          '<button type="button" data-pick="' + i[0] + '" class="sv-btn sv-btn-em sv-btn-sm">Get a quote</button></div></article>';
      }).join('') + '</div></section>';
  }).join('');

  /* FAQ accordion (smooth height through grid rows) */
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-sv-faq] .sv-faq > button'); if (!b) return;
    var f = b.parentElement; b.setAttribute('aria-expanded', f.classList.toggle('open'));
  });

  /* masked headings: one span per word. Hindi swaps them for plain text (svLang below) */
  function maskify(h) {
    if (h.getAttribute('data-masked')) return;
    var t = h.getAttribute('data-en') || h.textContent.trim().replace(/\s+/g, ' ');
    h.setAttribute('data-en', t); h.setAttribute('data-masked', '1'); h.setAttribute('aria-label', t);
    h.textContent = '';
    t.split(' ').forEach(function (w, k) {
      var o = document.createElement('span'); o.className = 'sv-w'; o.setAttribute('aria-hidden', 'true'); o.style.setProperty('--k', k);
      var i = document.createElement('i'); i.textContent = w; o.appendChild(i); h.appendChild(o); h.appendChild(document.createTextNode(' '));
    });
  }
  var mh = [].slice.call(root.querySelectorAll('.sv-mh'));
  mh.forEach(maskify);

  /* sticky filter sits under the site header */
  function setTop() {
    var hd = document.querySelector('header'), top = 0;
    if (hd) { var p = getComputedStyle(hd).position; if (p === 'sticky' || p === 'fixed') top = hd.getBoundingClientRect().height; }
    root.style.setProperty('--sv-top', Math.round(top + 8) + 'px');
  }
  setTop(); window.addEventListener('resize', setTop);

  /* reveal on scroll */
  function settle(el) { if (el.classList.contains('sv-cardin') || el.classList.contains('sv-clip')) setTimeout(function () { el.classList.add('done'); }, 1700); }
  function show(el) { if (el.classList.contains('in')) return; el.classList.add('in'); settle(el); }
  var els = [].slice.call(root.querySelectorAll('.sv-mh,.sv-rv,.sv-cardin,.sv-clip'));
  try {
    if (RM || !('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('in', 'done'); });
    } else {
      var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { show(en.target); io.unobserve(en.target); } }); }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
      els.forEach(function (e) { io.observe(e); });
    }
    document.documentElement.classList.add('sv-js');
  } catch (err) { document.documentElement.classList.remove('sv-js'); }

  /* filter by group */
  function setFilter(k, focus) {
    cur = k;
    [].forEach.call(tabsEl.querySelectorAll('.sv-tab'), function (t) { var on = t.getAttribute('data-k') === k; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); });
    [].forEach.call(groupsEl.querySelectorAll('.sv-grp'), function (s) {
      var vis = k === 'all' || s.getAttribute('data-g') === k; s.hidden = !vis;
      if (!vis || RM) return;
      var cs = s.querySelectorAll('.sv-cardin'), hd = s.querySelector('.sv-group-h');
      [].forEach.call(cs, function (c) { c.classList.remove('in', 'done'); }); hd.classList.remove('in');
      void s.offsetWidth;
      hd.classList.add('in'); [].forEach.call(cs, function (c) { c.classList.add('in'); settle(c); });
    });
    if (k !== 'all') {
      var y = groupsEl.getBoundingClientRect().top + window.pageYOffset - (parseInt(root.style.getPropertyValue('--sv-top'), 10) || 0) - 72;
      window.scrollTo({ top: Math.max(0, y), behavior: RM ? 'auto' : 'smooth' });
    }
  }
  tabsEl.addEventListener('click', function (e) { var t = e.target.closest('.sv-tab'); if (t) setFilter(t.getAttribute('data-k')); });
  tabsEl.addEventListener('keydown', function (e) {
    var ks = tdef.map(function (t) { return t[0]; }), i = ks.indexOf(cur), n = -1;
    if (e.key === 'ArrowRight') n = (i + 1) % ks.length; else if (e.key === 'ArrowLeft') n = (i - 1 + ks.length) % ks.length; else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = ks.length - 1;
    if (n > -1) { e.preventDefault(); setFilter(ks[n], true); }
  });

  /* Hindi: called by the language switcher in 19-language-and-router.js. Masked headings are plain text in Hindi. */
  window.svLang = function (hi) {
    mh.forEach(function (el) {
      var en = el.getAttribute('data-en') || el.textContent;
      if (hi) {
        var h = (typeof HI !== 'undefined') && HI[en.replace(/\s+/g, ' ').trim()];
        if (h && el.getAttribute('data-hi-on') !== '1') { el.setAttribute('data-hi-on', '1'); el.removeAttribute('data-masked'); el.removeAttribute('aria-label'); el.textContent = h; el.classList.add('in'); }
      } else if (el.getAttribute('data-hi-on') === '1') {
        el.removeAttribute('data-hi-on'); el.removeAttribute('data-masked'); el.textContent = en; maskify(el); el.classList.add('in');
      }
    });
  };
  /* printing: show every group and open every answer (CSS handles the rest) */
  window.addEventListener('beforeprint', function () { [].forEach.call(groupsEl.querySelectorAll('.sv-grp'), function (s) { s.hidden = false; }); });
  window.addEventListener('afterprint', function () { [].forEach.call(groupsEl.querySelectorAll('.sv-grp'), function (s) { s.hidden = !(cur === 'all' || s.getAttribute('data-g') === cur); }); });
})();
