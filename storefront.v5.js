'use strict';
const products=[
{id:'desktop',name:'Desktop',category:'personal',label:'Personalization',color:'#c7dba4',price:990,icon:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',desc:'Wallpapers, widgets and custom desktops.',free:['Static wallpapers','Basic widgets','One local profile'],premium:['Animated wallpapers','Custom widgets','Unlimited profiles']},
{id:'control',name:'Control',category:'work',label:'Productivity',color:'#e4c6a9',price:1490,icon:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h1m4 0h1m4 0h1M6 13h1m4 0h1m4 0h1M8 16h8"/>',desc:'Custom shortcuts, macros and automation.',free:['5 keyboard shortcuts','Basic actions','Local storage'],premium:['Unlimited shortcuts','Macros and action sequences','Per-app profiles']},
{id:'performance',name:'Performance',category:'system',label:'System',color:'#bfd2e5',price:1990,icon:'<path d="M3 19V5m0 14h18M6 15l4-5 4 3 6-7"/>',desc:'System monitoring and performance tuning.',free:['CPU and RAM monitor','Basic system information','Local statistics'],premium:['Automatic optimization','Gaming profiles','Detailed history']},
{id:'audio',name:'Audio',category:'personal',label:'Personalization',color:'#d9c8e9',price:1490,icon:'<path d="M3 10v4m4-8v12m5-15v18m5-15v12m4-8v4"/>',desc:'App volumes, audio devices and sound profiles.',free:['Basic volume mixer','Device switching','Volume control'],premium:['Per-app audio profiles','Equalizer','Automatic profile switching']},
{id:'connect',name:'Connect',category:'work',label:'Productivity',color:'#e3dfa6',price:1990,icon:'<rect x="2" y="4" width="13" height="10" rx="2"/><rect x="16" y="10" width="6" height="11" rx="2"/><path d="M6 17h5M8 14v3"/>',desc:'Sync files, clipboard and settings across devices.',free:['2 connected devices','Local clipboard sync','Basic file transfer'],premium:['Unlimited devices','Cloud sync','Shared profiles']}
,
{"id":"cursor","name":"Cursor","category":"personal","label":"Personalization","color":"#c8d9d4","price":790,"icon":"<path d=\"m5 3 14 12-7 1-3 6Z\"/>","desc":"Custom cursors and pointer effects.","free":["Cursor themes","Pointer size","Basic effects"],"premium":["Animated cursors","Custom effects","Per-app themes"],"preview":[["Cursor","Glass"],["Trail","Enabled"],["Theme","Mint"]]},
{"id":"focus","name":"Focus","category":"work","label":"Productivity","color":"#d6d5f1","price":990,"icon":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>","desc":"Focus timers and distraction blocking.","free":["Focus timer","Daily sessions","Basic reminders"],"premium":["App blocking","Schedules","Focus statistics"],"preview":[["Focus session","25:00"],["Distractions","Blocked"],["Sessions today","4"]]},
{"id":"capture","name":"Capture","category":"work","label":"Productivity","color":"#e9c2b6","price":1290,"icon":"<path d=\"M4 8V4h4m8 0h4v4m0 8v4h-4m-8 0H4v-4\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","desc":"Screenshots, annotations and screen recording.","free":["Screenshots","Basic annotation","Local export"],"premium":["Screen recording","OCR","Custom capture presets"],"preview":[["Region","Selected"],["Format","PNG"],["Recording","Ready"]]},
{"id":"clipboard","name":"Clipboard","category":"work","label":"Productivity","color":"#b9dbe3","price":990,"icon":"<rect x=\"5\" y=\"5\" width=\"14\" height=\"16\" rx=\"2\"/><rect x=\"9\" y=\"2\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M9 11h6m-6 4h6\"/>","desc":"Searchable clipboard history and snippets.","free":["20 clipboard items","Search history","Pinned snippets"],"premium":["Unlimited history","Snippet templates","Encrypted sync"],"preview":[["Recent items","128"],["Pinned","8"],["Quick paste","Ready"]]},
{"id":"workspace","name":"Workspace","category":"personal","label":"Personalization","color":"#cdd9f0","price":1490,"icon":"<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M12 3v18M3 12h9\"/>","desc":"Save and restore window layouts.","free":["Two layouts","Window snapping","Manual restore"],"premium":["Unlimited layouts","Multi-monitor profiles","Automatic restore"],"preview":[["Layout","Studio"],["Displays","2"],["Windows","6"]]},
{"id":"storage","name":"Storage","category":"system","label":"System","color":"#e2d4b8","price":1490,"icon":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 14h18m-5 2h2\"/>","desc":"Visualize disk usage and find duplicate files.","free":["Disk usage","Large file scan","Manual cleanup"],"premium":["Duplicate detection","Scheduled scans","Advanced filters"],"preview":[["Available","184 GB"],["Duplicates","2.4 GB"],["Scan","Complete"]]},
{"id":"backup","name":"Backup","category":"system","label":"System","color":"#d2e4c4","price":1990,"icon":"<path d=\"M4 14a8 8 0 1 1 3 5M4 14V7m0 7h7\"/><path d=\"m9 12 3 3 5-6\"/>","desc":"Automatic backups and file version history.","free":["Manual backups","Local destination","Basic restore"],"premium":["Scheduled backups","Version history","Multiple destinations"],"preview":[["Last backup","Today"],["Next run","22:00"],["Status","Protected"]]},
{"id":"network","name":"Network","category":"system","label":"System","color":"#c3d6e9","price":1290,"icon":"<path d=\"M3 9a14 14 0 0 1 18 0M6 13a9 9 0 0 1 12 0m-9 4a4 4 0 0 1 6 0\"/><circle cx=\"12\" cy=\"21\" r=\"1\"/>","desc":"Monitor network usage and connection quality.","free":["Live traffic","Connection status","Speed history"],"premium":["Per-app traffic","Latency alerts","Detailed reports"],"preview":[["Download","94 Mbps"],["Latency","12 ms"],["Apps online","8"]]},
{"id":"launcher","name":"Launcher","category":"personal","label":"Personalization","color":"#e6c6d6","price":990,"icon":"<circle cx=\"10\" cy=\"10\" r=\"6\"/><path d=\"m14 14 6 6M8 10h4\"/>","desc":"A fast launcher for apps, files and commands.","free":["App search","File search","Quick launch"],"premium":["Custom commands","Plugins","Search profiles"],"preview":[["Search","Design"],["Results","12"],["Quick action","Open"]]},
{"id":"power","name":"Power","category":"system","label":"System","color":"#e5dfa4","price":1490,"icon":"<rect x=\"3\" y=\"6\" width=\"16\" height=\"12\" rx=\"2\"/><path d=\"M19 10h2v4h-2m-8-6-3 5h4l-3 4\"/>","desc":"Battery insights and custom power profiles.","free":["Battery status","Power overview","Basic profiles"],"premium":["Automatic switching","Battery history","Advanced schedules"],"preview":[["Battery","86%"],["Profile","Balanced"],["Runtime","5h 24m"]]}
];
const plus={id:'plus',name:'Plus',color:'#d8f383',price:4990,icon:'<path d="M12 4v16M4 12h16"/>'};
const tiers=[{id:'plus5',name:'Plus 5',limit:5,discount:25},{id:'plus10',name:'Plus 10',limit:10,discount:35},{id:'plus15',name:'Plus All',limit:15,discount:45}].map(t=>({...t,color:plus.color,icon:plus.icon,price:0}));
const isBundle=id=>tiers.some(t=>t.id===id)||id==='plus';
const all=[...products,plus,...tiers], $=id=>document.getElementById(id);
const money=n=>new Intl.NumberFormat('en-GB',{style:'currency',currency:'HUF',maximumFractionDigits:0}).format(n);
const yearly=n=>Math.round(n*12*.8);
const cost=(p,cycle)=>cycle==='yearly'?yearly(p.price):p.price;
const byId=id=>all.find(p=>p.id===id);
const bundleApps=x=>x.id==='plus'?products.slice(0,5).map(p=>p.id):isBundle(x.id)?(Array.isArray(x.apps)?x.apps:[]):[x.id];
const bundleTotal=(ids,period)=>ids.reduce((sum,id)=>sum+cost(byId(id),period),0);
const itemPrice=x=>tiers.some(t=>t.id===x.id)?Math.round(bundleTotal(bundleApps(x),x.cycle)*(100-byId(x.id).discount)/100):cost(byId(x.id),x.cycle);
const bundleDescription=x=>isBundle(x.id)?'<small class="bundle-items">'+bundleApps(x).map(id=>byId(id)?.name||'').join(', ')+'</small>':'';
const validItem=x=>x&&byId(x.id)&&['monthly','yearly'].includes(x.cycle)&&(!tiers.some(t=>t.id===x.id)||(Array.isArray(x.apps)&&new Set(x.apps).size===x.apps.length&&x.apps.length===byId(x.id).limit&&x.apps.every(id=>products.some(p=>p.id===id))));
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function read(key,fallback){try{const v=JSON.parse(localStorage.getItem('nilo:'+key));return v??fallback}catch{return fallback}}
function write(key,value){try{localStorage.setItem('nilo:'+key,JSON.stringify(value))}catch{}}
let cart=read('cart',[]);if(!Array.isArray(cart))cart=[];cart=cart.filter(validItem);
let subscriptions=read('subscriptions',[]);if(!Array.isArray(subscriptions))subscriptions=[];subscriptions=subscriptions.filter(validItem);
let library=read('library',[]);if(!Array.isArray(library))library=[];
let filter='all',cycle='monthly',storeCycle='monthly',priceFilter='all',toastTimer,bundleTier=null,bundleSelection=[];
const svg=p=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+p.icon+'</svg>';
const icon=p=>'<span class="app-icon" style="--app:'+p.color+'">'+svg(p)+'</span>';
const lines=items=>items.map(([a,b])=>'<div class="mock-line">'+a+'<b>'+b+'</b></div>').join('');
function mock(p){
let inner='';
switch(p.id){
case 'desktop':inner='<div class="mock-wall">12:48 <small>✳</small></div>'+lines([['Workspace','Moss']]);break;
case 'control':inner=lines([['Launch workspace','Ctrl + Alt + W'],['Quick capture','Ctrl + Shift + S'],['Focus mode','Alt + F']]);break;
case 'performance':inner='<div class="mock-chart">'+[22,57,38,78,61,92,42,58,32,70].map(h=>'<i style="height:'+h+'%"></i>').join('')+'</div>'+lines([['CPU','24%'],['Memory','38%']]);break;
case 'audio':inner=lines([['System','70% ━━━'],['Spotify','42% ━━'],['Browser','85% ━━━━']]);break;
case 'connect':inner=lines([['◈ Desktop','Online'],['▣ Laptop','Synced'],['Clipboard','Up to date']]);break;
default:inner=lines(p.preview||[]);
}
return '<div class="mock"><div class="mock-top"><span>nilo / '+p.name.toLowerCase()+'</span><span>● ● ●</span></div>'+inner+'</div>';
}
function setCategory(next){
filter=next;
document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.filter===next)));
document.querySelectorAll('#nav a').forEach(x=>x.classList.toggle('nav-current',next==='all'?!x.dataset.shopCategory&&x.getAttribute('href')==='#products':x.dataset.shopCategory===next));
render();
}
function render(){
const q=$('search').value.toLocaleLowerCase('en').trim();
const list=products.filter(p=>(filter==='all'||p.category===filter)&&('nilo '+p.name+' '+p.desc+' '+p.label).toLocaleLowerCase('en').includes(q)&&(priceFilter==='all'||(priceFilter==='low'?p.price<1500:p.price>=1500)));
const sort=$('sort').value;
if(sort==='price-low')list.sort((a,b)=>a.price-b.price);
if(sort==='price-high')list.sort((a,b)=>b.price-a.price);
if(sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name));
$('results-count').textContent=list.length+(list.length===1?' product':' products');
$('catalog').innerHTML=list.map(p=>'<article class="product" style="--app:'+p.color+'"><button class="product-art" data-product="'+p.id+'" aria-label="View Nilo '+p.name+'"><span class="art-number">WINDOWS APP</span>'+mock(p)+'</button><div class="product-body"><div class="product-title">'+icon(p)+'<div><button class="product-name" data-product="'+p.id+'">Nilo '+p.name+'</button><small>'+p.label+'</small></div></div><p>'+p.desc+'</p><div class="product-pricing"><span>Premium</span><strong>'+money(cost(p,storeCycle))+' <small>/ '+(storeCycle==='yearly'?'year':'month')+'</small></strong></div><div class="product-actions"><button class="btn secondary" data-free="'+p.id+'">'+(library.includes(p.id)?'In library':'Get free')+'</button><button class="btn primary" data-add="'+p.id+'" data-period="'+storeCycle+'">Add to cart</button></div><button class="details-link" data-product="'+p.id+'">View product details →</button></div></article>').join('')||'<div class="no-results"><b>No products found</b><p>Try a different search or reset your filters.</p></div>';
}
function renderPrice(){
$('tier-grid').innerHTML=tiers.map(t=>{
const cheapest=[...products].sort((a,b)=>a.price-b.price).slice(0,t.limit).map(p=>p.id);
const starting=Math.round(bundleTotal(cheapest,cycle)*(100-t.discount)/100);
return '<article class="tier-card '+(t.limit===10?'tier-featured':'')+'"><div class="tier-top"><span>NILO '+(t.limit===15?'PLUS ALL':'PLUS '+t.limit)+'</span><span class="tier-discount">'+t.discount+'% off</span></div><h3>'+t.limit+' apps</h3><p>'+(t.limit===15?'The entire collection':'Choose any '+t.limit+' apps')+'</p><div class="tier-price"><small>'+(t.limit===15?'':'From ')+'</small>'+money(starting)+'<span> / '+(cycle==='yearly'?'year':'month')+'</span></div><button class="btn primary full" data-tier="'+t.id+'">'+(t.limit===15?'Get all apps':'Build your bundle')+' →</button></article>'
}).join('');
}
function chooseBundle(id){
const tier=byId(id);if(!tier||!tiers.includes(tier))return;
bundleTier=id;bundleSelection=tier.limit===products.length?products.map(p=>p.id):[];
showBundle();
}
function showBundle(){
const t=byId(bundleTier),n=bundleSelection.length,total=bundleTotal(bundleSelection,cycle),discounted=Math.round(total*(100-t.discount)/100);
show(title('Build your '+t.name+' bundle','Choose '+t.limit+' apps · '+t.discount+'% off individual Premium prices')+
'<div class="bundle-progress"><b>'+n+' / '+t.limit+' selected</b><div><i style="width:'+100*n/t.limit+'%"></i></div></div><div class="bundle-picker">'+products.map(p=>'<label class="bundle-option">'+icon(p)+'<span><b>Nilo '+p.name+'</b><small>'+money(cost(p,cycle))+'</small></span><input type="checkbox" data-bundle-app="'+p.id+'" '+(bundleSelection.includes(p.id)?'checked':'')+' '+(n>=t.limit&&!bundleSelection.includes(p.id)?'disabled':'')+'></label>').join('')+'</div><div class="cart-summary"><div><span>Individual price</span><s>'+money(total)+'</s></div><div><span>You save</span><b>'+money(total-discounted)+'</b></div><div><strong>Bundle / '+(cycle==='yearly'?'year':'month')+'</strong><strong>'+money(discounted)+'</strong></div></div><button class="btn primary full" data-bundle-confirm '+(n!==t.limit?'disabled':'')+'>Add bundle to cart</button>');
}
function toast(message){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),3500)}
const modal=$('modal'),content=$('modal-content');
function show(html){content.innerHTML=html;if(!modal.open)modal.showModal();content.scrollTop=0;modal.scrollTop=0}
function title(name,sub=''){return '<h2 id="modal-title" class="modal-title">'+name+'</h2>'+(sub?'<p class="modal-sub">'+sub+'</p>':'')}
function sync(){write('cart',cart);$('count').textContent=cart.length}
function product(id){
const p=byId(id);if(!p||isBundle(id))return;
show('<div class="modal-product">'+icon(p)+'<div>'+title('Nilo '+p.name,p.label+' · Windows 10 / 11')+'</div></div><p>'+p.desc+'</p><div class="plans"><div class="plan"><h3>Free</h3><strong>Free forever</strong><ul>'+p.free.map(x=>'<li>'+x+'</li>').join('')+'</ul><button class="btn secondary" data-free="'+id+'">'+(library.includes(id)?'Already in library':'Get free')+'</button></div><div class="plan premium"><h3>Premium</h3><strong>'+money(p.price)+'/mo</strong><ul>'+p.premium.map(x=>'<li>'+x+'</li>').join('')+'</ul><button class="btn primary" data-add="'+id+'" data-period="monthly">Subscribe monthly</button><button class="btn secondary" data-add="'+id+'" data-period="yearly">'+money(yearly(p.price))+'/yr · −20%</button></div></div><p class="notice">These are software concepts. Real installers and payments are not available in this demo.</p>');
}
function add(id,period,apps){
const item={id,cycle:period,...(apps?{apps:[...apps]}:{})};
if(!validItem(item))return;
const selected=bundleApps(item);
if(subscriptions.some(x=>bundleApps(x).some(a=>selected.includes(a)))){toast('Some selected apps already have a subscription in your account.');return}
if(isBundle(id)&&cart.some(x=>isBundle(x.id)&&x.id!==id)){cart=cart.filter(x=>!isBundle(x.id))}
if(!isBundle(id)&&cart.some(x=>isBundle(x.id)&&bundleApps(x).includes(id))){toast('Your bundle already includes this app.');return}
cart=cart.filter(x=>x.id!==id&&!(isBundle(id)&&selected.includes(x.id)));cart.push(item);
sync();toast('Nilo '+byId(id).name+' added to your cart.');showCart();
}
function totals(){
return {monthly:cart.filter(x=>x.cycle==='monthly').reduce((s,x)=>s+itemPrice(x),0),annual:cart.filter(x=>x.cycle==='yearly').reduce((s,x)=>s+itemPrice(x),0)}
}
function totalHTML(){const t=totals();return '<div class="cart-summary">'+(t.monthly?'<div><span>Monthly total</span><b>'+money(t.monthly)+'</b></div>':'')+(t.annual?'<div><span>Annual total</span><b>'+money(t.annual)+'</b></div>':'')+'<div><strong>Due today (demo)</strong><strong>'+money(t.monthly+t.annual)+'</strong></div></div>'}
function showCart(){
show(title('Your cart',cart.length+(cart.length===1?' subscription':' subscriptions'))+(cart.length?cart.map(x=>{const p=byId(x.id);return '<div class="cart-row">'+icon(p)+'<div><b>Nilo '+p.name+'</b><small>'+money(itemPrice(x))+' / '+(x.cycle==='yearly'?'year':'month')+'</small>'+bundleDescription(x)+'</div><button data-remove="'+x.id+'">Remove</button></div>'}).join('')+totalHTML()+'<button class="btn primary full" data-open="checkout">Proceed to checkout ↗</button><p class="notice">Prices are illustrative and inclusive of tax.</p>':'<p>Your cart is empty.</p><button class="btn primary full" data-browse>Browse apps ↗</button>'));
}
function checkout(){
if(!cart.length)return showCart();
show(title('Checkout','Review your selected subscriptions.')+totalHTML()+'<div class="notice">This is an educational demo. Do not enter real payment or personal information. No charge will be made.</div><form class="stack" id="checkout-form"><label>Demo customer name<input required value="Sample Customer" maxlength="80"></label><label>Demo email<input type="email" required value="demo@example.com"></label><label>Payment method<select><option>Simulated payment (no real charge)</option></select></label><label class="checkline"><input type="checkbox" required> I understand this is a simulated purchase, not a real subscription.</label><button class="btn primary full" type="submit">Place demo order ↗</button><button type="button" class="text-button" data-open="cart">Back to cart</button></form>');
}
function account(){
const owned=library.filter(id=>products.some(p=>p.id===id));
show(title('Nilo account','Local demo account · no real sign-in')+'<h3>My subscriptions</h3>'+(subscriptions.length?subscriptions.filter(x=>byId(x.id)).map(x=>'<div class="cart-row">'+icon(byId(x.id))+'<div><b>Nilo '+byId(x.id).name+'</b><small>'+money(itemPrice(x))+' / '+(x.cycle==='yearly'?'year':'month')+' · '+(x.renew?'Active · auto-renewing':'Auto-renewal off')+'</small>'+bundleDescription(x)+'</div><button data-renew="'+x.id+'">'+(x.renew?'Cancel renewal':'Resume renewal')+'</button></div>').join(''):'<p class="modal-sub">You have no subscriptions yet.</p>')+'<h3 style="margin-top:20px">Free app library</h3>'+(owned.length?owned.map(id=>'<div class="cart-row">'+icon(byId(id))+'<div><b>Nilo '+byId(id).name+'</b><small>Free · preview</small></div><button data-product="'+id+'">View app</button></div>').join(''):'<p class="modal-sub">Get free apps from the store to build your library.</p>')+'<p class="notice">Your demo account data is stored only in this browser.</p><button class="text-button" data-reset>Reset demo data</button>');
}
function contact(){show(title('Contact support','How can we help?')+'<p class="notice">Demo form only; messages are not sent.</p><form class="stack" id="contact-form"><label>Topic<select><option>General question</option><option>Subscription</option><option>Technical support</option></select></label><label>Message<textarea required maxlength="500" placeholder="Demo message"></textarea></label><button class="btn primary" type="submit">Submit demo message ↗</button></form>')}
function legal(type){
show('<div class="legal">'+title(type==='privacy'?'Privacy policy':'Terms of service','Educational demo — not a binding legal document')+(type==='privacy'?'<h3>Local data</h3><p>Cart, demo library and subscription state remain in browser storage. Form data is not transmitted.</p><h3>Deletion</h3><p>You can delete demo data from My account. Do not provide real personal or payment information.</p>':'<h3>Service</h3><p>Nilo is a fictional school project. The software cannot be downloaded or purchased.</p><h3>Subscription</h3><p>Orders and renewals are simulated. No contract or charge is created.</p><h3>Production use</h3><p>A real launch requires legal, payment, privacy and billing infrastructure.</p>')+'</div>');
}
function open(type){({cart:showCart,checkout,account,contact,privacy:()=>legal('privacy'),terms:()=>legal('terms')}[type]||(()=>{}))()}
$('promo-apps').innerHTML=products.slice(0,5).map(p=>icon(p)).join('');
$('search').addEventListener('input',render);
$('search').addEventListener('keydown',e=>{if(e.key==='Enter')location.hash='products'});
$('sort').addEventListener('change',render);
document.querySelectorAll('[name="price-filter"]').forEach(x=>x.addEventListener('change',()=>{priceFilter=x.value;render()}));
$('clear-filters').addEventListener('click',()=>{$('search').value='';$('sort').value='featured';updateSort();priceFilter='all';document.querySelector('[name="price-filter"][value="all"]').checked=true;storeCycle='monthly';document.querySelectorAll('[data-store-cycle]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.storeCycle==='monthly')));setCategory('all')});
document.querySelectorAll('#nav a[href="#products"]').forEach(x=>x.addEventListener('click',()=>setCategory(x.dataset.shopCategory||'all')));
$('menu').addEventListener('click',()=>{const state=$('nav').classList.toggle('open');$('menu').setAttribute('aria-expanded',state)});
$('nav').addEventListener('click',()=>{$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false')});
$('close').addEventListener('click',()=>modal.close());
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
const sortLabels={featured:'Featured','price-low':'Price: low to high','price-high':'Price: high to low',name:'Name: A–Z'};
function updateSort(){ $('sort-label').textContent=sortLabels[$('sort').value];document.querySelectorAll('[data-sort]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.sort===$('sort').value)));render() }
$('sort-menu').addEventListener('keydown',e=>{if(e.key==='Escape'){$('sort-menu').open=false;$('sort-menu').querySelector('summary').focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('#sort-menu'))$('sort-menu').open=false});
document.addEventListener('change',e=>{if(e.target.dataset.bundleApp){const id=e.target.dataset.bundleApp,t=byId(bundleTier);if(e.target.checked&&bundleSelection.length<t.limit&&!bundleSelection.includes(id))bundleSelection.push(id);if(!e.target.checked)bundleSelection=bundleSelection.filter(x=>x!==id);showBundle();const next=document.querySelector('[data-bundle-app="'+id+'"]');if(next)next.focus()}});
document.addEventListener('click',e=>{
const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.filter){setCategory(d.filter)}
else if(d.storeCycle){storeCycle=d.storeCycle;document.querySelectorAll('[data-store-cycle]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()}
else if(d.cycle){cycle=d.cycle;document.querySelectorAll('[data-cycle]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));renderPrice()}
else if(d.sort){$('sort').value=d.sort;updateSort();$('sort-menu').open=false;$('sort-menu').querySelector('summary').focus()}
else if(d.tier)chooseBundle(d.tier);
else if('bundleConfirm'in d){const t=byId(bundleTier);if(bundleSelection.length===t.limit)add(bundleTier,cycle,bundleSelection)}
else if(d.product)product(d.product);
else if(d.open)open(d.open);
else if(d.add)add(d.add,d.period);
else if(d.remove){cart=cart.filter(x=>x.id!==d.remove);sync();showCart()}
else if(d.free){if(!library.includes(d.free)){library.push(d.free);write('library',library);toast('Added to your free app library.');render()}account()}
else if(d.renew){subscriptions=subscriptions.map(x=>x.id===d.renew?{...x,renew:!x.renew}:x);write('subscriptions',subscriptions);account();toast('Renewal preference saved.')}
else if('browse'in d){modal.close();location.hash='products'}
else if('reset'in d){if(confirm('Clear your local demo subscriptions, library and cart?')){cart=[];subscriptions=[];library=[];sync();write('subscriptions',[]);write('library',[]);render();account();toast('Demo data cleared.')}}
});
document.addEventListener('submit',e=>{
if(e.target.id==='checkout-form'){e.preventDefault();if(!cart.length)return;const ids=cart.map(x=>x.id);subscriptions=subscriptions.filter(x=>!ids.includes(x.id)).concat(cart.map(x=>({...x,renew:true})));write('subscriptions',subscriptions);cart=[];sync();show(title('Demo order complete!','No real charge was made.')+'<p>Your subscriptions are now in your local demo account.</p><button class="btn primary full" data-open="account">View my account ↗</button>')}
if(e.target.id==='contact-form'){e.preventDefault();show(title('Demo message submitted','The form works, but no message was sent.'));toast('Form test successful.')}
});
sync();updateSort();renderPrice();
