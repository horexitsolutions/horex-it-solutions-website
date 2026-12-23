/* Free one-page business plan template (route /businessPlan, view #view-businessPlan).
   - The page is drawn here in English or Hindi (window.LANG, switched by the header button or the in-page buttons).
   - Answers are kept only in this browser (localStorage key hx_business_plan). Nothing is sent anywhere,
     except contact details typed into the "Want more customers?" audit box.
   - Print: the one-page sheet (#pl-sheet, a direct child of <body>) is built from the answers and the
     print stylesheet in assets/css/views.css hides everything else. To change wording, edit TXT / QS below. */
(function () {
  const root = document.getElementById('view-businessPlan');
  if (!root) return;
  const KEY = 'hx_business_plan';
  const hi = () => window.LANG === 'hi';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const L = a => hi() ? a[1] : a[0];

  /* ---------- wording: [English, Hindi] ---------- */
  const TXT = {
    home: ['Home', 'होम'], tools: ['Free tools', 'फ्री टूल'], crumb: ['One-page business plan', 'वन-पेज बिज़नेस प्लान'],
    h1: ['Free one-page business plan template', 'फ्री वन-पेज बिज़नेस प्लान टेम्पलेट'],
    intro: ['Answer eight short questions in plain words and get one clear page you can print or save as a PDF. Your answers stay on your own phone or computer. No login is needed, and you can leave any box empty and fill it by hand after printing.',
      'सीधे-सादे शब्दों में आठ छोटे सवालों के जवाब लिखिए और एक साफ़ पन्ना पाइए, जिसे आप प्रिंट कर सकते हैं या PDF के रूप में सेव कर सकते हैं। आपके जवाब आपके अपने फ़ोन या कंप्यूटर पर ही रहते हैं। किसी लॉगिन की ज़रूरत नहीं है, और आप कोई भी खाना खाली छोड़कर प्रिंट के बाद हाथ से भर सकते हैं।'],
    local: ['A shop in Pali, a clinic in Jodhpur, a coaching centre in Kota or any small business across Rajasthan can use it to think before spending money.',
      'पाली की दुकान, जोधपुर का क्लिनिक, कोटा का कोचिंग सेंटर या राजस्थान का कोई भी छोटा बिज़नेस पैसा खर्च करने से पहले सोचने के लिए इसे इस्तेमाल कर सकता है।'],
    lang: ['Language', 'भाषा'],
    bizName: ['Business name (or the name you are thinking of)', 'बिज़नेस का नाम (या वह नाम जो आप सोच रहे हैं)'],
    yourName: ['Your name (optional)', 'आपका नाम (वैकल्पिक)'],
    tip: ['Write in your own words. Leave any box empty if you want to fill it by hand after printing. Your answers stay on this device.',
      'अपने शब्दों में लिखिए। जिस खाने को प्रिंट के बाद हाथ से भरना हो, उसे खाली छोड़ दीजिए। आपके जवाब इसी डिवाइस पर रहते हैं।'],
    start: ['One-time start cost (₹)', 'एक बार का शुरुआती खर्च (₹)'], month: ['Monthly cost (₹)', 'महीने का खर्च (₹)'], ready: ['Money I have ready (₹)', 'मेरे पास तैयार पैसा (₹)'],
    budgetLink: ['Need help with the numbers? Try the startup budget planner →', 'आँकड़ों में मदद चाहिए? स्टार्टअप बजट प्लानर आज़माइए →'],
    step: ['Step', 'काम'],
    actions: ['Your one-page plan', 'आपका वन-पेज प्लान'],
    print: ['Print or save as PDF (one page)', 'प्रिंट करें या PDF सेव करें (एक पन्ना)'], clear: ['Clear all', 'सब साफ़ करें'],
    printHelp: ['If the print window does not open, save this page as PDF from your browser menu.', 'अगर प्रिंट विंडो न खुले, तो अपने ब्राउज़र के मेन्यू से इस पेज को PDF के रूप में सेव कीजिए।'],
    cleared: ['All answers cleared.', 'सभी जवाब साफ़ कर दिए गए।'],
    note: ['This is a planning sheet only. It gives no forecasts and makes no promise about income or profit. Everything you type stays on your device. The page is information only and is not legal, tax or financial advice.',
      'यह सिर्फ़ एक प्लानिंग शीट है। इसमें कोई अनुमान नहीं हैं और कमाई या मुनाफ़े का कोई वादा नहीं है। आप जो भी लिखते हैं वह आपके अपने डिवाइस पर ही रहता है। यह पेज सिर्फ़ जानकारी के लिए है और कानूनी, टैक्स या वित्तीय सलाह नहीं है।'],
    leadH: ['Want more customers?', 'ज़्यादा ग्राहक चाहिए?'],
    leadP: ['Your plan is made on your own phone and is not saved by us. If you also want a free audit of your business website and Google listing, leave your details here.',
      'आपका प्लान आपके अपने फ़ोन पर बनता है और हम उसे सेव नहीं करते। अगर आप अपने बिज़नेस की वेबसाइट और Google लिस्टिंग का फ्री ऑडिट भी चाहते हैं, तो अपनी जानकारी यहाँ छोड़िए।'],
    contact: ['Email or mobile number', 'ईमेल या मोबाइल नंबर'], leadBtn: ['Save & get a free website audit', 'सेव करें और फ्री वेबसाइट ऑडिट पाएं'],
    leadErr: ['Please type a valid email address or 10-digit mobile number.', 'कृपया सही ईमेल पता या 10 अंकों का मोबाइल नंबर लिखिए।'],
    leadOk: ['Thank you! We will contact you about your free audit.', 'धन्यवाद! हम आपके फ्री ऑडिट के बारे में आपसे संपर्क करेंगे।'],
    howH: ['How it works', 'यह कैसे काम करता है'],
    how: [['Type your business name, then answer the eight questions in simple words. Skip any box you want to fill by hand.', 'अपने बिज़नेस का नाम लिखिए, फिर आठ सवालों के जवाब सरल शब्दों में दीजिए। जो खाना हाथ से भरना चाहें, उसे छोड़ दीजिए।'],
      ['Press the print button. Empty boxes print as blank lines, so you can write in them by hand.', 'प्रिंट बटन दबाइए। खाली खाने खाली लाइनों के रूप में छपते हैं, ताकि आप उनमें हाथ से लिख सकें।'],
      ['Choose a printer or Save as PDF, keep the page where you can see it, and update it as your business changes.', 'प्रिंटर या PDF के रूप में सेव करना चुनिए, पन्ना ऐसी जगह रखिए जहाँ आप उसे देख सकें, और बिज़नेस बदलने पर उसे अपडेट कीजिए।']],
    qaH: ['Quick answers', 'त्वरित जवाब'],
    moreH: ['More free tools', 'और फ्री टूल'], all: ['All tools', 'सभी टूल'],
    _cta: ['Want a website or Google listing built for you?', 'क्या आप चाहते हैं कि आपके लिए वेबसाइट या Google लिस्टिंग बनाई जाए?'], ctaLink: ['See our services', 'हमारी सर्विसेज़ देखें'],
    trust: ['Free • No login • Runs on your phone, nothing saved', 'फ्री • बिना लॉगिन • आपके फ़ोन पर चलता है, कुछ सेव नहीं होता'],
    useH: ['How to use', 'कैसे इस्तेमाल करें'], rajH: ['For businesses in Rajasthan', 'राजस्थान के बिज़नेस के लिए'], faqH: ['Common questions', 'आम सवाल'],
    relH: ['Related tools', 'संबंधित टूल्स'], allTools: ['See all free tools →', 'सभी फ्री टूल देखें →'],
    ctaH: ['Want this set up for your business?', 'क्या आप चाहते हैं कि यह आपके बिज़नेस के लिए सेट अप हो?'],
    ctaP: ['Websites, Google Business Profile, WhatsApp automation and more — built across Rajasthan, online.', 'वेबसाइट, Google Business Profile, WhatsApp ऑटोमेशन और बहुत कुछ — पूरे राजस्थान में, ऑनलाइन।'],
    ctaBtn: ['See our services →', 'हमारी सर्विसेज़ देखें →'], ctaQuote: ['Get a free quote', 'फ्री कोट पाएँ'],
    sheetTitle: ['One-page business plan', 'वन-पेज बिज़नेस प्लान'], sheetBiz: ['Business', 'बिज़नेस'], sheetBy: ['Prepared by', 'तैयार करने वाले'],
    sheetFoot: ['A planning sheet only: no forecasts and no promise of income. Made on the owner’s own device with the free tool by Horex IT Solutions (horexitsolutions.com). Information only, not legal, tax or financial advice.',
      'सिर्फ़ एक प्लानिंग शीट: कोई अनुमान नहीं और कमाई का कोई वादा नहीं। Horex IT Solutions (horexitsolutions.com) के फ्री टूल से मालिक के अपने डिवाइस पर बनी। सिर्फ़ जानकारी, कानूनी, टैक्स या वित्तीय सलाह नहीं।']
  };

  /* the eight questions: id, title, hint, example (placeholder) */
  const QS = [
    ['q1', ['My business in one line', 'एक लाइन में मेरा बिज़नेस'], ['What do you sell or do, and for whom?', 'आप क्या बेचते या करते हैं, और किसके लिए?'],
      ['Example: I run a small tiffin service for office workers in Pali.', 'उदाहरण: मैं पाली में ऑफ़िस में काम करने वालों के लिए छोटी टिफ़िन सर्विस चलाता/चलाती हूँ।']],
    ['q2', ['My customers', 'मेरे ग्राहक'], ['Who will buy? Where do they live or work? What problem do you solve for them?', 'कौन खरीदेगा? वे कहाँ रहते या काम करते हैं? आप उनकी कौन-सी समस्या हल करते हैं?'],
      ['Example: Office staff near the main market who have no time to cook.', 'उदाहरण: मुख्य बाज़ार के पास के ऑफ़िस कर्मचारी, जिनके पास खाना बनाने का समय नहीं है।']],
    ['q3', ['What I sell and at what price', 'मैं क्या बेचता/बेचती हूँ और किस दाम पर'], ['List your main products or services with your own prices.', 'अपने मुख्य प्रोडक्ट या सेवाएं अपने दामों के साथ लिखिए।'],
      ['Example: Veg thali ₹80, monthly plan ₹2,000', 'उदाहरण: वेज थाली ₹80, मासिक प्लान ₹2,000']],
    ['q4', ['How customers will find me', 'ग्राहक मुझे कैसे ढूँढेंगे'], ['Where will you tell people: Google profile, Instagram, WhatsApp, word of mouth, posters?', 'आप लोगों को कहाँ बताएंगे: Google प्रोफ़ाइल, Instagram, WhatsApp, मुँह से मुँह की बात, पोस्टर?'],
      ['Example: Google Maps listing, WhatsApp Status, posters at nearby offices', 'उदाहरण: Google Maps लिस्टिंग, WhatsApp स्टेटस, पास के ऑफ़िसों में पोस्टर']],
    ['q5', ['Who does what', 'कौन क्या करेगा'], ['You, family, staff, suppliers: who is responsible for what?', 'आप, परिवार, स्टाफ़, सप्लायर: किसकी क्या ज़िम्मेदारी है?'],
      ['Example: Me: cooking and orders. Brother: delivery. Local shop: vegetables.', 'उदाहरण: मैं: खाना और ऑर्डर। भाई: डिलीवरी। लोकल दुकान: सब्ज़ियाँ।']],
    ['q6', ['Money I need (my own numbers)', 'मुझे कितना पैसा चाहिए (मेरे अपने आँकड़े)'], ['One-time start cost, monthly cost, and how much you have ready.', 'एक बार का शुरुआती खर्च, महीने का खर्च, और आपके पास कितना तैयार है।'], null],
    ['q7', ['How I will know it is working', 'मुझे कैसे पता चलेगा कि यह काम कर रहा है'], ['Pick two or three things you can count each week: enquiries, orders, repeat customers.', 'हर हफ़्ते गिनी जा सकने वाली दो-तीन चीज़ें चुनिए: पूछताछ, ऑर्डर, दोबारा आने वाले ग्राहक।'],
      ['Example: Enquiries on WhatsApp, orders, customers who come back', 'उदाहरण: WhatsApp पर पूछताछ, ऑर्डर, दोबारा आने वाले ग्राहक']],
    ['q8', ['My next 30 days', 'मेरे अगले 30 दिन'], ['The first five things you will do, in order.', 'वे पहली पाँच चीज़ें जो आप क्रम से करेंगे।'], null]
  ];

  const QA = [
    [['What is a one-page business plan?', 'वन-पेज बिज़नेस प्लान क्या है?'],
      ['A one-page business plan is a short planning sheet that answers a few basic questions: what you sell, who buys, how they find you, who does what, what money you need and what you will do first. It helps small business owners think clearly before spending money.',
        'वन-पेज बिज़नेस प्लान एक छोटी प्लानिंग शीट है, जो कुछ बुनियादी सवालों के जवाब देती है: आप क्या बेचते हैं, कौन खरीदता है, ग्राहक आपको कैसे ढूँढते हैं, कौन क्या करेगा, कितना पैसा चाहिए और पहले क्या करना है। यह छोटे बिज़नेस मालिकों को पैसा खर्च करने से पहले साफ़ सोचने में मदद करती है।']],
    [['Is this template free, and is my information saved?', 'क्या यह टेम्पलेट फ्री है, और क्या मेरी जानकारी सेव होती है?'],
      ['Yes, it is free and needs no login. What you type stays on your own phone or computer and is not sent to us. You can leave any box empty and fill it by hand after printing. Only if you fill the audit box do we receive your contact details.',
        'हाँ, यह फ्री है और इसके लिए लॉगिन नहीं चाहिए। आप जो लिखते हैं वह आपके अपने फ़ोन या कंप्यूटर पर ही रहता है और हमें नहीं भेजा जाता। आप कोई भी खाना खाली छोड़कर प्रिंट के बाद हाथ से भर सकते हैं। सिर्फ़ ऑडिट वाला खाना भरने पर ही हमें आपकी संपर्क जानकारी मिलती है।']],
    [['Can I print it or save it as a PDF?', 'क्या मैं इसे प्रिंट कर सकता/सकती हूँ या PDF सेव कर सकता/सकती हूँ?'],
      ['Yes. Press the print button, then choose a printer or Save as PDF in your browser’s print window. The sheet is laid out to fit on one A4 page. If the print window does not open, use your browser menu to print or save the page as PDF.',
        'हाँ। प्रिंट बटन दबाइए, फिर अपने ब्राउज़र की प्रिंट विंडो में प्रिंटर या PDF के रूप में सेव करना चुनिए। शीट एक A4 पन्ने पर आने के हिसाब से बनी है। अगर प्रिंट विंडो न खुले, तो ब्राउज़र के मेन्यू से पेज को प्रिंट या PDF के रूप में सेव कीजिए।']],
    [['Do I have to answer all eight questions?', 'क्या आठों सवालों के जवाब देना ज़रूरी है?'],
      ['No. Leave any box empty and fill it by hand after printing. Empty boxes print as blank lines.', 'नहीं। जिस खाने को चाहें खाली छोड़ दें और प्रिंट के बाद हाथ से भरें। खाली खाने खाली लाइनों के रूप में छपते हैं।']],
    [['Is there a Hindi version?', 'क्या हिंदी में भी है?'],
      ['Yes. Use the English and हिंदी buttons at the top of the tool to switch the page and the printed sheet.', 'हाँ। टूल के ऊपर दिए English और हिंदी बटन से पेज और प्रिंट होने वाली शीट की भाषा बदल सकते हैं।']]
  ];

  /* related tools: [go, name pair, one-line pair] */
  const REL = [
    ['budgetPlanner', ['Startup budget planner', 'स्टार्टअप बजट प्लानर'], ['List one-time and monthly costs in one place.', 'एक बार के और मासिक खर्च एक जगह लिखें।']],
    ['breakEven', ['Price and break-even calculator', 'कीमत और ब्रेक-ईवन कैलकुलेटर'], ['See what you keep on each sale.', 'देखें कि हर बिक्री पर आपके पास क्या बचता है।']],
    ['names', ['Business Name Ideas', 'बिज़नेस नाम के आइडिया'], ['Get simple name ideas in English or Hindi.', 'अंग्रेज़ी या हिंदी में आसान नाम के आइडिया पाएँ।']]
  ];

  /* ---------- state ---------- */
  const blank = () => ({ name: '', owner: '', a: { q1: '', q2: '', q3: '', q4: '', q5: '', q7: '' }, m: { start: '', month: '', ready: '' }, s: ['', '', '', '', ''] });
  let S = blank();
  try {
    const sv = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (sv && typeof sv === 'object') {
      S.name = String(sv.name || '').slice(0, 80); S.owner = String(sv.owner || '').slice(0, 60);
      Object.keys(S.a).forEach(k => { S.a[k] = String((sv.a || {})[k] || '').slice(0, 600); });
      Object.keys(S.m).forEach(k => { S.m[k] = String((sv.m || {})[k] || '').slice(0, 20); });
      S.s = S.s.map((_, i) => String((sv.s || [])[i] || '').slice(0, 120));
    }
  } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const get = f => f === 'name' || f === 'owner' ? S[f] : f.startsWith('a.') ? S.a[f.slice(2)] : f.startsWith('m.') ? S.m[f.slice(2)] : S.s[+f.slice(2)];
  const set = (f, v) => { if (f === 'name' || f === 'owner') S[f] = v; else if (f.startsWith('a.')) S.a[f.slice(2)] = v; else if (f.startsWith('m.')) S.m[f.slice(2)] = v; else S.s[+f.slice(2)] = v; };

  /* ---------- screen ---------- */
  const arrow = '<span class="text-em2" aria-hidden="true">→</span>';
  const area = (f, ph, max, label) => `<textarea class="inp" rows="3" maxlength="${max}" data-f="${f}" placeholder="${esc(ph)}" aria-label="${esc(label)}">${esc(get(f))}</textarea>`;
  function block(q, i) {
    const id = q[0], head = `<h2 class="text-xl sm:text-2xl font-extrabold"><span class="text-em2">${i + 1}.</span> ${esc(L(q[1]))}</h2><p class="mt-1 text-slate2 leading-relaxed">${esc(L(q[2]))}</p>`;
    let body;
    if (id === 'q6') {
      const fld = (k, lab) => `<div><label class="lbl" style="margin-top:.75rem" for="pl-m-${k}">${esc(L(lab))}</label><input id="pl-m-${k}" class="inp" type="text" inputmode="numeric" maxlength="20" data-f="m.${k}" value="${esc(S.m[k])}" placeholder="0"></div>`;
      body = `<div class="grid sm:grid-cols-3 gap-3">${fld('start', TXT.start)}${fld('month', TXT.month)}${fld('ready', TXT.ready)}</div><a href="/budgetPlanner" data-go="budgetPlanner" class="mt-3 inline-block font-extrabold text-em2 hover:text-em transition">${esc(L(TXT.budgetLink))}</a>`;
    } else if (id === 'q8') {
      body = `<ol class="mt-3 space-y-2.5">${S.s.map((v, k) => `<li class="flex items-center gap-3"><span class="w-8 h-8 shrink-0 rounded-full bg-em text-white text-sm font-extrabold grid place-items-center" aria-hidden="true">${k + 1}</span><input class="inp" type="text" maxlength="120" data-f="s.${k}" value="${esc(v)}" placeholder="${esc(L(TXT.step) + ' ' + (k + 1))}" aria-label="${esc(L(TXT.step) + ' ' + (k + 1))}"></li>`).join('')}</ol>`;
    } else body = `<div class="mt-3">${area('a.' + id, L(q[3]), 600, L(q[1]))}</div>`;
    return `<section class="${i ? 'mt-8' : 'mt-7'}">${head}${body}</section>`;
  }
  /* standard tail shared with the other free tools: how to use, what it is, common questions, related tools, final CTA */
  function tail() {
    const CH = '<svg class="shrink-0" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00A86B" stroke-width="2.6" stroke-linecap="round"><path d="M5 12h14"/><path class="vbar" d="M12 5v14"/></svg>';
    const steps = TXT.how.map((x, i) => `<li class="card soft p-6 flex items-start gap-4"><span class="w-9 h-9 shrink-0 rounded-full bg-em text-white font-extrabold grid place-items-center" aria-hidden="true">${i + 1}</span><p class="text-slate2 leading-relaxed" data-step>${esc(L(x))}</p></li>`).join('');
    const faq = QA.slice(1).map(x => `<div class="faq card soft"><button type="button" class="w-full flex items-center justify-between gap-4 text-left p-5 font-bold" aria-expanded="false"><span>${esc(L(x[0]))}</span>${CH}</button><div class="faq-body"><div class="overflow-hidden"><p class="px-5 pb-5 text-slate2">${esc(L(x[1]))}</p></div></div></div>`).join('');
    const rel = REL.map(r => `<a href="/${r[0]}" data-go="${r[0]}" class="card hov deep p-6 block"><b class="font-extrabold text-lg block">${esc(L(r[1]))}</b><span class="mt-2 block text-slate2 leading-relaxed">${esc(L(r[2]))}</span></a>`).join('');
    return `<section class="mt-14" data-reveal data-tool-how><h2 class="text-2xl sm:text-3xl font-extrabold">${esc(L(TXT.useH))}</h2><ol data-hx-steps class="mt-6 grid md:grid-cols-3 gap-5 list-none p-0 m-0">${steps}</ol></section>
  <section class="mt-14 card deep p-6 sm:p-8" data-reveal data-tool-what><h2 class="text-2xl sm:text-3xl font-extrabold">${esc(L(QA[0][0]))}</h2><p class="mt-4 text-slate2 leading-relaxed" data-def>${esc(L(QA[0][1]))}</p><h3 class="mt-6 font-extrabold text-lg">${esc(L(TXT.rajH))}</h3><p class="mt-2 text-slate2 leading-relaxed" data-hx-local>${esc(L(TXT.local))}</p></section>
  <section class="mt-14 max-w-3xl mx-auto" data-reveal data-tool-faq><h2 class="text-2xl sm:text-3xl font-extrabold text-center">${esc(L(TXT.faqH))}</h2><div data-faq-static class="mt-8 space-y-4">${faq}</div></section>
  <section class="mt-14" data-reveal data-tool-related><h2 class="text-2xl sm:text-3xl font-extrabold">${esc(L(TXT.relH))}</h2><div class="mt-6 grid md:grid-cols-3 gap-5">${rel}</div><a href="/freetools" data-go="freetools" class="mt-6 inline-block font-extrabold text-em2 hover:text-em transition">${esc(L(TXT.allTools))}</a></section>
  <section class="mt-10 card deep p-8 sm:p-10 text-center" style="background:#E4F6EE" data-reveal data-tool-cta><h2 class="text-2xl sm:text-3xl font-extrabold">${esc(L(TXT.ctaH))}</h2><p class="mt-3 text-slate2 text-lg max-w-2xl mx-auto leading-relaxed">${esc(L(TXT.ctaP))}</p><div class="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3"><a href="/services" data-go="services" class="btn bg-em hover:bg-em2 text-white font-extrabold px-7 py-3.5 rounded-full">${esc(L(TXT.ctaBtn))}</a><button type="button" data-pick="website" class="font-extrabold text-em2 hover:text-em transition underline underline-offset-4">${esc(L(TXT.ctaQuote))}</button></div></section>`;
  }
  function screen() {
    const lead = `<section class="card deep p-6 sm:p-9" style="background:#E4F6EE"><h2 class="text-xl sm:text-2xl font-extrabold">${esc(L(TXT.leadH))}</h2>
     <p class="mt-3 text-slate2 leading-relaxed">${esc(L(TXT.leadP))}</p>
     <label class="lbl" for="pl-contact">${esc(L(TXT.contact))}</label><input id="pl-contact" class="inp bg-white" type="text" autocomplete="email" inputmode="email">
     <p id="pl-leadErr" role="alert" class="hidden mt-4 rounded-2xl bg-amber-100 text-navy text-sm font-semibold px-4 py-3"></p><p id="pl-leadOk" role="status" class="hidden mt-4 rounded-2xl bg-white text-em2 text-sm font-bold px-4 py-3"></p>
     <button id="pl-lead" type="button" class="btn mt-5 bg-em hover:bg-em2 text-white font-extrabold px-7 py-3.5 rounded-full">${esc(L(TXT.leadBtn))}</button></section>`;
    root.innerHTML = `<main class="relative overflow-hidden">
 <div class="glow -top-24 -right-24 w-[28rem] h-[28rem]" style="background:radial-gradient(circle,rgba(0,168,107,.35),transparent 70%)"></div>
 <div class="relative max-w-6xl mx-auto px-5 pb-16">
  <nav class="pt-8 text-sm font-semibold text-slate2 flex flex-wrap items-center gap-2" aria-label="Breadcrumb"><a href="/" data-go="home" class="hover:text-em2 transition">${esc(L(TXT.home))}</a><span>/</span><a href="/freetools" data-go="freetools" class="hover:text-em2 transition">${esc(L(TXT.tools))}</a><span>/</span><span class="text-navy">${esc(L(TXT.crumb))}</span></nav>
  <section class="pt-8 pb-8 max-w-3xl"><h1 class="text-4xl sm:text-5xl font-extrabold leading-tight">${esc(L(TXT.h1))}</h1>
   <p class="mt-5 text-lg text-slate2 leading-relaxed">${esc(L(TXT.intro))}</p>
   <p data-trust class="mt-4 font-bold text-em2 text-sm">${esc(L(TXT.trust))}</p>
   <div class="mt-5 flex flex-wrap items-center gap-2.5" role="group" aria-label="${esc(L(TXT.lang))}"><span class="font-bold text-slate2 text-sm">${esc(L(TXT.lang))}:</span>
    <button type="button" class="chip${hi() ? '' : ' sel'}" data-lang="en" aria-pressed="${!hi()}">English</button><button type="button" class="chip${hi() ? ' sel' : ''}" data-lang="hi" aria-pressed="${hi()}">हिंदी</button></div></section>
  <div class="grid lg:grid-cols-3 gap-8 items-start">
   <div class="lg:col-span-2 space-y-8" data-reveal>
    <section class="card deep p-6 sm:p-9">
     <label class="lbl" style="margin-top:0" for="pl-name">${esc(L(TXT.bizName))}</label><input id="pl-name" class="inp" type="text" maxlength="80" autocomplete="organization" data-f="name" value="${esc(S.name)}">
     <label class="lbl" for="pl-owner">${esc(L(TXT.yourName))}</label><input id="pl-owner" class="inp" type="text" maxlength="60" autocomplete="name" data-f="owner" value="${esc(S.owner)}">
     <p class="mt-5 rounded-2xl bg-mint text-slate2 text-sm font-semibold px-4 py-3">${esc(L(TXT.tip))}</p>
     ${QS.map(block).join('')}
    </section>
    ${lead}
   </div>
   <aside class="lg:sticky lg:top-24 space-y-5" data-reveal>
    <section class="card deep p-6"><h2 class="text-xl font-extrabold">${esc(L(TXT.actions))}</h2>
     <div class="mt-4 flex flex-wrap gap-3"><button id="pl-print" type="button" class="btn bg-em hover:bg-em2 text-white font-extrabold px-6 py-3 rounded-full shadow-[0_0_0_5px_rgba(0,168,107,.2)]">${esc(L(TXT.print))}</button><button id="pl-clear" type="button" class="btn bg-white text-navy border-2 border-navy hover:bg-navy hover:text-white font-extrabold px-6 py-3 rounded-full">${esc(L(TXT.clear))}</button></div>
     <p id="pl-status" role="status" class="mt-3 text-sm font-bold text-em2"></p>
     <p class="mt-2 text-xs text-slate2 font-semibold">${esc(L(TXT.printHelp))}</p>
     <p data-hx-note class="mt-4 rounded-2xl bg-cream px-4 py-3 text-sm font-semibold text-slate2 leading-relaxed">${esc(L(TXT.note))}</p></section>
   </aside>
  </div>
  ${tail()}
 </div></main>`;
    shown = window.LANG || 'en';
  }

  /* ---------- the printed page ---------- */
  function sheet() {
    const box = (n, title, inner, empty) => `<section class="pl-b"><h3><span>${n}.</span> ${esc(title)}</h3>${inner || empty}</section>`;
    const lines = n => '<div class="pl-ln"></div>'.repeat(n);
    const txt = v => v.trim() ? `<p class="pl-t">${esc(v.trim())}</p>` : '';
    const q = id => QS.find(x => x[0] === id);
    const m = S.m, money = (lab, v) => `<div class="pl-m"><span>${esc(L(lab))}</span><b>${v.trim() ? '₹ ' + esc(v.trim().replace(/^₹\s*/, '')) : ''}</b></div>`;
    const steps = `<ol class="pl-s">${S.s.map(v => `<li>${v.trim() ? esc(v.trim()) : ''}</li>`).join('')}</ol>`;
    const total = Object.values(S.a).join('').length + S.s.join('').length;
    const by = S.owner.trim() ? ` &nbsp;·&nbsp; ${esc(L(TXT.sheetBy))}: <b>${esc(S.owner.trim())}</b>` : '';
    const el = document.getElementById('pl-sheet'); if (!el) return;
    el.className = 'pl-sheet' + (total > 2600 ? ' pl-sm' : '');
    el.innerHTML = `<div class="pl-head"><h1>${esc(L(TXT.sheetTitle))}</h1><p>${esc(L(TXT.sheetBiz))}: <b>${S.name.trim() ? esc(S.name.trim()) : '________________________'}</b>${by} &nbsp;·&nbsp; ${new Date().toLocaleDateString(hi() ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p></div>
     <div class="pl-grid">
      ${box(1, L(q('q1')[1]), txt(S.a.q1), lines(3))}${box(2, L(q('q2')[1]), txt(S.a.q2), lines(3))}
      ${box(3, L(q('q3')[1]), txt(S.a.q3), lines(4))}${box(4, L(q('q4')[1]), txt(S.a.q4), lines(4))}
      ${box(5, L(q('q5')[1]), txt(S.a.q5), lines(3))}
      ${box(6, L(q('q6')[1]), money(TXT.start, m.start) + money(TXT.month, m.month) + money(TXT.ready, m.ready))}
      ${box(7, L(q('q7')[1]), txt(S.a.q7), lines(3))}${box(8, L(q('q8')[1]), steps)}
     </div><p class="pl-foot">${esc(L(TXT.sheetFoot))}</p>`;
  }

  /* ---------- printing ---------- */
  let printing = false;
  const on = () => { if (printing) return; printing = true; sheet(); document.body.classList.add('pl-printing'); };
  /* The printout is built only while printing and emptied afterwards, so no print text can ever sit in the page on screen. */
  const off = () => { printing = false; document.body.classList.remove('pl-printing'); const el = document.getElementById('pl-sheet'); if (el) el.innerHTML = ''; };
  window.addEventListener('beforeprint', () => { if (!root.classList.contains('hidden')) on(); });
  window.addEventListener('afterprint', off);
  function doPrint() { on(); setTimeout(off, 60000); try { window.print(); } catch (e) { off(); } }

  /* ---------- events (delegated, set up once) ---------- */
  root.addEventListener('input', e => {
    const f = e.target.dataset && e.target.dataset.f; if (!f) return;
    set(f, e.target.value); save();
  });
  root.addEventListener('click', async e => {
    const lb = e.target.closest('[data-lang]');
    if (lb) { if (window.setLang) window.setLang(lb.dataset.lang); return; }
    if (e.target.closest('#pl-print')) { doPrint(); return; }
    if (e.target.closest('#pl-clear')) {
      S = blank(); try { localStorage.removeItem(KEY); } catch (er) {}
      screen(); const st = root.querySelector('#pl-status'); if (st) st.textContent = L(TXT.cleared); return;
    }
    const btn = e.target.closest('#pl-lead'); if (!btn) return;
    if (window.HorexForm && HorexForm.isBusy(btn)) return;
    const v = root.querySelector('#pl-contact').value.trim(), err = root.querySelector('#pl-leadErr'), done = root.querySelector('#pl-leadOk');
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || /^[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '').replace(/^(\+91|0)/, ''));
    done.classList.add('hidden');
    if (!ok) { err.textContent = L(TXT.leadErr); err.classList.remove('hidden'); return; }
    err.classList.add('hidden'); HorexForm.busy(btn, true);
    /* The plan itself is NOT sent on purpose (the page promises it stays on the device). */
    const res = await HorexForm.send('Business Plan Lead', { name: '', contact: v, businessName: '', message: HorexForm.lines([['Contact', v], ['Contact Type', v.includes('@') ? 'Email' : 'Mobile'], ['Tool', 'One-page Business Plan']]) });
    HorexForm.busy(btn, false);
    if (!res.ok) { err.textContent = HorexForm.ERROR_MSG; err.classList.remove('hidden'); return; }
    done.textContent = L(TXT.leadOk); done.classList.remove('hidden');
    if (typeof gtag === 'function') gtag('event', 'generate_lead', { form_name: 'business_plan_lead', page_location: window.location.href });
  });

  /* ---------- language: redraw when the site language changes ---------- */
  let shown = null;
  const prev = window.quoteRender;
  window.quoteRender = () => { if (prev) prev(); if ((window.LANG || 'en') !== shown) screen(); };
  screen();
})();
