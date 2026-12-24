/* ============================================================
   Horex IT Solutions – Structured data (SEO / AEO / GEO)

   STATIC (in <head> of index.html, so crawlers that do not run JavaScript see them too):
     Organization, WebSite, LocalBusiness/ProfessionalService

   PER PAGE (this file, rebuilt on every route change from the page the visitor can actually see):
     Service       – from [data-hx-what] on service pages and the services hub (areaServed = Pali, Jaipur, Jodhpur,
                     Udaipur, Kota, Ajmer, Bikaner, Alwar, Sikar, Rajasthan, India)
     FAQPage       – from [data-hx-qa] answer cards and every .faq accordion on the page
     HowTo         – from [data-hx-steps] [data-step] on service pages
     BreadcrumbList– from the visible breadcrumb on the page
     WebApplication– free tool pages (qr, names, walink, budgetPlanner, breakEven, businessPlan, buildsite): name from the h1,
                     description from the visible intro, offers price 0 INR

   Because every value is read from the page itself, the JSON-LD always matches visible content.
   Public API kept for older callers: HXSchema.setFAQ / setHowTo / clearPageSchemas / sync.
   ============================================================ */
(function () {
  'use strict';

  var SITE = 'https://horexitsolutions.com';
  var NAME = 'Horex IT Solutions';
  var ORG_ID = SITE + '/#organization';

  /* view key -> service name + type (only views that sell a service) */
  var SERVICES = {
    website:  ['Custom Website Development', 'Website development'],
    app:      ['Mobile App Development (Android and iOS)', 'Mobile app development'],
    gbp:      ['Google Business Profile and Google Maps Setup', 'Local SEO'],
    seo:      ['Technical SEO and Website Audit', 'Search engine optimization'],
    meta:     ['Facebook and Instagram Ads Management', 'Social media advertising'],
    social:   ['Social Media Management', 'Social media marketing'],
    chatbot:  ['WhatsApp and Website AI Chatbot', 'AI chatbot development'],
    whatsapp: ['WhatsApp Auto-Reply and Automation', 'WhatsApp business automation'],
    voice:    ['AI Voice Calling Agent', 'AI voice agent'],
    followup: ['Automatic Lead Follow-up', 'Business automation'],
    booking:  ['Online Booking and Appointment Reminders', 'Online booking software'],
    dash:     ['Sales and Lead Dashboards', 'Business dashboards'],
    orders:   ['Online Orders from Website and WhatsApp', 'Online ordering system'],
    invoices: ['Invoices and Payment Reminders', 'Invoicing and payment reminder automation'],
    uiux:     ['UI/UX Design for Websites and Apps', 'UI/UX design'],
    services: ['Website Design, Mobile App, SEO and AI Chatbot Services', 'Website design and digital marketing services']
  };

  /* service areas: the same cities as the LocalBusiness block in index.html and the visible copy */
  var CITIES = ['Pali', 'Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer', 'Bikaner', 'Alwar', 'Sikar'];
  function areaServed() {
    return CITIES.map(function (c) { return { '@type': 'City', name: c }; })
      .concat([{ '@type': 'State', name: 'Rajasthan' }, { '@type': 'Country', name: 'India' }]);
  }

  /* free tool views: a WebApplication block is built from the visible h1 and intro */
  var TOOLS = { qr: 1, names: 1, walink: 1, budgetPlanner: 1, breakEven: 1, businessPlan: 1, buildsite: 1 };

  var PATHS = { home: '/', budgetPlanner: '/budgetPlanner', breakEven: '/breakEven', businessPlan: '/businessPlan' };
  function urlFor(v) { return SITE + (PATHS[v] || '/' + v).replace(/^\/$/, '/'); }

  /* ── helpers ─────────────────────────────────────────────── */
  function upsert(id, obj) {
    var el = document.getElementById('schema-' + id);
    if (!el) {
      el = document.createElement('script');
      el.type = 'application/ld+json';
      el.id = 'schema-' + id;
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(obj);
  }
  function remove(id) {
    var el = document.getElementById('schema-' + id);
    if (el) el.remove();
  }
  function txt(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }

  /* ── builders (all read the visible page) ─────────────────── */
  function faqPairs(root) {
    var pairs = [];
    root.querySelectorAll('[data-hx-qa] > div').forEach(function (c) {
      var q = txt(c.querySelector('[data-q]')), a = txt(c.querySelector('[data-a]'));
      if (q && a) pairs.push([q, a]);
    });
    root.querySelectorAll('[data-faq-details] details').forEach(function (d) {
      var q = txt(d.querySelector('summary')), a = txt(d.querySelector('.a'));
      if (q && a) pairs.push([q, a]);
    });
    root.querySelectorAll('[data-sv-faq] .sv-faq').forEach(function (f) {
      var q = txt(f.querySelector('button > span')), a = txt(f.querySelector('.sv-body p'));
      if (q && a) pairs.push([q, a]);
    });
    root.querySelectorAll('[data-ft-faq] .ft-faq').forEach(function (f) {
      var q = txt(f.querySelector('button > span')), a = txt(f.querySelector('.ft-body p'));
      if (q && a) pairs.push([q, a]);
    });
    root.querySelectorAll('[data-au-faq] .au-faq').forEach(function (f) {
      var q = txt(f.querySelector('button > span')), a = txt(f.querySelector('.au-body p'));
      if (q && a) pairs.push([q, a]);
    });
    root.querySelectorAll('[data-ux-faq] .ux-q').forEach(function (f) {
      var q = txt(f.querySelector('button > span')), a = txt(f.querySelector('.ux-body p'));
      if (q && a) pairs.push([q, a]);
    });
    root.querySelectorAll('[data-se-faq] .se-q').forEach(function (f) {
      var q = txt(f.querySelector('button > span')), a = txt(f.querySelector('.se-body p'));
      if (q && a) pairs.push([q, a]);
    });
    root.querySelectorAll('[data-mt-faq] .mt-q').forEach(function (f) {
      var q = txt(f.querySelector('button > span')), a = txt(f.querySelector('.mt-body p'));
      if (q && a) pairs.push([q, a]);
    });
    root.querySelectorAll('[data-so-faq] .so-q').forEach(function (f) {
      var q = txt(f.querySelector('button > span')), a = txt(f.querySelector('.so-body p'));
      if (q && a) pairs.push([q, a]);
    });
    root.querySelectorAll('[data-cb-faq] .cb-q').forEach(function (f) {
      var q = txt(f.querySelector('button > span')), a = txt(f.querySelector('.cb-body p'));
      if (q && a) pairs.push([q, a]);
    });
    root.querySelectorAll('[data-wh-faq] .wh-q').forEach(function (f) {
      var q = txt(f.querySelector('button > span')), a = txt(f.querySelector('.wh-body p'));
      if (q && a) pairs.push([q, a]);
    });
    root.querySelectorAll('[data-vc-faq] .vc-q').forEach(function (f) {
      var q = txt(f.querySelector('button > span')), a = txt(f.querySelector('.vc-body p'));
      if (q && a) pairs.push([q, a]);
    });
    root.querySelectorAll('[data-fu-faq] .fu-q').forEach(function (f) {
      var q = txt(f.querySelector('button > span')), a = txt(f.querySelector('.fu-body p'));
      if (q && a) pairs.push([q, a]);
    });
    root.querySelectorAll('[data-bk-faq] .bk-q').forEach(function (f) {
      var q = txt(f.querySelector('button > span')), a = txt(f.querySelector('.bk-body p'));
      if (q && a) pairs.push([q, a]);
    });
    root.querySelectorAll('[data-ds-faq] .ds-q').forEach(function (f) {
      var q = txt(f.querySelector('button > span')), a = txt(f.querySelector('.ds-body p'));
      if (q && a) pairs.push([q, a]);
    });
    root.querySelectorAll('[data-od-faq] .od-q').forEach(function (f) {
      var q = txt(f.querySelector('button > span')), a = txt(f.querySelector('.od-body p'));
      if (q && a) pairs.push([q, a]);
    });
    root.querySelectorAll('[data-iv-faq] .iv-q').forEach(function (f) {
      var q = txt(f.querySelector('button > span')), a = txt(f.querySelector('.iv-body p'));
      if (q && a) pairs.push([q, a]);
    });
    root.querySelectorAll('[data-gb-faq] .gb-q').forEach(function (f) {
      var q = txt(f.querySelector('button > span')), a = txt(f.querySelector('.gb-body p'));
      if (q && a) pairs.push([q, a]);
    });
    root.querySelectorAll('[data-ap-faq] .ap-q').forEach(function (f) {
      var q = txt(f.querySelector('button > span')), a = txt(f.querySelector('.ap-body p'));
      if (q && a) pairs.push([q, a]);
    });
    root.querySelectorAll('[data-ws-faq] .ws-q').forEach(function (f) {
      var q = txt(f.querySelector('button > span')), a = txt(f.querySelector('.ws-body p'));
      if (q && a) pairs.push([q, a]);
    });
    root.querySelectorAll('.faq').forEach(function (f) {
      var q = txt(f.querySelector('button span')), a = txt(f.querySelector('.faq-body p'));
      if (q && a) pairs.push([q, a]);
    });
    return pairs;
  }
  function stepList(root) {
    return Array.prototype.map.call(root.querySelectorAll('[data-hx-steps] [data-step]'), txt).filter(Boolean);
  }
  function crumbs(root, v) {
    var nav = root.querySelector('nav[aria-label="Breadcrumb"]');
    if (!nav) return null;
    var items = [];
    Array.prototype.forEach.call(nav.children, function (n) {
      var t = txt(n);
      if (!t || t === '/') return;
      var href = n.getAttribute && n.getAttribute('data-go');
      items.push({ name: t, url: href ? urlFor(href) : urlFor(v) });
    });
    return items.length > 1 ? items : null;
  }

  function sync(v) {
    ['service', 'faq', 'howto', 'breadcrumb', 'webapp', 'contactpage'].forEach(remove);
    /* Schema is built from English page text, so skip while the Hindi view is showing */
    if (window.LANG === 'hi') return;
    var root = document.getElementById('view-' + (window.NICHES && window.NICHES[v] ? 'niche' : v));
    if (!root) return;
    var pageUrl = urlFor(v);

    var svc = SERVICES[v], what = txt(root.querySelector('[data-hx-what]'));
    if (svc && what) {
      upsert('service', {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': pageUrl + '#service',
        name: svc[0],
        serviceType: svc[1],
        description: what,
        url: pageUrl,
        provider: { '@id': SITE + '/#business' },
        areaServed: areaServed(),
        availableLanguage: ['English', 'Hindi']
      });
    }

    var pairs = faqPairs(root);
    if (pairs.length) {
      upsert('faq', {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        '@id': pageUrl + '#faq',
        url: pageUrl,
        mainEntity: pairs.map(function (p) {
          return { '@type': 'Question', name: p[0], acceptedAnswer: { '@type': 'Answer', text: p[1] } };
        })
      });
    }

    if (v === 'quote') {
      var qh = txt(root.querySelector('h1')), qi = txt(root.querySelector('h1 + p'));
      if (qh && qi) {
        upsert('contactpage', {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          '@id': pageUrl + '#contactpage',
          name: qh,
          url: pageUrl,
          description: qi,
          isPartOf: { '@id': SITE + '/#website' },
          about: { '@id': SITE + '/#business' },
          mainEntity: { '@id': SITE + '/#business' },
          inLanguage: ['en', 'hi'],
          areaServed: areaServed()
        });
      }
    }

    if (TOOLS[v]) {
      var h1 = txt(root.querySelector('h1')), intro = txt(root.querySelector('h1 + p'));
      if (h1 && intro) {
        upsert('webapp', {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          '@id': pageUrl + '#webapp',
          name: h1,
          url: pageUrl,
          description: intro,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Any (runs in a web browser)',
          browserRequirements: 'Requires JavaScript',
          isAccessibleForFree: true,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
          provider: { '@id': SITE + '/#business' },
          inLanguage: ['en', 'hi'],
          areaServed: areaServed()
        });
      }
    }

    var steps = stepList(root);
    if (svc && steps.length) {
      upsert('howto', {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How the ' + svc[0] + ' process works at ' + NAME,
        step: steps.map(function (t, i) {
          return { '@type': 'HowToStep', position: i + 1, name: 'Step ' + (i + 1), text: t };
        })
      });
    }

    var cr = crumbs(root, v);
    if (cr) {
      upsert('breadcrumb', {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: cr.map(function (c, i) {
          return { '@type': 'ListItem', position: i + 1, name: c.name, item: c.url };
        })
      });
    }
  }

  /* ── legacy API (kept so older scripts do not break) ──────── */
  function setFAQ(pageId, pairs) {
    if (!pairs || !pairs.length) return;
    upsert('faq-' + pageId, {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: pairs.map(function (p) { return { '@type': 'Question', name: p[0], acceptedAnswer: { '@type': 'Answer', text: p[1] } }; })
    });
  }
  function setHowTo(pageId, title, steps) {
    if (!steps || !steps.length) return;
    upsert('howto-' + pageId, {
      '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to get ' + title + ' from ' + NAME,
      step: steps.map(function (t, i) { return { '@type': 'HowToStep', position: i + 1, name: 'Step ' + (i + 1), text: t }; })
    });
  }
  function clearPageSchemas(pageId) { remove('faq-' + pageId); remove('howto-' + pageId); }

  window.HXSchema = { sync: sync, setFAQ: setFAQ, setHowTo: setHowTo, clearPageSchemas: clearPageSchemas };

  /* Rebuild on every route change (the router calls window.onView after showing the page) */
  var prev = window.onView;
  window.onView = function (v) { if (prev) prev(v); try { sync(v); } catch (e) { /* never block the page over schema */ } };
})();
