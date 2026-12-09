(function(){
document.documentElement.classList.add('js');
// Very old browsers without IntersectionObserver: treat everything as visible so nothing stays hidden.
if (!('IntersectionObserver' in window)) window.IntersectionObserver = class { constructor(cb) { this.cb = cb; } observe(el) { this.cb([{ isIntersecting: true, target: el }]); } unobserve() {} disconnect() {} };

// FAQ accordions written directly in the page (home, services, free tools). Service pages bind their own.
document.addEventListener('click', e => {
  const b = e.target.closest('[data-faq-static] .faq > button'); if (!b) return;
  b.setAttribute('aria-expanded', b.parentElement.classList.toggle('open'));
});

// Mobile menu
const mm = document.getElementById('mobileMenu');
const mb = document.getElementById('menuBtn'); if (mb) mb.addEventListener('click', () => mm.classList.toggle('hidden'));
if (mm) mm.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mm.classList.add('hidden')));

// Scroll fade-in
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); setTimeout(() => e.target.style.transitionDelay = '', 1000); } }), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));


// ===== Home view: layered hero, showcase strip, interactive services, steps, checkup preview, tools =====
// Everything below is scoped to #view-home and does nothing if the home markup is not on the page (e.g. prerendered snapshots).
(function () {
  var HV = document.getElementById('view-home');
  if (!HV || !document.getElementById('assistant') || !document.getElementById('tabs')) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var IO = 'IntersectionObserver' in window;
  var $ = function (s, r) { return (r || HV).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || HV).querySelectorAll(s)); };
  function reflow(el) { void el.offsetWidth; }
  // Hidden "before" states in the home CSS only apply while this class is present, so if this script ever fails
  // the page shows its final static state instead of staying invisible.
  document.documentElement.classList.add('hm-js');
  window.__hmHome = { reducedMotion: RM, build: '20261208b' };

  /* GA4 events on the main CTAs (uses the existing gtag) */
  $$('[data-ev]').forEach(function (a) { a.addEventListener('click', function () { try { if (window.gtag) gtag('event', 'select_content', { content_type: 'cta', item_id: a.dataset.ev }); } catch (e) {} }); });

  /* 1. scroll choreography: staggered, once only */
  ['.pillars', '.steps', '.tools', '.g-grid', '.zfaq'].forEach(function (sel) { var g = $(sel); if (!g) return; $$(':scope > .zrv', g).forEach(function (c, i) { c.style.setProperty('--rd', (i * .09).toFixed(2) + 's'); }); });
  ['.g ul', '.proof'].forEach(function (sel) { $$(sel).forEach(function (l) { $$(':scope > *', l).forEach(function (li, i) { li.style.setProperty('--k', i); }); }); });
  $$('.cities').forEach(function (l) { $$('li', l).forEach(function (li, i) { li.style.setProperty('--k', i); }); });
  function reveal(el) {
    el.classList.add('in');
    if (RM) return;
    var d = parseFloat(getComputedStyle(el).getPropertyValue('--rd')) || 0;
    // when the entrance has finished, drop the reveal classes so hover/focus transforms work normally
    setTimeout(function () { el.classList.remove('zrv', 'in'); el.style.removeProperty('--rd'); }, (d + 2.2) * 1000);
  }
  var rv = $$('.zrv');
  if (RM || !IO) { rv.forEach(function (e) { e.classList.add('in'); }); }
  else { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); } }); }, { threshold: .12, rootMargin: '0px 0px -6% 0px' }); rv.forEach(function (e) { io.observe(e); }); }

  /* counters + masked headings (heading text stays one string per word so Hindi can swap it, see homeLang) */
  (function () { var L = document.documentElement.getAttribute('data-logo'); if (L) $$('img[data-logo]').forEach(function (i) { i.src = L; }); })();
  function tween(el) {
    var to = parseFloat(el.getAttribute('data-count')), suf = el.getAttribute('data-suffix') || '';
    if (RM) { el.textContent = to + suf; return; }
    var s = null; (function f(ts) { if (s === null) s = ts; var p = Math.min(1, (ts - s) / 1500); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 4))) + suf; if (p < 1) requestAnimationFrame(f); })(performance.now());
  }
  function maskify(el) {
    if (el.getAttribute('data-masked')) return;
    el.setAttribute('data-masked', '1');
    var t = el.getAttribute('data-en') || el.textContent; el.setAttribute('data-en', t);
    el.setAttribute('aria-label', t);
    el.textContent = '';
    t.split(/\s+/).forEach(function (w, i) {
      if (!w) return;
      var o = document.createElement('span'); o.className = 'w'; o.setAttribute('aria-hidden', 'true');
      var n = document.createElement('span'); n.className = 'wi'; n.style.setProperty('--i', i); n.textContent = w;
      o.appendChild(n); el.appendChild(o); el.appendChild(document.createTextNode(' '));
    });
  }
  $$('[data-mask]').forEach(maskify);
  var mh1 = $('#h1'); if (mh1) setTimeout(function () { mh1.classList.add('m-in'); }, RM ? 0 : 150);
  var obs = $$('[data-mask],[data-count]');
  function fire(e) { if (e.hasAttribute('data-mask')) e.classList.add('m-in'); else tween(e); }
  if (RM || !IO) { obs.forEach(fire); }
  else { var mio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { fire(e.target); mio.unobserve(e.target); } }); }, { threshold: .3 }); obs.forEach(function (e) { mio.observe(e); }); }
  /* Hindi: called by the site language switcher. Masked headings are plain text in Hindi, word-masked in English. */
  window.homeLang = function (hi) {
    $$('[data-mask]').forEach(function (el) {
      var en = el.getAttribute('data-en') || el.textContent;
      if (hi) {
        var h = (typeof HI !== 'undefined') && HI[en.replace(/\s+/g, ' ').trim()];
        if (h && el.getAttribute('data-hi-on') !== '1') { el.setAttribute('data-hi-on', '1'); el.removeAttribute('data-masked'); el.removeAttribute('aria-label'); el.textContent = h; el.classList.add('m-in'); }
      } else if (el.getAttribute('data-hi-on') === '1') {
        el.removeAttribute('data-hi-on'); el.removeAttribute('data-masked'); el.textContent = en; maskify(el); reflow(el); el.classList.add('m-in');
      }
    });
  };
  /* hero scene: pointer parallax on layered mockups */
  var scn = $('#scene');
  if (scn && !RM && matchMedia('(hover:hover)').matches) {
    scn.addEventListener('pointermove', function (e) { var r = scn.getBoundingClientRect(); scn.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3)); scn.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3)); });
    scn.addEventListener('pointerleave', function () { scn.style.setProperty('--mx', 0); scn.style.setProperty('--my', 0); });
  }
  /* printing: open FAQ answers */
  window.addEventListener('beforeprint', function () { $$('details').forEach(function (d) { d.open = true; }); });

  /* showcase strip */
  var track = $('#track'), pp = $('#pp'), marquee = $('#marquee');
  if (!RM) {
    $$('.tile', track).forEach(function (t) { var c = t.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.tabIndex = -1; track.appendChild(c); });
    pp.addEventListener('click', function () {
      var p = track.classList.toggle('paused');
      marquee.classList.toggle('is-paused', p);
      pp.setAttribute('aria-pressed', p);
      pp.setAttribute('aria-label', p ? 'Play the scrolling showcase strip' : 'Pause the scrolling showcase strip');
      $('#ppIc').textContent = p ? '▶' : '❚❚'; $('#ppTx').textContent = p ? 'Play' : 'Pause';
    });
  }

  /* hero: Horex Assistant, interactive 4-state pipeline (ids chat, m1, typing, m2, m3 kept for the site hooks) */
  var as = $('#assistant'), msgs = $('#chat'), saved = $('#m3'), leadRow = $('#leadRow'), stp = $$('#stepper li'), asPlay = $('#asPlay'), asIc = $('#asPlayIc'), leadCt = $('#leadCount'), timers = [], playing = !RM;
  var Q = 'Hi, do you have a clinic near Sikar?', R = 'Yes! Open 9 to 8 today. Want an appointment?', C = 'Yes, tomorrow 11 AM. Name: Ravi';
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  function bubble(c, t, q, id) { var d = document.createElement('div'); d.className = 'zmsg ' + c + (q ? ' quiet' : ''); if (id) d.id = id; d.textContent = t; msgs.appendChild(d); return d; }
  function setStep(n) { stp.forEach(function (li, i) { li.classList.toggle('on', i === n); li.classList.toggle('done', i < n); }); }
  var ty = document.createElement('div'); ty.className = 'typing'; ty.id = 'typing'; ty.hidden = true; ty.innerHTML = '<span></span><span></span><span></span>';
  function resetChat() { msgs.innerHTML = ''; msgs.appendChild(ty); ty.hidden = true; leadRow.classList.remove('on'); saved.classList.remove('on'); as.classList.remove('fade'); leadCt.textContent = '12'; setStep(-1); }
  function showState(n) { // jump straight to a finished state (0 question, 1 reply, 2 lead row, 3 saved)
    clearTimers(); resetChat();
    bubble('u', Q, 1, 'm1');
    if (n >= 1) bubble('b', R, 1, 'm2');
    if (n >= 2) { bubble('u', C, 1); leadRow.classList.add('on'); }
    if (n >= 3) { saved.classList.add('on'); leadCt.textContent = '13'; }
    setStep(n);
  }
  function runChat() {
    clearTimers(); resetChat(); var t = 450;
    later(function () { setStep(0); bubble('u', Q, 0, 'm1'); }, t); t += 1200;
    later(function () { setStep(1); ty.hidden = false; }, t); t += 1200;
    later(function () { ty.hidden = true; bubble('b', R, 0, 'm2'); }, t); t += 1400;
    later(function () { bubble('u', C); }, t); t += 1300;
    later(function () { setStep(2); leadRow.classList.add('on'); }, t); t += 1500;
    later(function () { setStep(3); saved.classList.add('on'); leadCt.textContent = '13'; }, t); t += 4200;
    later(function () { as.classList.add('fade'); }, t); t += 650;
    later(runChat, t);
  }
  function setPlaying(p) {
    playing = p; asPlay.setAttribute('aria-pressed', String(!p));
    asPlay.setAttribute('aria-label', p ? 'Pause the Horex Assistant preview' : 'Play the Horex Assistant preview');
    asIc.textContent = p ? '❚❚' : '▶';
  }
  stp.forEach(function (li) { var b = $('button', li); b.addEventListener('click', function () { setPlaying(false); showState(+b.getAttribute('data-s')); }); });
  asPlay.addEventListener('click', function () { if (playing) { setPlaying(false); clearTimers(); } else { setPlaying(true); runChat(); } });
  if (RM) { showState(3); }
  else {
    runChat();
    document.addEventListener('visibilitychange', function () { if (!playing) return; if (document.hidden) clearTimers(); else runChat(); });
    var prevOnView = window.onView;
    window.onView = function (v) { if (prevOnView) prevOnView(v); if (v === 'home' && playing) runChat(); };
  }

  /* 3. four pillars: active highlight, auto-advance, hover/click takes over (#tabs = tablist, #panel = stage) */
  var tabs = $$('#tabs .pillar'), panels = $$('.sc'), cur = 0, auto = null, idleT = null, inView = false, sceneT = [];
  function clearScene() { sceneT.forEach(clearTimeout); sceneT = []; }
  function seqText(el, arr, start, gap) { arr.forEach(function (v, k) { sceneT.push(setTimeout(function () { el.textContent = v; }, start + k * gap)); }); }
  function onScene(i) {
    clearScene();
    var c = $('#enqCount'), d = $('#doneCnt');
    c.textContent = RM ? '3' : '0'; d.textContent = RM ? '4 of 4 done' : '0 of 4 done';
    if (RM) return;
    if (i === 1) seqText(c, ['1', '2', '3'], 700, 500);
    if (i === 3) seqText(d, ['1 of 4 done', '2 of 4 done', '3 of 4 done', '4 of 4 done'], 800, 450);
  }
  function markProg() { tabs.forEach(function (t, k) { var pr = $('.prog', t); pr.classList.remove('run'); if (k === cur && auto && !RM) { reflow(pr); pr.classList.add('run'); } }); }
  function show(i, focus) {
    cur = i;
    tabs.forEach(function (t, k) { var on = k === i; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    panels.forEach(function (p, k) { var on = k === i; p.hidden = !on; p.classList.toggle('on', on); });
    onScene(i); markProg();
    if (focus) tabs[i].focus();
  }
  function stopAuto() { if (auto) { clearInterval(auto); auto = null; } markProg(); }
  function startAuto() { if (RM) return; stopAuto(); auto = setInterval(function () { show((cur + 1) % tabs.length); }, 6500); markProg(); }
  function resumeLater(ms) { clearTimeout(idleT); idleT = setTimeout(function () { if (inView) startAuto(); }, ms); }
  tabs.forEach(function (t, i) {
    t.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { stopAuto(); clearTimeout(idleT); if (cur !== i) show(i); } });
    t.addEventListener('click', function () { stopAuto(); show(i); resumeLater(12000); });
    t.addEventListener('keydown', function (e) {
      var k = e.key, n = null;
      if (k === 'ArrowDown' || k === 'ArrowRight') n = (i + 1) % tabs.length; else if (k === 'ArrowUp' || k === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length; else if (k === 'Home') n = 0; else if (k === 'End') n = tabs.length - 1;
      if (n !== null) { e.preventDefault(); stopAuto(); show(n, true); resumeLater(12000); }
    });
  });
  var pg = $('.pill-grid');
  pg.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { stopAuto(); clearTimeout(idleT); } });
  pg.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') resumeLater(3500); });
  show(0);
  if (IO && !RM) { new IntersectionObserver(function (es) { es.forEach(function (e) { inView = e.isIntersecting; if (inView) startAuto(); else { stopAuto(); clearTimeout(idleT); } }); }, { threshold: .35 }).observe($('#services')); }

  /* 4. process steps: activate one by one; hover/tap replays */
  var steps = $('#steps'), stepEls = $$('.zstep');
  function act(s) { s.classList.remove('act'); reflow(s); s.classList.add('act'); }
  stepEls.forEach(function (s) {
    s.addEventListener('pointerenter', function () { if (!RM) act(s); });
    s.addEventListener('pointerdown', function () { if (!RM) act(s); });
  });
  function stepsIn() { steps.classList.add('in'); stepEls.forEach(function (s, i) { if (RM) s.classList.add('act'); else setTimeout(function () { act(s); }, 500 + i * 1200); }); }
  if (RM || !IO) stepsIn(); else new IntersectionObserver(function (es, o) { es.forEach(function (e) { if (e.isIntersecting) { stepsIn(); o.disconnect(); } }); }, { threshold: .35 }).observe(steps);

  /* Free checkup preview: rows tick one by one, then "What to fix first" */
  var chk = $('#chk'), r2 = $('#ring2Fg'), n2 = $('#ring2Num'), SCORE = 76;
  function ringTo(fg, num, score) {
    fg.style.transition = 'none'; fg.style.strokeDashoffset = 264; reflow(fg); fg.style.transition = '';
    if (RM) { fg.style.strokeDashoffset = 264 - 264 * score / 100; num.textContent = score; return; }
    requestAnimationFrame(function () { fg.style.strokeDashoffset = 264 - 264 * score / 100; });
    var from = null; (function t(ts) { if (!from) from = ts; var p = Math.min(1, (ts - from) / 3200); num.textContent = Math.round(score * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(t); })(performance.now());
  }
  function runChk() { chk.classList.remove('run'); reflow(chk); chk.classList.add('run'); ringTo(r2, n2, SCORE); }
  if (RM || !IO) { chk.classList.add('run'); ringTo(r2, n2, SCORE); $('#chkReplay').hidden = true; }
  else { new IntersectionObserver(function (es, o) { es.forEach(function (e) { if (e.isIntersecting) { runChk(); o.disconnect(); } }); }, { threshold: .4 }).observe(chk); $('#chkReplay').addEventListener('click', runChk); }

  /* 4. tool cards: previews + hover micro-motion */
  (function () {
    var q = $('#qrm'), h = '', pat = '111111100101011111110100000101101010000010101110101101111101010111010011010010101110101010100010111010111110011110100000101101001010000011111111010101111111';
    for (var r = 0; r < 9; r++) for (var c = 0; c < 9; c++) { var corner = (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3); var on = corner ? true : pat.charAt((r * 9 + c) % pat.length) === '1'; h += '<i class="' + (on ? '' : 'o') + '"></i>'; }
    q.innerHTML = h;
    var sq = $('#stq'), sh = ''; for (var i = 0; i < 25; i++) sh += '<i class="' + (pat.charAt((i * 3) % pat.length) === '1' || i === 0 || i === 4 || i === 20 ? '' : 'o') + '"></i>'; sq.innerHTML = sh;
  })();
  var tg = $('#toolGrid'), ring = $('#ringFg'), rn = $('#ringNum');
  function toolsIn() { tg.classList.add('in'); ringTo(ring, rn, 82); }
  if (RM || !IO) toolsIn(); else new IntersectionObserver(function (es, o) { es.forEach(function (e) { if (e.isIntersecting) { toolsIn(); o.disconnect(); } }); }, { threshold: .2 }).observe(tg);
  var names = ['Shree Sai Traders', 'Rajputana Tech', 'Marwar Fresh Mart', 'Aravali Care Clinic', 'Pali Smart Classes'], ni = 0, nm = $('#nm'), nmCard = nm.closest('.tool'), nmT = null;
  function nextName() { nm.classList.add('sw'); setTimeout(function () { ni = (ni + 1) % names.length; nm.textContent = names[ni]; nm.classList.remove('sw'); }, 300); }
  function nmLoop(ms) { clearInterval(nmT); nmT = setInterval(nextName, ms); }
  var wl = $('#wl'), num = 'wa.me/919414122762', wi = 7, wSpeed = 170, wT = null, wCard = wl.closest('.tool');
  function wTick() { wi++; if (wi > num.length + 6) wi = 7; wl.textContent = num.slice(0, Math.min(wi, num.length)); wT = setTimeout(wTick, wSpeed); }
  if (RM) { wl.textContent = num; wl.classList.remove('cur'); }
  else {
    nmLoop(2400); wTick();
    nmCard.addEventListener('pointerenter', function () { nextName(); nmLoop(900); }); nmCard.addEventListener('pointerleave', function () { nmLoop(2400); });
    nmCard.addEventListener('focusin', function () { nextName(); });
    wCard.addEventListener('pointerenter', function () { wSpeed = 60; }); wCard.addEventListener('pointerleave', function () { wSpeed = 170; });
  }
})();

})();
