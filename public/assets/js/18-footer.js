/* Universal footer: one footer for every page of the site.
   Left zone: logo, short brand summary, social icons, phone and email. Right zone: four link columns.
   To change a link, edit FOOTER below. Use  go: 'viewName'  for a page inside the site (add  scroll: 'elementId'  to land on a section),
   or  url: 'https://…'  for an outside page. Every entry should have one of the two, so there are no dead links. */
(function () {
  const FOOTER = {
    social: [
      { name: 'YouTube', url: 'https://www.youtube.com/@HorexITSolutions', icon: '<rect x="2.5" y="6" width="19" height="12" rx="3.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 9.4v5.2l4.6-2.6z" fill="currentColor"/>' },
      { name: 'Instagram', url: 'https://www.instagram.com/horexitsolutions_/', icon: '<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/>' },
      { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61596749427169', icon: '<path d="M14 8h2.5V4.5H14C11.8 4.5 10.5 6 10.5 8.2V10H8v3.5h2.5V20H14v-6.5h2.6l.4-3.5H14V8.6c0-.4.2-.6.6-.6z" fill="currentColor"/>' },
      { name: 'LinkedIn', url: 'https://www.linkedin.com/company/horex-it-solutions/', icon: '<rect x="3.5" y="9" width="3.6" height="11.5" fill="currentColor"/><circle cx="5.3" cy="5.2" r="2" fill="currentColor"/><path d="M10 9h3.3v1.6c.5-1 1.8-1.9 3.6-1.9 3.2 0 3.9 2.1 3.9 4.9v6.9h-3.5v-6c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1v6.1H10z" fill="currentColor"/>' }
    ],
    columns: [
      { title: 'For your business', links: [
        { t: 'Free audit', go: 'audit' }, { t: 'Services', go: 'services' }, { t: 'Free demo website', go: 'demo' },
        { t: 'Free business tools', go: 'freetools' }, { t: 'Google review QR', go: 'qr' }, { t: 'Get a quote', go: 'quote' }] },
      { title: 'Free Tools', links: [
        { t: 'Startup Budget Planner', go: 'budgetPlanner' }, { t: 'Price & Break-Even Calculator', go: 'breakEven' }, { t: 'Business Name Generator', go: 'names' }, { t: 'One-Page Business Plan', go: 'businessPlan' },
        { t: 'UPI QR Standee', go: 'freetools', scroll: 'ft-print-and-pay' }, { t: 'WhatsApp Link & QR', go: 'walink' }] },
      { title: 'Services', links: [
        { t: 'Custom Web Development', go: 'website' }, { t: 'Mobile Apps', go: 'app' }, { t: 'AI Chatbots', go: 'chatbot' },
        { t: 'Technical SEO & Audits', go: 'seo' }, { t: 'UI/UX Design', go: 'uiux' }] },
      { title: 'Company', links: [
        { t: 'Contact', go: 'contact' }, { t: 'Terms', go: 'terms' }, { t: 'Privacy', go: 'privacy' }, { t: 'Refunds', go: 'refunds' }, { t: 'Shipping', go: 'shipping' }, { t: 'Disclaimer', go: 'disclaimer' }] }
    ]
  };
  window.HX_FOOTER = FOOTER;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const cls = 'text-cream/80 hover:text-emerald-300 transition';
  const link = l => l.go ? `<a href="/${l.go}" data-go="${l.go}"${l.scroll ? ` data-scroll="${esc(l.scroll)}"` : ''} class="${cls}">${esc(l.t)}</a>`
    : l.url ? `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer" class="${cls}">${esc(l.t)}</a>`
    : `<span class="text-cream/70">${esc(l.t)}</span>`;
  const root = document.getElementById('siteFooter'); if (!root) return;
  root.innerHTML = `<div class="max-w-6xl mx-auto px-5 pt-14 pb-8">
    <div class="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
      <div class="max-w-sm">
        <a href="/" data-go="home" class="inline-block rounded-2xl bg-cream px-4 py-2 shadow-[0_6px_24px_rgba(0,0,0,.25)]" aria-label="Horex IT Solutions home"><img src="assets/img/logo-footer.png" alt="Horex IT Solutions" loading="lazy" width="750" height="240" class="block h-20 sm:h-24 w-auto"></a>
        <p class="mt-5 text-cream/85 leading-relaxed">We build business websites, mobile apps and AI chatbots that help small businesses get more customers and inquiries. Based in Pali, Rajasthan, serving businesses across Rajasthan and India.</p>
        <ul class="mt-6 flex gap-3" aria-label="Social media">${FOOTER.social.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(s.name)}" class="w-11 h-11 rounded-full grid place-items-center text-cream bg-white/10 hover:bg-em hover:text-white hover:-translate-y-0.5 transition"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">${s.icon}</svg></a></li>`).join('')}</ul>
        <div class="mt-6 flex flex-col items-start gap-2 text-sm font-bold">
          <a href="tel:+919414122762" class="text-emerald-300 hover:text-white transition">+91 9414122762</a>
          <a id="ft-email-link" href="mailto:hello@horexitsolutions.com" class="text-cream/80 hover:text-emerald-300 transition break-all">hello@horexitsolutions.com</a>
          <a href="https://wa.me/919414122762" target="_blank" rel="noopener noreferrer" class="text-cream/80 hover:text-emerald-300 transition">WhatsApp us</a>
        </div>
      </div>
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 content-start">${FOOTER.columns.map(c => `<nav aria-label="${esc(c.title)}"><h2 class="font-extrabold text-white mb-4">${esc(c.title)}</h2><ul class="space-y-2.5 text-sm font-medium">${c.links.map(l => `<li>${link(l)}</li>`).join('')}</ul></nav>`).join('')}</div>
    </div>
    <div class="mt-12 pt-6 text-center text-xs text-cream/65" style="box-shadow:inset 0 1px 0 rgba(250,249,246,.12)"><span data-hx-footer-note>© 2026 Horex IT Solutions. All rights reserved.</span></div>
  </div>`;
  // Populate the email link from admin settings or the default
  function renderFooterEmail() {
    const el = document.getElementById('ft-email-link'); if (!el) return;
    const DEFAULT_EMAIL = 'hello@horexitsolutions.com';
    let email = DEFAULT_EMAIL;
    try { const s2 = JSON.parse(localStorage.getItem('hx_settings') || '{}'); email = (s2.email || '').trim() || DEFAULT_EMAIL; } catch {}
    if (email) { el.href = 'mailto:' + email; el.textContent = email; el.style.display = ''; }
    else { el.style.display = 'none'; }
  }
  renderFooterEmail();
  // Expose so applySettings in 20-admin-panel.js can call it after saving
  window.HX_RENDER_FOOTER_EMAIL = renderFooterEmail;
})();
