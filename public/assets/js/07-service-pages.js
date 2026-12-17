(function () {
const tick = '<svg class="shrink-0 mt-0.5" width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="11" fill="#00A86B"/><path d="M7 12.5l3.2 3.2L17 9" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const TRUST = 'Free to ask. We reply within 1 working day.';
const SP = {
 seo: { crumb: 'Technical SEO & Audits', pick: 'seo', cta2: ['Get my free audit', 'audit'],
  h: 'Free website SEO audit for Rajasthan businesses: get found on Google.', sub: 'We check your website speed, mobile view and Google settings, fix the problems, and help more local customers find you on Google Search and Google Maps.',
  local: "Competition on Google differs from place to place. Shops in Jaipur or Jodhpur compete with many similar businesses, while in smaller towns like Pali or Sikar the field is less crowded and careful basics matter. The audit shows where you stand for your own city and nearby searches.", what: 'Technical SEO means fixing the behind-the-scenes problems that stop a website from showing up well on Google, such as slow loading, broken pages, missing titles and poor mobile view. Horex IT Solutions runs a free audit, explains the issues in simple words, and fixes them.',
  aeo: [
   ['What is a website SEO and speed checkup?', 'It is a check of how your website looks to Google and to visitors: loading speed on phones, broken links, page titles, descriptions, mobile view, tracking and Google listing. You get a simple report that says what is wrong, what to fix first and how it affects your enquiries.'],
   ['How long does SEO take to work?', 'The free audit report is ready in about two minutes online. Fixing the issues usually takes one to three weeks, depending on your website. SEO results build slowly: most businesses see steady improvement over three to six months, and we share a progress report every month.'],
   ['What affects the cost of SEO?', 'The audit is free. Paid work depends on the size of your website, how many problems the audit finds, how competitive your business type and city are, and whether you want one-time fixes or monthly SEO. We explain the price in writing before any paid work starts.'],
   ['How do I get my free audit?', 'Open the free audit, answer a few questions about your business and website, and read your report. If you want help fixing things, send a quote request or WhatsApp +91 9414122762. We reply within 1 working day with a clear plan and price before any work begins.']],
  who: ['Businesses relying on Google searches for high-value client enquiries.', 'Companies wanting long-term, free organic traffic without depending purely on paid ads.', 'Local service providers, consultants, and e-commerce brands.'],
  get: ['Free audit report in simple words, with what to fix first.', 'Fixes for speed, mobile view, page titles, descriptions and Google settings, plus Google Maps and Google Business Profile checks.', 'Monthly performance tracking and ranking growth reports.'],
  steps: ['We audit your current website and find missed opportunities.', 'We fix technical errors and optimize your site pages for Google.', 'We build authority so your rankings climb steadily over time.'],
  faq: [['Is the free website SEO audit available for Rajasthan businesses?', 'Yes. The free audit is made for businesses in Rajasthan and works for any city, including Pali, Jaipur, Jodhpur, Udaipur and Kota. It takes about two minutes online, needs no login, and shows what to fix first.'], ['How long does SEO take to show results?', 'Typically 3 to 6 months for stable, long-term organic growth.'], ['Do you promise the first position on Google?', 'No honest SEO company can promise that, because Google decides the ranking. We fix everything in your control and track real results such as visits, calls and enquiries.'], ['Will SEO help me on Google Maps too?', 'Yes. We also check your Google Business Profile, because it decides how you show up on Google Maps and in "near me" searches.'], ['Is the audit really free?', 'Yes. The free audit costs nothing and needs no payment. You decide afterwards whether you want our help to fix the issues.']],
  more: [['Google Business Profile', 'gbp'], ['Custom Business Websites', 'website'], ['All Services', 'all']] },
 meta: { crumb: 'Meta Ads', pick: 'meta',
  h: 'Facebook & Instagram ads that bring real enquiries and phone calls.', sub: 'Ads for your city and your kind of customer, built to bring leads and sales from people who are ready to buy.',
  local: "You can show ads only to people in the cities you serve, such as Jaipur, Jodhpur or Udaipur, and time them for wedding season, festivals like Diwali and Teej, or the tourist season, when local customers are most likely to buy.", what: 'Meta ads are paid ads shown to local people on Facebook and Instagram. Horex IT Solutions plans the audience, designs the ad, sets up tracking and runs the campaign, so interested customers contact you by call, WhatsApp or enquiry form.',
  aeo: [
   ['What do Facebook and Instagram ads do for a small business?', 'They show your offer to people near you who are likely to need it, and send them straight to a call, WhatsApp chat or enquiry form. You choose the city, age group and interests, set a daily budget, and can stop or change the ads at any time.'],
   ['How long does it take and what affects the cost?', 'Ads are usually ready to run within about a week. Your ad spend is paid directly to Meta, and you decide the amount. Our fee depends on how many ads and designs you need, your city and customer type, and whether you want monthly management and reports.'],
   ['How do I start running ads?', 'Tell us your business, your city and what you want to sell on the quote form or WhatsApp +91 9414122762. We reply within 1 working day, suggest a simple plan and a starting budget, and share our price in writing. Ads go live only after you approve them.']],
  who: ['Brands launching new products needing immediate customer attention.', 'Service businesses wanting a steady stream of phone calls or WhatsApp enquiries.', 'Companies looking for high return on ad spend (ROAS).'],
  get: ['Custom audience research and competitor ad analysis.', 'Professional ad creatives (banners, carousels, and video scripts).', 'Continuous campaign monitoring, budget management, and lead optimization.'],
  steps: ['Define your ideal customer profile, target city, and monthly budget.', 'We craft compelling ad visuals and set up tracking pixels.', 'Launch campaigns, test variations, and deliver qualified leads straight to you.'],
  faq: [['What is the minimum ad budget required?', 'You decide the budget. Many local businesses start small, see what works, and then increase. We suggest a budget that fits your goal, and you stay in control of it.']],
  more: [['Website SEO & Free Audit', 'seo'], ['Social Media Management', 'social'], ['All Services', 'all']] },
 social: { crumb: 'Social Media', pick: 'social',
  h: 'Regular Instagram, Facebook & LinkedIn posts, made and posted for you.', sub: 'A steady, professional social media presence managed by our team so you can focus on running your business.',
  local: "Rajasthan businesses have strong seasons: weddings, festivals and tourism. We plan posts around them, such as festive offers for a jewellery shop in Jaipur or travel content for a stay in Udaipur or Ajmer, in Hindi, English or both.", what: 'Social media management means planning, designing and posting content on your business pages every month. Horex IT Solutions makes the posts, captions and a monthly calendar for Instagram, Facebook and LinkedIn, and publishes them only after you approve.',
  aeo: [
   ['What does social media management include?', 'We plan a monthly calendar, design the posts, write captions and hashtags in your brand colours, and publish on your Instagram, Facebook and LinkedIn pages. We also reply to basic comments and messages. You see and approve everything before it goes live.'],
   ['How long does it take and what affects the cost?', 'We usually share the first month\'s content calendar within about a week of starting. Cost depends on how many platforms you want, how many posts and videos you need each month, and how much custom design and reply management is included. We quote it in writing first.'],
   ['How do I start?', 'Share your business details, your Instagram, Facebook or LinkedIn page links, and the kind of customers you want, using the quote form or WhatsApp +91 9414122762. We reply within 1 working day and send a plan and price. Nothing is posted without your approval.']],
  who: ['Founders and business owners who don’t have time to create daily posts.', 'Brands wanting an active, professional look on Instagram, Facebook, and LinkedIn.', 'Companies looking to build strong community trust through regular content.'],
  get: ['A complete monthly content calendar planned out in advance.', 'Engaging graphic designs, captions, and hashtag strategies matching your brand palette.', 'Consistent publishing and basic community engagement management.'],
  steps: ['We learn your brand voice, goals, and core services.', 'We design and share a monthly content calendar for your approval.', 'We publish everything on schedule across your social channels.'],
  faq: [['Do I need to approve posts before they go live?', 'Yes, nothing is published without your final green light.']],
  more: [['Facebook & Instagram Ads', 'meta'], ['Custom Business Websites', 'website'], ['All Services', 'all']] },
 chatbot: { crumb: 'AI Chatbots', pick: 'chatbot',
  h: 'WhatsApp AI chatbot for business in India that replies to customers automatically.', sub: 'Answer customer questions day and night, collect enquiries, and save hours every week with simple automation.',
  local: "Customers in Rajasthan write in Hindi, English and Hinglish, often late in the evening after the shop closes. A chatbot can answer in the language they use, so a clinic in Bikaner or a store in Ajmer does not lose enquiries overnight.", what: 'An AI chatbot is a smart assistant on your website or WhatsApp that answers common customer questions instantly, collects names and phone numbers, and passes serious enquiries to you. Horex IT Solutions builds it from your own prices, timings and FAQs, and adds simple workflow automation.',
  aeo: [
   ['What does an AI chatbot do for my business?', 'It answers customer questions instantly, even at night or on holidays, using your own prices, timings and details. It collects the visitor\'s name and phone number and sends you the enquiry. You miss fewer customers and spend less time answering the same questions again and again.'],
   ['How long does it take to set up a chatbot?', 'A basic chatbot trained on your common questions is usually ready in about one to two weeks after you share your business details. Chatbots connected to WhatsApp, booking or customer lists take longer. We test it with you and show how it replies before it goes live.'],
   ['What affects the cost of an AI chatbot?', 'Cost depends on where the chatbot runs (website, WhatsApp or both), how much business information it must know, languages such as Hindi and English, and whether it connects to your booking or customer sheet. WhatsApp message charges may apply. We quote everything in writing first.'],
   ['How do I start?', 'Send your common customer questions, price list and business details through the quote form or WhatsApp +91 9414122762. We reply within 1 working day, suggest what to automate first, and share a simple plan and price before any work begins.']],
  who: ['Businesses receiving enquiries outside working hours or on weekends.', 'Shops and service websites wanting customers to get answers without waiting.', 'Founders who want to answer, qualify and follow up leads without hiring extra support staff.'],
  get: ['A chatbot trained on your own products, prices and services.', 'Automatic lead capture: names, phone numbers and questions come to you.', 'Setup on your website or WhatsApp, plus simple automation that saves daily work.'],
  steps: ['Share your common questions, pricing details and website info.', 'We build and test your chatbot with your approval.', 'We put it live on your website or WhatsApp so every visitor gets an instant reply.'],
  faq: [['Can you build a WhatsApp AI chatbot for my business in India?', 'Yes. We build WhatsApp and website chatbots for businesses anywhere in India, with replies in Hindi, English or Hinglish. We start from your own prices, timings and FAQs, and your team can take over any chat.'], ['Can the bot speak in Hindi or regional languages?', 'Yes, multilingual capabilities are fully supported.'], ['Will the chatbot give wrong answers?', 'We set it up to answer only from the details you give us, and to pass the chat to you when it is not sure.'], ['Can the chatbot work on WhatsApp?', 'Yes. We can set it up on your website, on WhatsApp, or both.'], ['What is simple workflow automation?', 'It means small tasks run by themselves, for example sending every new enquiry to your phone and a sheet, and replying to the customer automatically.']],
  more: [['WhatsApp Auto-Reply', 'whatsapp'], ['Automatic Lead Follow-up', 'followup'], ['All Services', 'all']] },
 whatsapp: { crumb: 'WhatsApp Automation', pick: 'whatsapp',
  h: 'WhatsApp auto-reply that answers customers and books them for you.', sub: 'Never miss a customer message. Instant replies, simple menus and booking options on WhatsApp.',
  local: "For many shops, clinics and institutes in Rajasthan, WhatsApp is the first place a customer messages. Auto-reply helps a sweet shop in Bikaner or a coaching centre in Kota answer prices, timings and admission questions at once, even in the rush hour.", what: 'WhatsApp automation sends instant replies to customers who message your business number, shows menus for prices and bookings, and hands serious chats to you. Horex IT Solutions sets it up on the official WhatsApp Business platform so customers get answers in seconds.',
  aeo: [
   ['What does WhatsApp auto-reply do?', 'It answers customer messages instantly on WhatsApp, even when you are busy or asleep. Customers can tap a menu to see prices, products, timings or booking options. When someone is ready to buy, the chat is passed to you, so you spend time only on real customers.'],
   ['How long does WhatsApp automation take to set up?', 'Setup usually takes one to two weeks. Part of this time is for getting your WhatsApp Business account approved, which depends on Meta. We prepare your reply flows while approval is in progress and test everything with you before customers see it.'],
   ['What affects the cost of WhatsApp automation?', 'Cost depends on how many reply flows you need, whether it should also book appointments or save leads to a sheet, and message charges set by Meta. A simple auto-reply costs less than a full booking and follow-up flow. We give you the full price in writing first.'],
   ['How do I start?', 'Share the questions customers ask you most and the WhatsApp number you use for business, through the quote form or WhatsApp +91 9414122762. We reply within 1 working day, explain what is possible on your number, and send a simple plan and price.']],
  who: ['Businesses whose customers prefer chatting over WhatsApp rather than filling forms.', 'Local service providers, institutes, and agencies handling high message volumes.', 'Brands wanting instant response rates to boost customer trust.'],
  get: ['Automated instant replies to incoming WhatsApp customer queries.', 'Interactive menu flows (catalogs, pricing, booking options).', 'Direct lead handoff to your team when human intervention is needed.'],
  steps: ['Share your common customer questions and desired reply flows.', 'We set up your WhatsApp Business automation rules.', 'Test and launch smooth, instant messaging for your audience.'],
  faq: [['Do you set up WhatsApp auto-reply for shops and clinics in Pali and Rajasthan?', 'Yes. We set up WhatsApp Business auto-reply for shops, clinics and coaching institutes in Pali, Jaipur, Jodhpur, Kota and across Rajasthan, all online. You test the replies before they go live.'], ['Will it work on my regular WhatsApp number?', 'It works with the WhatsApp Business platform. We check your number first and tell you exactly what is possible.'], ['Can customers still talk to a real person?', 'Yes. When a customer needs a person, the chat is handed over to you or your team.']],
  more: [['AI Chatbots', 'chatbot'], ['Booking & Reminders', 'booking'], ['All Services', 'all']] },
 voice: { crumb: 'AI Voice Agent', pick: 'voice',
  h: 'AI voice calling agent that follows up with your new leads in Hindi or English.', sub: 'Natural-sounding automated calls that reach new enquiries within minutes, so no lead goes cold.',
  local: "A Hindi-speaking voice agent suits Rajasthan businesses that get many enquiries from forms and ads, such as admissions for institutes in Kota and Sikar or service requests in Jodhpur. It calls quickly, asks your questions, and passes interested people to your team.", what: 'An AI voice agent is an automated caller that phones your new enquiries, asks a few simple questions in Hindi or English, and tells you who is interested. Horex IT Solutions sets it up with your script and sends you call notes.',
  aeo: [
   ['What does an AI voice agent do?', 'It calls people who fill your enquiry form, asks the questions you choose, such as what they need and when, and records their answers. You get a list of interested customers with call notes, so your team calls only the people who are ready to talk.'],
   ['How long does it take and what affects the cost?', 'Setup usually takes one to two weeks, including writing your call script and testing calls with you. Cost depends on the languages, the number of calls each month, how many questions it asks, and whether it connects to your lead sheet. We quote in writing first.'],
   ['How do I start?', 'Tell us what your leads usually ask and what you want to know from them, using the quote form or WhatsApp +91 9414122762. We reply within 1 working day, suggest a simple call script, and share a plan and price before any work begins.']],
  who: ['Companies with high lead volume where manual calling takes too much time.', 'Businesses wanting lightning-fast lead response within minutes of enquiry.', 'Sales teams needing automated reminder and follow-up calling support.'],
  get: ['Natural-sounding AI voice agents trained for professional outreach.', 'Automated lead qualification calls right after form submission.', 'Detailed call logs, notes and interest ratings sent to you.'],
  steps: ['Define your calling script and lead qualification questions.', 'We connect the voice agent with your enquiry form or lead sheet.', 'The agent calls new leads quickly and sends you their answers.'],
  faq: [['Does the voice sound robotic?', 'We choose natural-sounding voices and test them with you before going live, so you can hear exactly how calls will sound.']],
  more: [['AI Chatbots', 'chatbot'], ['WhatsApp Auto-Reply', 'whatsapp'], ['All Services', 'all']] },
 followup: { crumb: "Lead Follow-up",
  pick: "followup",
  btn: "Get a Free Quote",
  h: "Automatic lead follow-up: reply to every enquiry in seconds, without chasing.",
  sub: "The moment someone leaves their details, they get a reply, then polite reminders on WhatsApp or email, until they book, buy or say no.",
  local: "Admission season at institutes in Kota and Sikar, wedding season for shops in Jaipur, or tourist season for hotels in Udaipur all bring a rush of enquiries. Automatic follow-up makes sure each one gets a reply while you are busy serving customers.", what: "Lead follow-up automation sends an instant reply to every new enquiry and then follow-up messages at the right times, on WhatsApp or email. Horex IT Solutions sets it up so no potential customer is forgotten, and you can see each lead's status.",
  aeo: [["What does automatic lead follow-up do?", "When someone enquires, they get an instant reply thanking them and asking for details. If they do not respond, polite reminders are sent on the days you choose. You can see each enquiry marked as new, interested or closed, so no customer is forgotten."], ["What is the difference between follow-up and a chatbot?", "A chatbot answers questions while a visitor is chatting. Lead follow-up starts after someone leaves their details: it sends the first reply, then reminders over the next days, and marks each enquiry as new, interested or closed. Many businesses use both together, and we can set up each one."], ["How many follow-up messages are sent?", "You decide. A common plan is an instant thank-you, a reminder after one day, another after three days, and a final check-in after a week. Each message is written with you in your own words, and the messages stop as soon as the customer replies."], ["How long does it take and what affects the cost?", "A basic follow-up flow is usually ready in about one to two weeks. Cost depends on how many messages and steps you want, whether it uses WhatsApp, email or both, and if it connects to your website form or sheet. We quote everything in writing first."], ["How do I start?", "Tell us where your enquiries come from and how you reply today, through the quote form or WhatsApp +91 9414122762. We reply within 1 working day, suggest a simple follow-up plan, and send a price. Messages are written with you and approved by you."]],
  who: ["Businesses losing potential clients because replies take too long.", "Founders tired of manually chasing leads every single day.", "Teams wanting a reliable system that keeps prospects engaged automatically."],
  get: ["Instant automated email or WhatsApp acknowledgment for every new enquiry.", "Multi-step follow-up sequences triggered based on customer actions.", "Centralized lead status tracking from interested to closed."],
  extra: ["A simple follow-up plan", [["Minute 1: instant reply", "The customer gets a thank-you on WhatsApp or email, with your phone number and the next step."], ["Day 1: friendly reminder", "If there is no reply, a short polite message asks whether they still need help."], ["Day 3: useful nudge", "A message with a price list, offer or photo that helps them decide."], ["Day 7: last check-in", "A final message, then the enquiry is marked closed so your list stays clean."]]],
  steps: ["Map out your ideal customer follow-up timeline.", "We set up automated triggers and message templates.", "Every enquiry receives timely, professional replies on autopilot."],
  faq: [["Can I customize the follow-up messages?", "Yes, every word is tailored to your brand voice."], ["Will customers feel they are talking to a machine?", "Messages are written in your own words and sound like you. They stop as soon as the customer replies, and you take over the chat."], ["Which tools does it work with?", "It works with WhatsApp and email, and can read enquiries from your website form or a Google Sheet. We confirm what is possible for your setup before you pay."], ["What happens to enquiries that never reply?", "After the last reminder, they are marked closed. You can still see them in your list and contact them later."]],
  more: [["Booking & Reminders", "booking"], ["Sales Dashboards", "dash"], ["All Services", "all"]] },
 booking: { crumb: 'Booking Reminders', pick: 'booking', btn: 'Get a Free Quote',
  h: 'Clinic appointment website and online booking with reminders, so customers show up.', sub: 'A simple booking page plus automatic SMS and WhatsApp reminders that cut missed appointments.',
  local: "Clinics, salons and service providers in Jaipur, Jodhpur, Bikaner and Pali lose time to missed appointments. Online booking with reminders lets customers book at any hour and helps them remember, so your day runs smoother.", what: 'Online booking lets customers pick a day and time on your website, and automatic reminders go out before the appointment. Horex IT Solutions sets up the booking page and the SMS, WhatsApp or email reminders so you have fewer no-shows.',
  aeo: [
   ['What does online booking with reminders do?', 'Customers choose a free time slot on a simple page, on their phone, without calling you. You get the booking instantly, and a reminder is sent to them before the visit. This means fewer phone calls, fewer double bookings and fewer customers forgetting their appointment.'],
   ['How long does it take and what affects the cost?', 'A basic booking page with reminders is usually ready in about one to two weeks. Cost depends on how many services and staff you have, whether you want WhatsApp, SMS or email reminders, payment on booking, and calendar sync. We quote everything in writing first.'],
   ['How do I start?', 'Share your services, working hours and how long each appointment takes, using the quote form or WhatsApp +91 9414122762. We reply within 1 working day, suggest a simple setup, and send a written price. Work begins only after you say yes.']],
  who: ['Clinics, consultants, salons, and service providers relying on client appointments.', 'Businesses suffering from revenue loss due to missed meetings or forgotten bookings.', 'Teams wanting a self-service calendar for clients.'],
  get: ['Clean, mobile-friendly booking page integrated directly into your site.', 'Automated email, SMS, and WhatsApp reminders sent before appointments.', 'Calendar sync to prevent double-booking.'],
  steps: ['Share your working hours, service types, and appointment duration.', 'We add the booking page to your website.', 'Clients book slots easily while reminders run in the background.'],
  faq: [['Can you build a clinic appointment website in Rajasthan?', 'Yes. We build clinic websites with doctor details, timings, a map and an online appointment form, plus WhatsApp or SMS reminders. We work with clinics in Pali, Jaipur, Jodhpur, Bikaner and across Rajasthan, all online.'], ['Does it sync with Google Calendar?', 'Yes, full calendar synchronization is supported.']],
  more: [['Automatic Lead Follow-up', 'followup'], ['Sales Dashboards', 'dash'], ['All Services', 'all']] },
 dash: { crumb: "Sales Dashboards",
  pick: "dash",
  btn: "Get a Free Quote",
  h: "Sales and lead dashboard for small businesses: see today's numbers on one screen.",
  sub: "Enquiries, sales and pending follow-ups in one clean view, on your phone or laptop, so you know how your business is doing without opening five sheets.",
  local: "If you run more than one shop, branch or team, for example in Pali and Jaipur or across Alwar and Sikar, a dashboard puts all your enquiries and sales in one view, so you do not have to call each place to find out how the day went.", what: "A sales and lead dashboard is one simple screen that shows today's enquiries, sales and pending follow-ups, taken from your forms, sheets and messages. Horex IT Solutions builds it around the numbers you already track, and you can open it on your phone or laptop.",
  aeo: [["What can I see on a sales dashboard?", "It shows the numbers you care about on one screen: new enquiries today, sales this week, follow-ups pending, and which source brings the most customers. It updates automatically from your forms and sheets, so you do not need to add up numbers by hand."], ["Do I have to move my data to use it?", "No. We connect the dashboard to where your numbers already live, such as your enquiry form, Google Sheet or booking list. You keep working the way you do now, and the dashboard reads the data and keeps itself updated, so nothing has to be typed twice."], ["Who can see my business numbers?", "Only the people you choose. The dashboard opens with a private login, and you decide who gets access, such as yourself, a partner or a manager. Some people can be given a smaller view with only the numbers they need, such as daily enquiries."], ["How long does it take and what affects the cost?", "A simple dashboard is usually ready in about one to two weeks. Cost depends on how many numbers and charts you want, where your data is kept today, how many people need access, and whether it must update automatically. We quote everything in writing first."], ["How do I start?", "Tell us which numbers you check every day and where they are stored, using the quote form or WhatsApp +91 9414122762. We reply within 1 working day, suggest a simple dashboard layout, and send a written price. Work begins only after you say yes."]],
  who: ["Business owners tired of juggling multiple spreadsheets and messy data.", "Founders who want instant visibility into what’s driving sales today.", "Teams needing a single source of truth for daily performance metrics."],
  get: ["Custom-built, clean dashboard displaying key business metrics.", "Live tracking of leads, conversion rates, and total revenue.", "Accessible securely from any phone, tablet, or laptop."],
  extra: ["What a dashboard can show", [["New enquiries", "How many came today and this week, and from where: website, WhatsApp, Instagram or calls."], ["Sales and revenue", "Daily and monthly sales, your best-selling items or services, and how you compare with last month."], ["Follow-ups pending", "Which customers still need a reply or a call, so nothing is forgotten."], ["Where customers come from", "Which page, ad or Google listing brings you the most customers."]]],
  steps: ["Identify the key numbers and metrics you track daily.", "We design and connect your central dashboard.", "Open your screen anytime to see how your business is doing."],
  faq: [["Can I view the dashboard on my mobile phone?", "Yes, fully responsive across all devices."], ["Is a dashboard different from a spreadsheet?", "A spreadsheet holds the raw numbers. A dashboard reads them and shows the important ones as simple totals and charts, so you can understand your day in a minute."], ["Can it send me a daily summary?", "If you want, we can send a short summary of the day on WhatsApp or email, so you see the key numbers even without opening the dashboard."], ["Do I need to be good with computers?", "No. The dashboard is made to be read at a glance, and we show you how to use it when we hand it over."]],
  more: [["Automatic Lead Follow-up", "followup"], ["Booking & Reminders", "booking"], ["All Services", "all"]] },
 uiux: { crumb: 'UI/UX Design', pick: 'uiux',
  h: 'Clean, easy-to-use website and app design that turns visitors into customers.', sub: 'Good design helps people understand what you offer in seconds and tap the right button: call, book, order or enquire.',
  local: "Most customers in Rajasthan visit on a phone. We design for the phone screen first, with large buttons, Hindi and English options if you want them, and call and WhatsApp buttons visitors can tap, whether they are in a big city or a smaller town.", what: 'UI/UX design is planning how a website or app looks and how easy it is to use. Horex IT Solutions designs clear layouts, simple menus and strong buttons so visitors understand your offer quickly and take action, on both phone and computer.',
  aeo: [
   ['What does UI/UX design mean?', 'UI is how your website or app looks: colours, fonts and layout. UX is how easy it feels to use: finding information, tapping buttons, filling forms. Together they decide whether a visitor understands your business in a few seconds and calls, books or buys instead of leaving.'],
   ['How long does UI/UX design take?', 'A design for a small business website with the main pages usually takes one to two weeks after you share your content and logo. App designs with many screens take longer. You see the design and give feedback before any building starts, so changes are quick and easy.'],
   ['What affects the cost of UI/UX design?', 'Cost depends on how many pages or screens need design, whether you already have a logo and brand colours, how many rounds of changes you want, and if you also want the design built into a working website or app. We quote a clear price in writing first.'],
   ['How do I start?', 'Send your business details, any logo or photos, and a few websites or apps you like, using the quote form or WhatsApp +91 9414122762. We reply within 1 working day, ask simple questions, and share a plan and price. A free demo website can show our style first.']],
  who: ['Businesses whose website looks old or confusing on mobile.', 'Startups planning a new website or app that want a clear design first.', 'Shops, clinics and service firms that want more calls, bookings and enquiries from visitors.'],
  get: ['Clean page layouts that explain your offer in seconds.', 'Mobile-first screens with easy menus and clear call, WhatsApp and enquiry buttons.', 'Colours, fonts and logo placement matched to your brand.'],
  steps: ['Share your business, your customers, and websites or apps you like.', 'We design the key pages or screens for your review.', 'We refine the design with your feedback and hand over a design ready to build.'],
  faq: [['Do I need UI/UX design if I already have a website?', 'If visitors leave without calling or enquiring, a design refresh can help. The free audit is a good first step to see what puts people off.'], ['Can you also build the design?', 'Yes. We can build it as a working website or app, or hand the design to your own developer.'], ['Will it look good on mobile?', 'Yes. Most customers visit on phones, so we design for the phone screen first and then for larger screens.']],
  more: [['Custom Business Websites', 'website'], ['Mobile Apps', 'app'], ['All Services', 'all']] }
};
const art = {
 seo: '<div class="card deep p-5 max-w-sm mx-auto"><div class="flex items-center gap-2 rounded-full bg-cream px-4 py-2.5"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00A86B" stroke-width="2.6" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><span class="h-2.5 w-32 rounded-full bg-navy/25"></span></div><div class="mt-4 rounded-2xl bg-mint p-3 ring-2 ring-em/50"><span class="block h-3 w-36 rounded-full bg-navy/70"></span><span class="block mt-2 h-2 w-full rounded-full bg-navy/20"></span><span class="block mt-1.5 h-2 w-2/3 rounded-full bg-navy/15"></span></div><div class="mt-3 p-3"><span class="block h-3 w-28 rounded-full bg-navy/30"></span><span class="block mt-2 h-2 w-5/6 rounded-full bg-navy/15"></span></div><div class="p-3"><span class="block h-3 w-24 rounded-full bg-navy/20"></span><span class="block mt-2 h-2 w-3/4 rounded-full bg-navy/10"></span></div></div>',
 meta: '<div class="card deep p-4 max-w-sm mx-auto"><div class="flex items-center gap-3"><span class="w-9 h-9 rounded-full bg-em"></span><span><span class="block h-2.5 w-24 rounded-full bg-navy/70"></span><span class="block mt-1.5 h-2 w-16 rounded-full bg-navy/20"></span></span></div><div class="mt-3 h-32 rounded-2xl" style="background:linear-gradient(135deg,#003366,#00A86B)"></div><div class="mt-3 flex items-center justify-between"><span class="h-8 w-28 rounded-full bg-em"></span><span class="text-em2 text-sm font-extrabold" aria-hidden="true">♥ 1.2k</span></div></div>',
 social: '<div class="card deep p-4 max-w-sm mx-auto"><div class="grid grid-cols-3 gap-2"><div class="aspect-square rounded-2xl bg-em"></div><div class="aspect-square rounded-2xl bg-navy"></div><div class="aspect-square rounded-2xl bg-mint"></div><div class="aspect-square rounded-2xl bg-navy"></div><div class="aspect-square rounded-2xl bg-mint"></div><div class="aspect-square rounded-2xl bg-em"></div></div><div class="mt-3 flex gap-1.5"><span class="flex-1 h-8 rounded-lg bg-mint"></span><span class="flex-1 h-8 rounded-lg bg-mint"></span><span class="flex-1 h-8 rounded-lg bg-em"></span><span class="flex-1 h-8 rounded-lg bg-mint"></span><span class="flex-1 h-8 rounded-lg bg-mint"></span><span class="flex-1 h-8 rounded-lg bg-em"></span><span class="flex-1 h-8 rounded-lg bg-mint"></span></div></div>',
 chatbot: '<div class="card deep p-4 max-w-sm mx-auto"><div class="flex items-center gap-2 pb-3"><span class="w-9 h-9 rounded-full bg-em grid place-items-center text-white font-extrabold">H</span><span class="h-2.5 w-24 rounded-full bg-navy/60"></span></div><div class="rounded-2xl bg-cream p-3 space-y-2.5"><div class="flex justify-end"><span class="block h-9 w-40 rounded-2xl rounded-br-md bg-navy"></span></div><div class="flex"><span class="block h-9 w-48 rounded-2xl rounded-bl-md bg-white soft"></span></div><div class="flex"><span class="flex gap-1.5 rounded-2xl bg-white soft px-4 py-3.5"><span class="dot"></span><span class="dot"></span><span class="dot"></span></span></div></div><div class="mt-3 flex gap-2"><span class="flex-1 h-10 rounded-full bg-cream"></span><span class="w-10 h-10 rounded-full bg-em"></span></div></div>',
 whatsapp: '<div class="mx-auto w-48 rounded-[2rem] p-3 deep" style="background:#003366"><div class="rounded-[1.5rem] bg-mint p-3 space-y-2.5 min-h-[15rem]"><div class="flex items-center gap-2 pb-1"><span class="w-7 h-7 rounded-full bg-em"></span><span class="h-2 w-16 rounded-full bg-navy/50"></span></div><div class="flex"><span class="block h-8 w-28 rounded-2xl rounded-bl-md bg-white"></span></div><div class="flex justify-end"><span class="block h-8 w-32 rounded-2xl rounded-br-md bg-em"></span></div><div class="flex"><span class="block h-8 w-24 rounded-2xl rounded-bl-md bg-white"></span></div><div class="flex justify-end"><span class="block h-12 w-36 rounded-2xl rounded-br-md bg-em"></span></div></div></div>',
 voice: '<div class="card deep p-6 max-w-sm mx-auto text-center"><div class="mx-auto w-20 h-20 rounded-full bg-em grid place-items-center shadow-[0_0_0_10px_rgba(0,168,107,.18)]"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg></div><div class="mt-5 flex items-end justify-center gap-1.5 h-12"><span class="w-1.5 h-4 rounded-full bg-em"></span><span class="w-1.5 h-8 rounded-full bg-em"></span><span class="w-1.5 h-12 rounded-full bg-navy"></span><span class="w-1.5 h-7 rounded-full bg-em"></span><span class="w-1.5 h-10 rounded-full bg-navy"></span><span class="w-1.5 h-5 rounded-full bg-em"></span><span class="w-1.5 h-9 rounded-full bg-em"></span><span class="w-1.5 h-3 rounded-full bg-navy"></span></div><span class="mt-4 inline-block h-2.5 w-28 rounded-full bg-navy/25"></span></div>',
 followup: '<div class="card deep p-5 max-w-sm mx-auto space-y-3"><div class="flex items-center gap-3"><span class="w-9 h-9 rounded-full bg-em grid place-items-center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><span class="flex-1 h-9 rounded-2xl bg-mint"></span></div><div class="flex items-center gap-3 pl-4"><span class="w-1 h-6 rounded-full bg-em/40"></span><span class="flex-1 h-9 rounded-2xl bg-cream"></span></div><div class="flex items-center gap-3"><span class="w-9 h-9 rounded-full bg-navy grid place-items-center text-white text-xs font-extrabold">2</span><span class="flex-1 h-9 rounded-2xl bg-mint"></span></div><div class="flex items-center gap-3 pl-4"><span class="w-1 h-6 rounded-full bg-em/40"></span><span class="flex-1 h-9 rounded-2xl bg-cream"></span></div><div class="flex items-center gap-3"><span class="w-9 h-9 rounded-full bg-em grid place-items-center text-white text-xs font-extrabold">3</span><span class="flex-1 h-9 rounded-2xl bg-mint"></span></div></div>',
 booking: '<div class="card deep p-5 max-w-sm mx-auto"><div class="flex items-center justify-between"><span class="h-3 w-24 rounded-full bg-navy/70"></span><span class="w-8 h-8 rounded-full bg-mint grid place-items-center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00A86B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7"/><path d="M10 20a2 2 0 0 0 4 0"/></svg></span></div><div class="mt-4 grid grid-cols-7 gap-1.5"><span class="h-8 rounded-lg bg-mint"></span><span class="h-8 rounded-lg bg-mint"></span><span class="h-8 rounded-lg bg-mint"></span><span class="h-8 rounded-lg bg-em"></span><span class="h-8 rounded-lg bg-mint"></span><span class="h-8 rounded-lg bg-mint"></span><span class="h-8 rounded-lg bg-cream"></span><span class="h-8 rounded-lg bg-mint"></span><span class="h-8 rounded-lg bg-mint"></span><span class="h-8 rounded-lg bg-navy"></span><span class="h-8 rounded-lg bg-mint"></span><span class="h-8 rounded-lg bg-mint"></span><span class="h-8 rounded-lg bg-mint"></span><span class="h-8 rounded-lg bg-cream"></span></div><div class="mt-4 flex gap-2"><span class="flex-1 h-10 rounded-full bg-em"></span><span class="flex-1 h-10 rounded-full bg-cream"></span></div></div>',
 uiux: '<div class="card deep p-5 max-w-sm mx-auto"><div class="grid grid-cols-5 gap-3"><div class="col-span-2 space-y-2"><span class="block h-3 w-full rounded-full bg-navy/70"></span><span class="block h-2.5 w-4/5 rounded-full bg-navy/20"></span><span class="block h-2.5 w-3/5 rounded-full bg-navy/20"></span><span class="mt-3 block h-8 w-full rounded-full bg-em"></span></div><div class="col-span-3 rounded-2xl p-3" style="background:linear-gradient(135deg,#E4F6EE,#FAF9F6)"><span class="block h-16 rounded-xl bg-navy"></span><div class="mt-2 grid grid-cols-3 gap-2"><span class="h-8 rounded-lg bg-mint"></span><span class="h-8 rounded-lg bg-em"></span><span class="h-8 rounded-lg bg-mint"></span></div></div></div><div class="mt-4 flex items-center gap-2"><span class="w-6 h-6 rounded-full bg-em"></span><span class="w-6 h-6 rounded-full bg-navy"></span><span class="w-6 h-6 rounded-full bg-mint"></span><span class="ml-auto h-2.5 w-24 rounded-full bg-navy/20"></span></div></div>',
 dash: '<div class="card deep p-5 max-w-sm mx-auto"><div class="grid grid-cols-3 gap-2"><span class="h-14 rounded-2xl bg-mint"></span><span class="h-14 rounded-2xl bg-em"></span><span class="h-14 rounded-2xl bg-mint"></span></div><div class="mt-4 flex items-end gap-2 h-28"><span class="flex-1 rounded-t-xl bg-mint h-1/3"></span><span class="flex-1 rounded-t-xl bg-em h-1/2"></span><span class="flex-1 rounded-t-xl bg-mint h-2/5"></span><span class="flex-1 rounded-t-xl bg-em h-3/4"></span><span class="flex-1 rounded-t-xl bg-navy h-full"></span><span class="flex-1 rounded-t-xl bg-em h-2/3"></span></div><div class="mt-3 h-2.5 w-2/3 rounded-full bg-navy/20"></div></div>'
};
const grid = (arr, cols) => `<div class="mt-6 grid ${cols} gap-5">${arr.map(t => `<div class="card hov deep p-6 flex gap-3">${tick}<p class="font-semibold leading-relaxed">${t}</p></div>`).join('')}</div>`;
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const LEAD = {
  seo: {
    who: 'SEO suits Rajasthan businesses that already have a website and want more local customers from Google, such as clinics, institutes, stores and service providers. It is a slow, steady channel, so it fits owners who can wait a few months for results. Without a website, start with a website or Google Business Profile.',
    get: 'You get a checked and fixed website: page titles, descriptions, headings, speed, mobile view, local keywords and a simple monthly report. We choose terms your customers really search, including city and "near me" searches. The exact work is listed in your written quote.',
    how: 'Our free audit takes about 2 minutes, fixes usually take one to three weeks, and visible results commonly take three to six months. We work remotely for any city in Rajasthan, and you get plain-language updates. Nobody can honestly promise first place on Google, and we do not.'
  },
  whatsapp: {
    who: 'WhatsApp automation suits Rajasthan businesses that get many repeat questions, bookings or enquiries on WhatsApp, such as shops, clinics, coaching institutes and local service providers. It is useful when you cannot reply to every message instantly. Very low message volume may not need it yet.',
    get: 'You get automatic greetings, quick replies, menus, lead capture and follow-up messages on the official WhatsApp Business API, set up to your written scope. Your team can still take over any chat. Meta charges for some message types, and those charges are paid to Meta.',
    how: 'Setup usually takes one to two weeks, including Meta business verification and template approval, which are controlled by Meta. We work remotely over calls, WhatsApp and email, so any city in Rajasthan can be served. You test the flows before they go live.'
  }
};
function page(k, p) {
  const cta2 = p.cta2 ? `<a href="/${p.cta2[1]}" data-go="${p.cta2[1]}" class="btn bg-white text-navy border-2 border-navy hover:bg-navy hover:text-white font-extrabold px-8 py-3.5 rounded-full">${p.cta2[0]}</a>` : '';
  return `<main class="relative overflow-hidden"><div class="glow -top-24 -right-24 w-[28rem] h-[28rem]" style="background:radial-gradient(circle,rgba(0,168,107,.35),transparent 70%)"></div><div class="glow top-[46rem] -left-28 w-96 h-96" style="background:radial-gradient(circle,rgba(0,51,102,.2),transparent 70%)"></div>
  <div class="relative max-w-6xl mx-auto px-5 pb-16">
   <nav class="pt-8 text-sm font-semibold text-slate2 flex flex-wrap items-center gap-2" aria-label="Breadcrumb"><a href="/" data-go="home" class="hover:text-em2 transition">Home</a><span>/</span><a href="/services" data-go="services" class="hover:text-em2 transition">Services</a><span>/</span><span class="text-navy">${p.crumb}</span></nav>
   <section class="pt-10 pb-14 grid lg:grid-cols-5 gap-10 items-center"><div class="lg:col-span-3"><h1 class="text-4xl sm:text-5xl font-extrabold leading-tight">${p.h}</h1><p class="mt-5 text-lg text-slate2 leading-relaxed">${p.sub}</p>
     <div class="mt-8 flex flex-wrap gap-4"><button type="button" data-pick="${p.pick}" data-quote="1" class="btn bg-em hover:bg-em2 text-white font-extrabold px-8 py-3.5 rounded-full shadow-[0_0_0_5px_rgba(0,168,107,.22)]">${p.btn || 'Get a quote'}</button>${cta2}</div><p class="mt-4 text-sm text-slate2 font-semibold">${TRUST}</p></div>
     <div class="lg:col-span-2 float3" aria-hidden="true">${art[k]}</div></section>
   <section class="card deep p-6 sm:p-8" style="background:#E4F6EE"><h2 class="text-2xl sm:text-3xl font-extrabold">What it is</h2><p data-hx-what class="mt-3 text-lg text-slate2 leading-relaxed">${esc(p.what)}</p>${p.local ? `<p data-hx-local class="mt-4 text-slate2 leading-relaxed"><strong class="text-navy">For businesses in Rajasthan:</strong> ${esc(p.local)}</p>` : ''}</section>
   <section class="mt-14"><h2 class="text-3xl font-extrabold">Quick answers</h2><div data-hx-qa class="mt-6 grid md:grid-cols-2 gap-5">${p.aeo.map(q => `<div class="card hov deep p-6"><h3 class="font-extrabold text-lg" data-q>${esc(q[0])}</h3><p class="mt-2 text-slate2 leading-relaxed" data-a>${esc(q[1])}</p></div>`).join('')}</div></section>
   <section class="mt-14"><h2 class="text-3xl font-extrabold">Who it is for</h2>${LEAD[k]&&LEAD[k].who?`<p data-hx-lead class="mt-3 text-lg text-slate2 leading-relaxed max-w-3xl">${esc(LEAD[k].who)}</p>`:''}${grid(p.who, 'md:grid-cols-3')}</section>
   <section class="mt-14"><h2 class="text-3xl font-extrabold">What you get</h2>${LEAD[k]&&LEAD[k].get?`<p data-hx-lead class="mt-3 text-lg text-slate2 leading-relaxed max-w-3xl">${esc(LEAD[k].get)}</p>`:''}${grid(p.get, 'md:grid-cols-3')}</section>
   ${p.extra ? `<section class="mt-14"><h2 class="text-3xl font-extrabold">${p.extra[0]}</h2><div class="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">${p.extra[1].map(x => `<div class="card hov deep p-6"><h3 class="font-extrabold text-lg">${x[0]}</h3><p class="mt-2 text-slate2 leading-relaxed">${x[1]}</p></div>`).join('')}</div></section>` : ''}
   <section class="mt-14"><h2 class="text-3xl font-extrabold">How the process works</h2>${LEAD[k]&&LEAD[k].how?`<p data-hx-lead class="mt-3 text-lg text-slate2 leading-relaxed max-w-3xl">${esc(LEAD[k].how)}</p>`:''}<div data-hx-steps class="mt-6 grid md:grid-cols-3 gap-5">${p.steps.map((t, i) => `<div class="card hov deep p-6"><span class="w-11 h-11 rounded-full bg-em text-white font-extrabold grid place-items-center mb-4 shadow-[0_0_0_6px_rgba(0,168,107,.18)]">${i + 1}</span><p class="font-semibold leading-relaxed" data-step>${t}</p></div>`).join('')}</div></section>
   <section class="mt-14 max-w-3xl mx-auto"><h2 class="text-3xl font-extrabold text-center">Frequently Asked Questions</h2><div class="mt-8 space-y-4">${p.faq.map((f, i) => `<div class="faq ${i === 0 ? 'open' : ''} card soft"><button type="button" class="w-full flex items-center justify-between gap-4 text-left p-5 font-bold" aria-expanded="${i === 0}"><span>${f[0]}</span><svg class="shrink-0" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00A86B" stroke-width="2.6" stroke-linecap="round"><path d="M5 12h14"/><path class="vbar" d="M12 5v14"/></svg></button><div class="faq-body"><div class="overflow-hidden"><p class="px-5 pb-5 text-slate2">${f[1]}</p></div></div></div>`).join('')}</div></section>
   <section class="mt-14"><h2 class="text-3xl font-extrabold">You may also need</h2><div class="mt-6 grid md:grid-cols-3 gap-5">${p.more.map(m => m[1] === 'all' ? `<a href="/services" data-go="services" class="card hov deep p-6 font-extrabold text-lg flex items-center justify-between gap-3"><span>${m[0]}</span><span class="text-em2" aria-hidden="true">→</span></a>` : `<a href="/${m[1]}" data-go="${m[1]}" class="card hov deep p-6 font-extrabold text-lg flex items-center justify-between gap-3"><span>${m[0]}</span><span class="text-em2" aria-hidden="true">→</span></a>`).join('')}</div></section>
  </div></main>
  `;
}
Object.keys(SP).forEach(k => {
  const el = document.getElementById('view-' + k); el.innerHTML = page(k, SP[k]);
  el.querySelectorAll('.faq button').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-expanded', b.parentElement.classList.toggle('open'))));
});

// FAQPage / Service / HowTo JSON-LD for these pages is built from the visible content by 21-schema.js (HXSchema.sync).
// It reads [data-hx-what], [data-hx-qa], .faq and [data-hx-steps] from the active view, so schema always matches the page.
})();

/* Custom web development page (/website): hero, quick answers, six niche cards, benefits, process and FAQ for #view-app.
   Markup and CSS live in index.html (#view-app; every rule is scoped under it and every class carries the ap- prefix).
   Hidden "before" states exist only under html.ap-js, which this script adds after everything is set up, so if anything here
   fails the page stays fully visible. The hero is never hidden. Reveal uses IntersectionObserver with a 2500ms fallback that
   starts when the page is shown; reduced motion shows the final state directly.
   FAQPage / Service / HowTo / BreadcrumbList JSON-LD is built from the visible page by 21-schema.js (HXSchema.sync).
   The data-pick="app" buttons open the existing quote form through the global data-pick handler in 06-website-page.js. */
(function () {
  var root = document.getElementById('view-app');
  if (!root || !root.querySelector('#apFaq')) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return root.querySelector(s); }, $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var STATE = { 'in': 1, open: 1, on: 1 };
  function P(h) {
    return h.replace(/class="([^"]*)"/g, function (m, c) {
      return 'class="' + c.split(/\s+/).filter(Boolean).map(function (x) { return STATE[x] ? x : 'ap-' + x; }).join(' ') + '"';
    });
  }
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var FAQ=[
  ['Will it work on both Android and iPhone?','Yes. Your app works smoothly on both Android and iPhone.'],
  ['Who owns the app store accounts?','You do, 100%. The app store accounts stay registered under your name.'],
  ['Can customers book or order from the app?','Yes. Booking, ordering and payment screens are the most common features we build for small businesses.'],
  ['Can you also design the app screens?','Yes. We design clean, easy screens first, so you can see and approve how the app will look before we build it.']
  ];

  /* FAQ accordion (rebuilt from scratch each time, so the pre-rendered snapshot never doubles up) */
  var f = $('#apFaq');
  f.innerHTML = P(FAQ.map(function (x, i) {
    return '<div class="q rv" style="--i:' + (i % 3) + '"><h3><button type="button" aria-expanded="false" aria-controls="apA' + i + '"><span>' + esc(x[0]) + '</span><span class="pm" aria-hidden="true"></span></button></h3><div class="body" id="apA' + i + '" role="region"><div><p>' + esc(x[1]) + '</p></div></div></div>';
  }).join(''));
  $$('#apFaq .ap-q button').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = b.closest('.ap-q'), o = !q.classList.contains('open');
      $$('#apFaq .ap-q.open').forEach(function (x) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (o) { q.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* scroll reveal: hero is never hidden; the 2500ms fallback shows everything once the page is on screen */
  var items = $$('.ap-rv,.ap-steps'), done = false, armed = false;
  function showAll() { if (done) return; done = true; items.forEach(function (e) { e.classList.add('in'); }); }
  function visible() { return !root.classList.contains('hidden'); }
  function arm() { if (armed || done) return; armed = true; setTimeout(showAll, 2500); }
  if (RM || !('IntersectionObserver' in window)) { showAll(); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (e) { io.observe(e); });
    try { document.documentElement.classList.add('ap-js'); } catch (e) { document.documentElement.classList.remove('ap-js'); }
    if (visible()) arm();
    var prevOnView = window.onView;
    window.onView = function (view) { if (prevOnView) prevOnView(view); if (view === 'app') arm(); };
  }
})();

/* Custom web development page (/website): hero, quick answers, six niche cards, benefits, process and FAQ for #view-gbp.
   Markup and CSS live in index.html (#view-gbp; every rule is scoped under it and every class carries the gb- prefix).
   Hidden "before" states exist only under html.gb-js, which this script adds after everything is set up, so if anything here
   fails the page stays fully visible. The hero is never hidden. Reveal uses IntersectionObserver with a 2500ms fallback that
   starts when the page is shown; reduced motion shows the final state directly.
   FAQPage / Service / HowTo / BreadcrumbList JSON-LD is built from the visible page by 21-schema.js (HXSchema.sync).
   The data-pick="gbp" buttons open the existing quote form through the global data-pick handler in 06-website-page.js. */
(function () {
  var root = document.getElementById('view-gbp');
  if (!root || !root.querySelector('#gbFaq')) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return root.querySelector(s); }, $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
  var STATE = { 'in': 1, open: 1, on: 1 };
  function P(h) {
    return h.replace(/class="([^"]*)"/g, function (m, c) {
      return 'class="' + c.split(/\s+/).filter(Boolean).map(function (x) { return STATE[x] ? x : 'gb-' + x; }).join(' ') + '"';
    });
  }
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var FAQ=[
  ['Can you help recover a suspended profile?','Yes. We help you find the reason and apply to get it back. Google makes the final decision, so we cannot promise the outcome, but we prepare a clean, accurate request.'],
  ['How fast does local ranking improve?','Many businesses see more views and calls within a few weeks of keeping the profile complete and collecting reviews. Ranking builds gradually, and Google controls the final position, so we never promise a rank.'],
  ['Is Google Business Profile free?','Yes. The listing itself is free from Google. You pay Horex IT Solutions only for our setup and improvement work, with the price in writing first.'],
  ['Do I need a website to be on Google Maps?','No. You can have a profile without a website. A website still helps customers trust you and gives Google more information about your business.']
  ];

  /* FAQ accordion (rebuilt from scratch each time, so the pre-rendered snapshot never doubles up) */
  var f = $('#gbFaq');
  f.innerHTML = P(FAQ.map(function (x, i) {
    return '<div class="q rv" style="--i:' + (i % 3) + '"><h3><button type="button" aria-expanded="false" aria-controls="gbA' + i + '"><span>' + esc(x[0]) + '</span><span class="pm" aria-hidden="true"></span></button></h3><div class="body" id="gbA' + i + '" role="region"><div><p>' + esc(x[1]) + '</p></div></div></div>';
  }).join(''));
  $$('#gbFaq .gb-q button').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = b.closest('.gb-q'), o = !q.classList.contains('open');
      $$('#gbFaq .gb-q.open').forEach(function (x) { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
      if (o) { q.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* scroll reveal: hero is never hidden; the 2500ms fallback shows everything once the page is on screen */
  var items = $$('.gb-rv,.gb-steps'), done = false, armed = false;
  function showAll() { if (done) return; done = true; items.forEach(function (e) { e.classList.add('in'); }); }
  function visible() { return !root.classList.contains('hidden'); }
  function arm() { if (armed || done) return; armed = true; setTimeout(showAll, 2500); }
  if (RM || !('IntersectionObserver' in window)) { showAll(); }
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (e) { io.observe(e); });
    try { document.documentElement.classList.add('gb-js'); } catch (e) { document.documentElement.classList.remove('gb-js'); }
    if (visible()) arm();
    var prevOnView = window.onView;
    window.onView = function (view) { if (prevOnView) prevOnView(view); if (view === 'gbp') arm(); };
  }
})();
