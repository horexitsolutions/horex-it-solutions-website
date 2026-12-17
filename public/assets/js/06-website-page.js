/* Custom web development page (/website): hero, quick answers, six niche cards, benefits, process and FAQ for #view-website.
   Markup and CSS live in index.html (#view-website; every rule is scoped under it and every class carries the ws- prefix).
   Hidden "before" states exist only under html.ws-js, which this script adds after everything is set up, so if anything here
   fails the page stays fully visible. The hero is never hidden. Reveal uses IntersectionObserver with a 2500ms fallback that
   starts when the page is shown; reduced motion shows the final state directly.
   FAQPage / Service / HowTo / BreadcrumbList JSON-LD is built from the visible page by 21-schema.js (HXSchema.sync).
   The data-pick buttons (quote form, demo page) work exactly as before. */
(function () {
  var root = document.getElementById('view-website');
  if (!root || !root.querySelector('#wsFaq')) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return root.querySelector(s); }, $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var STATE = { 'in': 1, open: 1, on: 1 };
  function P(h) {
    return h.replace(/class="([^"]*)"/g, function (m, c) {
      return 'class="' + c.split(/\s+/).filter(Boolean).map(function (x) { return STATE[x] ? x : 'ws-' + x; }).join(' ') + '"';
    });
  }
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var FAQ=[
  ['Can I try before I decide?','Yes. You can request a free demo website first. Share a few details about your business and you get a sample made for you, so you can see how your site could look before you commit to anything.'],
  ['Will I be able to change things later?','Yes. You can ask us to update text, photos, prices and pages whenever your business changes, and we will tell you clearly how updates work before the site goes live.'],
  ['Is the domain mine?','Yes. Your domain and hosting are registered in your own name, so the website always belongs to you.'],
  ['Will my website show up on Google?','We build every site with clean structure, fast mobile loading and proper page titles so Google can understand it. Rankings depend on competition and time, so no honest developer can promise a position, but we set your site up the right way from day one.'],
  ['Shop website banwana hai: what do I need to start?','Just your shop name, city, what you sell, a few photos and your phone or WhatsApp number. Share these on the Build my website form or message us on WhatsApp +91 9414122762, and we will guide you through the rest.'],
  ['Can you make just a landing page?','Yes. A single, focused landing page for one offer or campaign is a good starting point. It can grow into a full website later.']
  ];

  /* FAQ accordion (rebuilt from scratch each time, so the pre-rendered snapshot never doubles up) */
  var f = $('#wsFaq');
  f.innerHTML = P(FAQ.map(function (x, i) {
    return '<div class="q rv" style="--i:' + (i % 3) + '"><h3><button type="button" aria-expanded="false" aria-controls="wsA' + i + '"><span>' + esc(x[0]) + '</span><span class="pm" aria-hidden="true"></span></button></h3><div class="body" id="wsA' + i + '" role="region"><div><p>' + esc(x[1]) + '</p></div></div></div>';
  }).join(''));
  $$('#wsFaq .ws-q button').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = b.closest('.ws-q'), o = !q.classList.contains('open');
      $$('#wsFaq .ws-q.open').forEach(function (x) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (o) { q.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* scroll reveal: hero is never hidden; the 2500ms fallback shows everything once the page is on screen */
  var items = $$('.ws-rv,.ws-steps'), done = false, armed = false;
  function showAll() { if (done) return; done = true; items.forEach(function (e) { e.classList.add('in'); }); }
  function visible() { return !root.classList.contains('hidden'); }
  function arm() { if (armed || done) return; armed = true; setTimeout(showAll, 2500); }
  if (RM || !('IntersectionObserver' in window)) { showAll(); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (e) { io.observe(e); });
    try { document.documentElement.classList.add('ws-js'); } catch (e) { document.documentElement.classList.remove('ws-js'); }
    if (visible()) arm();
    var prevOnView = window.onView;
    window.onView = function (view) { if (prevOnView) prevOnView(view); if (view === 'website') arm(); };
  }
})();

/* Buttons that pick a service in the quote form, then go there */
(function () {
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pick]'); if (!b) return;
    e.preventDefault();
    if (b.dataset.pick === 'demo') return window.route('demo');
    if (window.quotePick) window.quotePick(b.dataset.pick);
    window.route('quote');
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.matches && e.target.matches('[data-go][role="link"]')) e.target.click(); });
})();
