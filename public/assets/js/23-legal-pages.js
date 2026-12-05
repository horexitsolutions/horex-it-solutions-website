/* Legal and policy pages: Terms, Privacy, Refunds, Shipping, Disclaimer.
   Lightweight views rendered into the empty #view-terms / #view-privacy / ... containers in index.html.
   To change wording, edit the PAGES object below. Last-updated date is LAST_UPDATED.
   NOTE: these are plain-language drafts written from how the site and services work. Please have them reviewed
   (ideally by a lawyer or CA) and confirm the payment, refund and jurisdiction wording before relying on them. */
(function () {
  const LAST_UPDATED = '5 December 2026';
  const EMAIL = 'hello@horexitsolutions.com', PHONE = '+91 9414122762';
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  /* Each section: [heading, [paragraphs...], optional [bullets...]] */
  const PAGES = {
    terms: {
      title: 'Terms of Service',
      intro: 'These terms explain how you can use the Horex IT Solutions website and how we work with you when you ask for a website, app, SEO, chatbot or other service. Please read them before you send a request.',
      sections: [
        ['Who we are', ['Horex IT Solutions ("Horex", "we", "us") is a technology company based in Pali, Rajasthan, India. This website is horexitsolutions.com.']],
        ['Using this website', ['You may use this website and its free tools for your own business or personal use. Please do not misuse it: do not try to break it, copy it to pass it off as your own, or send false or harmful information through our forms.']],
        ['Quotes and starting work', ['Asking for a quote, a free audit or a free demo website is free. We send you a clear written price first. Work starts only after you say yes in writing (for example by email or WhatsApp) and, where the quote asks for one, pay the advance.', 'The written quote is the main record of what is included, the price, the payment schedule and the timeline. If something is not in the quote, it is not included until we both agree to add it.']],
        ['Your responsibilities', ['Give us correct details, photos, text, logos and approvals on time. Delays in your feedback or content can move the delivery date. You confirm that you have the right to use everything you give us.']],
        ['Ownership of your work', ['Your domain and hosting accounts stay registered under your name. After the agreed price is paid in full, you own the final website content, design and app source code we deliver for you. Third-party tools, fonts, libraries, templates and stock images stay under their own licences.', 'We may mention that we built your project (for example in our portfolio) unless you ask us not to.']],
        ['No guarantee of results', ['We work carefully, but we cannot promise a particular Google ranking, number of enquiries, sales, ad result or app-store approval. These depend on Google, Meta, Apple, other platforms, your market and your own actions.']],
        ['Third-party services and costs', ['Some services use other companies, such as domain and hosting providers, Google, Meta (Facebook, Instagram and WhatsApp), app stores and payment providers. Their charges and rules apply. Ad spend, domain fees, WhatsApp message charges and app-store fees are paid to those companies.']],
        ['Limit of liability', ['To the extent allowed by law, our responsibility for any claim linked to our services is limited to the amount you paid us for the specific service in question. We are not responsible for indirect losses such as lost profit, or for problems caused by third-party platforms or events outside our control.']],
        ['Changes to these terms', ['We may update these terms from time to time. The date at the top shows when they were last changed. Work already agreed in a written quote continues under the terms that applied when you accepted it.']],
        ['Law and disputes', ['These terms are governed by the laws of India. If a problem comes up, please write to us first at ' + EMAIL + ' so we can try to fix it together. If it cannot be solved by talking, the courts at Pali, Rajasthan, India will have jurisdiction.']],
        ['Contact', ['Questions about these terms? Email ' + EMAIL + ' or call or WhatsApp ' + PHONE + '.']]
      ]
    },
    privacy: {
      title: 'Privacy Policy',
      intro: 'This page explains what information Horex IT Solutions collects through horexitsolutions.com, why we collect it, and the choices you have. We keep it simple and we do not sell your information.',
      sections: [
        ['Information you give us', ['When you use a form on this site (free audit, quote, contact, build my website, free demo website, or the lead boxes in some free tools), we receive what you type, such as your name, mobile number, email, city, business name and message. We use it to reply to you, prepare your audit or quote, and provide the service you asked for.']],
        ['Free tools', ['The Startup Budget Planner, Price & Break-Even Calculator, WhatsApp Link & QR maker, Business Name Generator and QR poster maker work in your own browser. The numbers, names and WhatsApp number you type into these tools are not saved or sent to us. Only if you choose to fill a lead or quote box do we receive the details you submit there.']],
        ['Analytics and cookies', ['We use Google Analytics 4 to understand which pages are visited and which buttons are used, so we can improve the website. Google Analytics may set cookies and collect information such as pages viewed, device type and approximate location. We do not use it to identify you by name. You can block cookies in your browser settings or use Google\'s opt-out tools.']],
        ['Who can see your information', ['Form details are stored in our business records (a private spreadsheet) and are seen only by our team. We do not sell your information. We share it only with service providers who help us run the website and deliver your project (for example Google, our hosting provider and tools used to send messages), or when the law requires it.']],
        ['Calls and messages', ['If you share your mobile number or email, we may call, WhatsApp or email you about your request. Tell us at any time if you prefer that we stop.']],
        ['How long we keep it', ['We keep your details for as long as we need them to reply, provide the service, keep business records and meet legal needs. You can ask us to delete or correct your details by emailing ' + EMAIL + '.']],
        ['Security', ['We take reasonable steps to protect your information, such as using secure (HTTPS) connections. No website or online system can be 100% secure, so please do not send passwords, bank details or card numbers through our forms.']],
        ['Children', ['This website is meant for business owners and is not directed at children.']],
        ['Your choices', ['You can ask to see, correct or delete the information we hold about you, and you can withdraw permission to contact you. Write to ' + EMAIL + ' and we will respond within a reasonable time, in line with applicable Indian law.']],
        ['Changes and contact', ['We may update this policy and will change the date at the top when we do. Questions? Email ' + EMAIL + ' or call or WhatsApp ' + PHONE + '.']]
      ]
    },
    refunds: {
      title: 'Refund & Cancellation Policy',
      intro: 'We want you to feel safe asking us for work. This page explains how cancellations and refunds work for Horex IT Solutions services. Your written quote for the project is the final record of what you agreed.',
      sections: [
        ['Free things', ['The free audit, free demo website, free quote and free online tools cost nothing, so there is nothing to refund.']],
        ['Before work starts', ['You can cancel at any time before work starts. If you have already paid an advance and we have not started, we will refund it in full.']],
        ['After work has started', ['If you cancel after work has started, you pay for the work completed up to the date you tell us, based on the stages and prices in your written quote. Any advance you paid beyond that amount is refunded.']],
        ['If we cannot deliver', ['If we are unable to deliver what the quote promised, we will refund the amount paid for the part that was not delivered.']],
        ['Costs paid to other companies', ['Domain names, hosting, app-store fees, ad spend, WhatsApp message charges and similar costs are paid to those companies. We cannot refund money that went to them, but we will help you where we can, for example by transferring a domain to your name.']],
        ['Monthly services', ['For monthly services such as SEO, social media or ad management, you can stop the service by telling us before the next month starts. Fees for a month already started are not refunded unless we have failed to do the agreed work.']],
        ['How to ask for a refund', ['Email ' + EMAIL + ' or WhatsApp ' + PHONE + ' with your name, the project and the reason. We will reply within 1 working day, confirm the amount, and process approved refunds to the original payment method as quickly as we can.']]
      ]
    },
    shipping: {
      title: 'Shipping & Delivery Policy',
      intro: 'Horex IT Solutions provides digital services. We do not sell or ship physical products, so nothing is sent to your address by courier or post.',
      sections: [
        ['What we deliver', ['We deliver websites, mobile apps, designs, reports, chatbots, automations and other digital work. Delivery happens online.']],
        ['How we deliver', ['We use simple, secure online channels:'],
          ['A live website or demo link that you can open in your browser.', 'Mobile apps published on Google Play or the Apple App Store, with source code and files shared by a secure download link or repository.', 'Reports, designs and documents sent by email, WhatsApp or a download link.', 'Domain, hosting and other accounts set up under your name, with login details handed over to you safely.']],
        ['When you get it', ['Delivery time depends on the service and is stated in your written quote. The time starts once we have your approval, advance payment (if the quote asks for one) and the content or details we need from you.']],
        ['Free tools and demos', ['Free tools run instantly in your browser. The free audit report and the free demo website appear on your screen when you complete the form.']],
        ['Problems with delivery', ['If you cannot open or use something we delivered, write to ' + EMAIL + ' or WhatsApp ' + PHONE + ' and we will fix it or send it again.']]
      ]
    },
    disclaimer: {
      title: 'Disclaimer',
      intro: 'Please read this short note about the information and tools on horexitsolutions.com.',
      sections: [
        ['General information only', ['The content on this website is for general information about our services. It is not legal, tax, accounting, financial or investment advice. We do not do GST or Udyam registration, trademark work or company incorporation.']],
        ['Free tools give estimates', ['The Startup Budget Planner, Price & Break-Even Calculator, Business Name Generator and other tools work from the numbers and details you type. Results are estimates to help you plan. They are not a promise of profit, and name ideas are not a legal or trademark check. Please check important numbers and names yourself or with a professional.']],
        ['Audit scores and demo websites', ['The free audit score, competitor comparison and demo website are guidance based on the answers you give. They are meant to show you what to look at first, and they are not a guarantee of ranking, traffic or sales.']],
        ['Results are not guaranteed', ['Search rankings, ad results, enquiries and sales depend on Google, Meta, your market and many other things outside our control, so we cannot promise a specific outcome.']],
        ['Links and other companies', ['This website may link to other websites and platforms such as Google, WhatsApp, Instagram, Facebook, LinkedIn and YouTube. We do not control them and are not responsible for their content or policies. Names and logos of other companies belong to their owners.']],
        ['Contact', ['If you notice something wrong on this site, please tell us at ' + EMAIL + '.']]
      ]
    }
  };

  const OTHERS = [['terms', 'Terms'], ['privacy', 'Privacy'], ['refunds', 'Refunds'], ['shipping', 'Shipping'], ['disclaimer', 'Disclaimer']];

  function render(key, p) {
    const sec = p.sections.map(s => {
      const paras = (s[1] || []).filter(Boolean).map(t => `<p class="mt-3 text-slate2 leading-relaxed">${esc(t)}</p>`).join('');
      const list = s[2] ? `<ul class="mt-3 space-y-2 text-slate2 leading-relaxed list-disc pl-6">${s[2].map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : '';
      return `<section class="mt-9"><h2 class="text-2xl font-extrabold">${esc(s[0])}</h2>${paras}${list}</section>`;
    }).join('');
    const links = OTHERS.filter(o => o[0] !== key).map(o => `<a href="/${o[0]}" data-go="${o[0]}" class="chip">${o[1]}</a>`).join('');
    return `<main class="relative overflow-hidden">
 <div class="glow -top-24 -right-24 w-[28rem] h-[28rem]" style="background:radial-gradient(circle,rgba(0,168,107,.35),transparent 70%)"></div>
 <div class="relative max-w-3xl mx-auto px-5 pb-16">
  <nav class="pt-8 text-sm font-semibold text-slate2 flex flex-wrap items-center gap-2" aria-label="Breadcrumb"><a href="/" data-go="home" class="hover:text-em2 transition">Home</a><span>/</span><span class="text-navy">${esc(p.title)}</span></nav>
  <section class="pt-8 pb-2"><h1 class="text-4xl sm:text-5xl font-extrabold leading-tight">${esc(p.title)}</h1>
   <p class="mt-3 text-sm font-semibold text-em2">Last updated: ${LAST_UPDATED}</p>
   <p class="mt-5 text-lg text-slate2 leading-relaxed">${esc(p.intro)}</p></section>
  <div class="card deep p-6 sm:p-9 mt-6">${sec}</div>
  <section class="mt-10"><h2 class="text-lg font-extrabold">More policies</h2><div class="mt-3 flex flex-wrap gap-2.5">${links}<a href="/contact" data-go="contact" class="chip">Contact us</a></div></section>
 </div></main>`;
  }

  Object.keys(PAGES).forEach(k => {
    const el = document.getElementById('view-' + k);
    if (el) el.innerHTML = render(k, PAGES[k]);
  });
})();
