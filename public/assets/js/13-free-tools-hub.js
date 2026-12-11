/* Free tools hub (/freetools): goal workflow bar, live tool preview stage, filter tabs with a sliding pill, 13 tool cards
   (6 live, 7 "Coming soon"), FAQ accordion, masked headings and reveal motion for #view-freetools.
   Markup and CSS live in index.html (#view-freetools; every rule is scoped under it and every class carries the ft- prefix).
   Hidden "before" states exist only under html.ft-js, which this script adds after everything is rendered,
   so if anything here fails the page stays fully visible. Reduced motion shows the final state directly.
   Tool names and descriptions are the exact wording of the page; previews use clearly labelled sample numbers. */
(function () {
  var root = document.getElementById('view-freetools');
  if (!root || !root.querySelector('#ftGroups')) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return root.querySelector(s); };

  /* ---------- icons (duotone, 40x40) ---------- */
  var N='#001F5B',E='#009A49',M='#CBE8D8';
  function svg(b){return '<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">'+b+'</svg>'}
  var IC={
  names:svg('<path d="M20 5a10 10 0 0 0-5 18.6V27h10v-3.4A10 10 0 0 0 20 5z" fill="'+M+'" stroke="'+N+'" stroke-width="2.2" stroke-linejoin="round"/><path d="M16 31h8M17.5 35h5" stroke="'+E+'" stroke-width="2.4" stroke-linecap="round"/><path d="M20 12v6l3 2" stroke="'+N+'" stroke-width="2" stroke-linecap="round"/>'),
  budget:svg('<rect x="4" y="11" width="32" height="22" rx="5" fill="'+M+'" stroke="'+N+'" stroke-width="2.2"/><path d="M4 16h32" stroke="'+N+'" stroke-width="2.2"/><circle cx="29" cy="25" r="3.2" fill="'+E+'"/><path d="M9 8l18-3 2 6" stroke="'+E+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'),
  be:svg('<path d="M6 6v28h28" stroke="'+N+'" stroke-width="2.4" stroke-linecap="round"/><path d="M9 30 31 10" stroke="'+N+'" stroke-width="2.4" stroke-linecap="round"/><path d="M9 14l22 14" stroke="'+E+'" stroke-width="2.4" stroke-linecap="round"/><circle cx="20" cy="20" r="4" fill="#fff" stroke="'+E+'" stroke-width="2.4"/>'),
  wa:svg('<path d="M6 8h24a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H17l-7 6v-6H6a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z" fill="'+M+'" stroke="'+N+'" stroke-width="2.2" stroke-linejoin="round"/><path d="M14 17h8M26 14h4a3 3 0 0 1 0 6h-4" stroke="'+E+'" stroke-width="2.3" stroke-linecap="round"/>'),
  plan:svg('<path d="M10 4h15l7 7v23a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#fff" stroke="'+N+'" stroke-width="2.2" stroke-linejoin="round"/><path d="M25 4v7h7" stroke="'+N+'" stroke-width="2.2" stroke-linejoin="round"/><path d="M13 17h14M13 22h14M13 27h8" stroke="'+E+'" stroke-width="2.3" stroke-linecap="round"/>'),
  bio:svg('<circle cx="20" cy="20" r="14" fill="'+M+'" stroke="'+N+'" stroke-width="2.2"/><circle cx="20" cy="20" r="5" stroke="'+N+'" stroke-width="2.2"/><path d="M25 20v2.5a3.5 3.5 0 0 0 7 0V20" stroke="'+E+'" stroke-width="2.3" stroke-linecap="round"/>'),
  reply:svg('<path d="M6 7h22a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H16l-6 5v-5H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z" fill="#fff" stroke="'+N+'" stroke-width="2.2" stroke-linejoin="round"/><path d="M17 11l1.8 3.7 4 .5-2.9 2.8.7 4L17 20.1l-3.6 1.9.7-4-2.9-2.8 4-.5z" fill="'+E+'"/><path d="M32 18l4 4-4 4" stroke="'+N+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'),
  check:svg('<rect x="5" y="5" width="30" height="30" rx="7" fill="'+M+'" stroke="'+N+'" stroke-width="2.2"/><path d="M11 14l2.5 2.5L18 12M11 24l2.5 2.5L18 22" stroke="'+E+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 14h8M22 24h8" stroke="'+N+'" stroke-width="2.3" stroke-linecap="round"/>'),
  spark:svg('<path d="M18 5l3.2 9.8L31 18l-9.8 3.2L18 31l-3.2-9.8L5 18l9.8-3.2z" fill="'+M+'" stroke="'+N+'" stroke-width="2.2" stroke-linejoin="round"/><path d="M31 5v8M27 9h8M31 27v6M28 30h6" stroke="'+E+'" stroke-width="2.3" stroke-linecap="round"/>'),
  card:svg('<rect x="3" y="9" width="26" height="17" rx="3" fill="'+M+'" stroke="'+N+'" stroke-width="2.2"/><rect x="11" y="15" width="26" height="17" rx="3" fill="#fff" stroke="'+N+'" stroke-width="2.2"/><path d="M16 22h10M16 27h6" stroke="'+E+'" stroke-width="2.3" stroke-linecap="round"/>'),
  upi:svg('<path d="M9 36 13 5h14l4 31" stroke="'+N+'" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><rect x="12" y="10" width="16" height="16" rx="2" fill="#fff" stroke="'+N+'" stroke-width="2"/><g fill="'+N+'"><rect x="15" y="13" width="4" height="4"/><rect x="21" y="13" width="4" height="4"/><rect x="15" y="19" width="4" height="4"/></g><rect x="21" y="19" width="4" height="4" fill="'+E+'"/>'),
  bill:svg('<path d="M9 4h22v32l-4-3-3.5 3L20 33l-3.5 3L13 33l-4 3z" fill="#fff" stroke="'+N+'" stroke-width="2.2" stroke-linejoin="round"/><path d="M14 12h12M14 18h12" stroke="'+N+'" stroke-width="2.2" stroke-linecap="round"/><path d="M14 25h5" stroke="'+N+'" stroke-width="2.2" stroke-linecap="round"/><path d="M22 25h4" stroke="'+E+'" stroke-width="2.6" stroke-linecap="round"/>'),
  qr:svg('<g stroke="'+N+'" stroke-width="2.2"><rect x="5" y="5" width="12" height="12" rx="2"/><rect x="23" y="5" width="12" height="12" rx="2"/><rect x="5" y="23" width="12" height="12" rx="2"/></g><g fill="'+N+'"><rect x="9" y="9" width="4" height="4"/><rect x="27" y="9" width="4" height="4"/><rect x="9" y="27" width="4" height="4"/></g><path d="M29 21l2.2 4.6 5 .6-3.7 3.5.9 5-4.4-2.4-4.4 2.4.9-5-3.7-3.5 5-.6z" fill="'+E+'"/>')
  };
  var GI={
  start:'<svg viewBox="0 0 26 26" fill="none"><path d="M6 23V3" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M6 5h14l-3.5 5L20 15H6z" fill="#2BD17E" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>',
  cust:'<svg viewBox="0 0 26 26" fill="none"><circle cx="10" cy="9" r="4" stroke="#fff" stroke-width="2.3"/><path d="M3 22c.8-4 3.5-6 7-6s6.2 2 7 6" stroke="#fff" stroke-width="2.3" stroke-linecap="round"/><path d="M19 8v6M16 11h6" stroke="#2BD17E" stroke-width="2.3" stroke-linecap="round"/></svg>',
  print:'<svg viewBox="0 0 26 26" fill="none"><path d="M7 9V4h12v5" stroke="#fff" stroke-width="2.3" stroke-linejoin="round"/><rect x="3" y="9" width="20" height="9" rx="2.5" stroke="#fff" stroke-width="2.3"/><rect x="7" y="14" width="12" height="8" rx="1.5" fill="#2BD17E"/></svg>'
  };

  /* ---------- data (exact titles, descriptions, tags) ---------- */
  var G=[
   {id:'start',name:'Starting a business',sub:'Name it, cost it, price it, plan it.',gi:'start',tools:[
    {k:'names',t:'Business name ideas',d:'Name ideas for your kind of business, and a self-check list. Ideas only, not a legal check.',go:'names',ic:'names'},
    {k:'budget',t:'Startup budget planner',d:'Start costs, monthly costs, total and how long your money lasts. Print it on one page.',go:'budgetPlanner',ic:'budget'},
    {k:'be',t:'Price and break-even calculator',d:'What you keep per sale, your margin and the sales you need to break even.',go:'breakEven',ic:'be'},
    {k:'wa',t:'WhatsApp link and QR',d:'A click-to-chat link and a QR code from your own number. Nothing is saved.',go:'walink',ic:'wa'},
    {k:'plan',t:'One-page business plan',d:'Eight guided questions, then print or save one clear page. No forecasts.',go:'businessPlan',ic:'plan'},
    {k:'bio',t:'Bio and caption generator',d:'Instagram bio, Google description and five captions for your kind of business.',ic:'bio'},
    {k:'reply',t:'Google review reply writer',d:'Paste a review, get three polite replies. English or Hindi.',ic:'reply'},
    {k:'check',t:'Business starter checklist',d:'Eight steps from idea to first customers. Your ticks stay on your phone.',ic:'check'}]},
   {id:'cust',name:'Get more customers',sub:'Look good online and get found.',gi:'cust',tools:[
    {k:'prompt',t:'AI prompt kit',d:'Ready prompts for a logo, poster, photo clean-up, highlight covers, WhatsApp Status, bio and a 30-day plan.',ic:'spark'}]},
   {id:'pay',name:'Print and pay',sub:'Counter-ready prints and payment.',gi:'print',tools:[
    {k:'vcard',t:'Visiting card',d:'Front and back, print-ready PDF with 3 mm bleed. Add your name, phone, address and colours.',ic:'card'},
    {k:'upi',t:'UPI QR standee',d:'A “Scan & Pay” stand made from your own UPI ID. Customers pay you directly.',ic:'upi'},
    {k:'bill',t:'Bill and quotation maker',d:'A clean bill or quotation with tested totals. GST only if you give your own GSTIN.',ic:'bill'},
    {k:'rqr',t:'Google review QR',d:'Customers scan and land on your Google review box. A4, A5 and sticker sizes, in Hindi and English.',go:'qr',ic:'qr'}]}
  ];
  var ALL=[];G.forEach(function(g){g.tools.forEach(function(t){t.g=g.id;ALL.push(t)})});
  var byK={};ALL.forEach(function(t){byK[t.k]=t});

  /* ---------- class prefix: every class written below is namespaced "ft-" (state classes stay plain) ---------- */
  var STATE = { 'in': 1, on: 1, open: 1, swap: 1, enter: 1, spot: 1, hl: 1, dim: 1 };
  function P(h) {
    return h.replace(/class="([^"]*)"/g, function (m, c) {
      return 'class="' + c.split(/\s+/).filter(Boolean).map(function (x) { return STATE[x] ? x : 'ft-' + x; }).join(' ') + '"';
    });
  }
  function slide(el, pill) {
    if (!el || !pill) return;
    pill.style.width = el.offsetWidth + 'px'; pill.style.height = el.offsetHeight + 'px';
    pill.style.transform = 'translate(' + el.offsetLeft + 'px,' + el.offsetTop + 'px)';
  }
  function qr(seed) {
    var n = 15, c = 5, s = seed, o = '';
    function r() { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }
    function fin(x, y) { return '<rect x="' + x * c + '" y="' + y * c + '" width="' + 7 * c + '" height="' + 7 * c + '" rx="6" fill="#001F5B"/><rect x="' + (x + 1) * c + '" y="' + (y + 1) * c + '" width="' + 5 * c + '" height="' + 5 * c + '" rx="4" fill="#fff"/><rect x="' + (x + 2) * c + '" y="' + (y + 2) * c + '" width="' + 3 * c + '" height="' + 3 * c + '" rx="2" fill="#001F5B"/>'; }
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
      if ((x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9)) continue;
      if (r() > .52) o += '<rect x="' + x * c + '" y="' + y * c + '" width="' + (c - .6) + '" height="' + (c - .6) + '" rx="1" fill="' + (r() > .85 ? '#009A49' : '#001F5B') + '"/>';
    }
    return '<svg class="qr" viewBox="0 0 ' + n * c + ' ' + n * c + '" aria-hidden="true">' + o + fin(0, 0) + fin(n - 7, 0) + fin(0, n - 7) + '</svg>';
  }
  var TK = '<svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" fill="#E4F5EC"/><path d="M5 8.2 7.1 10.3 11 6" stroke="#009A49" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function w(n) { return '<span>' + n + '</span>'; }

  /* ---------- the 13 tool cards: live ones prominent, "Coming soon" ones grouped under each heading ---------- */
  var grpEl = $('#ftGroups');
  function card(t, i) {
    var live = !!t.go;
    var head = live
      ? '<div class="ic">' + IC[t.ic] + '</div><div class="row"><h3>' + t.t + '</h3><span class="live"><i></i>Live</span></div>'
      : '<div class="top2"><div class="ic">' + IC[t.ic] + '</div><div><h3>' + t.t + '</h3><span class="soon">Coming soon</span></div></div>';
    var act = live
      ? '<div class="acts"><a href="/' + t.go + '" data-go="' + t.go + '" class="openl">Open →<span class="sr"> ' + t.t + '</span></a><button type="button" class="pvb" data-pv="' + t.k + '">Preview</button></div>'
      : '<button type="button" class="openl" data-soon="' + t.t + '">Open →<span class="sr"> ' + t.t + '</span></button>';
    return '<article class="tool' + (live ? ' act' : ' soonc') + '" data-k="' + t.k + '" style="--i:' + i + '">' + head + '<p>' + t.d + '</p>' + act + '</article>';
  }
  grpEl.innerHTML = P(G.map(function (g) {
    var lv = g.tools.filter(function (t) { return t.go; }), sn = g.tools.filter(function (t) { return !t.go; }), i = 0;
    return '<section class="grp" data-g="' + g.id + '" id="ft-' + g.name.toLowerCase().replace(/[^a-z]+/g, '-') + '" aria-labelledby="gh-' + g.id + '">' +
      '<div class="ghead"><span class="gi" aria-hidden="true">' + GI[g.gi] + '</span><div><h2 id="gh-' + g.id + '" class="mk" style="font-size:clamp(1.4rem,2.6vw,1.9rem)">' + g.name + '</h2><p>' + g.sub + '</p></div><span class="line" aria-hidden="true"></span>' +
      '<span class="gcount">' + w(g.tools.length) + ' ' + w(g.tools.length === 1 ? 'tool' : 'tools') + (lv.length ? ' · ' + w(lv.length) + ' ' + w('ready') : '') + '</span></div>' +
      (lv.length ? '<div class="grid">' + lv.map(function (t) { return card(t, i++); }).join('') + '</div>' : '') +
      (sn.length ? '<div class="soonwrap"><div class="shead">Coming soon<em>' + sn.length + '</em></div><div class="sgrid">' + sn.map(function (t) { return card(t, i++); }).join('') + '</div></div>' : '') +
      '</section>';
  }).join(''));

  /* ---------- filter tabs with a sliding pill ---------- */
  var FIL = [{ id: 'all', n: 'All tools' }].concat(G.map(function (g) { return { id: g.id, n: g.name }; }));
  var cur = 'all', tabsIn = $('#ftTabsIn');
  [].forEach.call(tabsIn.querySelectorAll('.ft-tab'), function (n) { n.parentNode.removeChild(n); }); /* a prerendered snapshot already contains them */
  tabsIn.insertAdjacentHTML('beforeend', P(FIL.map(function (f) {
    var c = f.id === 'all' ? ALL.length : G.filter(function (g) { return g.id === f.id; })[0].tools.length;
    return '<button type="button" class="tab" data-f="' + f.id + '" aria-pressed="' + (f.id === 'all') + '">' + f.n + '<em>' + c + '</em></button>';
  }).join('')));
  function syncTab() { slide($('.ft-tab[aria-pressed="true"]'), $('#ftTpill')); }
  function enter() {
    [].forEach.call(root.querySelectorAll('.ft-grp:not([hidden]) .ft-tool'), function (c, i) {
      c.style.setProperty('--e', i); c.classList.remove('enter'); void c.offsetWidth; c.classList.add('enter');
    });
  }
  function setFilter(id, after) {
    if (id === cur) { if (after) after(); return; }
    cur = id;
    [].forEach.call(root.querySelectorAll('.ft-tab'), function (b) { b.setAttribute('aria-pressed', b.dataset.f === id); }); syncTab();
    function apply() {
      [].forEach.call(root.querySelectorAll('.ft-grp'), function (g) { g.hidden = !(id === 'all' || g.dataset.g === id); });
      grpEl.classList.remove('swap'); enter(); if (after) after();
    }
    if (RM) { apply(); return; }
    grpEl.classList.add('swap'); setTimeout(apply, 230);
  }
  $('#ftTabs').addEventListener('click', function (e) { var b = e.target.closest('.ft-tab'); if (b) setFilter(b.dataset.f); });

  /* ---------- animated previews (sample numbers, labelled "Illustrative preview") ---------- */
/* ---------- previews ---------- */
  var PV={
  names:function(){return '<div class="pvw pv-names"><div class="fld"><span class="lbl">Your kind of business</span><b>Cafe in Jaipur<i class="caret"></i></b></div><div class="chips">'+['Pink City Brew','Cup &amp; Corner','The Daily Chai','Brew Lane'].map(function(n,i){return '<span style="--i:'+i+'">'+n+'</span>'}).join('')+'</div><div class="chk"><b>Self-check list</b>'+['Easy to say and spell','Not too close to another shop','Handles free on social media'].map(function(n,i){return '<p style="--i:'+(i+4)+'">'+TK+n+'</p>'}).join('')+'</div><small>Ideas only, not a legal check. Sample names.</small></div>'},
  budget:function(){return '<div class="pvw pv-bud"><div class="tots"><div class="tot"><span>Start costs</span><b>₹ 4,20,000</b></div><div class="tot"><span>Monthly costs</span><b>₹ 68,000</b></div></div><div class="bars">'+[['Interiors',46],['Equipment',30],['Stock',14],['Licences',10]].map(function(r,i){return '<div class="br" style="--i:'+i+'"><span>'+r[0]+'</span><div class="tr"><i style="--w:'+r[1]*2+'%"></i></div><span>'+r[1]+'%</span></div>'}).join('')+'</div><div class="last"><span>How long your money lasts</span><b>6 months</b></div><span class="pv-note">Sample numbers</span></div>'},
  be:function(){return '<div class="pvw pv-be"><div class="st"><div>You keep per sale<b>₹ 60</b></div><div>Your margin<b>40%</b></div><div>Sales to break even<b>250</b></div></div><svg viewBox="0 0 260 125" fill="none"><path d="M10 8v104h240" stroke="#DCE4EE" stroke-width="2" stroke-linecap="round"/><path class="dr" pathLength="100" d="M10 84 250 34" stroke="#001F5B" stroke-width="3" stroke-linecap="round"/><path class="dr dr2" pathLength="100" d="M10 108 250 12" stroke="#009A49" stroke-width="3" stroke-linecap="round"/><path class="pt" d="M154 60v52" stroke="#009A49" stroke-width="1.6" stroke-dasharray="4 4"/><circle class="pt pt2" cx="154" cy="60" r="7" fill="#fff" stroke="#009A49" stroke-width="3"/><text x="16" y="24" font-size="10" font-weight="700" fill="#001F5B" font-family="Plus Jakarta Sans,sans-serif">Costs</text><text x="206" y="10" font-size="10" font-weight="700" fill="#007D3B" font-family="Plus Jakarta Sans,sans-serif">Sales</text></svg><span class="pv-note">Sample numbers</span></div>'},
  wa:function(){return '<div class="pvw pv-wa"><div class="f"><div><span>Your number</span>+91 98XXX XXXXX</div><div class="lk"><span>Your link</span>wa.me/9198XXXXXXXX</div></div><div class="qc">'+qr(11)+'Scan to chat</div><div class="bub">Hi! I saw your shop on Google. Is this item in stock?</div></div>'},
  plan:function(){return '<div class="pvw pv-plan"><div class="pg"><h4>My business plan<em>One page</em></h4>'+['What I sell','Who buys it','Where I am','What it costs','How I earn','How I get customers','What could go wrong','My next 3 steps'].map(function(r,i){return '<div class="rw" style="--i:'+i+'"><i><svg viewBox="0 0 10 10" fill="none"><path d="M2 5.2 4.2 7.4 8 3" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></i><u></u></div>'}).join('')+'</div></div>'},
  rqr:function(){return '<div class="pvw pv-rq"><div class="stand"><div class="hd">Loved your visit?<br>Review us on Google</div><div class="stars" aria-hidden="true">'+[0,1,2,3,4].map(function(i){return '<svg viewBox="0 0 20 20" style="--i:'+i+'"><path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9 4.8 17.7l1-5.9L1.5 7.7l5.9-.8z" fill="#009A49"/></svg>'}).join('')+'</div><div class="qw">'+qr(23)+'<i></i></div><div class="ft">Scan &amp; review</div></div><div class="op"><div><b>Size</b><div class="seg"><span>A4</span><span>A5</span><span>Sticker</span></div></div><div><b>Language</b><div class="seg"><span>English</span><span>हिंदी</span></div></div><span class="pv-note">A shop in Pali can print this for its counter.</span></div></div>'},
  soon:function(t){return '<div class="pvw pv-soon"><div class="big">'+IC[t.ic]+'</div><span class="soon">Coming soon</span><p><strong style="color:var(--navy)">'+t.t+'</strong><br>'+t.d+'</p><p>Want it sooner? Our team can set it up for you.</p></div>'}
  };

  var curTool = null, lock = 0;
  function showTool(k) {
    var t = byK[k]; if (!t) return; curTool = k;
    var body = $('#ftPvBody'); body.classList.remove('swap'); void body.offsetWidth;
    body.innerHTML = P(t.go ? PV[t.k]() : PV.soon(t)); body.classList.add('swap');
    $('#ftPvFoot').innerHTML = P('<div><h3>' + t.t + '</h3><p>' + t.d + '</p></div>' + (t.go
      ? '<a href="/' + t.go + '" data-go="' + t.go + '" class="btn btn-em btn-sm">Open →<span class="sr"> ' + t.t + '</span></a>'
      : '<a href="/quote" data-go="quote" class="btn btn-line btn-sm">Get a quote</a>'));
    [].forEach.call(root.querySelectorAll('.ft-ri'), function (r) { r.setAttribute('aria-pressed', r.dataset.k === k); });
    slide($('.ft-ri[aria-pressed="true"]'), $('#ftRpill'));
  }

  /* ---------- goal workflow bar + tool rail ---------- */
  var GOALS = [
    { n: 'Starting from scratch', keys: ['names', 'budget', 'be', 'plan', 'check'], pick: 'names' },
    { n: 'Getting local customers', keys: ['rqr', 'wa', 'reply', 'bio', 'prompt'], pick: 'rqr' },
    { n: 'Counter print & UPI pay', keys: ['rqr', 'wa', 'upi', 'bill', 'vcard'], pick: 'rqr' }];
  var gi = 0, touched = false, flow = $('#ftFlow');
  [].forEach.call(flow.querySelectorAll('.ft-fb'), function (n) { n.parentNode.removeChild(n); });
  flow.insertAdjacentHTML('beforeend', P(GOALS.map(function (g, i) {
    var lv = g.keys.filter(function (k) { return byK[k].go; }).length;
    return '<button type="button" class="fb" data-i="' + i + '" aria-pressed="' + (i === 0) + '"><span class="n">' + (i + 1) + '</span><span><b>' + g.n.replace(/&/g, '&amp;') + '</b><small>' + w(lv) + ' ' + w('ready') + ' · ' + w(g.keys.length - lv) + ' ' + w('coming soon') + '</small></span></button>';
  }).join('')));
  function paintCards() {
    [].forEach.call(root.querySelectorAll('.ft-tool'), function (c) {
      var on = GOALS[gi].keys.indexOf(c.dataset.k) > -1;
      c.classList.toggle('hl', touched && on); c.classList.toggle('dim', touched && !on);
    });
  }
  function renderRail() {
    var g = GOALS[gi], lv = g.keys.filter(function (k) { return byK[k].go; }), sn = g.keys.filter(function (k) { return !byK[k].go; });
    function item(k) {
      var t = byK[k];
      return '<button type="button" class="ri' + (t.go ? '' : ' soonr') + '" data-k="' + k + '" aria-pressed="false"><span class="ic2">' + IC[t.ic] + '</span><span class="t">' + t.t + '</span>' + (t.go ? '<span class="go">Live<i class="dot"></i></span>' : '<span class="mini">Coming soon</span>') + '</button>';
    }
    [].forEach.call(root.querySelectorAll('#ftRail .ft-ri,#ftRail .ft-rl'), function (n) { n.parentNode.removeChild(n); });
    $('#ftRail').insertAdjacentHTML('beforeend', P('<div class="rl">Ready to open</div>' + lv.map(item).join('') + (sn.length ? '<div class="rl">Coming soon</div>' + sn.map(item).join('') : '')));
  }
  function setGoal(i, keepTool) {
    if (i === gi && touched && !keepTool) { touched = false; paintCards(); return; }
    gi = i; touched = true;
    [].forEach.call(root.querySelectorAll('.ft-fb'), function (b) { b.setAttribute('aria-pressed', +b.dataset.i === i); });
    slide($('.ft-fb[aria-pressed="true"]'), $('#ftFpill'));
    renderRail(); paintCards();
    if (!keepTool) showTool(GOALS[i].pick);
  }
  flow.addEventListener('click', function (e) { var b = e.target.closest('.ft-fb'); if (b) { lock = Date.now() + 600; setGoal(+b.dataset.i); } });
  var rail = $('#ftRail'), canHover = function () { return window.matchMedia && matchMedia('(hover:hover)').matches; };
  rail.addEventListener('click', function (e) { var b = e.target.closest('.ft-ri'); if (b) showTool(b.dataset.k); });
  rail.addEventListener('mouseover', function (e) { var b = e.target.closest('.ft-ri'); if (b && b.dataset.k !== curTool && Date.now() > lock && canHover()) showTool(b.dataset.k); });
  rail.addEventListener('focusin', function (e) { var b = e.target.closest('.ft-ri'); if (b && b.dataset.k !== curTool) showTool(b.dataset.k); });
  /* "Preview" on a live card: jump up to the stage and show that tool */
  grpEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pv]'); if (!b) return;
    var k = b.dataset.pv; lock = Date.now() + 1500;
    if (GOALS[gi].keys.indexOf(k) < 0) { for (var i = 0; i < GOALS.length; i++) if (GOALS[i].keys.indexOf(k) > -1) { gi = i; break; } }
    setGoal(gi, true); showTool(k);
    $('#ftStage').scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' });
  });
  [].forEach.call(root.querySelectorAll('[data-ft-jump]'), function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); var t = document.getElementById(a.getAttribute('data-ft-jump')); if (t) t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); });
  });

  /* ---------- "Coming soon" dialog ---------- */
  var modal = $('#ftModal'), opener = null;
  function closeM() { modal.classList.remove('on'); modal.setAttribute('aria-hidden', 'true'); if (opener) opener.focus(); }
  grpEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-soon]'); if (!b) return;
    opener = b; $('#ftModalTitle').textContent = b.dataset.soon; modal.classList.add('on'); modal.setAttribute('aria-hidden', 'false');
    if (window.LANG === 'hi' && window.applyLang) window.applyLang();
    $('#ftModalClose').focus();
  });
  $('#ftModalClose').addEventListener('click', closeM);
  $('#ftModalQuote').addEventListener('click', function () { modal.classList.remove('on'); modal.setAttribute('aria-hidden', 'true'); });
  modal.addEventListener('click', function (e) { if (e.target === modal) closeM(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('on')) closeM(); });

  /* ---------- FAQ accordion ---------- */
  var faqs = $('#ftFaqs');
  faqs.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var f = b.parentNode, o = !f.classList.contains('open');
    [].forEach.call(faqs.querySelectorAll('.ft-faq'), function (x) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
    if (o) { f.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
  });

  /* ---------- masked headings: one span per word. Hindi swaps them for plain text (ftLang below) ---------- */
  function maskify(h) {
    if (h.getAttribute('data-masked')) return;
    var t = h.getAttribute('data-en') || h.textContent.trim().replace(/\s+/g, ' ');
    h.setAttribute('data-en', t); h.setAttribute('data-masked', '1'); h.setAttribute('aria-label', t);
    h.textContent = '';
    t.split(' ').forEach(function (x, k) {
      var o = document.createElement('span'); o.className = 'ft-w'; o.setAttribute('aria-hidden', 'true');
      var i = document.createElement('span'); i.style.setProperty('--k', k); i.textContent = x; o.appendChild(i); h.appendChild(o); h.appendChild(document.createTextNode(' '));
    });
  }
  var mks = [].slice.call(root.querySelectorAll('.ft-mk'));
  mks.forEach(maskify);

  /* ---------- reveal on scroll ---------- */
  var els = [].slice.call(root.querySelectorAll('.ft-mk,.ft-rv'));
  try {
    if (RM || !('IntersectionObserver' in window)) els.forEach(function (e) { e.classList.add('in'); });
    else {
      var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
      els.forEach(function (e) { io.observe(e); });
    }
    document.documentElement.classList.add('ft-js');
  } catch (err) { document.documentElement.classList.remove('ft-js'); }

  /* ---------- initial state + pill sync ---------- */
  renderRail(); showTool('names'); touched = false;
  function syncAll() { slide($('.ft-fb[aria-pressed="true"]'), $('#ftFpill')); slide($('.ft-ri[aria-pressed="true"]'), $('#ftRpill')); syncTab(); }
  syncAll(); enter();
  if (window.ResizeObserver) { var ro = new ResizeObserver(syncAll); ro.observe(flow); ro.observe(rail); ro.observe(tabsIn); }
  window.addEventListener('resize', syncAll); window.addEventListener('load', syncAll);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncAll);

  /* router hook: leaving closes the dialog, arriving re-measures the pills (they cannot be measured while the view is hidden) */
  var prev = window.onView;
  window.onView = function (v) {
    if (prev) prev(v);
    modal.classList.remove('on');
    if (v === 'freetools') { if (cur !== 'all') setFilter('all'); requestAnimationFrame(syncAll); }
  };

  /* ---------- Hindi: called by the language switcher in 19-language-and-router.js ---------- */
  window.ftLang = function (hi) {
    [].slice.call(root.querySelectorAll('.ft-mk')).forEach(function (el) {
      var en = el.getAttribute('data-en') || el.textContent;
      if (hi) {
        var h = (typeof HI !== 'undefined') && HI[en.replace(/\s+/g, ' ').trim()];
        if (h && el.getAttribute('data-hi-on') !== '1') { el.setAttribute('data-hi-on', '1'); el.removeAttribute('data-masked'); el.removeAttribute('aria-label'); el.textContent = h; el.classList.add('in'); }
      } else if (el.getAttribute('data-hi-on') === '1') {
        el.removeAttribute('data-hi-on'); el.removeAttribute('data-masked'); el.textContent = en; maskify(el); el.classList.add('in');
      }
    });
  };
  /* printing: open every answer (CSS shows every group and hides the animated stage) */
  window.addEventListener('beforeprint', function () { [].forEach.call(faqs.querySelectorAll('.ft-faq'), function (f) { f.classList.add('open'); }); });
})();
