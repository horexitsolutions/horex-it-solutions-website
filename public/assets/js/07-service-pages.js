(function () {
const tick = '<svg class="shrink-0 mt-0.5" width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="11" fill="#00A86B"/><path d="M7 12.5l3.2 3.2L17 9" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const TRUST = 'Free to ask. We reply within 1 working day.';
const SP = {
};
const art = {
};
const grid = (arr, cols) => `<div class="mt-6 grid ${cols} gap-5">${arr.map(t => `<div class="card hov deep p-6 flex gap-3">${tick}<p class="font-semibold leading-relaxed">${t}</p></div>`).join('')}</div>`;
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const LEAD = {
  whatsapp: {
    who: 'WhatsApp automation suits Rajasthan businesses that get many repeat questions, bookings or enquiries on WhatsApp, such as shops, clinics, coaching institutes and local service providers. It is useful when you cannot reply to every message instantly. Very low message volume may not need it yet.',
    get: 'You get automatic greetings, quick replies, menus, lead capture and follow-up messages on the official WhatsApp Business API, set up to your written scope. Your team can still take over any chat. Meta charges for some message types, and those charges are paid to Meta.',
    how: 'Setup usually takes one to two weeks, including Meta business verification and template approval, which are controlled by Meta. We work remotely over calls, WhatsApp and email, so any city in Rajasthan can be served. You test the flows before they go live.'
  }
};
function page(k, p) {
  const cta2 = p.cta2 ? `<a href="/${p.cta2[1]}" data-go="${p.cta2[1]}" class="btn bg-white text-navy border-2 border-navy hover:bg-navy hover:text-white font-extrabold px-8 py-3.5 rounded-full">${p.cta2[0]}</a>` : '';
  return `<main class="relative overflow-hidden"><div class="glow -top-24 -right-24 w-[28rem] h-[28rem]" style="background:radial-gradient(circle,rgba(0,168,107,.35),transparent 70%)"></div><div class="glow top-[46rem] -left-28 w-96 h-96" style="background:radial-gradient(circle,rgba(0,51,102,.2),transparent 70%)"></div>
  <div class="relative max-w-6xl mx-auto px-5 pb-16">
   <nav class="pt-8 text-sm font-semibold text-slate2 flex flex-wrap items-center gap-2" aria-label="Breadcrumb"><a href="/" data-go="home" class="hover:text-em2 transition">Home</a><span>/</span><a href="/services" data-go="services" class="hover:text-em2 transition">Services</a><span>/</span><span class="text-navy">${p.crumb}</span></nav>
   <section class="pt-10 pb-14 grid lg:grid-cols-5 gap-10 items-center"><div class="lg:col-span-3"><h1 class="text-4xl sm:text-5xl font-extrabold leading-tight">${p.h}</h1><p class="mt-5 text-lg text-slate2 leading-relaxed">${p.sub}</p>
     <div class="mt-8 flex flex-wrap gap-4"><button type="button" data-pick="${p.pick}" data-quote="1" class="btn bg-em hover:bg-em2 text-white font-extrabold px-8 py-3.5 rounded-full shadow-[0_0_0_5px_rgba(0,168,107,.22)]">${p.btn || 'Get a quote'}</button>${cta2}</div><p class="mt-4 text-sm text-slate2 font-semibold">${TRUST}</p></div>
     <div class="lg:col-span-2 float3" aria-hidden="true">${art[k]}</div></section>
   <section class="card deep p-6 sm:p-8" style="background:#E4F6EE"><h2 class="text-2xl sm:text-3xl font-extrabold">What it is</h2><p data-hx-what class="mt-3 text-lg text-slate2 leading-relaxed">${esc(p.what)}</p>${p.local ? `<p data-hx-local class="mt-4 text-slate2 leading-relaxed"><strong class="text-navy">For businesses in Rajasthan:</strong> ${esc(p.local)}</p>` : ''}</section>
   <section class="mt-14"><h2 class="text-3xl font-extrabold">Quick answers</h2><div data-hx-qa class="mt-6 grid md:grid-cols-2 gap-5">${p.aeo.map(q => `<div class="card hov deep p-6"><h3 class="font-extrabold text-lg" data-q>${esc(q[0])}</h3><p class="mt-2 text-slate2 leading-relaxed" data-a>${esc(q[1])}</p></div>`).join('')}</div></section>
   <section class="mt-14"><h2 class="text-3xl font-extrabold">Who it is for</h2>${LEAD[k]&&LEAD[k].who?`<p data-hx-lead class="mt-3 text-lg text-slate2 leading-relaxed max-w-3xl">${esc(LEAD[k].who)}</p>`:''}${grid(p.who, 'md:grid-cols-3')}</section>
   <section class="mt-14"><h2 class="text-3xl font-extrabold">What you get</h2>${LEAD[k]&&LEAD[k].get?`<p data-hx-lead class="mt-3 text-lg text-slate2 leading-relaxed max-w-3xl">${esc(LEAD[k].get)}</p>`:''}${grid(p.get, 'md:grid-cols-3')}</section>
   ${p.extra ? `<section class="mt-14"><h2 class="text-3xl font-extrabold">${p.extra[0]}</h2><div class="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">${p.extra[1].map(x => `<div class="card hov deep p-6"><h3 class="font-extrabold text-lg">${x[0]}</h3><p class="mt-2 text-slate2 leading-relaxed">${x[1]}</p></div>`).join('')}</div></section>` : ''}
   <section class="mt-14"><h2 class="text-3xl font-extrabold">How the process works</h2>${LEAD[k]&&LEAD[k].how?`<p data-hx-lead class="mt-3 text-lg text-slate2 leading-relaxed max-w-3xl">${esc(LEAD[k].how)}</p>`:''}<div data-hx-steps class="mt-6 grid md:grid-cols-3 gap-5">${p.steps.map((t, i) => `<div class="card hov deep p-6"><span class="w-11 h-11 rounded-full bg-em text-white font-extrabold grid place-items-center mb-4 shadow-[0_0_0_6px_rgba(0,168,107,.18)]">${i + 1}</span><p class="font-semibold leading-relaxed" data-step>${t}</p></div>`).join('')}</div></section>
   <section class="mt-14 max-w-3xl mx-auto"><h2 class="text-3xl font-extrabold text-center">Frequently Asked Questions</h2><div class="mt-8 space-y-4">${p.faq.map((f, i) => `<div class="faq ${i === 0 ? 'open' : ''} card soft"><button type="button" class="w-full flex items-center justify-between gap-4 text-left p-5 font-bold" aria-expanded="${i === 0}"><span>${f[0]}</span><svg class="shrink-0" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00A86B" stroke-width="2.6" stroke-linecap="round"><path d="M5 12h14"/><path class="vbar" d="M12 5v14"/></svg></button><div class="faq-body"><div class="overflow-hidden"><p class="px-5 pb-5 text-slate2">${f[1]}</p></div></div></div>`).join('')}</div></section>
   <section class="mt-14"><h2 class="text-3xl font-extrabold">You may also need</h2><div class="mt-6 grid md:grid-cols-3 gap-5">${p.more.map(m => m[1] === 'all' ? `<a href="/services" data-go="services" class="card hov deep p-6 font-extrabold text-lg flex items-center justify-between gap-3"><span>${m[0]}</span><span class="text-em2" aria-hidden="true">→</span></a>` : `<a href="/${m[1]}" data-go="${m[1]}" class="card hov deep p-6 font-extrabold text-lg flex items-center justify-between gap-3"><span>${m[0]}</span><span class="text-em2" aria-hidden="true">→</span></a>`).join('')}</div></section>
  </div></main>
  `;
}
Object.keys(SP).forEach(k => {
  const el = document.getElementById('view-' + k); el.innerHTML = page(k, SP[k]);
  el.querySelectorAll('.faq button').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-expanded', b.parentElement.classList.toggle('open'))));
});

// FAQPage / Service / HowTo JSON-LD for these pages is built from the visible content by 21-schema.js (HXSchema.sync).
// It reads [data-hx-what], [data-hx-qa], .faq and [data-hx-steps] from the active view, so schema always matches the page.
})();

/* Mobile apps page (/app): hero with a phone mockup, quick answers, six niche cards, benefits, process and FAQ for #view-app.
   Markup and CSS live in index.html (#view-app; every rule is scoped under it and every class carries the ap- prefix).
   Hidden "before" states exist only under html.ap-js, which this script adds after everything is set up, so if anything here
   fails the page stays fully visible. The hero is never hidden. Reveal uses IntersectionObserver with a 2500ms fallback that
   starts when the page is shown; reduced motion shows the final state directly.
   FAQPage / Service / HowTo / BreadcrumbList JSON-LD is built from the visible page by 21-schema.js (HXSchema.sync).
   The data-pick="app" buttons open the existing quote form through the global data-pick handler in 06-website-page.js. */
(function () {
  var root = document.getElementById('view-app');
  if (!root || !root.querySelector('#apFaq')) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return root.querySelector(s); }, $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var STATE = { 'in': 1, open: 1, on: 1 };
  function P(h) {
    return h.replace(/class="([^"]*)"/g, function (m, c) {
      return 'class="' + c.split(/\s+/).filter(Boolean).map(function (x) { return STATE[x] ? x : 'ap-' + x; }).join(' ') + '"';
    });
  }
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var FAQ=[
  ['Will it work on both Android and iPhone?','Yes. Your app works smoothly on both Android and iPhone.'],
  ['Who owns the app store accounts?','You do, 100%. The app store accounts stay registered under your name.'],
  ['Can customers book or order from the app?','Yes. Booking, ordering and payment screens are the most common features we build for small businesses.'],
  ['Can you also design the app screens?','Yes. We design clean, easy screens first, so you can see and approve how the app will look before we build it.']
  ];

  /* FAQ accordion (rebuilt from scratch each time, so the pre-rendered snapshot never doubles up) */
  var f = $('#apFaq');
  f.innerHTML = P(FAQ.map(function (x, i) {
    return '<div class="q rv" style="--i:' + (i % 3) + '"><h3><button type="button" aria-expanded="false" aria-controls="apA' + i + '"><span>' + esc(x[0]) + '</span><span class="pm" aria-hidden="true"></span></button></h3><div class="body" id="apA' + i + '" role="region"><div><p>' + esc(x[1]) + '</p></div></div></div>';
  }).join(''));
  $$('#apFaq .ap-q button').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = b.closest('.ap-q'), o = !q.classList.contains('open');
      $$('#apFaq .ap-q.open').forEach(function (x) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (o) { q.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* scroll reveal: hero is never hidden; the 2500ms fallback shows everything once the page is on screen */
  var items = $$('.ap-rv,.ap-steps'), done = false, armed = false;
  function showAll() { if (done) return; done = true; items.forEach(function (e) { e.classList.add('in'); }); }
  function visible() { return !root.classList.contains('hidden'); }
  function arm() { if (armed || done) return; armed = true; setTimeout(showAll, 2500); }
  if (RM || !('IntersectionObserver' in window)) { showAll(); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (e) { io.observe(e); });
    try { document.documentElement.classList.add('ap-js'); } catch (e) { document.documentElement.classList.remove('ap-js'); }
    if (visible()) arm();
    var prevOnView = window.onView;
    window.onView = function (view) { if (prevOnView) prevOnView(view); if (view === 'app') arm(); };
  }
})();

/* Google Business Profile page (/gbp): hero with a Maps profile card, quick answers, six niche cards, benefits, process and FAQ for #view-gbp.
   Markup and CSS live in index.html (#view-gbp; every rule is scoped under it and every class carries the gb- prefix).
   Hidden "before" states exist only under html.gb-js, which this script adds after everything is set up, so if anything here
   fails the page stays fully visible. The hero is never hidden. Reveal uses IntersectionObserver with a 2500ms fallback that
   starts when the page is shown; reduced motion shows the final state directly.
   FAQPage / Service / HowTo / BreadcrumbList JSON-LD is built from the visible page by 21-schema.js (HXSchema.sync).
   The data-pick="gbp" buttons open the existing quote form through the global data-pick handler in 06-website-page.js. */
(function () {
  var root = document.getElementById('view-gbp');
  if (!root || !root.querySelector('#gbFaq')) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return root.querySelector(s); }, $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var STATE = { 'in': 1, open: 1, on: 1 };
  function P(h) {
    return h.replace(/class="([^"]*)"/g, function (m, c) {
      return 'class="' + c.split(/\s+/).filter(Boolean).map(function (x) { return STATE[x] ? x : 'gb-' + x; }).join(' ') + '"';
    });
  }
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var FAQ=[
  ['Can you help recover a suspended profile?','Yes. We help you find the reason and apply to get it back. Google makes the final decision, so we cannot promise the outcome, but we prepare a clean, accurate request.'],
  ['How fast does local ranking improve?','Many businesses see more views and calls within a few weeks of keeping the profile complete and collecting reviews. Ranking builds gradually, and Google controls the final position, so we never promise a rank.'],
  ['Is Google Business Profile free?','Yes. The listing itself is free from Google. You pay Horex IT Solutions only for our setup and improvement work, with the price in writing first.'],
  ['Do I need a website to be on Google Maps?','No. You can have a profile without a website. A website still helps customers trust you and gives Google more information about your business.']
  ];

  /* FAQ accordion (rebuilt from scratch each time, so the pre-rendered snapshot never doubles up) */
  var f = $('#gbFaq');
  f.innerHTML = P(FAQ.map(function (x, i) {
    return '<div class="q rv" style="--i:' + (i % 3) + '"><h3><button type="button" aria-expanded="false" aria-controls="gbA' + i + '"><span>' + esc(x[0]) + '</span><span class="pm" aria-hidden="true"></span></button></h3><div class="body" id="gbA' + i + '" role="region"><div><p>' + esc(x[1]) + '</p></div></div></div>';
  }).join(''));
  $$('#gbFaq .gb-q button').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = b.closest('.gb-q'), o = !q.classList.contains('open');
      $$('#gbFaq .gb-q.open').forEach(function (x) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (o) { q.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* scroll reveal: hero is never hidden; the 2500ms fallback shows everything once the page is on screen */
  var items = $$('.gb-rv,.gb-steps'), done = false, armed = false;
  function showAll() { if (done) return; done = true; items.forEach(function (e) { e.classList.add('in'); }); }
  function visible() { return !root.classList.contains('hidden'); }
  function arm() { if (armed || done) return; armed = true; setTimeout(showAll, 2500); }
  if (RM || !('IntersectionObserver' in window)) { showAll(); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (e) { io.observe(e); });
    try { document.documentElement.classList.add('gb-js'); } catch (e) { document.documentElement.classList.remove('gb-js'); }
    if (visible()) arm();
    var prevOnView = window.onView;
    window.onView = function (view) { if (prevOnView) prevOnView(view); if (view === 'gbp') arm(); };
  }
})();

/* UI/UX design page (/uiux): hero with desktop and phone previews, quick answers, six niche cards, benefits, process and FAQ for #view-uiux.
   Markup and CSS live in index.html (#view-uiux; every rule is scoped under it and every class carries the ux- prefix).
   Hidden "before" states exist only under html.ux-js, which this script adds after everything is set up, so if anything here
   fails the page stays fully visible. The hero is never hidden. Reveal uses IntersectionObserver with a 2500ms fallback that
   starts when the page is shown; reduced motion shows the final state directly.
   FAQPage / Service / HowTo / BreadcrumbList JSON-LD is built from the visible page by 21-schema.js (HXSchema.sync).
   The data-pick="uiux" buttons open the existing quote form through the global data-pick handler in 06-website-page.js. */
(function () {
  var root = document.getElementById('view-uiux');
  if (!root || !root.querySelector('#uxFaq')) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return root.querySelector(s); }, $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var STATE = { 'in': 1, open: 1, on: 1 };
  function P(h) {
    return h.replace(/class="([^"]*)"/g, function (m, c) {
      return 'class="' + c.split(/\s+/).filter(Boolean).map(function (x) { return STATE[x] ? x : 'ux-' + x; }).join(' ') + '"';
    });
  }
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var FAQ=[
  ['Do I need UI/UX design if I already have a website?','If visitors leave without calling or enquiring, a design refresh can help. The free audit is a good first step to see what puts people off.'],
  ['Can you also build the design?','Yes. We can build it as a working website or app, or hand the design to your own developer.'],
  ['Will it look good on mobile?','Yes. Most customers visit on phones, so we design for the phone screen first and then for larger screens.']
  ];

  /* FAQ accordion (rebuilt from scratch each time, so the pre-rendered snapshot never doubles up) */
  var f = $('#uxFaq');
  f.innerHTML = P(FAQ.map(function (x, i) {
    return '<div class="q rv" style="--i:' + (i % 3) + '"><h3><button type="button" aria-expanded="false" aria-controls="uxA' + i + '"><span>' + esc(x[0]) + '</span><span class="pm" aria-hidden="true"></span></button></h3><div class="body" id="uxA' + i + '" role="region"><div><p>' + esc(x[1]) + '</p></div></div></div>';
  }).join(''));
  $$('#uxFaq .ux-q button').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = b.closest('.ux-q'), o = !q.classList.contains('open');
      $$('#uxFaq .ux-q.open').forEach(function (x) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (o) { q.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* scroll reveal: hero is never hidden; the 2500ms fallback shows everything once the page is on screen */
  var items = $$('.ux-rv,.ux-steps'), done = false, armed = false;
  function showAll() { if (done) return; done = true; items.forEach(function (e) { e.classList.add('in'); }); }
  function visible() { return !root.classList.contains('hidden'); }
  function arm() { if (armed || done) return; armed = true; setTimeout(showAll, 2500); }
  if (RM || !('IntersectionObserver' in window)) { showAll(); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (e) { io.observe(e); });
    try { document.documentElement.classList.add('ux-js'); } catch (e) { document.documentElement.classList.remove('ux-js'); }
    if (visible()) arm();
    var prevOnView = window.onView;
    window.onView = function (view) { if (prevOnView) prevOnView(view); if (view === 'uiux') arm(); };
  }
})();

/* Technical SEO & Audits page (/seo): hero with SEO audit dashboard preview, quick answers, six niche cards, benefits, process and FAQ for #view-seo.
   Markup and CSS live in index.html (#view-seo; every rule is scoped under it and every class carries the se- prefix).
   Hidden "before" states exist only under html.se-js, which this script adds after everything is set up, so if anything here
   fails the page stays fully visible. The hero is never hidden. Reveal uses IntersectionObserver with a 2500ms fallback that
   starts when the page is shown; reduced motion shows the final state directly.
   FAQPage / Service / HowTo / BreadcrumbList JSON-LD is built from the visible page by 21-schema.js (HXSchema.sync).
   The data-pick="seo" buttons open the existing quote form through the global data-pick handler in 06-website-page.js. */
(function () {
  var root = document.getElementById('view-seo');
  if (!root || !root.querySelector('#seFaq')) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return root.querySelector(s); }, $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var STATE = { 'in': 1, open: 1, on: 1 };
  function P(h) {
    return h.replace(/class="([^"]*)"/g, function (m, c) {
      return 'class="' + c.split(/\s+/).filter(Boolean).map(function (x) { return STATE[x] ? x : 'se-' + x; }).join(' ') + '"';
    });
  }
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var FAQ=[
['Is the free website SEO audit available for Rajasthan businesses?','Yes. The free audit is open to businesses in Pali, Jodhpur, Jaipur, Udaipur, Kota, Sikar and across Rajasthan and India. It takes about 2 minutes online.'],
['How long does SEO take to show results?','Technical fixes usually take 1 to 3 weeks. Steady improvement in Google usually shows over 3 to 6 months, depending on competition in your city and niche. You get monthly progress reports.'],
['Do you promise the first position on Google?','No. Nobody can honestly guarantee first place. We fix what is in our control, improve your pages and show your progress clearly each month.'],
['Will SEO help me on Google Maps too?','Yes. We check your Google Business Profile and make sure your name, category and details match your website, which helps nearby customers find you on Google Maps.'],
['Is the audit really free?','Yes. The audit is free, with no card needed. Paid work starts only after you approve a written price.']
];

  /* FAQ accordion (rebuilt from scratch each time, so the pre-rendered snapshot never doubles up) */
  var f = $('#seFaq');
  f.innerHTML = P(FAQ.map(function (x, i) {
    return '<div class="q rv" style="--i:' + (i % 3) + '"><h3><button type="button" aria-expanded="false" aria-controls="seA' + i + '"><span>' + esc(x[0]) + '</span><span class="pm" aria-hidden="true"></span></button></h3><div class="body" id="seA' + i + '" role="region"><div><p>' + esc(x[1]) + '</p></div></div></div>';
  }).join(''));
  $$('#seFaq .se-q button').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = b.closest('.se-q'), o = !q.classList.contains('open');
      $$('#seFaq .se-q.open').forEach(function (x) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (o) { q.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* scroll reveal: hero is never hidden; the 2500ms fallback shows everything once the page is on screen */
  var items = $$('.se-rv,.se-steps'), done = false, armed = false;
  function showAll() { if (done) return; done = true; items.forEach(function (e) { e.classList.add('in'); }); }
  function visible() { return !root.classList.contains('hidden'); }
  function arm() { if (armed || done) return; armed = true; setTimeout(showAll, 2500); }
  if (RM || !('IntersectionObserver' in window)) { showAll(); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (e) { io.observe(e); });
    try { document.documentElement.classList.add('se-js'); } catch (e) { document.documentElement.classList.remove('se-js'); }
    if (visible()) arm();
    var prevOnView = window.onView;
    window.onView = function (view) { if (prevOnView) prevOnView(view); if (view === 'seo') arm(); };
  }
})();

/* Meta Ads page (/meta): hero with Facebook/Instagram ad preview, quick answers, six niche cards, benefits, process and FAQ for #view-meta.
   Markup and CSS live in index.html (#view-meta; every rule is scoped under it and every class carries the mt- prefix).
   Hidden "before" states exist only under html.mt-js, which this script adds after everything is set up, so if anything here
   fails the page stays fully visible. The hero is never hidden. Reveal uses IntersectionObserver with a 2500ms fallback that
   starts when the page is shown; reduced motion shows the final state directly.
   FAQPage / Service / HowTo / BreadcrumbList JSON-LD is built from the visible page by 21-schema.js (HXSchema.sync).
   The data-pick="meta" buttons open the existing quote form through the global data-pick handler in 06-website-page.js. */
(function () {
  var root = document.getElementById('view-meta');
  if (!root || !root.querySelector('#mtFaq')) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return root.querySelector(s); }, $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var STATE = { 'in': 1, open: 1, on: 1 };
  function P(h) {
    return h.replace(/class="([^"]*)"/g, function (m, c) {
      return 'class="' + c.split(/\s+/).filter(Boolean).map(function (x) { return STATE[x] ? x : 'mt-' + x; }).join(' ') + '"';
    });
  }
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var FAQ=[
['What is the minimum ad budget required?','You decide the budget. Many local businesses start small, test what works and scale up with full control. Ad spend goes directly to Meta, and our fee is shared in writing first.']
];

  /* FAQ accordion (rebuilt from scratch each time, so the pre-rendered snapshot never doubles up) */
  var f = $('#mtFaq');
  f.innerHTML = P(FAQ.map(function (x, i) {
    return '<div class="q rv" style="--i:' + (i % 3) + '"><h3><button type="button" aria-expanded="false" aria-controls="mtA' + i + '"><span>' + esc(x[0]) + '</span><span class="pm" aria-hidden="true"></span></button></h3><div class="body" id="mtA' + i + '" role="region"><div><p>' + esc(x[1]) + '</p></div></div></div>';
  }).join(''));
  $$('#mtFaq .mt-q button').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = b.closest('.mt-q'), o = !q.classList.contains('open');
      $$('#mtFaq .mt-q.open').forEach(function (x) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (o) { q.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* scroll reveal: hero is never hidden; the 2500ms fallback shows everything once the page is on screen */
  var items = $$('.mt-rv,.mt-steps'), done = false, armed = false;
  function showAll() { if (done) return; done = true; items.forEach(function (e) { e.classList.add('in'); }); }
  function visible() { return !root.classList.contains('hidden'); }
  function arm() { if (armed || done) return; armed = true; setTimeout(showAll, 2500); }
  if (RM || !('IntersectionObserver' in window)) { showAll(); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (e) { io.observe(e); });
    try { document.documentElement.classList.add('mt-js'); } catch (e) { document.documentElement.classList.remove('mt-js'); }
    if (visible()) arm();
    var prevOnView = window.onView;
    window.onView = function (view) { if (prevOnView) prevOnView(view); if (view === 'meta') arm(); };
  }
})();

/* Social Media Management page (/social): hero with content calendar preview, quick answers, six niche cards, benefits, process and FAQ for #view-social.
   Markup and CSS live in index.html (#view-social; every rule is scoped under it and every class carries the so- prefix).
   Hidden "before" states exist only under html.so-js, which this script adds after everything is set up, so if anything here
   fails the page stays fully visible. The hero is never hidden. Reveal uses IntersectionObserver with a 2500ms fallback that
   starts when the page is shown; reduced motion shows the final state directly.
   FAQPage / Service / HowTo / BreadcrumbList JSON-LD is built from the visible page by 21-schema.js (HXSchema.sync).
   The data-pick="social" buttons open the existing quote form through the global data-pick handler in 06-website-page.js. */
(function () {
  var root = document.getElementById('view-social');
  if (!root || !root.querySelector('#soFaq')) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return root.querySelector(s); }, $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var STATE = { 'in': 1, open: 1, on: 1 };
  function P(h) {
    return h.replace(/class="([^"]*)"/g, function (m, c) {
      return 'class="' + c.split(/\s+/).filter(Boolean).map(function (x) { return STATE[x] ? x : 'so-' + x; }).join(' ') + '"';
    });
  }
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var FAQ=[
['Do I need to approve posts before they go live?','Yes. Nothing is published without your final green light. You see the monthly calendar and every post first, and we only schedule what you approve.']
];

  /* FAQ accordion (rebuilt from scratch each time, so the pre-rendered snapshot never doubles up) */
  var f = $('#soFaq');
  f.innerHTML = P(FAQ.map(function (x, i) {
    return '<div class="q rv" style="--i:' + (i % 3) + '"><h3><button type="button" aria-expanded="false" aria-controls="soA' + i + '"><span>' + esc(x[0]) + '</span><span class="pm" aria-hidden="true"></span></button></h3><div class="body" id="soA' + i + '" role="region"><div><p>' + esc(x[1]) + '</p></div></div></div>';
  }).join(''));
  $$('#soFaq .so-q button').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = b.closest('.so-q'), o = !q.classList.contains('open');
      $$('#soFaq .so-q.open').forEach(function (x) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (o) { q.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* scroll reveal: hero is never hidden; the 2500ms fallback shows everything once the page is on screen */
  var items = $$('.so-rv,.so-steps'), done = false, armed = false;
  function showAll() { if (done) return; done = true; items.forEach(function (e) { e.classList.add('in'); }); }
  function visible() { return !root.classList.contains('hidden'); }
  function arm() { if (armed || done) return; armed = true; setTimeout(showAll, 2500); }
  if (RM || !('IntersectionObserver' in window)) { showAll(); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (e) { io.observe(e); });
    try { document.documentElement.classList.add('so-js'); } catch (e) { document.documentElement.classList.remove('so-js'); }
    if (visible()) arm();
    var prevOnView = window.onView;
    window.onView = function (view) { if (prevOnView) prevOnView(view); if (view === 'social') arm(); };
  }
})();

/* AI Chatbots page (/chatbot): hero with WhatsApp chat preview, quick answers, six niche cards, benefits, process and FAQ for #view-chatbot.
   Markup and CSS live in index.html (#view-chatbot; every rule is scoped under it and every class carries the cb- prefix).
   Hidden "before" states exist only under html.cb-js, which this script adds after everything is set up, so if anything here
   fails the page stays fully visible. The hero is never hidden. Reveal uses IntersectionObserver with a 2500ms fallback that
   starts when the page is shown; reduced motion shows the final state directly.
   FAQPage / Service / HowTo / BreadcrumbList JSON-LD is built from the visible page by 21-schema.js (HXSchema.sync).
   The data-pick="chatbot" buttons open the existing quote form through the global data-pick handler in 06-website-page.js. */
(function () {
  var root = document.getElementById('view-chatbot');
  if (!root || !root.querySelector('#cbFaq')) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return root.querySelector(s); }, $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var STATE = { 'in': 1, open: 1, on: 1 };
  function P(h) {
    return h.replace(/class="([^"]*)"/g, function (m, c) {
      return 'class="' + c.split(/\s+/).filter(Boolean).map(function (x) { return STATE[x] ? x : 'cb-' + x; }).join(' ') + '"';
    });
  }
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var FAQ=[["Can you build a WhatsApp AI chatbot for my business in India?", "Yes. We build WhatsApp and website chatbots for businesses anywhere in India, with replies in Hindi, English or Hinglish. We start from your own prices, timings and FAQs, and your team can take over any chat."], ["Can the bot speak in Hindi or regional languages?", "Yes, multilingual capabilities are fully supported."], ["Will the chatbot give wrong answers?", "We set it up to answer only from the details you give us, and to pass the chat to you when it is not sure."], ["Can the chatbot work on WhatsApp?", "Yes. We can set it up on your website, on WhatsApp, or both."], ["What is simple workflow automation?", "It means small tasks run by themselves, for example sending every new enquiry to your phone and a sheet, and replying to the customer automatically."]];

  /* FAQ accordion (rebuilt from scratch each time, so the pre-rendered snapshot never doubles up) */
  var f = $('#cbFaq');
  f.innerHTML = P(FAQ.map(function (x, i) {
    return '<div class="q rv" style="--i:' + (i % 3) + '"><h3><button type="button" aria-expanded="false" aria-controls="cbA' + i + '"><span>' + esc(x[0]) + '</span><span class="pm" aria-hidden="true"></span></button></h3><div class="body" id="cbA' + i + '" role="region"><div><p>' + esc(x[1]) + '</p></div></div></div>';
  }).join(''));
  $$('#cbFaq .cb-q button').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = b.closest('.cb-q'), o = !q.classList.contains('open');
      $$('#cbFaq .cb-q.open').forEach(function (x) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (o) { q.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* scroll reveal: hero is never hidden; the 2500ms fallback shows everything once the page is on screen */
  var items = $$('.cb-rv,.cb-steps'), done = false, armed = false;
  function showAll() { if (done) return; done = true; items.forEach(function (e) { e.classList.add('in'); }); }
  function visible() { return !root.classList.contains('hidden'); }
  function arm() { if (armed || done) return; armed = true; setTimeout(showAll, 2500); }
  if (RM || !('IntersectionObserver' in window)) { showAll(); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (e) { io.observe(e); });
    try { document.documentElement.classList.add('cb-js'); } catch (e) { document.documentElement.classList.remove('cb-js'); }
    if (visible()) arm();
    var prevOnView = window.onView;
    window.onView = function (view) { if (prevOnView) prevOnView(view); if (view === 'chatbot') arm(); };
  }
})();

/* WhatsApp Automation page (/whatsapp): hero with a product preview, quick answers, six niche cards, benefits, process and FAQ for #view-whatsapp.
   Markup and CSS live in index.html (#view-whatsapp; every rule is scoped under it and every class carries the wh- prefix).
   Hidden "before" states exist only under html.wh-js, which this script adds after everything is set up, so if anything here
   fails the page stays fully visible. The hero is never hidden. Reveal uses IntersectionObserver with a 2500ms fallback that
   starts when the page is shown; reduced motion shows the final state directly.
   FAQPage / Service / HowTo / BreadcrumbList JSON-LD is built from the visible page by 21-schema.js (HXSchema.sync).
   The data-pick="whatsapp" buttons open the existing quote form through the global data-pick handler in 06-website-page.js. */
(function () {
  var root = document.getElementById('view-whatsapp');
  if (!root || !root.querySelector('#whFaq')) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return root.querySelector(s); }, $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var STATE = { 'in': 1, open: 1, on: 1 };
  function P(h) {
    return h.replace(/class="([^"]*)"/g, function (m, c) {
      return 'class="' + c.split(/\s+/).filter(Boolean).map(function (x) { return STATE[x] ? x : 'wh-' + x; }).join(' ') + '"';
    });
  }
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var FAQ=[["Do you set up WhatsApp auto-reply for shops and clinics in Pali and Rajasthan?", "Yes. We set up WhatsApp Business auto-reply for shops, clinics and coaching institutes in Pali, Jaipur, Jodhpur, Kota and across Rajasthan, all online. You test the replies before they go live."], ["Will it work on my regular WhatsApp number?", "Automation runs on the official WhatsApp Business platform. If your number is currently on the regular WhatsApp app, it usually has to be moved to the business platform, or we can set up a new number for automation. We check your number first and explain the options before any work begins."], ["Can customers still talk to a real person?", "Yes. Serious chats are handed to you, and a person can take over any conversation at any time."]];

  /* FAQ accordion (rebuilt from scratch each time, so the pre-rendered snapshot never doubles up) */
  var f = $('#whFaq');
  f.innerHTML = P(FAQ.map(function (x, i) {
    return '<div class="q rv" style="--i:' + (i % 3) + '"><h3><button type="button" aria-expanded="false" aria-controls="whA' + i + '"><span>' + esc(x[0]) + '</span><span class="pm" aria-hidden="true"></span></button></h3><div class="body" id="whA' + i + '" role="region"><div><p>' + esc(x[1]) + '</p></div></div></div>';
  }).join(''));
  $$('#whFaq .wh-q button').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = b.closest('.wh-q'), o = !q.classList.contains('open');
      $$('#whFaq .wh-q.open').forEach(function (x) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (o) { q.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* scroll reveal: hero is never hidden; the 2500ms fallback shows everything once the page is on screen */
  var items = $$('.wh-rv,.wh-steps'), done = false, armed = false;
  function showAll() { if (done) return; done = true; items.forEach(function (e) { e.classList.add('in'); }); }
  function visible() { return !root.classList.contains('hidden'); }
  function arm() { if (armed || done) return; armed = true; setTimeout(showAll, 2500); }
  if (RM || !('IntersectionObserver' in window)) { showAll(); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (e) { io.observe(e); });
    try { document.documentElement.classList.add('wh-js'); } catch (e) { document.documentElement.classList.remove('wh-js'); }
    if (visible()) arm();
    var prevOnView = window.onView;
    window.onView = function (view) { if (prevOnView) prevOnView(view); if (view === 'whatsapp') arm(); };
  }
})();

/* AI Voice Agent page (/voice): hero with a product preview, quick answers, six niche cards, benefits, process and FAQ for #view-voice.
   Markup and CSS live in index.html (#view-voice; every rule is scoped under it and every class carries the vc- prefix).
   Hidden "before" states exist only under html.vc-js, which this script adds after everything is set up, so if anything here
   fails the page stays fully visible. The hero is never hidden. Reveal uses IntersectionObserver with a 2500ms fallback that
   starts when the page is shown; reduced motion shows the final state directly.
   FAQPage / Service / HowTo / BreadcrumbList JSON-LD is built from the visible page by 21-schema.js (HXSchema.sync).
   The data-pick="voice" buttons open the existing quote form through the global data-pick handler in 06-website-page.js. */
(function () {
  var root = document.getElementById('view-voice');
  if (!root || !root.querySelector('#vcFaq')) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return root.querySelector(s); }, $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var STATE = { 'in': 1, open: 1, on: 1 };
  function P(h) {
    return h.replace(/class="([^"]*)"/g, function (m, c) {
      return 'class="' + c.split(/\s+/).filter(Boolean).map(function (x) { return STATE[x] ? x : 'vc-' + x; }).join(' ') + '"';
    });
  }
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var FAQ=[["Does the voice sound robotic?", "We choose natural-sounding voices and test them with you before going live, so you can hear exactly how calls will sound."]];

  /* FAQ accordion (rebuilt from scratch each time, so the pre-rendered snapshot never doubles up) */
  var f = $('#vcFaq');
  f.innerHTML = P(FAQ.map(function (x, i) {
    return '<div class="q rv" style="--i:' + (i % 3) + '"><h3><button type="button" aria-expanded="false" aria-controls="vcA' + i + '"><span>' + esc(x[0]) + '</span><span class="pm" aria-hidden="true"></span></button></h3><div class="body" id="vcA' + i + '" role="region"><div><p>' + esc(x[1]) + '</p></div></div></div>';
  }).join(''));
  $$('#vcFaq .vc-q button').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = b.closest('.vc-q'), o = !q.classList.contains('open');
      $$('#vcFaq .vc-q.open').forEach(function (x) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (o) { q.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* scroll reveal: hero is never hidden; the 2500ms fallback shows everything once the page is on screen */
  var items = $$('.vc-rv,.vc-steps'), done = false, armed = false;
  function showAll() { if (done) return; done = true; items.forEach(function (e) { e.classList.add('in'); }); }
  function visible() { return !root.classList.contains('hidden'); }
  function arm() { if (armed || done) return; armed = true; setTimeout(showAll, 2500); }
  if (RM || !('IntersectionObserver' in window)) { showAll(); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (e) { io.observe(e); });
    try { document.documentElement.classList.add('vc-js'); } catch (e) { document.documentElement.classList.remove('vc-js'); }
    if (visible()) arm();
    var prevOnView = window.onView;
    window.onView = function (view) { if (prevOnView) prevOnView(view); if (view === 'voice') arm(); };
  }
})();

/* Lead Follow-up page (/followup): hero with a product preview, quick answers, six niche cards, benefits, process and FAQ for #view-followup.
   Markup and CSS live in index.html (#view-followup; every rule is scoped under it and every class carries the fu- prefix).
   Hidden "before" states exist only under html.fu-js, which this script adds after everything is set up, so if anything here
   fails the page stays fully visible. The hero is never hidden. Reveal uses IntersectionObserver with a 2500ms fallback that
   starts when the page is shown; reduced motion shows the final state directly.
   FAQPage / Service / HowTo / BreadcrumbList JSON-LD is built from the visible page by 21-schema.js (HXSchema.sync).
   The data-pick="followup" buttons open the existing quote form through the global data-pick handler in 06-website-page.js. */
(function () {
  var root = document.getElementById('view-followup');
  if (!root || !root.querySelector('#fuFaq')) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return root.querySelector(s); }, $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var STATE = { 'in': 1, open: 1, on: 1 };
  function P(h) {
    return h.replace(/class="([^"]*)"/g, function (m, c) {
      return 'class="' + c.split(/\s+/).filter(Boolean).map(function (x) { return STATE[x] ? x : 'fu-' + x; }).join(' ') + '"';
    });
  }
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var FAQ=[["Can I customize the follow-up messages?", "Yes. Every message is written in your brand voice, and the wording can be changed whenever you like."], ["Will customers feel they are talking to a machine?", "No. Messages are written naturally in your own tone, and they stop as soon as the customer replies."], ["Which tools does it work with?", "It works with website forms, Google Sheets, the WhatsApp Business API and email."], ["What happens to enquiries that never reply?", "After the Day 7 check-in with no reply, the lead is marked closed cleanly, so your list stays tidy."]];

  /* FAQ accordion (rebuilt from scratch each time, so the pre-rendered snapshot never doubles up) */
  var f = $('#fuFaq');
  f.innerHTML = P(FAQ.map(function (x, i) {
    return '<div class="q rv" style="--i:' + (i % 3) + '"><h3><button type="button" aria-expanded="false" aria-controls="fuA' + i + '"><span>' + esc(x[0]) + '</span><span class="pm" aria-hidden="true"></span></button></h3><div class="body" id="fuA' + i + '" role="region"><div><p>' + esc(x[1]) + '</p></div></div></div>';
  }).join(''));
  $$('#fuFaq .fu-q button').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = b.closest('.fu-q'), o = !q.classList.contains('open');
      $$('#fuFaq .fu-q.open').forEach(function (x) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (o) { q.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* scroll reveal: hero is never hidden; the 2500ms fallback shows everything once the page is on screen */
  var items = $$('.fu-rv,.fu-steps'), done = false, armed = false;
  function showAll() { if (done) return; done = true; items.forEach(function (e) { e.classList.add('in'); }); }
  function visible() { return !root.classList.contains('hidden'); }
  function arm() { if (armed || done) return; armed = true; setTimeout(showAll, 2500); }
  if (RM || !('IntersectionObserver' in window)) { showAll(); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (e) { io.observe(e); });
    try { document.documentElement.classList.add('fu-js'); } catch (e) { document.documentElement.classList.remove('fu-js'); }
    if (visible()) arm();
    var prevOnView = window.onView;
    window.onView = function (view) { if (prevOnView) prevOnView(view); if (view === 'followup') arm(); };
  }
})();

/* Booking & Reminders page (/booking): hero with a product preview, quick answers, six niche cards, benefits, process and FAQ for #view-booking.
   Markup and CSS live in index.html (#view-booking; every rule is scoped under it and every class carries the bk- prefix).
   Hidden "before" states exist only under html.bk-js, which this script adds after everything is set up, so if anything here
   fails the page stays fully visible. The hero is never hidden. Reveal uses IntersectionObserver with a 2500ms fallback that
   starts when the page is shown; reduced motion shows the final state directly.
   FAQPage / Service / HowTo / BreadcrumbList JSON-LD is built from the visible page by 21-schema.js (HXSchema.sync).
   The data-pick="booking" buttons open the existing quote form through the global data-pick handler in 06-website-page.js. */
(function () {
  var root = document.getElementById('view-booking');
  if (!root || !root.querySelector('#bkFaq')) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return root.querySelector(s); }, $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var STATE = { 'in': 1, open: 1, on: 1 };
  function P(h) {
    return h.replace(/class="([^"]*)"/g, function (m, c) {
      return 'class="' + c.split(/\s+/).filter(Boolean).map(function (x) { return STATE[x] ? x : 'bk-' + x; }).join(' ') + '"';
    });
  }
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var FAQ=[["Can you build a clinic appointment website in Rajasthan?", "Yes. We build clinic websites with doctor details, timings, a map and an online appointment form, plus WhatsApp or SMS reminders, across Pali, Jaipur, Jodhpur, Bikaner and Rajasthan, all online."], ["Does it sync with Google Calendar?", "Yes. Calendar sync prevents double-bookings."]];

  /* FAQ accordion (rebuilt from scratch each time, so the pre-rendered snapshot never doubles up) */
  var f = $('#bkFaq');
  f.innerHTML = P(FAQ.map(function (x, i) {
    return '<div class="q rv" style="--i:' + (i % 3) + '"><h3><button type="button" aria-expanded="false" aria-controls="bkA' + i + '"><span>' + esc(x[0]) + '</span><span class="pm" aria-hidden="true"></span></button></h3><div class="body" id="bkA' + i + '" role="region"><div><p>' + esc(x[1]) + '</p></div></div></div>';
  }).join(''));
  $$('#bkFaq .bk-q button').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = b.closest('.bk-q'), o = !q.classList.contains('open');
      $$('#bkFaq .bk-q.open').forEach(function (x) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (o) { q.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* scroll reveal: hero is never hidden; the 2500ms fallback shows everything once the page is on screen */
  var items = $$('.bk-rv,.bk-steps'), done = false, armed = false;
  function showAll() { if (done) return; done = true; items.forEach(function (e) { e.classList.add('in'); }); }
  function visible() { return !root.classList.contains('hidden'); }
  function arm() { if (armed || done) return; armed = true; setTimeout(showAll, 2500); }
  if (RM || !('IntersectionObserver' in window)) { showAll(); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (e) { io.observe(e); });
    try { document.documentElement.classList.add('bk-js'); } catch (e) { document.documentElement.classList.remove('bk-js'); }
    if (visible()) arm();
    var prevOnView = window.onView;
    window.onView = function (view) { if (prevOnView) prevOnView(view); if (view === 'booking') arm(); };
  }
})();

/* Sales Dashboards page (/dash): hero with a product preview, quick answers, six niche cards, benefits, process and FAQ for #view-dash.
   Markup and CSS live in index.html (#view-dash; every rule is scoped under it and every class carries the ds- prefix).
   Hidden "before" states exist only under html.ds-js, which this script adds after everything is set up, so if anything here
   fails the page stays fully visible. The hero is never hidden. Reveal uses IntersectionObserver with a 2500ms fallback that
   starts when the page is shown; reduced motion shows the final state directly.
   FAQPage / Service / HowTo / BreadcrumbList JSON-LD is built from the visible page by 21-schema.js (HXSchema.sync).
   The data-pick="dash" buttons open the existing quote form through the global data-pick handler in 06-website-page.js. */
(function () {
  var root = document.getElementById('view-dash');
  if (!root || !root.querySelector('#dsFaq')) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return root.querySelector(s); }, $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var STATE = { 'in': 1, open: 1, on: 1 };
  function P(h) {
    return h.replace(/class="([^"]*)"/g, function (m, c) {
      return 'class="' + c.split(/\s+/).filter(Boolean).map(function (x) { return STATE[x] ? x : 'ds-' + x; }).join(' ') + '"';
    });
  }
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var FAQ=[["Can I view the dashboard on my mobile phone?", "Yes. The dashboard is fully responsive and works on phones, tablets and laptops."], ["Is a dashboard different from a spreadsheet?", "Yes. A dashboard is a visual, live summary you can read at a glance, without scrolling through rows."], ["Can it send me a daily summary?", "Yes. An optional daily snapshot can be sent to you on WhatsApp or email."], ["Do I need to be good with computers?", "No. It is built to be simple and easy to read at a glance."]];

  /* FAQ accordion (rebuilt from scratch each time, so the pre-rendered snapshot never doubles up) */
  var f = $('#dsFaq');
  f.innerHTML = P(FAQ.map(function (x, i) {
    return '<div class="q rv" style="--i:' + (i % 3) + '"><h3><button type="button" aria-expanded="false" aria-controls="dsA' + i + '"><span>' + esc(x[0]) + '</span><span class="pm" aria-hidden="true"></span></button></h3><div class="body" id="dsA' + i + '" role="region"><div><p>' + esc(x[1]) + '</p></div></div></div>';
  }).join(''));
  $$('#dsFaq .ds-q button').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = b.closest('.ds-q'), o = !q.classList.contains('open');
      $$('#dsFaq .ds-q.open').forEach(function (x) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (o) { q.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* scroll reveal: hero is never hidden; the 2500ms fallback shows everything once the page is on screen */
  var items = $$('.ds-rv,.ds-steps'), done = false, armed = false;
  function showAll() { if (done) return; done = true; items.forEach(function (e) { e.classList.add('in'); }); }
  function visible() { return !root.classList.contains('hidden'); }
  function arm() { if (armed || done) return; armed = true; setTimeout(showAll, 2500); }
  if (RM || !('IntersectionObserver' in window)) { showAll(); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (e) { io.observe(e); });
    try { document.documentElement.classList.add('ds-js'); } catch (e) { document.documentElement.classList.remove('ds-js'); }
    if (visible()) arm();
    var prevOnView = window.onView;
    window.onView = function (view) { if (prevOnView) prevOnView(view); if (view === 'dash') arm(); };
  }
})();

/* Online Orders page (/orders): hero with a product preview, quick answers, six niche cards, benefits, process and FAQ for #view-orders.
   Markup and CSS live in index.html (#view-orders; every rule is scoped under it and every class carries the od- prefix).
   Hidden "before" states exist only under html.od-js, which this script adds after everything is set up, so if anything here
   fails the page stays fully visible. The hero is never hidden. Reveal uses IntersectionObserver with a 2500ms fallback that
   starts when the page is shown; reduced motion shows the final state directly.
   FAQPage / Service / HowTo / BreadcrumbList JSON-LD is built from the visible page by 21-schema.js (HXSchema.sync).
   The data-pick="orders" buttons open the existing quote form through the global data-pick handler in 06-website-page.js. */
(function () {
  var root = document.getElementById('view-orders');
  if (!root || !root.querySelector('#odFaq')) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return root.querySelector(s); }, $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var STATE = { 'in': 1, open: 1, on: 1 };
  function P(h) {
    return h.replace(/class="([^"]*)"/g, function (m, c) {
      return 'class="' + c.split(/\s+/).filter(Boolean).map(function (x) { return STATE[x] ? x : 'od-' + x; }).join(' ') + '"';
    });
  }
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var FAQ=[["Do I need to pay commission on each order?", "No. Direct orders come to your own website or WhatsApp. Only standard payment-gateway charges apply if online payment is added."], ["Can customers pay by UPI or Cash on Delivery?", "Yes, depending on your written scope."], ["Can I update prices or mark items out of stock?", "Yes. We include a simple way to update items anytime."]];

  /* FAQ accordion (rebuilt from scratch each time, so the pre-rendered snapshot never doubles up) */
  var f = $('#odFaq');
  f.innerHTML = P(FAQ.map(function (x, i) {
    return '<div class="q rv" style="--i:' + (i % 3) + '"><h3><button type="button" aria-expanded="false" aria-controls="odA' + i + '"><span>' + esc(x[0]) + '</span><span class="pm" aria-hidden="true"></span></button></h3><div class="body" id="odA' + i + '" role="region"><div><p>' + esc(x[1]) + '</p></div></div></div>';
  }).join(''));
  $$('#odFaq .od-q button').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = b.closest('.od-q'), o = !q.classList.contains('open');
      $$('#odFaq .od-q.open').forEach(function (x) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (o) { q.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* scroll reveal: hero is never hidden; the 2500ms fallback shows everything once the page is on screen */
  var items = $$('.od-rv,.od-steps'), done = false, armed = false;
  function showAll() { if (done) return; done = true; items.forEach(function (e) { e.classList.add('in'); }); }
  function visible() { return !root.classList.contains('hidden'); }
  function arm() { if (armed || done) return; armed = true; setTimeout(showAll, 2500); }
  if (RM || !('IntersectionObserver' in window)) { showAll(); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (e) { io.observe(e); });
    try { document.documentElement.classList.add('od-js'); } catch (e) { document.documentElement.classList.remove('od-js'); }
    if (visible()) arm();
    var prevOnView = window.onView;
    window.onView = function (view) { if (prevOnView) prevOnView(view); if (view === 'orders') arm(); };
  }
})();

/* Invoices & Payment Reminders page (/invoices): hero with a product preview, quick answers, six niche cards, benefits, process and FAQ for #view-invoices.
   Markup and CSS live in index.html (#view-invoices; every rule is scoped under it and every class carries the iv- prefix).
   Hidden "before" states exist only under html.iv-js, which this script adds after everything is set up, so if anything here
   fails the page stays fully visible. The hero is never hidden. Reveal uses IntersectionObserver with a 2500ms fallback that
   starts when the page is shown; reduced motion shows the final state directly.
   FAQPage / Service / HowTo / BreadcrumbList JSON-LD is built from the visible page by 21-schema.js (HXSchema.sync).
   The data-pick="invoices" buttons open the existing quote form through the global data-pick handler in 06-website-page.js. */
(function () {
  var root = document.getElementById('view-invoices');
  if (!root || !root.querySelector('#ivFaq')) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return root.querySelector(s); }, $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var STATE = { 'in': 1, open: 1, on: 1 };
  function P(h) {
    return h.replace(/class="([^"]*)"/g, function (m, c) {
      return 'class="' + c.split(/\s+/).filter(Boolean).map(function (x) { return STATE[x] ? x : 'iv-' + x; }).join(' ') + '"';
    });
  }
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var FAQ=[["Do reminders stop automatically once someone pays?", "Yes, as soon as the bill is marked paid."], ["Can I customize the reminder wording?", "Yes. The wording is tailored to your polite, brand-friendly tone."], ["Can it include my UPI or payment link?", "Yes. It can include your UPI ID, bank details or a payment gateway link."]];

  /* FAQ accordion (rebuilt from scratch each time, so the pre-rendered snapshot never doubles up) */
  var f = $('#ivFaq');
  f.innerHTML = P(FAQ.map(function (x, i) {
    return '<div class="q rv" style="--i:' + (i % 3) + '"><h3><button type="button" aria-expanded="false" aria-controls="ivA' + i + '"><span>' + esc(x[0]) + '</span><span class="pm" aria-hidden="true"></span></button></h3><div class="body" id="ivA' + i + '" role="region"><div><p>' + esc(x[1]) + '</p></div></div></div>';
  }).join(''));
  $$('#ivFaq .iv-q button').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = b.closest('.iv-q'), o = !q.classList.contains('open');
      $$('#ivFaq .iv-q.open').forEach(function (x) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (o) { q.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* scroll reveal: hero is never hidden; the 2500ms fallback shows everything once the page is on screen */
  var items = $$('.iv-rv,.iv-steps'), done = false, armed = false;
  function showAll() { if (done) return; done = true; items.forEach(function (e) { e.classList.add('in'); }); }
  function visible() { return !root.classList.contains('hidden'); }
  function arm() { if (armed || done) return; armed = true; setTimeout(showAll, 2500); }
  if (RM || !('IntersectionObserver' in window)) { showAll(); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (e) { io.observe(e); });
    try { document.documentElement.classList.add('iv-js'); } catch (e) { document.documentElement.classList.remove('iv-js'); }
    if (visible()) arm();
    var prevOnView = window.onView;
    window.onView = function (view) { if (prevOnView) prevOnView(view); if (view === 'invoices') arm(); };
  }
})();
