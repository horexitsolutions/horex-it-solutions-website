/* Free demo website page (/demo): hero, generator form with six feels, English or Hinglish and photo upload, a live browser-framed
   mini website that updates as you type, the email-code step, a one-minute build progress and the ready state, for #view-demo.
   Markup and CSS live in index.html (#view-demo; every rule is scoped under it and every class carries the dx- prefix).
   Hidden "before" states exist only under html.dx-js, which this script adds after everything is rendered, so if anything here
   fails the page stays fully visible. Reduced motion shows the final state directly.
   The demo is still built here from the answers (no outside service); the email code, the saved lead ("Free Demo"),
   the generate_lead event and window.demoData work exactly as before. */
(function () {
var root = document.getElementById('view-demo');
if (!root || !root.querySelector('#dmForm')) return;
var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
var $ = function (s) { return root.querySelector(s); }, $$ = function (s) { return [].slice.call(root.querySelectorAll(s)); };
var STATE = { 'in': 1, on: 1, over: 1, bad: 1, full: 1, bump: 1, busy: 1, isready: 1, morph: 1, flash: 1, done: 1 };
function P(h) {
  return h.replace(/class="([^"]*)"/g, function (m, c) {
    return 'class="' + c.split(/\s+/).filter(Boolean).map(function (x) { return STATE[x] ? x : 'dx-' + x; }).join(' ') + '"';
  });
}
var hiOn = function () { return window.LANG === 'hi' && typeof HI !== 'undefined'; };
var tr = function (m) { return (hiOn() && HI[m]) || m; };
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};

/* ---- the same tones and sample copy as the live demo generator ---- */
var FEELS=['Luxury','Bold','Warm','Calm','Playful','Modern'];
var TXT={English:{
 tag:{Luxury:'{biz}: crafted with care in {city}.',Bold:'{biz}. Built to stand out in {city}.',Warm:'Welcome to {biz}, your friendly local in {city}.',Calm:'{biz}: simple, honest and relaxed, in {city}.',Playful:'Hello from {biz}! Fun, friendly and right here in {city}.',Modern:'{biz}: modern {what} for {city}.'},
 sub:'We offer {what} in {place}. Come visit us or call today.',call:'Call us',visit:'Visit us',do:'What we do',ph:'Our photos',ab:'About the founder',vi:'Visit us',
 card:'{item}: quality work, clear pricing and a friendly welcome.',fill:['Friendly, expert service','Clear and fair pricing','Fast replies'],
 about:'{biz} started with a simple idea: do {what} the right way and treat every customer well. Today we proudly serve {city}.',founder:'Founder, {biz}',
 hours:'Opening hours: {h}',nohours:'Call us to confirm opening hours.',find:'Find us in {place}',map:'Open in Google Maps',more:'Instagram or website',ph0:'Your photo here'},
Hinglish:{
 tag:{Luxury:'{biz}: {city} mein premium andaaz.',Bold:'{biz}. {city} mein sabse alag.',Warm:'{biz} mein aapka swagat hai, {city} ka apna.',Calm:'{biz}: simple, imaandaar aur sukoon bhara, {city} mein.',Playful:'{biz} ki taraf se hello! {city} mein masti aur bharosa.',Modern:'{biz}: {city} ke liye modern {what}.'},
 sub:'Hum {place} mein {what} dete hain. Aaj hi aaiye ya call kijiye.',call:'Call kijiye',visit:'Aaiye',do:'Hum kya karte hain',ph:'Hamari photos',ab:'Founder ke baare mein',vi:'Humse milne aaiye',
 card:'{item}: acchi quality, saaf daam aur dosti bhara swagat.',fill:['Dosti bhari expert service','Saaf aur sahi daam','Tez response'],
 about:'{biz} ek simple soch se shuru hua: {what} sahi tareeke se karna aur har customer ko izzat dena. Aaj hum {city} mein fakhr se seva dete hain.',founder:'Founder, {biz}',
 hours:'Khulne ka samay: {h}',nohours:'Khulne ka samay jaanne ke liye call kijiye.',find:'Humein dhundhiye: {place}',map:'Google Maps mein kholiye',more:'Instagram ya website',ph0:'Aapki photo yahan'}};
var fm=function(s,o){return s.replace(/\{(\w+)\}/g,function(m,k){return k in o?o[k]:m})};

var D={feel:'',lang:'English',photos:[]};
var site=$('#dmSite');

/* ---- chips ---- */
var CITIES=['Pali','Jaipur','Jodhpur'];
$('#dmCities').innerHTML=P(CITIES.map(function(c){return '<button type="button" class="chip small" data-c="'+c+'" aria-pressed="false">'+c+'</button>'}).join(''));
var tick='<i aria-hidden="true"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M5 9.4l2.6 2.6L13 6.4" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></i>';
$('#dm-feel').innerHTML=P(FEELS.map(function(f){return '<button type="button" class="fc" data-f="'+f+'" aria-pressed="false"><b>Aa</b><span>'+f+'</span>'+tick+'</button>'}).join(''));
$('#dm-lang').insertAdjacentHTML('beforeend',['English','Hinglish'].map(function(l,i){return '<button type="button" data-l="'+l+'" aria-pressed="'+(i===0)+'">'+l+'</button>'}).join(''));
function knob(){var on=$('#dm-lang button[aria-pressed="true"]'),k=$('#dm-lang .dx-knob');if(!on)return;k.style.setProperty('--w',on.offsetWidth+'px');k.style.setProperty('--x',(on.offsetLeft-5)+'px')}
function syncCity(){var v=$('#dm-city').value.trim().toLowerCase();$$('#dmCities .dx-chip').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.c.toLowerCase()===v)})}
$('#dmCities').addEventListener('click',function(e){var b=e.target.closest('.dx-chip');if(!b)return;$('#dm-city').value=b.dataset.c;syncCity();hideErr();paint('city')});
$('#dm-feel').addEventListener('click',function(e){var b=e.target.closest('.dx-fc');if(!b)return;D.feel=b.dataset.f;$$('#dm-feel .dx-fc').forEach(function(x){x.setAttribute('aria-pressed',x===b)});morph()});
$('#dm-lang').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;D.lang=b.dataset.l;$$('#dm-lang button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});knob();paint('lang',true)});

/* ---- reading the form ---- */
var val=function(id){return $(id).value.trim()};
function data(){var biz=val('#dm-biz'),what=val('#dm-what'),city=val('#dm-city'),area=val('#dm-area');
  return {biz:biz||'Your business',what:what||'services',city:city||'your city',area:area,hours:val('#dm-hours'),bizSet:!!biz,whatSet:!!what,citySet:!!city}}
function setT(el,t,flash){if(el.textContent!==t){el.textContent=t;if(flash&&!RM){el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')}}}

/* ---- the live preview ---- */
var PHOTO_ICONS=['<svg width="30" height="30" viewBox="0 0 30 30" fill="none"><path d="M4 12l3-6h16l3 6v3a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z M5 15v10h20V15" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>','<svg width="30" height="30" viewBox="0 0 30 30" fill="none"><circle cx="15" cy="15" r="6" stroke="currentColor" stroke-width="2"/><path d="M4 9h5l2-3h8l2 3h5v15H4z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>','<svg width="30" height="30" viewBox="0 0 30 30" fill="none"><path d="M15 4l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>'];
var HERO_SVG='<svg viewBox="0 0 220 230" fill="none" preserveAspectRatio="xMidYMid slice"><rect width="220" height="230" fill="rgba(255,255,255,.12)"/><path d="M40 92l16-34h108l16 34v14a18 18 0 0 1-36 0 18 18 0 0 1-36 0 18 18 0 0 1-36 0 18 18 0 0 1-36 0z" fill="#fff" fill-opacity=".92"/><path d="M48 118v70h124v-70" fill="#fff" fill-opacity=".9"/><rect x="92" y="136" width="36" height="52" rx="6" fill="#009A49"/><rect x="58" y="132" width="26" height="24" rx="5" fill="#E4F5EC"/><rect x="136" y="132" width="26" height="24" rx="5" fill="#E4F5EC"/><path d="M40 92h140" stroke="#009A49" stroke-width="5"/></svg>';
function paint(what,isLang){
  var d=data(),L=TXT[D.lang],feel=D.feel||'Modern';
  var place=d.area?d.area+', '+d.city:d.city,o={biz:d.biz,city:d.city,what:d.what.toLowerCase(),place:place};
  site.dataset.lang=D.lang;
  var fl=!isLang;
  setT($('#dmp-nav'),d.biz,fl);$('#dmp-nav').classList.toggle('dx-ph',!d.bizSet);
  setT($('#dmp-call'),L.call);setT($('#dmp-b1'),L.call);setT($('#dmp-b2'),L.visit);
  setT($('#dmp-place'),(d.city+(d.area?' · '+d.area:'')).toUpperCase(),fl);
  setT($('#dmp-tag'),fm(L.tag[feel],o),fl);setT($('#dmp-sub'),fm(L.sub,o),fl);
  setT($('#dmp-do'),L.do);setT($('#dmp-ph'),L.ph);setT($('#dmp-ab'),L.ab);setT($('#dmp-vi'),L.vi);
  setT($('#dmp-about'),fm(L.about,o),fl);setT($('#dmp-founder'),fm(L.founder,o));
  setT($('#dmp-av'),d.biz.charAt(0).toUpperCase());
  setT($('#dmp-find'),fm(L.find,{place:place}),fl);
  setT($('#dmp-hours'),d.hours?fm(L.hours,{h:d.hours}):L.nohours,fl);
  setT($('#dmp-map'),L.map);setT($('#dmp-more'),L.more);
  var items=!d.whatSet?[]:val('#dm-what').split(/,|&|;|\/|\band\b/i).map(function(s){return s.trim()}).filter(Boolean).slice(0,3);
  while(items.length<3)items.push(L.fill[items.length]);
  var cards=P(items.map(function(it,i){return '<div class="s-card"><em>'+(i+1)+'</em><b class="tx">'+esc(it)+'</b><p class="tx">'+esc(fm(L.card,{item:it}))+'</p></div>'}).join(''));
  if($('#dmp-cards').dataset.k!==cards){$('#dmp-cards').innerHTML=cards;$('#dmp-cards').dataset.k=cards}
  var ph=P(D.photos.length?D.photos.map(function(p){return '<div class="s-ph"><img src="'+p+'" alt="'+esc(d.biz)+'"></div>'}).join(''):[0,1,2,3,4,5].map(function(i){return '<div class="s-ph p'+(i%3)+'">'+(i%2?'<span>'+PHOTO_ICONS[i%3]+'<br>'+esc(L.ph0)+'</span>':'<span>'+PHOTO_ICONS[(i+1)%3]+'<br>'+esc(L.ph0)+'</span>')+'</div>'}).join(''));
  var pk=D.photos.join('|')+'|'+L.ph0+'|'+d.biz;
  if($('#dmp-photos').dataset.k!==pk){$('#dmp-photos').innerHTML=ph;$('#dmp-photos').dataset.k=pk}
  var hk=D.photos[0]||'';
  if($('#dmp-himg').dataset.k!==hk){$('#dmp-himg').innerHTML=hk?'<img src="'+hk+'" alt="">':HERO_SVG;$('#dmp-himg').dataset.k=hk}
  var slug=(d.bizSet?d.biz:'your-business').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  $('#dmUrl').textContent=(slug||'your-business')+'.demo';
}
function morph(){
  site.dataset.feel=D.feel||'Modern';$('#dmFeelNow').textContent=D.feel||'Modern';
  paint('feel');
  if(RM)return;
  $$('#dmSite .dx-tx').forEach(function(e,i){e.style.setProperty('--m',Math.min(i,8))});
  site.classList.remove('morph');void site.offsetWidth;site.classList.add('morph');
  clearTimeout(morph.t);morph.t=setTimeout(function(){site.classList.remove('morph')},1400);
}
['#dm-biz','#dm-what','#dm-city','#dm-area','#dm-hours'].forEach(function(s){$(s).addEventListener('input',function(){hideErr();$(s).classList.remove('bad');if(s==='#dm-city')syncCity();paint(s)})});
['#dm-email','#dm-mobile','#dm-maps','#dm-old'].forEach(function(s){$(s).addEventListener('input',function(){hideErr();$(s).classList.remove('bad')})});

/* ---- photos ---- */
var MAX=8;
function thumbs(bump){
  $('#dm-thumbs').innerHTML=P(D.photos.map(function(p,i){return '<div class="th"><img src="'+p+'" alt="Photo '+(i+1)+'"><button type="button" data-rm="'+i+'" aria-label="Remove photo '+(i+1)+'">×</button></div>'}).join(''));
  var c=$('#dmCount');c.textContent=D.photos.length+'/'+MAX;c.classList.toggle('full',D.photos.length>=MAX);if(bump){c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')}
  $('#dmDropS').textContent=D.photos.length?D.photos.length+(D.photos.length>1?' photos chosen':' photo chosen'):'No file chosen';
  $('#dmDropT').textContent=D.photos.length?(D.photos.length>=MAX?'You have added 8 photos':'Tap to add more photos'):'Tap to choose photos';
  paint('photos');
}
function shrink(file){return new Promise(function(res){var fr=new FileReader();fr.onload=function(){var im=new Image();im.onload=function(){
  var k=Math.min(1,900/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);
  cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);res(cv.toDataURL('image/jpeg',.8))};im.onerror=function(){res('')};im.src=fr.result};fr.onerror=function(){res('')};fr.readAsDataURL(file)})}
async function addFiles(list){
  var files=[].slice.call(list).filter(function(f){return /^image\//.test(f.type)});
  for(var i=0;i<files.length;i++){if(D.photos.length>=MAX){showErr('You can add up to 8 photos.');break}var d=await shrink(files[i]);if(d)D.photos.push(d)}
  thumbs(true);
}
$('#dm-photos').addEventListener('change',function(e){addFiles(e.target.files);e.target.value=''});
$('#dm-thumbs').addEventListener('click',function(e){var b=e.target.closest('[data-rm]');if(!b)return;D.photos.splice(+b.dataset.rm,1);hideErr();thumbs(true)});
['dragenter','dragover'].forEach(function(n){$('#dmDrop').addEventListener(n,function(e){e.preventDefault();$('#dmDrop').classList.add('over')})});
['dragleave','drop'].forEach(function(n){$('#dmDrop').addEventListener(n,function(e){e.preventDefault();$('#dmDrop').classList.remove('over');if(n==='drop'&&e.dataTransfer)addFiles(e.dataTransfer.files)})});

/* ---- submit, generation (about a minute), ready ---- */
function showErr(m,el){$('#dmErrT').textContent=(hiOn()&&HI[m])?HI[m]:m;$('#dm-err').classList.add('on');if(el){el.classList.remove('bad');void el.offsetWidth;el.classList.add('bad');el.focus({preventScroll:true})}}
function hideErr(){$('#dm-err').classList.remove('on')}
var STEPS=['Collecting your details...','Reading your photos...','Writing your words...','Designing your layout...','Adding motion and checking readiness...'];
var TICK='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
var GEN_MS=60000,raf=0,t0=0;
$('#dmSteps').innerHTML=P(STEPS.map(function(s){return '<li><span class="gi">'+TICK+'</span><span>'+tr(s)+'</span></li>'}).join(''));
function showPanel(n){$('#dmFormc').classList.toggle('busy',n!=='form');var map={send:'#dmSend',otp:'#dmOtp',gen:'#dmGen',ready:'#dmReady'};Object.keys(map).forEach(function(k){$(map[k]).classList.toggle('on',k===n)});
  $('#dmPv').classList.toggle('isready',n==='ready');$('#dmBadge').textContent=n==='ready'?'Ready ✓':n==='gen'?'Building…':'Live preview';
  if(n!=='form'){var r=$('#dmFormc').getBoundingClientRect();if(r.top<70||r.top>innerHeight*.6)$('#dmWork').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})}}
function tickGen(now){
  var p=Math.min(1,(now-t0)/GEN_MS),lis=$$('#dmSteps li'),k=Math.min(STEPS.length-1,Math.floor(p*STEPS.length));
  $('#dmGenBar').style.transform='scaleX('+p+')';$('#dmGenPct').textContent=Math.round(p*100)+'%';
  var left=Math.max(0,Math.ceil(GEN_MS*(1-p)/1000));$('#dmGenLeft').textContent=p>=1?tr('Almost there'):left>45?tr('About a minute left'):left+(hiOn()?' \u0938\u0947\u0915\u0902\u0921 \u092c\u093e\u0915\u0940':' seconds left');
  lis.forEach(function(li,i){li.classList.toggle('done',i<k||p>=1);li.classList.toggle('on',i===k&&p<1)});
  if(p>=1)return finish();raf=requestAnimationFrame(tickGen);
}
function start(){hideErr();t0=performance.now();$$('#dmSteps li').forEach(function(l){l.className=''});$('#dmGenBar').style.transform='scaleX(0)';showPanel('gen');cancelAnimationFrame(raf);raf=requestAnimationFrame(tickGen)}
function finish(){cancelAnimationFrame(raf);var d=data(),em=val('#dm-email');
  $('#dmRName').textContent=d.biz;
  $('#dmRMail').textContent=$('#dm-consent').checked&&em?'We also emailed your demo to '+em+'.':'';
  showPanel('ready');$('#dmVp').scrollTo({top:0});if(!RM)setTimeout(function(){$('#dmVp').scrollTo({top:340,behavior:'smooth'});setTimeout(function(){$('#dmVp').scrollTo({top:0,behavior:'smooth'})},1500)},700)}
var timers=[];
$('#dmCancel').addEventListener('click',function(){cancelAnimationFrame(raf);timers.forEach(clearTimeout);showPanel('form')});
$('#dm-again').addEventListener('click',function(){
  showPanel('form');$$('#dmForm .dx-inp').forEach(function(i){i.value=''});D.photos=[];D.feel='';D.lang='English';
  $$('#dm-feel .dx-fc').forEach(function(x){x.setAttribute('aria-pressed','false')});$$('#dm-lang button').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.l==='English')});knob();syncCity();thumbs(false);morph();
});

/* ---- send the sign-in code, check it, save the lead, then make the demo (all through the existing HorexForm helpers) ---- */
$('#dm-go').addEventListener('click',function(){
  if(HorexForm.isBusy($('#dm-go')))return;
  if(!val('#dm-biz'))return showErr('Please type your business name.',$('#dm-biz'));
  if(!val('#dm-what'))return showErr('Please tell us what you sell or do.',$('#dm-what'));
  if(!val('#dm-city'))return showErr('Please tell us your city.',$('#dm-city'));
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val('#dm-email')))return showErr('Please type a valid email address.',$('#dm-email'));
  if(val('#dm-mobile')&&!/^[6-9]\d{9}$/.test(val('#dm-mobile').replace(/[\s-]/g,'').replace(/^(\+91|0)/,'')))return showErr('Please type a valid 10-digit mobile number.',$('#dm-mobile'));
  Object.assign(D,{biz:val('#dm-biz'),what:val('#dm-what'),city:val('#dm-city'),area:val('#dm-area'),hours:val('#dm-hours'),maps:val('#dm-maps'),old:val('#dm-old'),email:val('#dm-email'),mobile:val('#dm-mobile'),consent:$('#dm-consent').checked});
  hideErr();window.demoData=D;sendCode(false);
});
function otpMsg(m,ok){var e=$('#dmOtpErr');$('#dmOtpErrT').textContent=(hiOn()&&HI[m])?HI[m]:m;e.classList.toggle('ok2',!!ok);e.classList.add('on');if(ok)setTimeout(function(){e.classList.remove('on')},4000)}
async function sendCode(isResend){
  var rb=isResend?$('#otp-resend'):null;
  if(!isResend){showPanel('send');$('#otpMail').textContent=D.email;$('#otp').value='';$('#dmOtpErr').classList.remove('on')}
  if(rb){rb.disabled=true;rb.style.opacity='.5'}
  var res=await HorexForm.request('send_otp',{email:D.email,name:D.biz,language:HorexForm.language()});
  if(rb){rb.disabled=false;rb.style.opacity=''}
  if(!res.ok){if(isResend)return otpMsg(HorexForm.otpMessage(res.error));showPanel('form');return showErr(HorexForm.otpMessage(res.error))}
  if(!isResend){showPanel('otp');$('#otp').focus({preventScroll:true})}
  else otpMsg(HorexForm.language()==='Hindi'?'\u0906\u092a\u0915\u0947 \u0908\u092e\u0947\u0932 \u092a\u0930 \u0928\u092f\u093e \u0915\u094b\u0921 \u092d\u0947\u091c \u0926\u093f\u092f\u093e \u0917\u092f\u093e \u0939\u0948\u0964':'A new code has been sent to your email.',true);
}
$('#otp').addEventListener('input',function(e){e.target.value=e.target.value.replace(/\D/g,'').slice(0,6);$('#dmOtpErr').classList.remove('on')});
$('#otp').addEventListener('keydown',function(e){if(e.key==='Enter')$('#otp-go').click()});
$('#otp-resend').addEventListener('click',function(){sendCode(true)});
$('#otp-back').addEventListener('click',function(){showPanel('form');hideErr()});
$('#otp-go').addEventListener('click',async function(){
  if(!/^\d{6}$/.test($('#otp').value))return otpMsg('Please enter the 6-digit code.');
  var btn=$('#otp-go');if(HorexForm.isBusy(btn))return;
  HorexForm.busy(btn,true,'Checking\u2026');
  var res=await HorexForm.request('verify_otp',{email:D.email,otp:$('#otp').value});
  HorexForm.busy(btn,false);
  if(!res.ok)return otpMsg(HorexForm.otpMessage(res.error));
  $('#dmOtpErr').classList.remove('on');
  await HorexForm.send('Free Demo',{
    name:'',contact:HorexForm.contact(D.mobile,D.email),businessName:D.biz,
    message:HorexForm.lines([['Business Name',D.biz],['What They Sell Or Do',D.what],['City',D.city],['Area',D.area],['Opening Hours',D.hours],['Website Style',D.feel||'Modern'],['Website Language',D.lang],['Photos Added',D.photos.length],['Google Maps Link',D.maps],['Old Website',D.old],['Email',D.email],['Mobile',D.mobile],['OK To Contact',D.consent]])
  });
  if(typeof gtag==='function')gtag('event','generate_lead',{form_name:'free_demo',page_location:window.location.href});
  start();
});

/* ---- masked headline + reveal ---- */
$$('.dx-mk').forEach(function(h){var t=h.textContent.trim().replace(/\s+/g,' ');h.setAttribute('aria-label',t);h.textContent='';t.split(' ').forEach(function(x,k){var o=document.createElement('span');o.className='dx-w';o.setAttribute('aria-hidden','true');var i=document.createElement('span');i.style.setProperty('--k',k);i.textContent=x;o.appendChild(i);h.appendChild(o);h.appendChild(document.createTextNode(' '))})});
var els=$$('.dx-mk,.dx-rv');
if(RM||!('IntersectionObserver' in window))els.forEach(function(e){e.classList.add('in')});
else{var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{threshold:.1,rootMargin:'0px 0px -6% 0px'});els.forEach(function(e){io.observe(e)})}


/* masks and reveal are set up above; only now do the hidden "before" states switch on */
try { document.documentElement.classList.add('dx-js'); } catch (e) { document.documentElement.classList.remove('dx-js'); }
paint('init'); knob(); window.addEventListener('resize', knob); if (document.fonts && document.fonts.ready) document.fonts.ready.then(knob);

/* coming back to this page always starts at the form */
var prevOnView = window.onView;
window.onView = function (view) {
  if (prevOnView) prevOnView(view);
  if (view === 'demo') { cancelAnimationFrame(raf); showPanel('form'); hideErr(); knob(); }
};

/* Hindi: called by the language switcher in 19-language-and-router.js (the mini website keeps the language chosen in the form) */
window.dmLang = function (hi) {
  $$('.dx-mk').forEach(function (el) {
    var en = el.getAttribute('data-en') || el.textContent;
    if (hi) {
      var h = (typeof HI !== 'undefined') && HI[en.replace(/\s+/g, ' ').trim()];
      if (h && el.getAttribute('data-hi-on') !== '1') { el.setAttribute('data-hi-on', '1'); el.removeAttribute('aria-label'); el.textContent = h; el.classList.add('in'); }
    } else if (el.getAttribute('data-hi-on') === '1') {
      el.removeAttribute('data-hi-on'); el.textContent = en; el.setAttribute('data-en', en); el.classList.add('in');
    }
  });
  knob();
};
})();
