/* Static page snapshots for SEO.
   WHY: every route of this site is served by the same index.html and filled in by JavaScript. Google's first look at
   /qr, /dash or /followup therefore sees the HOME page (same title, canonical "/", same text) and reports
   "Duplicate, Google chose different canonical than user". This script saves a copy of each route with its OWN
   <title>, meta description, self-referencing canonical, schema and visible content already in the HTML.
   Cloudflare Pages serves public/qr.html at https://horexitsolutions.com/qr (clean URL), so nothing else changes.

   USE (from the repo root, needs Node 18+ and Playwright):
     npm i -D playwright && npx playwright install chromium
     node scripts/prerender.js            -> qr, dash, followup, businessPlan
     node scripts/prerender.js seo gbp    -> only those routes
     node scripts/prerender.js all        -> every route in sitemap.xml except home
   RE-RUN it after you edit a page's content, title or description, then commit the generated public/<route>.html files.
   It never edits index.html. */
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const PUB = path.join(__dirname, '..', 'public');
const DEFAULT = ['qr', 'dash', 'followup', 'businessPlan'];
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
  for (const v of routes) {
    const page = await ctx.newPage();
    await page.goto(base + '/' + v, { waitUntil: 'load' }); await page.waitForTimeout(400);
    const d = await page.evaluate(v => ({
      title: document.title, canonical: document.querySelector('link[rel=canonical]').href,
      desc: document.querySelector('meta[name=description]').content, robots: document.querySelector('meta[name=robots]').content,
      html: document.getElementById('view-' + v).innerHTML,
      schema: ['service', 'faq', 'howto', 'breadcrumb'].map(id => document.getElementById('schema-' + id)).filter(Boolean).map(e => ({ id: e.id, json: e.textContent }))
    }), v);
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
    const ld = d.schema.map(s => '<script type="application/ld+json" id="' + s.id.replace('schema-', 'schema-') + '">' + s.json + '</script>\n').join('');
    { const m = out.match(/<link rel="stylesheet" href="assets\/css\/styles\.css[^>]*>/); if (!m) throw new Error('styles.css link not found'); out = out.replace(m[0], () => ld + m[0]); }
    /* show this route's view, hide home (JavaScript still takes over on load) */
    rep(/<div id="view-home">/, '<div id="view-home" class="hidden">');
    const start = out.indexOf('<div id="view-' + v + '"'); if (start < 0) throw new Error('no view-' + v);
    const next = out.indexOf('<div id="view-', start + 10);
    const end = next > 0 ? next : out.indexOf('</div>', start) + 6;
    out = out.slice(0, start) + '<div id="view-' + v + '">' + d.html + '</div>\n' + out.slice(end);
    /* the business-plan printout must stay empty and hidden in every snapshot */
    out = out.replace(/<div id="pl-sheet"[^>]*>[\s\S]*?<\/div>/, '<div id="pl-sheet" class="pl-sheet" hidden aria-hidden="true" style="display:none"></div>');
    fs.writeFileSync(path.join(PUB, v + '.html'), out);
    console.log('wrote public/' + v + '.html  |  ' + d.canonical + '  |  ' + d.title);
    await page.close();
  }
  await browser.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
