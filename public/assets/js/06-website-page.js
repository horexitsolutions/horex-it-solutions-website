(function () {
const $ = s => document.querySelector(s);
const tick = '<svg class="shrink-0 mt-0.5" width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="11" fill="#00A86B"/><path d="M7 12.5l3.2 3.2L17 9" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
$('#webFor').innerHTML = ['Shops, clinics, salons and service businesses that want to be found and trusted online.', 'Founders launching a new startup or D2C brand.', 'Growing companies whose current website is slow, old or hard to use on a phone.']
  .map(t => `<div class="card hov deep p-6 flex gap-3">${tick}<p class="font-semibold leading-relaxed">${t}</p></div>`).join('');
$('#webGet').innerHTML = ['Lightning-fast loading speed on every mobile device.', 'Pages for your services, your story and customer proof, plus landing pages built to get inquiries.', 'Clear buttons for every visitor: call, WhatsApp, enquire or book.', 'Your own domain, set up by our team and registered under your name.']
  .map(t => `<div class="card hov deep p-6 flex gap-3">${tick}<p class="font-semibold leading-relaxed">${t}</p></div>`).join('');
$('#webSteps').innerHTML = ['Share your business details and core growth goal.', 'Choose from a curated free design layout or request a custom build.', 'We build the site, you review it, and we launch it live.']
  .map((t, i) => `<div class="card hov deep p-6"><span class="w-11 h-11 rounded-full bg-em text-white font-extrabold grid place-items-center mb-4 shadow-[0_0_0_6px_rgba(0,168,107,.18)]">${i + 1}</span><p class="font-semibold leading-relaxed" data-step>${t}</p></div>`).join('');
$('#webFaq').innerHTML = [
  ['Can I try before I decide?', 'Yes! You can request a free demo website preview before making any commitment.'],
  ['Will I be able to change things later?', 'Absolutely. We build systems that are easy to update, and we show you how to manage them.'],
  ['Is the domain mine?', '100% yours. Your domain and hosting accounts stay registered entirely under your name.'],
  ['Will my website show up on Google?', 'We build every website with Google in mind: fast loading, mobile-friendly pages and proper page titles. For more visibility we also offer a free SEO checkup and Google Maps setup.'],
  ['Shop website banwana hai: what do I need to start?', 'Your shop name, address, phone number, a few photos and a list of what you sell with prices. Share them on WhatsApp +91 9414122762 or the quote form, and we send a written scope and price within 1 working day. A free demo website can show how your shop will look first.'],
  ['Can you build a clinic appointment website in Rajasthan?', 'Yes. We build clinic websites with doctor profiles, timings, a map and an online appointment form, with WhatsApp or SMS reminders if you want them. We serve clinics in Pali, Jaipur, Jodhpur, Bikaner and other Rajasthan cities online.'],
  ['Do you build websites for schools and coaching institutes in Pali?', 'Yes. We build websites for schools and coaching institutes with courses, fees, batch timings, results, an admission enquiry form and WhatsApp contact. We also work with institutes in Kota, Sikar and across Rajasthan.'],
  ['Can a website developer in Pali work with businesses in Jaipur, Jodhpur or Kota?', 'Yes. We work online by video call, WhatsApp and email, so we build websites for businesses in Jaipur, Jodhpur, Udaipur, Kota, Ajmer, Bikaner, Alwar and Sikar the same way as in Pali.'],
  ['Can you make just a landing page?', 'Yes. A single landing page for one offer or campaign is a simple way to start, and you can add more pages later.']
].map((f, i) => `<div class="faq ${i === 0 ? 'open' : ''} card soft"><button type="button" class="w-full flex items-center justify-between gap-4 text-left p-5 font-bold" aria-expanded="${i === 0}"><span>${f[0]}</span><svg class="shrink-0" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00A86B" stroke-width="2.6" stroke-linecap="round"><path d="M5 12h14"/><path class="vbar" d="M12 5v14"/></svg></button><div class="faq-body"><div class="overflow-hidden"><p class="px-5 pb-5 text-slate2">${f[1]}</p></div></div></div>`).join('');
document.querySelectorAll('#webFaq button').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-expanded', b.parentElement.classList.toggle('open'))));

// FAQPage / Service / HowTo JSON-LD for this page is built from the visible content by 21-schema.js (HXSchema.sync).

// Buttons that pick a service in the quote form, then go there
document.addEventListener('click', e => {
  const b = e.target.closest('[data-pick]'); if (!b) return;
  e.preventDefault();
  if (b.dataset.pick === 'demo') return window.route('demo');
  if (window.quotePick) window.quotePick(b.dataset.pick);
  window.route('quote');
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches && e.target.matches('[data-go][role="link"]')) e.target.click(); });
})();
