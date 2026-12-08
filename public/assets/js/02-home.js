(function(){
document.documentElement.classList.add('js');
// Very old browsers without IntersectionObserver: treat everything as visible so nothing stays hidden.
if (!('IntersectionObserver' in window)) window.IntersectionObserver = class { constructor(cb) { this.cb = cb; } observe(el) { this.cb([{ isIntersecting: true, target: el }]); } unobserve() {} disconnect() {} };
const SVC_GO = { 'Fast Business Websites': 'website', 'Mobile Apps for Android & iOS': 'app', 'Google Maps & Business Profile': 'gbp', 'Easy-to-Use Design (UI/UX)': 'uiux', 'Website SEO & Free Audit': 'seo', 'Facebook & Instagram Ads': 'meta', 'Social Media Management': 'social', 'AI Chatbots for Website & WhatsApp': 'chatbot', 'WhatsApp Auto-Reply': 'whatsapp', 'Voice Calling Assistants': 'voice', 'Automatic Lead Follow-up': 'followup', 'Easy Booking & Reminders': 'booking', 'Simple Sales Dashboards': 'dash' };
const check = '<svg class="shrink-0 mt-0.5" width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="11" fill="#E6F4EC"/><path d="M7 12.5l3.2 3.2L17 9" stroke="#009A49" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// Illustrations (inline SVG scenes, drawn in the page so no outside images are needed)
const art = [
  // Website + phone
  '<rect x="8" y="14" width="74" height="50" rx="8" fill="#fff" opacity=".95"/><rect x="8" y="14" width="74" height="12" rx="8" fill="#fff"/><circle cx="18" cy="20" r="2.5" fill="#009A49"/><circle cx="26" cy="20" r="2.5" fill="#001F5B"/><rect x="16" y="34" width="34" height="6" rx="3" fill="#001F5B"/><rect x="16" y="45" width="50" height="4" rx="2" fill="#009A49" opacity=".6"/><rect x="16" y="53" width="40" height="4" rx="2" fill="#009A49" opacity=".4"/><rect x="68" y="34" width="34" height="52" rx="8" fill="#001F5B" stroke="#fff" stroke-width="3"/><circle cx="85" cy="58" r="8" fill="#009A49"/><path d="M81 58l3 3 5-6" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  // Growth chart + people
  '<rect x="10" y="16" width="92" height="64" rx="10" fill="#fff" opacity=".95"/><rect x="22" y="52" width="12" height="20" rx="4" fill="#009A49" opacity=".5"/><rect x="42" y="42" width="12" height="30" rx="4" fill="#009A49" opacity=".75"/><rect x="62" y="32" width="12" height="40" rx="4" fill="#009A49"/><path d="M20 44l24-12 18 8 24-18" stroke="#001F5B" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 22h8v8" stroke="#001F5B" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  // Chat bubbles
  '<rect x="10" y="14" width="64" height="34" rx="14" fill="#fff" opacity=".95"/><path d="M24 48l-4 14 16-10z" fill="#fff" opacity=".95"/><circle cx="28" cy="31" r="4" fill="#009A49"/><circle cx="42" cy="31" r="4" fill="#001F5B"/><circle cx="56" cy="31" r="4" fill="#009A49"/><rect x="42" y="54" width="62" height="30" rx="14" fill="#009A49"/><path d="M90 84l4 12-14-8z" fill="#009A49"/><path d="M56 70l8 8 16-16" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  // Clock + calendar dashboard
  '<rect x="10" y="16" width="64" height="60" rx="10" fill="#fff" opacity=".95"/><rect x="10" y="16" width="64" height="16" rx="10" fill="#009A49"/><rect x="20" y="42" width="10" height="9" rx="3" fill="#001F5B" opacity=".7"/><rect x="37" y="42" width="10" height="9" rx="3" fill="#009A49"/><rect x="54" y="42" width="10" height="9" rx="3" fill="#001F5B" opacity=".7"/><rect x="20" y="58" width="10" height="9" rx="3" fill="#009A49" opacity=".6"/><rect x="37" y="58" width="10" height="9" rx="3" fill="#001F5B" opacity=".7"/><circle cx="84" cy="70" r="22" fill="#001F5B" stroke="#fff" stroke-width="4"/><path d="M84 56v14l9 6" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
];
const grads = ['linear-gradient(135deg,#001F5B,#009A49)', 'linear-gradient(135deg,#009A49,#001F5B)', 'linear-gradient(135deg,#001F5B,#0A3280 55%,#009A49)', 'linear-gradient(135deg,#0A3280,#001F5B 60%,#009A49)'];

const services = [
  ['Get Online', 'Build Trust', [
    ['Fast Business Websites', 'Custom websites for businesses and shops: fast, mobile-friendly and built to get inquiries.'],
    ['Mobile Apps for Android & iOS', 'Customer booking and order apps that are easy to use.'],
    ['Google Maps & Business Profile', 'Make your business easy to find and trusted on Google Maps.'],
    ['Easy-to-Use Design (UI/UX)', 'Clean website and app design that helps visitors understand you and take action.']]],
  ['Get Customers', 'Grow Sales', [
    ['Website SEO & Free Audit', 'A free website speed and SEO checkup, so people who search on Google can find you.'],
    ['Facebook & Instagram Ads', 'Ads built to bring real, interested customers to you.'],
    ['Social Media Management', 'Regular posts and updates managed completely for you.']]],
  ['Talk Automatically', 'Save Time', [
    ['AI Chatbots for Website & WhatsApp', 'Instant answers for visitors on your site and WhatsApp, day and night.'],
    ['WhatsApp Auto-Reply', 'Automated messages and replies sent to your customers on WhatsApp.'],
    ['Voice Calling Assistants', 'Friendly automated calls to follow up with your leads.']]],
  ['Save Time', 'Make Daily Work Easy', [
    ['Automatic Lead Follow-up', 'Every inquiry gets an instant reply without you chasing them.'],
    ['Easy Booking & Reminders', 'Customers can book appointments easily and never forget.'],
    ['Simple Sales Dashboards', 'See all your daily sales and leads on one single screen.']]]
];

const tabs = document.getElementById('tabs'), panel = document.getElementById('panel');
tabs.innerHTML = services.map((s, i) => `
  <button role="tab" data-i="${i}" class="tab w-full text-left rounded-2xl p-5 text-white relative overflow-hidden flex items-center justify-between gap-3" style="background:${grads[i]}">
    <span class="relative z-10">
      <span class="inline-block text-[10px] font-bold tracking-widest bg-em text-white rounded-full px-2.5 py-1">0${i + 1} · HOREX</span>
      <span class="block text-xl font-extrabold mt-1">${s[0]}</span>
      <span class="block text-sm font-semibold opacity-90">${s[1]}</span>
      <span class="mt-3 block w-9 h-6 rounded-md bg-white/30"></span>
    </span>
    <svg class="relative z-10 shrink-0" width="112" height="100" viewBox="0 0 112 100" aria-hidden="true">${art[i]}</svg>
    <span class="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/10"></span>
  </button>`).join('');

function show(i) {
  const s = services[i];
  tabs.querySelectorAll('.tab').forEach((t, k) => { t.classList.toggle('active', k === i); t.setAttribute('aria-selected', k === i); });
  panel.innerHTML = `<div class="panel-in">
    <p class="text-sm font-bold text-em2">${s[1]}</p>
    <h3 class="text-2xl sm:text-3xl font-extrabold mt-1">${s[0]}</h3>
    <ul class="mt-6 space-y-5">${s[2].map(d => `<li class="flex gap-3 bg-white rounded-2xl p-4 soft${SVC_GO[d[0]] ? ' cursor-pointer hover:-translate-y-1 hover:shadow-xl transition' : ''}"${SVC_GO[d[0]] ? ` data-go="${SVC_GO[d[0]]}" role="link" tabindex="0"` : ''}>${check}<div><p class="font-bold text-lg">${d[0]}</p><p class="text-slate2 mt-0.5">${d[1]}</p>${SVC_GO[d[0]] ? '<span class="inline-block mt-2 text-sm font-extrabold text-em2">Learn more →</span>' : ''}</div></li>`).join('')}</ul>
    <a href="/contact" data-go="contact" class="mt-6 inline-block bg-em hover:bg-em2 text-white font-bold px-6 py-3 rounded-full transition hover:-translate-y-0.5">Get a Free Quote</a>
  </div>`;
}
tabs.querySelectorAll('.tab').forEach(t => {
  const i = +t.dataset.i;
  t.addEventListener('click', () => show(i));
  t.addEventListener('mouseenter', () => { if (window.matchMedia('(hover: hover)').matches) show(i); });
  t.addEventListener('focus', () => show(i));
});
show(0);

// FAQ accordions written directly in the page (home, services, free tools). Service pages bind their own.
document.addEventListener('click', e => {
  const b = e.target.closest('[data-faq-static] .faq > button'); if (!b) return;
  b.setAttribute('aria-expanded', b.parentElement.classList.toggle('open'));
});

// Mobile menu
const mm = document.getElementById('mobileMenu');
document.getElementById('menuBtn').addEventListener('click', () => mm.classList.toggle('hidden'));
mm.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mm.classList.add('hidden')));

// Scroll fade-in
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); setTimeout(() => e.target.style.transitionDelay = '', 1000); } }), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Horex Assistant live preview: auto-plays a 4-state loop; Question/Reply/Lead/Saved buttons jump to a state; play/pause control
const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const m1 = document.getElementById('m1'), ty = document.getElementById('typing'), m2 = document.getElementById('m2'), m3 = document.getElementById('m3'), ld = document.getElementById('hmLead');
const stepBtns = [...document.querySelectorAll('#hmStp button')], pb = document.getElementById('hmPlay'), pic = document.getElementById('hmPlayIc');
let timers = [], playing = !RM, started = false;
const at = (ms, fn) => timers.push(setTimeout(fn, ms));
const stop = () => { timers.forEach(clearTimeout); timers = []; };
const appear = el => { el.classList.remove('hidden'); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show'))); };
const mark = n => stepBtns.forEach((b, i) => { b.classList.toggle('on', i === n); b.classList.toggle('done', i < n); b.setAttribute('aria-current', i === n ? 'step' : 'false'); });
function reset() { [m1, ty, m2, m3, ld].forEach(m => m.classList.remove('show')); [ty, m2, ld].forEach(m => m.classList.add('hidden')); mark(-1); }
function state(n) { // jump straight to a finished state (0 question, 1 reply, 2 lead row, 3 saved)
  stop(); reset(); m1.classList.add('show');
  if (n >= 1) { m2.classList.remove('hidden'); m2.classList.add('show'); }
  if (n >= 2) { ld.classList.remove('hidden'); ld.classList.add('show'); }
  if (n >= 3) m3.classList.add('show');
  mark(n);
}
function play() {
  stop(); reset();
  at(600, () => { m1.classList.add('show'); mark(0); });
  at(1700, () => appear(ty));
  at(3300, () => { ty.classList.remove('show'); ty.classList.add('hidden'); appear(m2); mark(1); });
  at(4800, () => { appear(ld); mark(2); });
  at(6100, () => { m3.classList.add('show'); mark(3); });
  at(12000, play);
}
function setPlaying(p) { playing = p; pb.setAttribute('aria-pressed', String(!p)); pb.setAttribute('aria-label', p ? 'Pause the Horex Assistant preview' : 'Play the Horex Assistant preview'); pic.textContent = p ? '❚❚' : '▶'; }
stepBtns.forEach(b => b.addEventListener('click', () => { setPlaying(false); state(+b.dataset.s); }));
if (pb) pb.addEventListener('click', () => { if (playing) { setPlaying(false); stop(); } else { setPlaying(true); play(); } });
const chatIo = new IntersectionObserver(es => { if (es[0].isIntersecting && !started) { started = true; RM ? state(3) : play(); chatIo.disconnect(); } }, { threshold: 0.3 });
const chatEl = document.getElementById('chat'); if (chatEl && m1 && pb) chatIo.observe(chatEl);
const prevHomeView = window.onView;
window.onView = v => { if (prevHomeView) prevHomeView(v); if (v === 'home' && started && playing && !RM) play(); };
window.__hmHome = { reducedMotion: RM, build: '20261208' };
document.addEventListener('visibilitychange', () => { if (playing && started && !RM) { document.hidden ? stop() : play(); } });

// Home entrance choreography: masked headings, staggered cards, counters, scene depth
const hv = document.getElementById('view-home') || document.body;
// Hidden "before" states in the home CSS apply only while this class is present, so if this script ever fails to run
// (stale cache, blocked file) the page shows its final static state instead of staying invisible.
document.documentElement.classList.add('hm-js');
const tween = el => { const to = parseFloat(el.dataset.count); if (RM) { el.textContent = to; return; } const t0 = performance.now(); (function f(t) { const p = Math.min(1, (t - t0) / 1500); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(f); })(t0); };
const hio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; const el = e.target; hio.unobserve(el);
  el.classList.add('in', 'm-in');
  el.querySelectorAll('[data-count]').forEach(tween);
  if (el.hasAttribute('data-count')) tween(el);
  if (el.classList.contains('hm-rv')) setTimeout(() => el.classList.remove('hm-rv'), (parseFloat(getComputedStyle(el).getPropertyValue('--rd')) || 0) * 1000 + 2400);
}), { threshold: 0.12 });
hv.querySelectorAll('.hm-rv,[data-hm-m],[data-hm-in]').forEach(el => hio.observe(el));
const h1 = document.getElementById('hm-h1'); if (h1) setTimeout(() => h1.classList.add('m-in'), RM ? 0 : 150);
// pointer depth on the hero scene (fine pointers only)
const sc = document.getElementById('hmScene');
if (sc && !RM && window.matchMedia('(hover: hover)').matches) {
  sc.addEventListener('pointermove', e => { const r = sc.getBoundingClientRect(); sc.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3)); sc.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3)); });
  sc.addEventListener('pointerleave', () => { sc.style.setProperty('--mx', 0); sc.style.setProperty('--my', 0); });
}

})();
