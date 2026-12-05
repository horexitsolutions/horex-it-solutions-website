(function () {
const $ = s => document.querySelector(s);
// Contact email: read from admin settings (hx_settings) if set, else use the default below.
const CONTACT_EMAIL_DEFAULT = 'hello@horexitsolutions.com';
function getContactEmail() {
  try { const s = JSON.parse(localStorage.getItem('hx_settings') || '{}'); return (s.email || '').trim() || CONTACT_EMAIL_DEFAULT; }
  catch { return CONTACT_EMAIL_DEFAULT; }
}
function renderCtEmail() {
  const email = getContactEmail();
  const isHi = window.LANG === 'hi';
  const subtext = isHi ? 'हमें लिखिए और हम 1 कार्य-दिवस में जवाब देंगे।' : 'Write to us and we will reply within 1 working day.';
  $('#ct-email').innerHTML = email
    ? `<p class="mt-3 text-slate2 flex-1">${subtext}</p><a href="mailto:${email}" class="mt-4 inline-block font-extrabold text-em2 hover:text-em transition break-all">${email}</a>`
    : '<p class="mt-3 text-slate2">Please use the form below, or call or WhatsApp us.</p>';
}
renderCtEmail();
window.renderCtEmail = renderCtEmail;  // expose for admin panel live-update
// Re-render on language switch so the subtext translates
const OPTS = [['website', 'Website'], ['app', 'App'], ['uiux', 'UI/UX Design'], ['gbp', 'Google Business Profile'], ['seo', 'SEO'], ['meta', 'Meta Ads'], ['social', 'Social Media'], ['chatbot', 'Chatbot'], ['whatsapp', 'WhatsApp Agent'], ['voice', 'Voice Agent'], ['followup', 'Lead Follow-up'], ['booking', 'Booking and reminders'], ['invoices', 'Invoices and payment reminders'], ['orders', 'Online orders'], ['dash', 'Dashboards']];
const MAX = 3, sel = []; let done = false;
$('#ct-pills').innerHTML = OPTS.map(o => `<button type="button" class="chip" data-id="${o[0]}" aria-pressed="false">${o[1]}</button>`).join('');
function render() {
  document.querySelectorAll('#ct-pills .chip').forEach(b => { const on = sel.includes(b.dataset.id); b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); b.style.opacity = !on && sel.length >= MAX ? '.5' : ''; });
  $('#ct-count').textContent = sel.length ? (window.LANG === 'hi' ? `${sel.length} / ${MAX} चुने गए` : `${sel.length} of ${MAX} picked`) : '';
}
$('#ct-pills').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return; const id = b.dataset.id, i = sel.indexOf(id); $('#ct-err').classList.add('hidden');
  if (i >= 0) { sel.splice(i, 1); $('#ct-limit').classList.add('hidden'); } else if (sel.length >= MAX) { $('#ct-limit').classList.remove('hidden'); return; } else sel.push(id);
  render();
});
$('#ct-noteBtn').addEventListener('click', () => {
  const open = $('#ct-note').classList.toggle('hidden') === false;
  $('#ct-noteBtn').textContent = open ? '− Hide note' : '+ Add a note'; $('#ct-noteBtn').setAttribute('aria-expanded', open);
  if (open) $('#ct-note').focus(); if (window.LANG === 'hi' && window.applyLang) window.applyLang();
});
const err = m => { const e = $('#ct-err'); e.textContent = m; e.classList.remove('hidden'); };
['#ct-name', '#ct-mobile', '#ct-city', '#ct-note'].forEach(s => $(s).addEventListener('input', () => $('#ct-err').classList.add('hidden')));
$('#ct-go').addEventListener('click', async () => {
  const btn = $('#ct-go'); if (HorexForm.isBusy(btn)) return;
  const v = id => $(id).value.trim();
  if (!v('#ct-name')) return err('Please type your name.');
  if (!/^[6-9]\d{9}$/.test(v('#ct-mobile').replace(/[\s-]/g, '').replace(/^(\+91|0)/, ''))) return err('Please type a valid 10-digit mobile number.');
  if (!v('#ct-city')) return err('Please tell us your city.');
  if (!sel.length && !v('#ct-note')) return err('Please tick a service or tell us about your project.');
  const names = Object.fromEntries(OPTS);
  const data = { name: v('#ct-name'), mobile: v('#ct-mobile'), business: v('#ct-biz'), city: v('#ct-city'), services: sel.map(id => names[id]), budget: $('#ct-budget').value, start: $('#ct-start').value, note: v('#ct-note') };
  $('#ct-err').classList.add('hidden'); HorexForm.busy(btn, true);
  const res = await HorexForm.send('Contact', {
    name: data.name, contact: data.mobile, businessName: data.business,
    message: HorexForm.lines([['Name', data.name], ['Mobile', data.mobile], ['Business Name', data.business], ['City', data.city], ['Services', data.services],
      ['Budget', data.budget], ['When To Start', data.start], ['Note', data.note]])
  });
  HorexForm.busy(btn, false);
  if (!res.ok) return err(HorexForm.ERROR_MSG);
  window.contactData = data;
  $('#ct-doneName').textContent = data.name.split(' ')[0]; $('#ct-body').classList.add('hidden'); $('#ct-done').classList.remove('hidden'); done = true;
  if (typeof gtag === 'function') gtag('event', 'generate_lead', { form_name: 'contact', page_location: window.location.href });
});
// Chain with the other pages' hooks instead of replacing them
const prevView = window.onView; window.onView = v => { if (prevView) prevView(v);
  if (v === 'contact' && done) { done = false; $('#ct-done').classList.add('hidden'); $('#ct-body').classList.remove('hidden'); ['#ct-name', '#ct-mobile', '#ct-biz', '#ct-city', '#ct-note'].forEach(s => $(s).value = ''); $('#ct-budget').value = ''; $('#ct-start').value = ''; sel.length = 0; render(); } };
const prevRender = window.quoteRender; window.quoteRender = () => { if (prevRender) prevRender(); render(); renderCtEmail(); };
render();
})();
