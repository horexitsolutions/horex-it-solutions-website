/* Static page snapshots for SEO.
   WHY: every route of this site is served by the same index.html and filled in by JavaScript. Google's first look at
   /qr, /dash or /followup therefore sees the HOME page (same title, canonical "/", same text) and reports
   "Duplicate, Google chose different canonical than user". This script saves a copy of each route with its OWN
   <title>, meta description, self-referencing canonical, schema and visible content already in the HTML.
   Cloudflare Pages serves public/qr.html at https://horexitsolutions.com/qr (clean URL), so nothing else changes.

   USE (from the repo root, needs Node 18+ and Playwright):
     npm i -D playwright && npx playwright install chromium
     node scripts/prerender.js            -> the default routes listed in DEFAULT below (the main service pages, services hub,
                                             free tools hub and the four tool/automation pages that were snapshotted before)
     node scripts/prerender.js seo gbp    -> only those routes
     node scripts/prerender.js all        -> every route in sitemap.xml except home
   RE-RUN it after you edit a page's content, title or description, then commit the generated public/<route>.html files.
   It never edits index.html. */
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const PUB = path.join(__dirname, '..', 'public');
/* Routes that target search keywords (local + service) get their own static snapshot, so Google and AI crawlers see the
   right <title>, description, canonical, H1, copy, FAQ and JSON-LD without running JavaScript. Home is index.html itself. */
const DEFAULT = ['website', 'app', 'chatbot', 'whatsapp', 'gbp', 'seo', 'audit', 'services', 'freetools', 'contact', 'demo', 'booking',
  'qr', 'dash', 'followup', 'businessPlan', 'orders', 'invoices', 'voice', 'quote', 'work',
  'clinic', 'dental', 'cafe', 'dining', 'coaching', 'realty', 'interiors', 'salon', 'fitness', 'boutique', 'jewellery', 'stays', 'advisory', 'legal', 'diagnostics', 'vet', 'events', 'logistics', 'retail', 'tours'];
const SITE = 'https://horexitsolutions.com';
/* the three static blocks in index.html's <head> are never copied from a page; everything else with id schema-* is page JSON-LD */
const STATIC_LD = ['schema-organization', 'schema-website', 'schema-localbusiness'];
let routes = process.argv.slice(2);
if (routes[0] === 'all') routes = [...fs.readFileSync(path.join(PUB, 'sitemap.xml'), 'utf8').matchAll(/<loc>https:\/\/horexitsolutions\.com\/([^<]+)<\/loc>/g)].map(m => m[1]);
if (!routes.length) routes = DEFAULT;
const TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.html': 'text/html', '.xml': 'application/xml', '.txt': 'text/plain' };
const attr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

(async () => {
  const src = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8');
  /* tiny server: any path without a file extension returns the ORIGINAL index.html (never an old snapshot) */
  const srv = http.createServer((q, r) => {
    const u = decodeURIComponent(q.url.split('?')[0]), ext = path.extname(u);
    const f = ext ? path.join(PUB, u) : path.join(PUB, 'index.html');
    if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
  }).listen(0);
  const base = 'http://localhost:' + srv.address().port;
  const browser = await chromium.launch(); const ctx = await browser.newContext();
  await ctx.route('**/*', r => {
    const u = r.request().url();
    if (u.startsWith(base)) return r.continue();
    if (u.includes('cdn.tailwindcss.com')) return r.fulfill({ contentType: 'text/javascript', body: 'window.tailwind={};' });
    return r.fulfill({ contentType: 'text/plain', body: '' });
  });
  const seenTitles = new Map();
  for (const v of routes) {
    const page = await ctx.newPage();
    await page.goto(base + '/' + v, { waitUntil: 'load' }); await page.waitForTimeout(400);
    /* the 20 industry routes (/clinic, /cafe ...) share one template view, #view-niche */
    const vid = await page.evaluate(v => (window.NICHES && window.NICHES[v]) ? 'niche' : v, v);
    const d = await page.evaluate(([v, vid, STATIC_LD]) => ({
      title: document.title, canonical: document.querySelector('link[rel=canonical]').href,
      desc: document.querySelector('meta[name=description]').content, robots: document.querySelector('meta[name=robots]').content,
      html: document.getElementById('view-' + vid).innerHTML,
      h1: document.getElementById('view-' + vid).querySelectorAll('h1').length,
      schema: [...document.querySelectorAll('script[type="application/ld+json"][id^="schema-"]')].filter(e => !STATIC_LD.includes(e.id)).map(e => ({ id: e.id, json: e.textContent }))
    }), [v, vid, STATIC_LD]);
    /* the shared motion hook (HorexMotion in 19-language-and-router.js) adds data-hx / hx-in / --hx-i at run time; keep that state out of the snapshot */
    d.html = d.html.replace(/ data-hx=""/g, '').replace(/\s*--hx-i:\s*\d+;/g, '').replace(/\s+hx-in(?=[\s"])/g, '').replace(/ style=""/g, '');
    let out = src; const rep = (re, to) => { if (!re.test(out)) throw new Error('pattern not found: ' + re); out = out.replace(re, () => to); };
    rep(/<title>[\s\S]*?<\/title>/, '<title>' + d.title.replace(/&/g, '&amp;') + '</title>');
    rep(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + attr(d.desc) + '">');
    rep(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="' + attr(d.robots) + '">');
    rep(/<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="' + d.canonical + '">');
    rep(/<meta property="og:url" content="[^"]*">/, '<meta property="og:url" content="' + d.canonical + '">');
    rep(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + attr(d.title) + '">');
    rep(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + attr(d.desc) + '">');
    rep(/<meta name="twitter:title" content="[^"]*">/, '<meta name="twitter:title" content="' + attr(d.title) + '">');
    rep(/<meta name="twitter:description" content="[^"]*">/, '<meta name="twitter:description" content="' + attr(d.desc) + '">');
    /* safety checks: fail loudly instead of publishing a snapshot that could hurt indexing */
    if (d.canonical !== SITE + '/' + v) throw new Error(v + ': canonical is ' + d.canonical + ', expected ' + SITE + '/' + v);
    if (/noindex/i.test(d.robots)) throw new Error(v + ': robots meta contains noindex (' + d.robots + ')');
    if (d.h1 !== 1) throw new Error(v + ': expected exactly one <h1> in the page, found ' + d.h1);
    if (seenTitles.has(d.title)) throw new Error(v + ': title is the same as /' + seenTitles.get(d.title) + ' (' + d.title + ')');
    seenTitles.set(d.title, v);
    const ld = d.schema.map(s => '<script type="application/ld+json" id="' + s.id.replace('schema-', 'schema-') + '">' + s.json + '</script>\n').join('');
    { const m = out.match(/<link rel="stylesheet" href="assets\/css\/styles\.css[^>]*>/); if (!m) throw new Error('styles.css link not found'); out = out.replace(m[0], () => ld + m[0]); }
    /* show this route's view, hide home (JavaScript still takes over on load) */
    rep(/<div id="view-home">/, '<div id="view-home" class="hidden">');
    const start = out.indexOf('<div id="view-' + vid + '"'); if (start < 0) throw new Error('no view-' + vid);
    const next = out.indexOf('<div id="view-', start + 10);
    const end = next > 0 ? next : out.indexOf('</div>', start) + 6;
    out = out.slice(0, start) + '<div id="view-' + vid + '">' + d.html + '</div>\n' + out.slice(end);
    /* index.html carries the HOME page's <noscript> fallback (home H1 + home copy). Left as is, every snapshot would repeat
       the home heading and text in its raw HTML, which is a duplicate-content signal for /services, /freetools and the rest.
       Give each route its own short fallback built from its own title and description (no second <h1>). */
    {
      const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const ns = /<noscript>\s*<div style="font-family:Arial,sans-serif[\s\S]*?<\/noscript>/;
      if (!ns.test(out)) throw new Error(v + ': home <noscript> fallback not found');
      out = out.replace(ns, () => '<noscript>\n  <div style="font-family:Arial,sans-serif;max-width:680px;margin:40px auto;padding:20px;line-height:1.7">\n    <p><strong>' + esc(d.title) + '</strong></p>\n    <p>' + esc(d.desc) + '</p>\n    <p><strong>Phone / WhatsApp:</strong> <a href="tel:+919414122762">+91 9414122762</a><br>\n    <strong>Email:</strong> <a href="mailto:hello@horexitsolutions.com">hello@horexitsolutions.com</a></p>\n    <p><a href="/">Home</a> &middot; <a href="/services">Services</a> &middot; <a href="/freetools">Free tools</a> &middot; <a href="/contact">Contact</a></p>\n  </div>\n</noscript>');
    }
    /* the business-plan printout must stay empty and hidden in every snapshot */
    out = out.replace(/<div id="pl-sheet"[^>]*>[\s\S]*?<\/div>/, '<div id="pl-sheet" class="pl-sheet" hidden aria-hidden="true" style="display:none"></div>');
    fs.writeFileSync(path.join(PUB, v + '.html'), out);
    console.log('wrote public/' + v + '.html  |  ' + d.canonical + '  |  ' + d.title + '  |  schema: ' + (d.schema.map(x => x.id.replace('schema-', '')).join(', ') || 'none'));
    await page.close();
  }
  await browser.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
