/* Services hub (/services): hero stage, motion service strip with synced stage, process, FAQ and reveal motion for #view-services.
   Markup and CSS live in index.html (#view-services; every rule is scoped under it and every class carries the sv- prefix).
   Hidden "before" states exist only under html.sv-js, which this script adds after everything is rendered,
   so if anything here fails the page stays fully visible. Reduced motion shows the final state directly and never auto-plays. */
(function () {
  var root = document.getElementById('view-services');
  var ptabs = document.getElementById('svPtabs'), panel = document.getElementById('svPanel'), stage = document.getElementById('svStage');
  if (!root || !ptabs || !panel || !stage) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return root.querySelector(s); };

  /* ---------- hero stage: three auto-playing examples ---------- */
  var tabs = [].slice.call(stage.querySelectorAll('.sv-s-tab')), scenes = [].slice.call(stage.querySelectorAll('.sv-scene')),
      dots = [].slice.call(stage.querySelectorAll('.sv-sdots i')), pp = document.getElementById('svPP'),
      cur = 0, hPaused = RM, hUser = false;
  function countUp(sc) {
    [].forEach.call(sc.querySelectorAll('[data-cnt]'), function (b) {
      var to = +b.getAttribute('data-cnt'), dec = +(b.getAttribute('data-dec') || 0), pre = b.getAttribute('data-pre') || '', suf = b.getAttribute('data-suf') || '', t0 = null,
          m = b.closest('.sv-metric'), dl = (m ? parseFloat(getComputedStyle(m).animationDelay) || 0 : 0) * 1000;
      function fmt(v) { return pre + v.toFixed(dec) + suf; }
      if (RM) { b.textContent = fmt(to); return; }
      b.textContent = fmt(0);
      function f(t) { if (!t0) t0 = t; var k = Math.min(1, Math.max(0, (t - t0 - dl) / 1100)), e = 1 - Math.pow(1 - k, 3); b.textContent = fmt(to * e); if (k < 1) requestAnimationFrame(f); }
      requestAnimationFrame(f);
    });
  }
  function setScene(i) {
    cur = (i + 3) % 3;
    tabs.forEach(function (t, k) {
      t.setAttribute('aria-selected', k === cur);
      var p = t.querySelector('.sv-prog i'); p.style.animation = 'none'; void p.offsetWidth; p.style.animation = '';
    });
    scenes.forEach(function (s, k) { s.classList.remove('on'); if (k === cur) { void s.offsetWidth; s.classList.add('on'); countUp(s); } });
    dots.forEach(function (d, k) { d.classList.toggle('on', k === cur); });
  }
  function setHPaused(p) {
    hPaused = p; stage.setAttribute('data-paused', p ? '1' : '0');
    pp.setAttribute('aria-label', p ? 'Play the examples' : 'Pause the examples');
  }
  tabs.forEach(function (t, k) {
    t.addEventListener('click', function () { setScene(k); });
    t.querySelector('.sv-prog i').addEventListener('animationend', function () { if (!hPaused) setScene(cur + 1); });
  });
  pp.addEventListener('click', function () { setHPaused(!hPaused); hUser = hPaused; });
  setScene(0); setHPaused(RM);
  var tilt = document.getElementById('svTilt'), vp = document.getElementById('svViewport');
  if (!RM && tilt && vp && window.matchMedia && matchMedia('(hover:hover)').matches) {
    vp.addEventListener('pointermove', function (e) { var r = vp.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; tilt.style.transform = 'rotateY(' + (x * 5).toFixed(2) + 'deg) rotateX(' + (-y * 4).toFixed(2) + 'deg)'; });
    vp.addEventListener('pointerleave', function () { tilt.style.transform = ''; });
  }
  if (RM) [].forEach.call(root.querySelectorAll('animateMotion'), function (a) { a.parentNode.removeChild(a); });
  if (!RM && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { es.forEach(function (e) { setHPaused(e.isIntersecting ? hUser : true); }); }, { threshold: .2 }).observe(stage);
  }

  /* ---------- solution explorer: pillar tabs, motion service strip, synced description + illustration ---------- */
  var IC={
    web:'<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18M7 21h10"/>',
    app:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    map:'<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/>',
    ux:'<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    seo:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
    ads:'<path d="M4 10v4l10 4V6z"/><path d="M14 9.5a3 3 0 0 1 0 5M7 14l1 5"/>',
    soc:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.8"/><circle cx="17" cy="7" r=".6"/>',
    bot:'<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 7V4M9 12.5h.01M15 12.5h.01M9.5 16h5"/>',
    wa:'<path d="M4 20l1.4-4.2A8 8 0 1 1 8.3 18.7z"/><path d="M9 9.5c.4 2.4 2.2 4.2 4.6 4.8l1.2-1.3-2-1-.8.7"/>',
    voice:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    follow:'<path d="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5"/>',
    book:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    inv:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    ord:'<path d="M5 7h14l-1.5 11h-11z"/><path d="M9 7a3 3 0 0 1 6 0"/>',
    dash:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'
  };
  var NAVY='#001F5B',EM='#009A49',LINE='#DCE4EE';
  var IL=[
   /* 1 Get Online: browser + phone + pin */
   '<svg viewBox="0 0 320 220" role="img" aria-label="A website on a laptop and a phone with a map pin"><rect class="sv-d1" x="22" y="26" width="220" height="140" rx="12" fill="#fff" stroke="'+LINE+'"/><rect class="sv-d1" x="22" y="26" width="220" height="24" rx="12" fill="'+NAVY+'"/><circle cx="38" cy="38" r="3.5" fill="#fff"/><circle cx="50" cy="38" r="3.5" fill="#fff" opacity=".6"/><rect class="sv-d2" x="38" y="62" width="120" height="14" rx="5" fill="'+NAVY+'"/><rect class="sv-d2" x="38" y="84" width="170" height="8" rx="4" fill="'+LINE+'"/><rect class="sv-d3" x="38" y="100" width="140" height="8" rx="4" fill="'+LINE+'"/><rect class="sv-d3" x="38" y="122" width="62" height="24" rx="12" fill="'+EM+'"/><rect class="sv-d4" x="150" y="112" width="74" height="42" rx="8" fill="#E4F5EC"/><g class="sv-float"><rect x="214" y="70" width="80" height="136" rx="16" fill="#fff" stroke="'+NAVY+'" stroke-width="4"/><rect x="224" y="86" width="60" height="30" rx="6" fill="'+EM+'"/><rect x="224" y="124" width="28" height="22" rx="5" fill="#E4F5EC"/><rect x="256" y="124" width="28" height="22" rx="5" fill="#EAF0FA"/><rect x="224" y="154" width="60" height="8" rx="4" fill="'+LINE+'"/></g><g class="sv-d5"><path d="M285 40c0-9 7-15 14-15s14 6 14 15c0 11-14 24-14 24S285 51 285 40z" fill="'+EM+'"/><circle cx="299" cy="40" r="5" fill="#fff"/></g></svg>',
   /* 2 Get Customers: chart + search */
   '<svg viewBox="0 0 320 220" role="img" aria-label="A rising chart and a search magnifier"><rect class="sv-d1" x="20" y="24" width="210" height="150" rx="14" fill="#fff" stroke="'+LINE+'"/><path d="M40 160H214" stroke="'+LINE+'"/><rect class="sv-bar1" x="52" y="118" width="24" height="42" rx="5" fill="#9FD9B9"/><rect class="sv-bar2" x="88" y="98" width="24" height="62" rx="5" fill="#5BC48C"/><rect class="sv-bar3" x="124" y="76" width="24" height="84" rx="5" fill="'+EM+'"/><rect class="sv-bar4" x="160" y="50" width="24" height="110" rx="5" fill="'+NAVY+'"/><path class="sv-draw" d="M50 112L100 92L140 70L186 40" fill="none" stroke="'+NAVY+'" stroke-width="3" stroke-linecap="round"/><g class="sv-d4 sv-float"><circle cx="250" cy="120" r="36" fill="#fff" stroke="'+NAVY+'" stroke-width="7"/><path d="M276 146l26 26" stroke="'+NAVY+'" stroke-width="9" stroke-linecap="round"/><path d="M235 120l11 11 20-22" fill="none" stroke="'+EM+'" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g><g class="sv-d5"><rect x="196" y="20" width="96" height="30" rx="15" fill="'+EM+'"/><text x="244" y="40" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="13" font-weight="800" fill="#fff">More calls</text></g></svg>',
   /* 3 Talk automatically: chat bubbles */
   '<svg viewBox="0 0 320 220" role="img" aria-label="A customer and a chatbot exchanging messages"><g class="sv-d1"><rect x="150" y="22" width="150" height="40" rx="16" fill="'+NAVY+'"/><rect x="168" y="36" width="104" height="8" rx="4" fill="#fff" opacity=".85"/></g><g class="sv-d2"><rect x="24" y="76" width="176" height="46" rx="16" fill="#fff" stroke="'+LINE+'"/><rect x="42" y="90" width="132" height="8" rx="4" fill="'+LINE+'"/><rect x="42" y="106" width="88" height="8" rx="4" fill="'+LINE+'"/></g><g class="sv-d3"><rect x="150" y="136" width="96" height="36" rx="16" fill="'+NAVY+'"/><rect x="168" y="150" width="56" height="8" rx="4" fill="#fff" opacity=".85"/></g><g class="sv-d4"><rect x="24" y="184" width="46" height="26" rx="13" fill="#fff" stroke="'+LINE+'"/><circle class="sv-float" cx="38" cy="197" r="3.5" fill="#6A7A90"/><circle cx="47" cy="197" r="3.5" fill="#6A7A90" opacity=".7"/><circle cx="56" cy="197" r="3.5" fill="#6A7A90" opacity=".5"/></g><g class="sv-d5"><circle cx="270" cy="168" r="30" fill="'+EM+'"/><path class="sv-tick" d="M256 168l10 10 20-22" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g></svg>',
   /* 4 Save time: calendar + clock + dashboard */
   '<svg viewBox="0 0 320 220" role="img" aria-label="A booking calendar with ticks, a clock and a small dashboard"><rect class="sv-d1" x="22" y="26" width="170" height="150" rx="14" fill="#fff" stroke="'+LINE+'"/><rect class="sv-d1" x="22" y="26" width="170" height="30" rx="14" fill="'+NAVY+'"/><g class="sv-d2" fill="#E4F5EC"><rect x="38" y="70" width="34" height="26" rx="6"/><rect x="78" y="70" width="34" height="26" rx="6"/><rect x="118" y="70" width="34" height="26" rx="6"/><rect x="38" y="104" width="34" height="26" rx="6"/><rect x="78" y="104" width="34" height="26" rx="6"/><rect x="118" y="104" width="34" height="26" rx="6" fill="'+EM+'"/></g><path class="sv-tick" d="M126 118l7 7 12-14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" style="animation-delay:.9s"/><path class="sv-tick" d="M48 83l6 6 10-12" fill="none" stroke="'+EM+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" style="animation-delay:.6s"/><g class="sv-d4 sv-float"><circle cx="250" cy="70" r="40" fill="#fff" stroke="'+NAVY+'" stroke-width="6"/><path d="M250 44v28l18 12" fill="none" stroke="'+EM+'" stroke-width="6" stroke-linecap="round"/></g><g class="sv-d5"><rect x="206" y="128" width="92" height="64" rx="12" fill="#fff" stroke="'+LINE+'"/><rect class="sv-bar1" x="218" y="160" width="14" height="22" rx="3" fill="#9FD9B9"/><rect class="sv-bar2" x="238" y="148" width="14" height="34" rx="3" fill="'+EM+'"/><rect class="sv-bar3" x="258" y="138" width="14" height="44" rx="3" fill="'+NAVY+'"/></g></svg>'
  ];
  IL=IL.map(function(s,i){var d='<g class="sv-hx" style="animation-delay:-1s"><path d="M300 150l10 6v12l-10 6-10-6v-12z" fill="none" stroke="currentColor" stroke-width="1.6"/></g><g class="sv-hx" style="animation-delay:-3s"><path d="M12 190l8 5v10l-8 5-8-5v-10z" fill="none" stroke="currentColor" stroke-width="1.6"/></g>';return s.replace('</svg>',d+'</svg>')});
  var P=[
   ['Get Online','Build trust','A credible online presence, built to convert.','Your website, app and Google listing work together so customers find you and trust you before they call.',[
    ['website','web','Custom website','A fast, mobile-friendly business website for shops, clinics and institutes that builds trust and brings inquiries.',1,1],
    ['app','app','Mobile app','Mobile app development in Pali: an Android and iOS app for customer booking or ordering.',1],
    ['gbp','map','Google Maps and Business Profile','Be the trusted name on Google Maps in Pali and across Rajasthan.',1],
    ['uiux','ux','UI/UX design','Clean, easy-to-use website and app design that gets visitors to take action.',1]]],
   ['Get Customers','Reach buyers','Reach the right buyers on Google, Instagram and Facebook.','Free audits show what to fix first. Then search and ads bring people who are ready to buy.',[
    ['seo','seo','Website SEO and free audit','A free website SEO audit and speed checkup, so people ready to buy can find you on Google.',1],
    ['meta','ads','Meta ads','Instagram and Facebook ads built to bring qualified leads.',1],
    ['social','soc','Social media','A steady brand presence, planned and published for you.',1]]],
   ['Talk to customers automatically','Answer fast','Every lead answered fast, at any hour.','Chatbots and agents reply in Hindi and English, even at night, and pass real leads to your team.',[
    ['chatbot','bot','AI chatbot','A WhatsApp AI chatbot that answers customer questions and collects inquiries on your website too.',1],
    ['whatsapp','wa','WhatsApp agent','Replies to customers on WhatsApp for you.',1],
    ['voice','voice','Voice agent','Calls and follows up leads in their own language.',1]]],
   ['Save time','Automate routine','Let software handle the daily routine.','Follow-ups, bookings, bills and orders run on their own, and one dashboard shows how the business is doing.',[
    ['followup','follow','Lead follow-up','Every enquiry gets a reply without you chasing.',1],
    ['booking','book','Booking and reminders','Customers book alone and never forget.',1],
    ['invoices','inv','Invoices and payment reminders','Bills go out and dues get chased for you.',1],
    ['orders','ord','Online orders','Take orders from your site or WhatsApp.',1],
    ['dash','dash','Dashboards','See sales and leads on one screen.',1]]]
  ];
  /* ---------- per-service illustrations ---------- */
  var MINT='#E4F5EC',SKY='#EAF0FA',MUTE='#6A7A90',FF='font-family="Plus Jakarta Sans,sans-serif"';
  var DECO='<g class="sv-hx" style="animation-delay:-1s"><path d="M304 150l10 6v12l-10 6-10-6v-12z" fill="none" stroke="currentColor" stroke-width="1.6"/></g><g class="sv-hx" style="animation-delay:-3s"><path d="M12 192l8 5v10l-8 5-8-5v-10z" fill="none" stroke="currentColor" stroke-width="1.6"/></g>';
  function S(l,b){return '<svg viewBox="0 0 320 220" role="img" aria-label="'+l+'">'+b+DECO+'</svg>'}
  function T(x,y,t,sz,fill,anchor){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anchor||'middle')+'" '+FF+' font-size="'+sz+'" font-weight="800" fill="'+fill+'">'+t+'</text>'}
  var SV={};
  SV.website=S('A custom website on a laptop and on a phone with a fast-load gauge',
   '<rect class="sv-d1" x="16" y="18" width="210" height="140" rx="12" fill="#fff" stroke="'+LINE+'"/><rect class="sv-d1" x="16" y="18" width="210" height="22" rx="12" fill="'+NAVY+'"/><circle class="sv-d1" cx="30" cy="29" r="3.2" fill="#fff"/><rect class="sv-d1" x="62" y="24" width="100" height="10" rx="5" fill="#fff" opacity=".2"/><circle class="sv-d1" cx="72" cy="29" r="3" fill="#5BE59B"/>'+
   '<rect class="sv-d2" x="28" y="50" width="186" height="46" rx="8" fill="'+EM+'"/><rect class="sv-d2" x="40" y="61" width="80" height="9" rx="4" fill="#fff"/><rect class="sv-d2" x="40" y="76" width="54" height="7" rx="3.5" fill="#fff" opacity=".7"/><rect class="sv-d2" x="150" y="64" width="52" height="20" rx="10" fill="#fff"/>'+
   '<rect class="sv-d3" x="28" y="106" width="56" height="40" rx="7" fill="'+MINT+'"/><rect class="sv-d3" x="92" y="106" width="56" height="40" rx="7" fill="'+SKY+'"/><rect class="sv-d4" x="156" y="106" width="58" height="40" rx="7" fill="'+MINT+'"/>'+
   '<g class="sv-float"><rect x="214" y="58" width="86" height="148" rx="17" fill="#fff" stroke="'+NAVY+'" stroke-width="4"/><rect x="224" y="76" width="66" height="34" rx="6" fill="'+NAVY+'"/><rect x="224" y="118" width="30" height="24" rx="5" fill="'+MINT+'"/><rect x="260" y="118" width="30" height="24" rx="5" fill="'+SKY+'"/><rect x="224" y="150" width="66" height="8" rx="4" fill="'+LINE+'"/><rect x="236" y="176" width="42" height="16" rx="8" fill="'+EM+'"/></g>'+
   '<g class="sv-d5"><path d="M28 198a34 34 0 0 1 68 0" fill="none" stroke="'+LINE+'" stroke-width="7" stroke-linecap="round"/><path class="sv-draw" d="M28 198a34 34 0 0 1 68 0" fill="none" stroke="'+EM+'" stroke-width="7" stroke-linecap="round"/>'+T(62,196,'Fast',13,NAVY)+'</g>');
  SV.app=S('Android and iOS app screens with a booking flow',
   '<g class="sv-d1"><rect x="44" y="52" width="112" height="156" rx="22" fill="#fff" stroke="'+NAVY+'" stroke-width="4"/><rect x="54" y="66" width="92" height="30" rx="9" fill="'+EM+'"/><rect x="62" y="74" width="46" height="8" rx="4" fill="#fff"/><rect x="62" y="86" width="30" height="5" rx="2.5" fill="#fff" opacity=".7"/></g>'+
   '<g class="sv-d2"><rect x="54" y="104" width="92" height="24" rx="8" fill="'+MINT+'"/><rect x="54" y="134" width="92" height="24" rx="8" fill="'+SKY+'"/><circle cx="66" cy="116" r="6" fill="'+EM+'"/><circle cx="66" cy="146" r="6" fill="'+NAVY+'"/><rect x="78" y="113" width="50" height="6" rx="3" fill="'+NAVY+'" opacity=".5"/><rect x="78" y="143" width="40" height="6" rx="3" fill="'+NAVY+'" opacity=".5"/></g>'+
   '<rect class="sv-d4" x="60" y="170" width="80" height="22" rx="11" fill="'+EM+'"/>'+
   '<g class="sv-d5"><rect x="164" y="14" width="58" height="22" rx="11" fill="'+NAVY+'"/>'+T(193,29,'Android',11,'#fff')+'<rect x="228" y="14" width="42" height="22" rx="11" fill="'+EM+'"/>'+T(249,29,'iOS',11,'#fff')+'</g>'+
   '<path class="sv-draw" d="M160 130C182 130 186 124 204 124" fill="none" stroke="'+EM+'" stroke-width="3.5" stroke-linecap="round"/><path class="sv-d4" d="M198 115l10 9-10 9" fill="none" stroke="'+EM+'" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'+
   '<g class="sv-float"><rect x="212" y="52" width="90" height="150" rx="18" fill="#fff" stroke="'+NAVY+'" stroke-width="4"/><circle cx="257" cy="108" r="22" fill="'+EM+'"/><path class="sv-tick" d="M247 108l8 8 15-17" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="230" y="144" width="54" height="8" rx="4" fill="'+LINE+'"/><rect x="240" y="160" width="34" height="8" rx="4" fill="'+LINE+'"/></g>');
  SV.gbp=S('A local map with a Business Profile card, rating and call button',
   '<rect class="sv-d1" x="14" y="12" width="292" height="196" rx="16" fill="#EEF3F0" stroke="'+LINE+'"/><path d="M14 140C80 120 130 160 200 130S270 110 306 126" stroke="#fff" stroke-width="12" fill="none"/><path d="M90 12C100 70 150 90 160 150S190 190 196 208" stroke="#fff" stroke-width="9" fill="none"/><rect x="214" y="40" width="60" height="40" rx="8" fill="#DDEBE3"/><path d="M230 12C240 40 260 54 306 60" stroke="#CFE0F3" stroke-width="16" fill="none"/>'+
   '<circle class="sv-d3" cx="52" cy="66" r="6" fill="#9AA8BC"/><circle class="sv-d3" cx="246" cy="104" r="6" fill="#9AA8BC"/><circle class="sv-d3" cx="114" cy="46" r="6" fill="#9AA8BC"/>'+
   '<circle class="sv-pl" cx="150" cy="104" r="14" fill="none" stroke="'+EM+'" stroke-width="2"/><g class="sv-d5"><path d="M150 106c0 0-16-14-16-27a16 16 0 0 1 32 0c0 13-16 27-16 27z" fill="'+EM+'"/><circle cx="150" cy="79" r="6" fill="#fff"/></g>'+
   '<g class="sv-d4"><rect x="26" y="130" width="214" height="66" rx="14" fill="#fff" stroke="'+LINE+'"/><rect x="40" y="144" width="96" height="9" rx="4" fill="'+NAVY+'"/>'+T(40,172,'★★★★★ 4.8',11,EM,'start')+'<rect x="40" y="178" width="58" height="11" rx="5.5" fill="'+MINT+'"/>'+T(69,187,'Open now',8,NAVY)+'<rect x="164" y="144" width="62" height="22" rx="11" fill="'+EM+'"/>'+T(195,159,'Call',11,'#fff')+'<rect x="164" y="170" width="62" height="18" rx="9" fill="'+SKY+'"/>'+T(195,183,'Route',10,NAVY)+'</g>');
  SV.uiux=S('A rough wireframe becoming a polished screen with colour swatches',
   '<g class="sv-d1"><rect x="14" y="26" width="116" height="150" rx="12" fill="#fff" stroke="'+LINE+'" stroke-dasharray="5 5"/><rect x="26" y="40" width="92" height="26" rx="5" fill="none" stroke="'+LINE+'" stroke-dasharray="4 4"/><rect x="26" y="76" width="42" height="32" rx="5" fill="none" stroke="'+LINE+'" stroke-dasharray="4 4"/><rect x="76" y="76" width="42" height="32" rx="5" fill="none" stroke="'+LINE+'" stroke-dasharray="4 4"/><rect x="26" y="120" width="92" height="8" rx="4" fill="'+LINE+'"/><rect x="26" y="140" width="56" height="18" rx="9" fill="none" stroke="'+LINE+'" stroke-dasharray="4 4"/></g>'+
   '<path class="sv-draw" d="M138 100H176" fill="none" stroke="'+EM+'" stroke-width="4" stroke-linecap="round"/><path class="sv-d4" d="M168 90l12 10-12 10" fill="none" stroke="'+EM+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'+
   '<g class="sv-d3"><rect x="188" y="26" width="118" height="150" rx="12" fill="#fff" stroke="'+NAVY+'" stroke-width="3"/><rect x="200" y="40" width="94" height="30" rx="7" fill="'+EM+'"/><rect x="200" y="78" width="44" height="34" rx="6" fill="'+MINT+'"/><rect x="250" y="78" width="44" height="34" rx="6" fill="'+SKY+'"/><rect x="200" y="120" width="94" height="8" rx="4" fill="'+LINE+'"/><rect x="200" y="142" width="62" height="20" rx="10" fill="'+NAVY+'"/></g>'+
   '<g class="sv-d5"><circle cx="40" cy="198" r="9" fill="'+NAVY+'"/><circle cx="66" cy="198" r="9" fill="'+EM+'"/><circle cx="92" cy="198" r="9" fill="#CBE8D8"/><circle cx="118" cy="198" r="9" fill="'+SKY+'" stroke="'+LINE+'"/></g>'+
   '<g class="sv-float"><path d="M268 150v28l7-6 5 12 5-3-5-11 9-1z" fill="'+NAVY+'" stroke="#fff" stroke-width="1.5"/></g>');
  SV.seo=S('Search results with the business ranked first and a free audit score ring',
   '<g class="sv-d1"><rect x="16" y="14" width="288" height="32" rx="16" fill="#fff" stroke="'+LINE+'"/><circle cx="34" cy="30" r="6" fill="none" stroke="'+EM+'" stroke-width="2.4"/><path d="M39 35l5 5" stroke="'+EM+'" stroke-width="2.4" stroke-linecap="round"/><rect x="52" y="26" width="110" height="8" rx="4" fill="'+NAVY+'" opacity=".7"/></g>'+
   '<g class="sv-d2"><rect x="16" y="58" width="196" height="42" rx="11" fill="'+MINT+'" stroke="'+EM+'"/><circle cx="38" cy="79" r="12" fill="'+EM+'"/>'+T(38,84,'1',13,'#fff')+'<rect x="58" y="68" width="110" height="8" rx="4" fill="'+NAVY+'"/><rect x="58" y="82" width="80" height="6" rx="3" fill="'+EM+'" opacity=".6"/></g>'+
   '<g class="sv-d3"><rect x="16" y="108" width="196" height="42" rx="11" fill="#fff" stroke="'+LINE+'"/><circle cx="38" cy="129" r="12" fill="'+LINE+'"/><rect x="58" y="118" width="100" height="8" rx="4" fill="'+LINE+'"/><rect x="58" y="132" width="70" height="6" rx="3" fill="'+LINE+'"/></g>'+
   '<g class="sv-d4"><rect x="16" y="158" width="196" height="42" rx="11" fill="#fff" stroke="'+LINE+'"/><circle cx="38" cy="179" r="12" fill="'+LINE+'"/><rect x="58" y="168" width="90" height="8" rx="4" fill="'+LINE+'"/><rect x="58" y="182" width="60" height="6" rx="3" fill="'+LINE+'"/></g>'+
   '<circle cx="262" cy="112" r="34" fill="#fff" stroke="'+LINE+'" stroke-width="8"/><path class="sv-draw" d="M262 78a34 34 0 1 1-34 34" fill="none" stroke="'+EM+'" stroke-width="8" stroke-linecap="round"/>'+T(262,119,'92',20,NAVY)+
   '<g class="sv-d5"><rect x="222" y="160" width="82" height="24" rx="12" fill="'+NAVY+'"/>'+T(263,176,'Free audit',11,'#fff')+'</g>');
  SV.meta=S('An ad card with clicks, leads and enquiries rising',
   '<g class="sv-d1"><rect x="16" y="22" width="150" height="176" rx="14" fill="#fff" stroke="'+LINE+'"/><rect x="26" y="32" width="130" height="78" rx="9" fill="'+NAVY+'"/><circle cx="60" cy="58" r="13" fill="'+EM+'"/><path d="M26 110l38-30 28 20 22-14 42 24z" fill="#0A3A86"/><rect x="26" y="120" width="100" height="9" rx="4" fill="'+NAVY+'"/><rect x="26" y="136" width="76" height="7" rx="3.5" fill="'+LINE+'"/><rect x="26" y="156" width="86" height="26" rx="13" fill="'+EM+'"/><rect x="40" y="166" width="58" height="6" rx="3" fill="#fff"/></g>'+
   '<g class="sv-d2"><rect x="188" y="30" width="116" height="40" rx="20" fill="#fff" stroke="'+LINE+'"/><path d="M204 56l8-12 8 12" fill="none" stroke="'+EM+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'+T(262,55,'Clicks',13,NAVY)+'</g>'+
   '<path class="sv-draw" d="M246 72v14" stroke="'+EM+'" stroke-width="3" stroke-linecap="round" fill="none"/>'+
   '<g class="sv-d3"><rect x="188" y="88" width="116" height="40" rx="20" fill="#fff" stroke="'+LINE+'"/><circle cx="210" cy="108" r="9" fill="'+EM+'"/><path class="sv-tick" d="M205 108l4 4 7-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'+T(266,113,'Leads',13,NAVY)+'</g>'+
   '<path class="sv-draw" d="M246 130v14" stroke="'+EM+'" stroke-width="3" stroke-linecap="round" fill="none"/>'+
   '<g class="sv-d4 sv-float"><rect x="188" y="146" width="116" height="40" rx="20" fill="'+NAVY+'"/>'+T(252,171,'Enquiries',13,'#fff')+'<circle cx="212" cy="166" r="5" fill="#5BE59B"/></g>');
  SV.social=S('A weekly content calendar with scheduled posts',
   '<g class="sv-d1"><rect x="16" y="12" width="288" height="32" rx="16" fill="#fff" stroke="'+LINE+'"/></g><g class="sv-d2"><circle cx="46" cy="28" r="6" fill="'+LINE+'"/><circle cx="84" cy="28" r="6" fill="'+LINE+'"/><circle cx="122" cy="28" r="6" fill="'+LINE+'"/><circle cx="160" cy="28" r="7" fill="'+EM+'"/><circle cx="198" cy="28" r="6" fill="'+LINE+'"/><circle cx="236" cy="28" r="6" fill="'+LINE+'"/><circle cx="274" cy="28" r="6" fill="'+LINE+'"/></g>'+
   '<rect class="sv-d2" x="16" y="56" width="90" height="72" rx="12" fill="'+EM+'"/><path class="sv-d2" d="M61 104c-14-10-18-18-14-24 4-5 11-3 14 2 3-5 10-7 14-2 4 6 0 14-14 24z" fill="#fff"/>'+
   '<rect class="sv-d3" x="115" y="56" width="90" height="72" rx="12" fill="'+NAVY+'"/><path class="sv-d3" d="M150 80l22 12-22 12z" fill="#fff"/>'+
   '<rect class="sv-d4" x="214" y="56" width="90" height="72" rx="12" fill="#9FD9B9"/><path class="sv-d4" d="M214 128l30-26 22 16 18-12 20 22z" fill="'+MINT+'"/>'+
   '<rect class="sv-d3" x="16" y="136" width="90" height="72" rx="12" fill="'+SKY+'"/><rect class="sv-d3" x="28" y="150" width="50" height="8" rx="4" fill="'+NAVY+'" opacity=".6"/><rect class="sv-d3" x="28" y="166" width="66" height="6" rx="3" fill="'+LINE+'"/>'+
   '<rect class="sv-d4" x="115" y="136" width="90" height="72" rx="12" fill="'+MINT+'"/><circle class="sv-d4" cx="160" cy="172" r="18" fill="#fff"/><path class="sv-tick" d="M151 172l7 7 12-14" fill="none" stroke="'+EM+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'+
   '<rect class="sv-d5" x="214" y="136" width="90" height="72" rx="12" fill="#fff" stroke="'+LINE+'" stroke-dasharray="5 5"/>'+
   '<g class="sv-d5 sv-float"><rect x="226" y="160" width="68" height="22" rx="11" fill="'+NAVY+'"/>'+T(260,175,'Scheduled',10.5,'#fff')+'</g>');
  SV.chatbot=S('A chatbot panel on a website answering a customer',
   '<g class="sv-d1"><rect x="14" y="14" width="160" height="176" rx="12" fill="#fff" stroke="'+LINE+'"/><rect x="26" y="28" width="90" height="12" rx="5" fill="'+NAVY+'"/><rect x="26" y="50" width="134" height="40" rx="8" fill="'+MINT+'"/><rect x="26" y="100" width="62" height="40" rx="8" fill="'+SKY+'"/><rect x="96" y="100" width="64" height="40" rx="8" fill="'+MINT+'"/></g>'+
   '<g class="sv-d2"><rect x="126" y="34" width="180" height="156" rx="18" fill="#fff" stroke="'+NAVY+'" stroke-width="3"/><path d="M126 62a18 18 0 0 1 18-18h144a18 18 0 0 1 18 18v6H126z" fill="'+NAVY+'" transform="translate(0 -4)"/><circle cx="148" cy="52" r="9" fill="'+EM+'"/><rect x="143" y="49" width="10" height="7" rx="2" fill="#fff"/><rect x="164" y="48" width="64" height="8" rx="4" fill="#fff" opacity=".85"/></g>'+
   '<g class="sv-d3"><rect x="188" y="82" width="106" height="24" rx="12" fill="'+NAVY+'"/><rect x="202" y="91" width="76" height="6" rx="3" fill="#fff" opacity=".85"/></g>'+
   '<g class="sv-d4"><rect x="138" y="114" width="124" height="38" rx="12" fill="'+MINT+'" stroke="#CBE8D8"/><rect x="150" y="124" width="90" height="6" rx="3" fill="'+NAVY+'" opacity=".6"/><rect x="150" y="136" width="62" height="6" rx="3" fill="'+NAVY+'" opacity=".6"/></g>'+
   '<g class="sv-d5"><circle class="sv-float" cx="148" cy="170" r="3.5" fill="'+MUTE+'"/><circle cx="158" cy="170" r="3.5" fill="'+MUTE+'" opacity=".6"/><circle cx="168" cy="170" r="3.5" fill="'+MUTE+'" opacity=".35"/><rect x="204" y="160" width="90" height="20" rx="10" fill="'+EM+'"/>'+T(249,174,'Hindi + English',9.5,'#fff')+'</g>');
  SV.whatsapp=S('A WhatsApp conversation answered automatically with delivered ticks',
   '<g class="sv-d1"><rect x="78" y="8" width="164" height="206" rx="24" fill="#fff" stroke="'+NAVY+'" stroke-width="4"/><path d="M82 34a22 22 0 0 1 22-22h112a22 22 0 0 1 22 22v14H82z" fill="'+EM+'"/><circle cx="102" cy="32" r="9" fill="#fff"/><rect x="118" y="26" width="64" height="8" rx="4" fill="#fff"/><rect x="118" y="38" width="38" height="5" rx="2.5" fill="#fff" opacity=".7"/><rect x="86" y="54" width="148" height="152" rx="12" fill="#EFF7F1"/></g>'+
   '<g class="sv-d2"><rect x="94" y="62" width="88" height="26" rx="10" fill="#fff"/><rect x="104" y="71" width="64" height="6" rx="3" fill="'+NAVY+'" opacity=".5"/></g>'+
   '<g class="sv-d3"><rect x="132" y="96" width="94" height="26" rx="10" fill="#D4F0E0"/><rect x="142" y="105" width="64" height="6" rx="3" fill="'+NAVY+'" opacity=".5"/></g>'+
   '<g class="sv-d4"><rect x="94" y="130" width="76" height="26" rx="10" fill="#fff"/><rect x="104" y="139" width="52" height="6" rx="3" fill="'+NAVY+'" opacity=".5"/></g>'+
   '<g class="sv-d5"><rect x="128" y="164" width="98" height="30" rx="10" fill="#D4F0E0"/><rect x="138" y="172" width="54" height="6" rx="3" fill="'+NAVY+'" opacity=".5"/><path class="sv-tick" d="M196 184l4 4 8-9M204 184l4 4 8-9" fill="none" stroke="'+EM+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>'+
   '<g class="sv-d3 sv-float"><rect x="252" y="60" width="60" height="24" rx="12" fill="'+NAVY+'"/>'+T(282,76,'Auto',11,'#fff')+'</g><g class="sv-d4"><rect x="8" y="140" width="62" height="24" rx="12" fill="'+EM+'"/>'+T(39,156,'Lead',11,'#fff')+'</g>');
  var wv='';[[40,26],[56,44],[72,30],[88,56],[104,36],[216,36],[232,56],[248,30],[264,44],[280,26]].forEach(function(b,i){wv+='<rect class="sv-wv" style="animation-delay:'+(i%5)*.12+'s" x="'+b[0]+'" y="'+(92-b[1]/2)+'" width="8" height="'+b[1]+'" rx="4" fill="'+(i%2?EM:NAVY)+'"/>'});
  SV.voice=S('A voice agent call with a live sound wave and transcript',
   '<g class="sv-d1"><rect x="108" y="10" width="104" height="22" rx="11" fill="'+MINT+'"/>'+T(160,25,'Hindi · English',10.5,NAVY)+'</g><circle class="sv-pl" cx="160" cy="92" r="36" fill="none" stroke="'+EM+'" stroke-width="2"/><circle class="sv-pl" style="animation-delay:.9s" cx="160" cy="92" r="36" fill="none" stroke="'+EM+'" stroke-width="2"/>'+
   '<g class="sv-d2"><circle cx="160" cy="92" r="36" fill="'+NAVY+'"/><g transform="translate(136 68) scale(2)" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></g></g>'+wv+
   '<g class="sv-d4"><rect x="36" y="148" width="248" height="56" rx="14" fill="#fff" stroke="'+LINE+'"/><circle cx="58" cy="168" r="6" fill="'+EM+'"/><rect x="74" y="162" width="150" height="8" rx="4" fill="'+NAVY+'" opacity=".75"/><rect x="74" y="178" width="104" height="7" rx="3.5" fill="'+LINE+'"/><path class="sv-tick" d="M244 176l7 7 13-15" fill="none" stroke="'+EM+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>');
  SV.followup=S('A lead followed up automatically at day 1, day 3 and day 7',
   '<g class="sv-d1"><circle cx="52" cy="112" r="24" fill="#fff" stroke="'+NAVY+'" stroke-width="3"/><circle cx="52" cy="105" r="6" fill="'+NAVY+'"/><path d="M40 123c2-8 22-8 24 0" fill="none" stroke="'+NAVY+'" stroke-width="3" stroke-linecap="round"/></g>'+
   '<path class="sv-draw" d="M80 112H134" fill="none" stroke="'+EM+'" stroke-width="3.5" stroke-linecap="round"/>'+
   '<g class="sv-d2"><circle cx="160" cy="112" r="24" fill="'+EM+'"/><rect x="147" y="104" width="26" height="17" rx="3" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M148 106l12 9 12-9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/></g>'+
   '<path class="sv-draw" d="M188 112H242" fill="none" stroke="'+EM+'" stroke-width="3.5" stroke-linecap="round"/>'+
   '<g class="sv-d3"><circle cx="268" cy="112" r="24" fill="'+NAVY+'"/><path class="sv-tick" d="M257 112l8 8 14-16" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g>'+
   '<path class="sv-draw" d="M62 76C86 22 236 22 262 74" fill="none" stroke="'+EM+'" stroke-width="2.4" stroke-linecap="round"/><path class="sv-d4" d="M250 66l12 9 6-14" fill="none" stroke="'+EM+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'+
   '<g class="sv-d4 sv-float"><rect x="124" y="20" width="72" height="24" rx="12" fill="'+MINT+'" stroke="#CBE8D8"/>'+T(160,36,'Automatic',10.5,NAVY)+'</g>'+
   '<g class="sv-d5"><rect x="22" y="164" width="68" height="26" rx="13" fill="#fff" stroke="'+LINE+'"/>'+T(56,181,'Day 1',11,NAVY)+'<rect x="126" y="164" width="68" height="26" rx="13" fill="#fff" stroke="'+LINE+'"/>'+T(160,181,'Day 3',11,NAVY)+'<rect x="230" y="164" width="68" height="26" rx="13" fill="'+EM+'"/>'+T(264,181,'Day 7',11,'#fff')+'</g>');
  SV.booking=S('A booking calendar with a chosen time slot and a reminder',
   '<rect class="sv-d1" x="14" y="16" width="176" height="164" rx="14" fill="#fff" stroke="'+LINE+'"/><rect class="sv-d1" x="14" y="16" width="176" height="30" rx="14" fill="'+NAVY+'"/>'+
   '<g class="sv-d2" fill="'+MINT+'"><rect x="28" y="58" width="36" height="28" rx="7"/><rect x="72" y="58" width="36" height="28" rx="7"/><rect x="116" y="58" width="36" height="28" rx="7"/><rect x="28" y="94" width="36" height="28" rx="7"/><rect x="72" y="94" width="36" height="28" rx="7" fill="'+EM+'"/><rect x="116" y="94" width="36" height="28" rx="7"/><rect x="28" y="130" width="36" height="28" rx="7"/><rect x="72" y="130" width="36" height="28" rx="7"/></g>'+
   '<path class="sv-tick" d="M81 108l7 7 12-14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" style="animation-delay:.8s"/>'+
   '<g class="sv-d3"><rect x="204" y="22" width="100" height="28" rx="14" fill="#fff" stroke="'+LINE+'"/>'+T(254,41,'4 PM',12,MUTE)+'<rect x="204" y="58" width="100" height="28" rx="14" fill="'+EM+'"/>'+T(254,77,'5 PM',12,'#fff')+'<rect x="204" y="94" width="100" height="28" rx="14" fill="#fff" stroke="'+LINE+'"/>'+T(254,113,'6 PM',12,MUTE)+'</g>'+
   '<g class="sv-d5 sv-float"><rect x="196" y="140" width="112" height="40" rx="14" fill="'+NAVY+'"/><path d="M216 168a8 8 0 0 0 16 0M224 150a6 6 0 0 1 6 6v6h-12v-6a6 6 0 0 1 6-6z" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" transform="translate(-4 -3)"/>'+T(250,164,'Reminder sent',9.5,'#fff','start')+'</g>');
  SV.invoices=S('An invoice marked paid with a payment reminder bell',
   '<g class="sv-d1"><rect x="34" y="12" width="156" height="196" rx="12" fill="#fff" stroke="'+LINE+'"/><rect x="48" y="26" width="70" height="10" rx="5" fill="'+NAVY+'"/><rect x="48" y="44" width="44" height="6" rx="3" fill="'+LINE+'"/></g>'+
   '<g class="sv-d2"><rect x="48" y="66" width="76" height="7" rx="3.5" fill="'+LINE+'"/><rect x="146" y="66" width="30" height="7" rx="3.5" fill="'+LINE+'"/><rect x="48" y="86" width="60" height="7" rx="3.5" fill="'+LINE+'"/><rect x="146" y="86" width="30" height="7" rx="3.5" fill="'+LINE+'"/><rect x="48" y="106" width="84" height="7" rx="3.5" fill="'+LINE+'"/><rect x="146" y="106" width="30" height="7" rx="3.5" fill="'+LINE+'"/></g>'+
   '<path class="sv-d3" d="M48 128H176" stroke="'+LINE+'"/><rect class="sv-d3" x="48" y="138" width="50" height="11" rx="5" fill="'+NAVY+'"/><rect class="sv-d3" x="136" y="136" width="40" height="15" rx="6" fill="'+MINT+'"/>'+
   '<g class="sv-d5"><g transform="rotate(-12 112 178)"><rect x="76" y="162" width="72" height="32" rx="7" fill="#fff" fill-opacity=".8" stroke="'+EM+'" stroke-width="3"/>'+T(112,185,'PAID',17,EM)+'</g></g>'+
   '<g class="sv-d4 sv-float"><circle cx="248" cy="62" r="30" fill="'+NAVY+'"/><path d="M248 44a12 12 0 0 1 12 12v10l5 6H231l5-6V56a12 12 0 0 1 12-12zM243 80a5 5 0 0 0 10 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>'+
   '<g class="sv-d5"><rect x="206" y="108" width="100" height="26" rx="13" fill="'+MINT+'" stroke="#CBE8D8"/>'+T(256,125,'Reminder sent',10.5,NAVY)+'</g>');
  SV.orders=S('Orders from a website and WhatsApp moving from cart to delivered',
   '<g class="sv-d1"><rect x="30" y="14" width="82" height="24" rx="12" fill="'+NAVY+'"/>'+T(71,30,'Website',11,'#fff')+'<rect x="122" y="14" width="96" height="24" rx="12" fill="'+EM+'"/>'+T(170,30,'WhatsApp',11,'#fff')+'</g>'+
   '<path d="M50 96H270" stroke="'+LINE+'" stroke-width="4" stroke-linecap="round" fill="none"/>'+
   '<g class="sv-d2"><circle cx="50" cy="96" r="26" fill="#fff" stroke="'+NAVY+'" stroke-width="3"/><g transform="translate(38 84) scale(1)" fill="none" stroke="'+NAVY+'" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7h14l-1.5 11h-11zM9 7a3 3 0 0 1 6 0"/></g></g>'+
   '<g class="sv-d3"><circle cx="160" cy="96" r="26" fill="#fff" stroke="'+NAVY+'" stroke-width="3"/><path d="M146 90l14-7 14 7v16l-14 7-14-7zM146 90l14 7 14-7M160 97v16" fill="none" stroke="'+NAVY+'" stroke-width="2.2" stroke-linejoin="round"/></g>'+
   '<g class="sv-d4"><circle cx="270" cy="96" r="26" fill="'+EM+'"/><path class="sv-tick" d="M258 96l8 8 14-16" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g>'+
   '<circle class="sv-mv" cx="50" cy="96" r="7" fill="'+EM+'" stroke="#fff" stroke-width="2"/>'+
   '<g class="sv-d5"><rect x="36" y="150" width="76" height="52" rx="12" fill="#fff" stroke="'+LINE+'"/><rect x="48" y="162" width="40" height="7" rx="3.5" fill="'+NAVY+'"/><rect x="48" y="176" width="52" height="6" rx="3" fill="'+LINE+'"/><circle cx="98" cy="165" r="4" fill="'+EM+'"/><rect x="122" y="150" width="76" height="52" rx="12" fill="#fff" stroke="'+LINE+'"/><rect x="134" y="162" width="40" height="7" rx="3.5" fill="'+NAVY+'"/><rect x="134" y="176" width="52" height="6" rx="3" fill="'+LINE+'"/><circle cx="184" cy="165" r="4" fill="'+NAVY+'"/><rect x="208" y="150" width="76" height="52" rx="12" fill="#fff" stroke="'+LINE+'"/><rect x="220" y="162" width="40" height="7" rx="3.5" fill="'+NAVY+'"/><rect x="220" y="176" width="52" height="6" rx="3" fill="'+LINE+'"/><circle cx="270" cy="165" r="4" fill="'+EM+'"/></g>');
  SV.dash=S('A dashboard with leads, sales and replies tiles, a bar chart and a trend line',
   '<g class="sv-d1"><rect x="16" y="12" width="92" height="52" rx="12" fill="#fff" stroke="'+LINE+'"/>'+T(28,30,'Leads',10,MUTE,'start')+T(28,53,'128',19,NAVY,'start')+'<rect x="114" y="12" width="92" height="52" rx="12" fill="#fff" stroke="'+LINE+'"/>'+T(126,30,'Sales',10,MUTE,'start')+T(126,53,'₹4.2L',19,NAVY,'start')+'<rect x="212" y="12" width="92" height="52" rx="12" fill="'+MINT+'" stroke="#CBE8D8"/>'+T(224,30,'Replies',10,MUTE,'start')+T(224,53,'92%',19,EM,'start')+'</g>'+
   '<rect class="sv-d2" x="16" y="76" width="288" height="132" rx="14" fill="#fff" stroke="'+LINE+'"/><path class="sv-d2" d="M34 108H286M34 138H286M34 168H286" stroke="'+LINE+'" stroke-dasharray="3 5"/>'+
   '<rect class="sv-bar1" x="42" y="150" width="26" height="30" rx="5" fill="#9FD9B9"/><rect class="sv-bar2" x="90" y="136" width="26" height="44" rx="5" fill="#5BC48C"/><rect class="sv-bar3" x="138" y="144" width="26" height="36" rx="5" fill="'+EM+'"/><rect class="sv-bar4" x="186" y="120" width="26" height="60" rx="5" fill="'+NAVY+'"/><rect class="sv-bar3" x="234" y="104" width="26" height="76" rx="5" fill="'+EM+'"/>'+
   '<path class="sv-draw" d="M55 132L103 118L151 126L199 100L247 86" fill="none" stroke="'+NAVY+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle class="sv-d5" cx="247" cy="86" r="5" fill="'+EM+'" stroke="#fff" stroke-width="2"/>'+
   '<g class="sv-d5"><rect x="34" y="84" width="82" height="20" rx="10" fill="'+EM+'"/>'+T(75,98,'Last 30 days',9.5,'#fff')+'</g>');

  var pt = ptabs, pn = panel;
  pt.innerHTML = P.map(function (p, i) { return '<button class="sv-ptab" role="tab" type="button" aria-controls="svPanel" data-i="' + i + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '"><span class="sv-n">' + (i + 1) + '</span><span><b>' + p[0] + '</b><small>' + p[1] + '</small></span></button>'; }).join('');
  var chev = '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>', chevL = '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>';
  var pills = '', panels = '', stakes = '', vis = '';
  P.forEach(function (p, pi) {
    stakes += '<div class="sv-stake' + (pi === 0 ? ' on' : '') + '" data-p="' + pi + '"><b>In short</b><span>' + p[2] + '</span><em>' + p[3] + '</em></div>';
    p[4].forEach(function (c, k) {
      var low = c[2].toLowerCase();
      pills += '<button class="sv-spill" type="button" data-p="' + pi + '" data-k="' + c[0] + '"' + (pi ? ' hidden' : '') + '><span class="sv-si" aria-hidden="true"><svg viewBox="0 0 24 24">' + IC[c[1]] + '</svg></span><span>' + c[2] + '</span><span class="sv-prog"><i></i></span></button>';
      panels += '<div class="sv-sp" data-k="' + c[0] + '" data-p="' + pi + '"><span class="sv-sctx"><i></i><span>' + (pi + 1) + '</span><span>·</span><span>' + p[0] + '</span><span>·</span><span>' + p[1] + '</span></span><h3>' + c[2] + '</h3><p class="sv-sd">' + c[3] + '</p><div class="sv-sacts">' +
        (c[4] ? '<a href="/' + c[0] + '" data-go="' + c[0] + '" class="sv-more">Learn more<span class="sv-sr"> about ' + low + '</span></a>' : '') +
        (c[5] ? '<a href="/demo" data-go="demo" class="sv-btn sv-btn-line sv-btn-sm">Get a free demo website</a>' : '') +
        '<button type="button" data-pick="' + c[0] + '" class="sv-btn sv-btn-em sv-btn-sm">Get a quote</button></div></div>';
      vis += '<div class="sv-il" data-k="' + c[0] + '">' + SV[c[0]] + '</div>';
    });
  });
  pn.innerHTML = '<div class="sv-strip"><button class="sv-sarrow" id="svPrev" type="button" aria-label="Previous service">' + chevL + '</button><div class="sv-strack" id="svTrack" role="group" aria-label="Services in this group">' + pills + '</div><button class="sv-sarrow" id="svNext" type="button" aria-label="Next service">' + chev + '</button><button class="sv-sauto" id="svAuto" type="button" aria-label="Pause the service tour"><svg class="sv-i-pause sv-fill" viewBox="0 0 16 16"><rect x="3" y="2" width="3.4" height="12" rx="1"/><rect x="9.6" y="2" width="3.4" height="12" rx="1"/></svg><svg class="sv-i-play sv-fill" viewBox="0 0 16 16"><path d="M4 2l10 6-10 6z"/></svg></button></div>' +
    '<div class="sv-sstage" id="svExStage"><div class="sv-sdesc" id="svDesc" aria-live="polite">' + panels + stakes + '</div><div class="sv-svis" id="svVis">' + vis + '<span class="sv-sbadge" id="svBadge"></span><span class="sv-stag">Illustrative preview</span></div></div>';
  var tr = document.getElementById('svTrack'), exp = $('.sv-explorer'), pcur = 0, scur = 0, userPaused = RM, inView = false, hover = false;
  function allPills() { return [].slice.call(tr.querySelectorAll('.sv-spill')); }
  function cur_() { return allPills().filter(function (b) { return +b.getAttribute('data-p') === pcur; }); }
  function xPaused() { return userPaused || !inView || hover; }
  function syncPaused() { exp.setAttribute('data-paused', xPaused() ? '1' : '0'); document.getElementById('svAuto').setAttribute('aria-label', userPaused ? 'Play the service tour' : 'Pause the service tour'); }
  function setS(i, instant) {
    var list = cur_(), n = list.length; scur = (i + n) % n; var k = list[scur].getAttribute('data-k');
    allPills().forEach(function (b) { var on = b === list[scur]; if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); var pi = b.querySelector('.sv-prog i'); pi.style.animation = 'none'; void pi.offsetWidth; pi.style.animation = ''; });
    var b = list[scur], l = b.offsetLeft - (tr.clientWidth - b.offsetWidth) / 2;
    tr.scrollTo({ left: Math.max(0, l), behavior: (RM || instant) ? 'auto' : 'smooth' });
    [].forEach.call(pn.querySelectorAll('.sv-sp'), function (e) { var on = e.getAttribute('data-k') === k; if (on && !e.classList.contains('on')) { e.classList.add('on'); } else if (!on) e.classList.remove('on'); });
    [].forEach.call(pn.querySelectorAll('.sv-stake'), function (e) { var on = +e.getAttribute('data-p') === pcur; if (on && !e.classList.contains('on')) { void e.offsetWidth; e.classList.add('on'); } else if (!on) e.classList.remove('on'); });
    [].forEach.call(pn.querySelectorAll('.sv-svis .sv-il'), function (e) { if (e.getAttribute('data-k') === k) { void e.offsetWidth; e.classList.add('on'); } else e.classList.remove('on'); });
    document.getElementById('svBadge').textContent = (scur + 1) + ' / ' + n;
  }
  function setP(i, focus) {
    pcur = (i + 4) % 4;
    [].forEach.call(pt.children, function (t, k) { var on = k === pcur; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); });
    allPills().forEach(function (b) { b.hidden = +b.getAttribute('data-p') !== pcur; });
    tr.scrollLeft = 0;
    [].forEach.call(pn.querySelectorAll('.sv-sp'), function (e) { e.classList.remove('on'); });
    setS(0, true);
  }
  tr.addEventListener('click', function (e) { var b = e.target.closest('.sv-spill'); if (!b) return; userPaused = true; syncPaused(); setS(cur_().indexOf(b)); });
  tr.addEventListener('keydown', function (e) {
    var n = -1; if (e.key === 'ArrowRight') n = scur + 1; else if (e.key === 'ArrowLeft') n = scur - 1; else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = cur_().length - 1;
    if (n > -1) { e.preventDefault(); userPaused = true; syncPaused(); setS(n); cur_()[scur].focus({ preventScroll: true }); }
  });
  allPills().forEach(function (b) { b.querySelector('.sv-prog i').addEventListener('animationend', function () { if (!xPaused() && b.getAttribute('aria-current')) setS(scur + 1); }); });
  document.getElementById('svPrev').addEventListener('click', function () { userPaused = true; syncPaused(); setS(scur - 1); });
  document.getElementById('svNext').addEventListener('click', function () { userPaused = true; syncPaused(); setS(scur + 1); });
  document.getElementById('svAuto').addEventListener('click', function () { userPaused = !userPaused; syncPaused(); });
  var xs = document.getElementById('svExStage');
  xs.addEventListener('pointerenter', function () { hover = true; syncPaused(); }); xs.addEventListener('pointerleave', function () { hover = false; syncPaused(); });
  pt.addEventListener('click', function (e) { var b = e.target.closest('.sv-ptab'); if (b) setP(+b.getAttribute('data-i')); });
  pt.addEventListener('keydown', function (e) {
    var n = -1; if (e.key === 'ArrowRight') n = pcur + 1; else if (e.key === 'ArrowLeft') n = pcur - 1; else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = 3;
    if (n > -1) { e.preventDefault(); setP(n, true); }
  });
  setP(0); syncPaused();
  if (!RM && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { es.forEach(function (e) { inView = e.isIntersecting; syncPaused(); }); }, { threshold: .35 }).observe(exp);
  }

  /* ---------- FAQ accordion (smooth height through grid rows) ---------- */
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-sv-faq] .sv-faq > button'); if (!b) return;
    var f = b.parentElement; b.setAttribute('aria-expanded', f.classList.toggle('open'));
  });

  /* ---------- masked headings: one span per word. Hindi swaps them for plain text (svLang below) ---------- */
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

  /* ---------- reveal on scroll ---------- */
  function show(el) {
    el.classList.add('in');
    if (el.classList.contains('sv-clip') || el.classList.contains('sv-rv')) setTimeout(function () { el.classList.add('done'); }, 1700);
  }
  var els = [].slice.call(root.querySelectorAll('.sv-mh,.sv-rv,.sv-clip,.sv-explorer'));
  try {
    if (RM || !('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('in', 'done'); });
    } else {
      var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { show(en.target.__t || en.target); io.unobserve(en.target); } }); }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
      els.forEach(function (e) {
        if (e.classList.contains('sv-clip')) { var sn = document.createElement('div'); sn.setAttribute('aria-hidden', 'true'); sn.style.cssText = 'height:2px;margin-bottom:-2px;pointer-events:none'; sn.__t = e; e.parentNode.insertBefore(sn, e); io.observe(sn); }
        else io.observe(e);
      });
    }
    document.documentElement.classList.add('sv-js');
  } catch (err) { document.documentElement.classList.remove('sv-js'); }

  /* ---------- Hindi: called by the language switcher in 19-language-and-router.js ---------- */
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
  /* printing: open every answer (CSS shows every service and hides the animated stage) */
  window.addEventListener('beforeprint', function () { [].forEach.call(root.querySelectorAll('.sv-faq'), function (f) { f.classList.add('open'); }); });
})();

/* ===== Work showcase (Stage A): the 20 industry styles behind /work and the flat /<slug> routes =====
   window.NICHES is read by the router (19-language-and-router.js) to register the routes and by the quote form (?style=<slug>).
   Each /<slug> page is one shared template (#view-niche) filled from this data; the theme tokens and motion preset live in index.html (#nz-css). */
(function () {
  var N = {"clinic":{"slug":"clinic","name":"Clinics","sing":"clinic","biz":"Shree Ram Clinic","city":"Pali","line":"Walk-in hours, doctor profiles and online appointment requests, all on one calm page.","pts":[["Appointment requests","Patients pick a doctor and a time slot; you get it on WhatsApp."],["Doctor and timing cards","Qualifications, days and hours shown clearly for each doctor."],["Google Maps and call button","One tap to call or get directions from any phone."]],"font":"A","motion":"calm","title":"Website Design for Clinics in Rajasthan | Horex IT Solutions","desc":"Website style for clinics in Rajasthan: walk-in hours, doctor profiles and online appointment requests, all on one calm page. Pick this style and get a free quote from Horex IT Solutions, Pali."},"dental":{"slug":"dental","name":"Dental clinics","sing":"dental clinic","biz":"Smile Care Dental","city":"Jodhpur","line":"Treatment pages, price ranges and a booking form that fills itself from your treatment list.","pts":[["Treatment pages","Braces, implants, root canal and cleaning, each with a plain-language page."],["Before and after gallery","A clean gallery section with consent-ready captions."],["Booking and reminders","Appointment form with a WhatsApp reminder before the visit."]],"font":"A","motion":"rise","title":"Website Design for Dental clinics in Rajasthan | Horex IT Solutions","desc":"Website style for dental clinics in Rajasthan: treatment pages, price ranges and a booking form that fills itself from your treatment list. Pick this style and get a free quote from Horex IT Solutions, Pali."},"cafe":{"slug":"cafe","name":"Cafes","sing":"cafe","biz":"Chai Tapri Cafe","city":"Udaipur","line":"A warm menu-first site with opening hours, photos and a table-booking button.","pts":[["Menu with photos","Categories, prices and veg or non-veg tags that load fast on mobile."],["Table and event booking","Guests request a table for a date, time and group size."],["Instagram and Maps links","Photos, reviews and directions one tap away."]],"font":"B","motion":"slide","title":"Website Design for Cafes in Rajasthan | Horex IT Solutions","desc":"Website style for cafes in Rajasthan: a warm menu-first site with opening hours, photos and a table-booking button. Pick this style and get a free quote from Horex IT Solutions, Pali."},"dining":{"slug":"dining","name":"Restaurants","sing":"restaurant","biz":"Rangmahal Dining","city":"Jaipur","line":"An elegant dining site for thalis, tasting menus and family bookings.","pts":[["Menu and thali pages","Seasonal menu with prices, ingredients and allergy notes."],["Reservations","Date, time and party size sent to your phone instantly."],["Catering enquiries","A separate form for weddings, parties and corporate orders."]],"font":"B","motion":"slide","title":"Website Design for Restaurants in Rajasthan | Horex IT Solutions","desc":"Website style for restaurants in Rajasthan: an elegant dining site for thalis, tasting menus and family bookings. Pick this style and get a free quote from Horex IT Solutions, Pali."},"coaching":{"slug":"coaching","name":"Coaching institutes","sing":"coaching institute","biz":"Gyan Setu Coaching","city":"Kota","line":"Batches, fees, results and a counselling form that parents can finish in a minute.","pts":[["Batch and fee table","Course, timing, duration and fee for every batch in one view."],["Results and faculty","Toppers, faculty profiles and year-wise results."],["Counselling form","Parents request a call back; you reply on WhatsApp."]],"font":"A","motion":"stagger","title":"Website Design for Coaching institutes in Rajasthan | Horex IT Solutions","desc":"Website style for coaching institutes in Rajasthan: batches, fees, results and a counselling form that parents can finish in a minute. Pick this style and get a free quote from Horex IT Solutions, Pali."},"realty":{"slug":"realty","name":"Real estate","sing":"real estate office","biz":"Aravali Realty","city":"Jaipur","line":"Property listings with filters, photos and a site-visit request on every listing.","pts":[["Listings with filters","Budget, area and property type filters that work on a phone."],["Site-visit booking","Buyers pick a day for a visit and the agent gets a message."],["Locality guides","Short pages for each locality that help you show up on Google."]],"font":"C","motion":"stagger","title":"Website Design for Real estate in Rajasthan | Horex IT Solutions","desc":"Website style for real estate in Rajasthan: property listings with filters, photos and a site-visit request on every listing. Pick this style and get a free quote from Horex IT Solutions, Pali."},"interiors":{"slug":"interiors","name":"Interior designers","sing":"interior studio","biz":"Roop Interiors","city":"Jodhpur","line":"A portfolio-led site where every project tells its story in photos and plain words.","pts":[["Project portfolio","Room-wise galleries with budget range and timeline."],["Design process","Four clear steps from first visit to handover."],["Consultation request","A short brief form so you meet prepared."]],"font":"B","motion":"slide","title":"Website Design for Interior designers in Rajasthan | Horex IT Solutions","desc":"Website style for interior designers in Rajasthan: a portfolio-led site where every project tells its story in photos and plain words. Pick this style and get a free quote from Horex IT Solutions, Pali."},"salon":{"slug":"salon","name":"Salons","sing":"salon","biz":"Noor Salon","city":"Ajmer","line":"Service menu, stylist profiles and slot booking in a soft, friendly layout.","pts":[["Service and price menu","Hair, skin, bridal and spa services with clear prices."],["Stylist profiles","Who does what, with their specialities."],["Slot booking","Customers choose a service and time; reminders go on WhatsApp."]],"font":"C","motion":"rise","title":"Website Design for Salons in Rajasthan | Horex IT Solutions","desc":"Website style for salons in Rajasthan: service menu, stylist profiles and slot booking in a soft, friendly layout. Pick this style and get a free quote from Horex IT Solutions, Pali."},"fitness":{"slug":"fitness","name":"Gyms and fitness","sing":"fitness studio","biz":"Iron Mile Fitness","city":"Sikar","line":"Plans, trainers and a free-trial request in a high-energy layout.","pts":[["Membership plans","Monthly, quarterly and yearly plans side by side."],["Trainers and classes","Weekly timetable with trainer names."],["Free trial request","One short form that books the first visit."]],"font":"A","motion":"stagger","title":"Website Design for Gyms and fitness in Rajasthan | Horex IT Solutions","desc":"Website style for gyms and fitness in Rajasthan: plans, trainers and a free-trial request in a high-energy layout. Pick this style and get a free quote from Horex IT Solutions, Pali."},"boutique":{"slug":"boutique","name":"Boutiques","sing":"boutique","biz":"Gulabo Boutique","city":"Jaipur","line":"A lookbook-style site with collections, custom stitching requests and WhatsApp orders.","pts":[["Collections","New arrivals and festive edits in a clean lookbook grid."],["Custom stitching","Measurements and fabric choice sent as one enquiry."],["Order on WhatsApp","Each product has a prefilled WhatsApp message button."]],"font":"B","motion":"rise","title":"Website Design for Boutiques in Rajasthan | Horex IT Solutions","desc":"Website style for boutiques in Rajasthan: a lookbook-style site with collections, custom stitching requests and WhatsApp orders. Pick this style and get a free quote from Horex IT Solutions, Pali."},"jewellery":{"slug":"jewellery","name":"Jewellers","sing":"jewellery store","biz":"Swarn Mahal Jewellers","city":"Bikaner","line":"A refined catalogue with today's rates, collections and a store-visit request.","pts":[["Catalogue","Gold, silver and diamond collections with weight and purity."],["Daily rate strip","A simple rate bar you update in a minute."],["Store visit and enquiry","Customers request a viewing or a custom design."]],"font":"B","motion":"slide","title":"Website Design for Jewellers in Rajasthan | Horex IT Solutions","desc":"Website style for jewellers in Rajasthan: a refined catalogue with today's rates, collections and a store-visit request. Pick this style and get a free quote from Horex IT Solutions, Pali."},"stays":{"slug":"stays","name":"Hotels and stays","sing":"heritage stay","biz":"Marwar Heritage Stays","city":"Jodhpur","line":"Rooms, rates and an enquiry flow that suits a haveli or a guest house.","pts":[["Rooms and rates","Photos, amenities and seasonal rates for each room."],["Stay enquiry","Dates and guests sent straight to your WhatsApp."],["Local guide","Fort, market and desert-safari pages that help guests plan."]],"font":"B","motion":"calm","title":"Website Design for Hotels and stays in Rajasthan | Horex IT Solutions","desc":"Website style for hotels and stays in Rajasthan: rooms, rates and an enquiry flow that suits a haveli or a guest house. Pick this style and get a free quote from Horex IT Solutions, Pali."},"advisory":{"slug":"advisory","name":"Accountants and advisors","sing":"advisory practice","biz":"Mehta and Co Advisory","city":"Pali","line":"GST, tax and compliance services explained clearly, with a consultation form.","pts":[["Service pages","GST, income tax, ROC and audit, each with who it is for."],["Deadline reminders","A simple due-date section that brings repeat visits."],["Consultation request","Clients share their need and preferred time."]],"font":"C","motion":"slide","title":"Website Design for Accountants and advisors in Rajasthan | Horex IT Solutions","desc":"Website style for accountants and advisors in Rajasthan: gST, tax and compliance services explained clearly, with a consultation form. Pick this style and get a free quote from Horex IT Solutions, Pali."},"legal":{"slug":"legal","name":"Lawyers","sing":"law chambers","biz":"Rathore Legal Chambers","city":"Jodhpur","line":"A serious, readable site for practice areas, case types and consultations.","pts":[["Practice areas","Civil, criminal, property and family law explained simply."],["Advocate profiles","Experience, courts and languages for each advocate."],["Consultation request","A private form; nothing is shown publicly."]],"font":"B","motion":"slide","title":"Website Design for Lawyers in Rajasthan | Horex IT Solutions","desc":"Website style for lawyers in Rajasthan: a serious, readable site for practice areas, case types and consultations. Pick this style and get a free quote from Horex IT Solutions, Pali."},"diagnostics":{"slug":"diagnostics","name":"Diagnostic labs","sing":"diagnostic lab","biz":"Lifeline Diagnostics","city":"Kota","line":"Test list, health packages, home-collection booking and report downloads.","pts":[["Test and package list","Searchable list with price and preparation notes."],["Home test collection","Patients choose a date and an address."],["Report access","A simple link for patients to download their reports."]],"font":"A","motion":"calm","title":"Website Design for Diagnostic labs in Rajasthan | Horex IT Solutions","desc":"Website style for diagnostic labs in Rajasthan: test list, health packages, home-collection booking and report downloads. Pick this style and get a free quote from Horex IT Solutions, Pali."},"vet":{"slug":"vet","name":"Vets and pet care","sing":"veterinary clinic","biz":"Paw Pal Vet Clinic","city":"Jaipur","line":"Pet services, vaccination reminders and an appointment form for pet parents.","pts":[["Pet services","Check-ups, vaccines, grooming and surgery in one place."],["Vaccination reminders","Owners get a WhatsApp reminder when a dose is due."],["Appointment request","Pet type, issue and preferred time in one form."]],"font":"C","motion":"rise","title":"Website Design for Vets and pet care in Rajasthan | Horex IT Solutions","desc":"Website style for vets and pet care in Rajasthan: pet services, vaccination reminders and an appointment form for pet parents. Pick this style and get a free quote from Horex IT Solutions, Pali."},"events":{"slug":"events","name":"Event planners","sing":"event company","biz":"Utsav Events","city":"Udaipur","line":"Weddings, parties and corporate events shown through galleries and packages.","pts":[["Event galleries","Weddings, sangeet, birthdays and corporate events."],["Packages","Clear package tiers with what is included."],["Date check","Clients share a date and city; you confirm availability."]],"font":"A","motion":"stagger","title":"Website Design for Event planners in Rajasthan | Horex IT Solutions","desc":"Website style for event planners in Rajasthan: weddings, parties and corporate events shown through galleries and packages. Pick this style and get a free quote from Horex IT Solutions, Pali."},"logistics":{"slug":"logistics","name":"Transport and logistics","sing":"logistics company","biz":"Marudhar Logistics","city":"Bhilwara","line":"Routes, fleet and quote requests for businesses that move goods.","pts":[["Routes and coverage","Cities and corridors you serve, listed clearly."],["Fleet and capacity","Vehicle types with load capacity."],["Quote request","Pickup, drop and load details in one short form."]],"font":"C","motion":"stagger","title":"Website Design for Transport and logistics in Rajasthan | Horex IT Solutions","desc":"Website style for transport and logistics in Rajasthan: routes, fleet and quote requests for businesses that move goods. Pick this style and get a free quote from Horex IT Solutions, Pali."},"retail":{"slug":"retail","name":"Retail and kirana stores","sing":"retail store","biz":"Bhandari Retail Mart","city":"Pali","line":"A neat product and offers site with WhatsApp ordering and home delivery.","pts":[["Product categories","Groceries, household and daily needs, easy to browse."],["Offers of the week","A simple banner section you can change quickly."],["Order on WhatsApp","Customers send their list or tap a product to order."]],"font":"A","motion":"rise","title":"Website Design for Retail and kirana stores in Rajasthan | Horex IT Solutions","desc":"Website style for retail and kirana stores in Rajasthan: a neat product and offers site with WhatsApp ordering and home delivery. Pick this style and get a free quote from Horex IT Solutions, Pali."},"tours":{"slug":"tours","name":"Tours and travel","sing":"travel company","biz":"Thar Trails Tours","city":"Jaisalmer","line":"Desert safaris, fort tours and Rajasthan circuits with an easy enquiry form.","pts":[["Tour packages","Day trips and multi-day circuits with itinerary and price."],["Photo stories","Large photos of dunes, forts and camps."],["Trip enquiry","Dates, group size and pickup city in one form."]],"font":"B","motion":"calm","title":"Website Design for Tours and travel in Rajasthan | Horex IT Solutions","desc":"Website style for tours and travel in Rajasthan: desert safaris, fort tours and Rajasthan circuits with an easy enquiry form. Pick this style and get a free quote from Horex IT Solutions, Pali."}};
  window.NICHES = N;
  var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  window.renderNiche = function (slug) {
    var n = N[slug], root = document.getElementById('nzRoot'); if (!n || !root) return;
    root.innerHTML =
      '<main class="relative" data-niche-theme="' + slug + '" data-niche-motion="' + n.motion + '"><div class="nz-wrap relative">' +
      '<nav class="nz-crumb" aria-label="Breadcrumb"><a href="/" data-go="home">Home</a><span aria-hidden="true">/</span><a href="/work" data-go="work">Work</a><span aria-hidden="true">/</span><span>' + esc(n.name) + '</span></nav>' +
      '<section class="nz-hero"><div class="nz-stage"><div>' +
        '<span class="nz-eyebrow">Website style for ' + esc(n.name.toLowerCase()) + '</span>' +
        '<h1>Website design for ' + esc(n.name.toLowerCase()) + ' in Rajasthan</h1>' +
        '<p class="nz-lead">' + esc(n.line) + '</p>' +
        '<div class="nz-ctas"><a class="nz-btn nz-btn-a" href="/quote?style=' + slug + '" data-go="quote" data-style="' + slug + '">Order this style</a>' +
        '<a class="nz-btn nz-btn-b" href="/work" data-go="work">Explore all 20 industries</a></div></div>' +
        '<div class="nz-show" aria-hidden="true"><span class="nz-sw"><i></i><i></i><i></i></span><h2>' + esc(n.biz) + '</h2><p>' + esc(n.sing.charAt(0).toUpperCase() + n.sing.slice(1)) + ' in ' + esc(n.city) + '. ' + esc(n.pts[0][1]) + '</p><span class="nz-btn nz-btn-a">' + esc(n.pts[0][0]) + '</span></div>' +
      '</div></section>' +
      '<section class="nz-sec" data-reveal aria-label="What this style includes"><h2>What this style includes</h2><div class="nz-pts">' +
        n.pts.map(function (p, i) { return '<div class="nz-pt"><b aria-hidden="true">' + (i + 1) + '</b><h3>' + esc(p[0]) + '</h3><p>' + esc(p[1]) + '</p></div>'; }).join('') +
      '</div><p class="nz-note">The business name and details shown here are illustrative. Your site uses your own name, photos, services and contact details.</p></section>' +
      '<section class="nz-cta" data-reveal><h2>Want this style for your ' + esc(n.sing) + '?</h2><p>Send us a few details. We reply within 1 working day with a written quote.</p>' +
        '<div class="nz-ctas"><a class="nz-btn nz-btn-em" href="/quote?style=' + slug + '" data-go="quote" data-style="' + slug + '">Order this style</a>' +
        '<a class="nz-btn nz-btn-line" href="https://wa.me/919414122762" target="_blank" rel="noopener noreferrer">WhatsApp us</a></div></section>' +
      '</div></main>';
  };
})();

/* ===== Work showcase, Stage B batch 1: distinct layouts for /clinic, /cafe, /coaching and /interiors =====
   Each layout is data (hero card, offer blocks, FAQ) rendered by the helpers below. The other 16 industries keep the shared template.
   The FAQ uses the site's .faq accordion markup so the FAQPage schema and the toggle handler work without extra code. */
(function () {
  var LAYOUTS = {"clinic":{"h1":"Clinic website design in Rajasthan, built for walk-ins and appointments","lead":"Patients check timings, fees and the doctor before they come. This style puts all three on the first screen and lets them request an appointment in under a minute.","hero":{"t":"OPD timings","s":"Shree Ram Clinic, Pali","rows":[["Monday to Saturday","10:00 am to 2:00 pm"],["Evening","5:00 pm to 8:00 pm"],["Sunday","Emergency only"]],"b":"Request appointment"},"secs":[{"k":"tiles","h":"Services patients look for","items":[["General medicine","Fever, infections, stomach and skin problems, explained in plain words."],["Child health","Growth checks, vaccination schedule and common childhood illnesses."],["Diabetes and BP care","Regular check-ups and diet advice for long-term conditions."],["ECG and basic tests","Common tests with price and preparation notes listed on the page."],["Vaccination","Adult and child vaccines with a simple due-date reminder."],["Health check-up","Packages for the family with a clear list of what is included."]]},{"k":"steps","h":"How an appointment works","items":[["Choose a doctor","Pick the doctor and a day from the list."],["Send the request","Name, mobile number and a short reason. It takes under a minute."],["Get a confirmation","The clinic confirms the slot on WhatsApp the same day."]]},{"k":"list","h":"What builds trust on the page","items":["Doctor's name, degree and registration number","Clinic address with map and parking note","OPD timings and an emergency number","Consultation fees shown upfront"]}],"faq":[["Can patients book an appointment online?","Yes. They send a request with the doctor, day and reason, and the clinic confirms on WhatsApp. No payment is taken on the page."],["Can I change the OPD timings myself?","Timings are one small block. We update it for you in a day, or you can send the change on WhatsApp."],["Will the site work in Hindi?","Yes. Key pages can be read in Hindi and English, so patients can use the language they are comfortable with."],["Does it help the clinic appear on Google Maps?","The site carries your address, timings and phone in the format Google reads. We also help you set up your Google Business Profile."]]},"cafe":{"h1":"Cafe website design in Rajasthan that fills your tables","lead":"Guests choose where to eat on their phone. This style shows your menu with prices, your opening hours and a table-booking button before they scroll.","hero":{"t":"Today at Chai Tapri","s":"Udaipur · open daily, 8:00 am to 11:00 pm","rows":[["Masala chai","₹30"],["Cold coffee","₹120"],["Veg club sandwich","₹140"],["Pasta alfredo","₹220"]],"b":"Book a table"},"secs":[{"k":"menu","h":"Menu highlights","items":[["Masala chai","Kulhad chai with ginger and elaichi.","₹30"],["Cold coffee","Thick, with a scoop of vanilla.","₹120"],["Veg club sandwich","Grilled, with cheese and green chutney.","₹140"],["Pasta alfredo","Creamy white sauce with garlic bread.","₹220"],["Paneer tikka wrap","Tandoori paneer with mint mayo.","₹160"],["Brownie with ice cream","Warm, served with chocolate sauce.","₹150"]]},{"k":"tiles","h":"Plan your visit","items":[["Opening hours","Every day, 8:00 am to 11:00 pm."],["Find us","Udaipur, with a map link and a parking note."],["Order or call","Call or WhatsApp for takeaway and parties."]]},{"k":"tiles","h":"Tables, parties and orders","items":[["Table booking","Guests choose a date, time and group size."],["Birthday and kitty parties","Packages with a set menu and decoration."],["Office orders","Snack boxes and tea for meetings, with advance booking."]]}],"faq":[["Can guests book a table online?","Yes. They pick a date, time and group size, and you get the request on WhatsApp. You confirm or suggest another time."],["Can I update the menu and prices myself?","The menu is one simple list. Send us the change on WhatsApp and it is live within a day."],["Will the photos load fast on mobile?","Yes. We compress every photo so the page opens quickly even on a slow network."],["Will the cafe show up on Google Maps?","We add your address, hours and phone to the site and help set up your Google Business Profile."]]},"coaching":{"h1":"Coaching institute website design in Rajasthan that brings in admissions","lead":"Parents compare batches, fees and faculty before they visit. This style shows all of it in one clear view and asks for a counselling call.","hero":{"t":"Batches open for admission","s":"Gyan Setu Coaching, Kota","rows":[["JEE Main","Class 12 · 4:00 pm"],["NEET","Class 11 · 8:00 am"],["Foundation","Class 9 and 10 · 5:30 pm"]],"b":"Book counselling"},"secs":[{"k":"table","h":"Batches and fees","head":["Course","Class","Timing","Fee a year"],"rows":[["JEE Main","Class 12","4:00 pm to 7:00 pm","₹68,000"],["NEET","Class 11","8:00 am to 11:00 am","₹62,000"],["Foundation","Class 9 and 10","5:30 pm to 7:30 pm","₹32,000"],["Dropper batch","After Class 12","9:00 am to 2:00 pm","₹85,000"]]},{"k":"tiles","h":"Faculty parents ask about","items":[["Physics faculty","M.Sc., 12 years of teaching experience."],["Chemistry faculty","M.Sc., 10 years of teaching experience."],["Mathematics faculty","M.Sc., 14 years of teaching experience."]]},{"k":"steps","h":"Admission in three steps","items":[["Fill the counselling form","Student name, class and parent's mobile number."],["Talk to a counsellor","A call to discuss batch, timing and fees."],["Join the batch","Pay the first instalment and receive the study plan."]]}],"faq":[["Can parents see the fee structure on the website?","Yes. Fees, timings and instalment options sit in one table, so parents do not need to call just to ask the price."],["Can students register for a scholarship test?","Yes. We add a short registration form with test date and centre, and you get every entry on WhatsApp."],["Can results be shown year by year?","Yes. A results section lists each year's selections. You send us the verified list and we place it neatly."],["Will the site work well on parents' phones?","Yes. Pages are built for phones first, with large buttons, light photos and Hindi and English text."]]},"interiors":{"h1":"Website design for interior designers in Rajasthan, led by your portfolio","lead":"Clients choose a designer by looking at finished homes. This style puts your best projects first, with budget and timeline beside each one.","hero":{"t":"Recent project","s":"Roop Interiors, Jodhpur","rows":[["3 BHK apartment","Shastri Nagar"],["Timeline","9 weeks"],["Budget","₹12 to 15 lakh"]],"b":"Book a site visit"},"secs":[{"k":"tiles","h":"Projects we show","items":[["Apartments","2 and 3 BHK homes with modular kitchen and wardrobes.","Budget from ₹6 lakh · 6 to 9 weeks"],["Villas and independent homes","Full-home design with jaali, wood and stone details.","Budget from ₹20 lakh · 12 to 16 weeks"],["Shops and showrooms","Layout, lighting and display built around sales.","Budget from ₹4 lakh · 4 to 6 weeks"],["Offices","Workstations, meeting rooms and a reception that fits the brand.","Budget from ₹8 lakh · 6 to 10 weeks"]]},{"k":"steps","h":"Our process","items":[["Site visit and brief","We measure, listen and note your budget."],["Design and 3D plan","You see the layout and look before work starts."],["Work with weekly updates","Photos and progress notes every week."],["Handover and care","Final checks and a service visit after one month."]]},{"k":"chips","h":"Materials and finishes we use","items":["Teak veneer","Jaali panels","Kota stone","Marble inlay","Block-print fabric","Brass fittings"]}],"faq":[["Can clients see budget and timeline for each project?","Yes. Each project card shows a budget range and the time it took, so serious clients can judge fit before they call."],["How do clients ask for a site visit?","They fill a short brief with city, property type and budget. You get it on WhatsApp and call back to fix a day."],["Can I add new projects later?","Yes. Send photos and a few lines on WhatsApp and we add the project, usually within two days."],["Will the portfolio load fast with so many photos?","Yes. Photos are resized for each screen and load as the visitor scrolls, so the page stays light."]]}};
  var base = window.renderNiche, N = window.NICHES || {};
  var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var PLUS = '<svg class="shrink-0" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00A86B" stroke-width="2.6" stroke-linecap="round"><path d="M5 12h14"/><path class="vbar" d="M12 5v14"/></svg>';
  function sec(s, i) {
    var h = '<section class="nz-sec nz-k-' + s.k + '" data-reveal aria-label="' + esc(s.h) + '"><h2>' + esc(s.h) + '</h2>', x = s.items || [];
    if (s.k === 'tiles') h += '<div class="nz-tiles' + (x[0] && x[0][2] ? ' nz-meta' : '') + '">' + x.map(function (t) { return '<div class="nz-tile"><h3>' + esc(t[0]) + '</h3><p>' + esc(t[1]) + '</p>' + (t[2] ? '<span class="nz-pill">' + esc(t[2]) + '</span>' : '') + '</div>'; }).join('') + '</div>';
    else if (s.k === 'steps') h += '<ol class="nz-steps n' + x.length + '">' + x.map(function (t, j) { return '<li class="nz-st"><b aria-hidden="true">' + (j + 1) + '</b><h3>' + esc(t[0]) + '</h3><p>' + esc(t[1]) + '</p></li>'; }).join('') + '</ol>';
    else if (s.k === 'list') h += '<ul class="nz-checks">' + x.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
    else if (s.k === 'chips') h += '<ul class="nz-mats">' + x.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
    else if (s.k === 'menu') h += '<div class="nz-menu">' + x.map(function (t) { return '<div class="nz-mi"><div><h3>' + esc(t[0]) + '</h3><p>' + esc(t[1]) + '</p></div><span class="nz-price">' + esc(t[2]) + '</span></div>'; }).join('') + '</div>';
    else if (s.k === 'table') h += '<div class="nz-tw"><table class="nz-tb"><thead><tr>' + s.head.map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' + s.rows.map(function (r) { return '<tr>' + r.map(function (c, j) { return '<td data-l="' + esc(s.head[j]) + '">' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    return h + '</section>';
  }
  window.renderNiche = function (slug) {
    var L = LAYOUTS[slug], n = N[slug], root = document.getElementById('nzRoot');
    if (!L || !n || !root) return base && base(slug);
    var hc = L.hero;
    root.innerHTML =
      '<main class="relative" data-niche-theme="' + slug + '" data-niche-motion="' + n.motion + '"><div class="nz-wrap nz-l-' + slug + ' relative">' +
      '<nav class="nz-crumb" aria-label="Breadcrumb"><a href="/" data-go="home">Home</a><span aria-hidden="true">/</span><a href="/work" data-go="work">Work</a><span aria-hidden="true">/</span><span>' + esc(n.name) + '</span></nav>' +
      '<section class="nz-hero"><div class="nz-stage"><div>' +
        '<span class="nz-eyebrow">Website style for ' + esc(n.name.toLowerCase()) + '</span>' +
        '<h1>' + esc(L.h1) + '</h1><p class="nz-lead">' + esc(L.lead) + '</p>' +
        '<div class="nz-ctas"><a class="nz-btn nz-btn-a" href="/quote?style=' + slug + '" data-go="quote" data-style="' + slug + '">Order this style</a>' +
        '<a class="nz-btn nz-btn-b" href="/work" data-go="work">Explore all 20 industries</a></div></div>' +
        '<div class="nz-show nz-hc" aria-hidden="true"><span class="nz-sw"><i></i><i></i><i></i></span><h2>' + esc(hc.t) + '</h2><p class="nz-hs">' + esc(hc.s) + '</p><dl class="nz-hr">' +
          hc.rows.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl><span class="nz-btn nz-btn-a">' + esc(hc.b) + '</span></div>' +
      '</div></section>' +
      L.secs.map(sec).join('') +
      '<section class="nz-sec" data-reveal aria-label="FAQ"><h2>Common questions</h2><div data-faq-static class="nz-faqs">' +
        L.faq.map(function (f) { return '<div class="faq card soft"><button type="button" class="w-full flex items-center justify-between gap-4 text-left p-5 font-bold" aria-expanded="false"><span>' + esc(f[0]) + '</span>' + PLUS + '</button><div class="faq-body"><div class="overflow-hidden"><p class="px-5 pb-5 text-slate2">' + esc(f[1]) + '</p></div></div></div>'; }).join('') +
      '</div><p class="nz-note">The business name and details shown here are illustrative. Your site uses your own name, photos, services and contact details.</p></section>' +
      '<section class="nz-cta" data-reveal><h2>Want this style for your ' + esc(n.sing) + '?</h2><p>Send us a few details. We reply within 1 working day with a written quote.</p>' +
        '<div class="nz-ctas"><a class="nz-btn nz-btn-em" href="/quote?style=' + slug + '" data-go="quote" data-style="' + slug + '">Order this style</a>' +
        '<a class="nz-btn nz-btn-line" href="https://wa.me/919414122762" target="_blank" rel="noopener noreferrer">WhatsApp us</a></div></section>' +
      '</div></main>';
  };

  /* /work: category chips filter the 20 cards (all cards stay in the HTML for crawlers) */
  var bar = document.getElementById('wkChips');
  if (bar) bar.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-cat]'); if (!b) return;
    var cat = b.getAttribute('data-cat'), shown = 0;
    bar.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    document.querySelectorAll('#view-work .nz-card').forEach(function (c) { var on = cat === 'all' || c.getAttribute('data-cat') === cat; c.classList.toggle('hidden', !on); if (on) shown++; });
    var n = document.getElementById('wkCount'); if (n) n.textContent = shown;
  });
})();
