'use strict';
const products=[
{id:'desktop',name:'Desktop',category:'personal',label:'Personalization',color:'#c7dba4',price:990,icon:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',desc:'Wallpapers, widgets and custom desktops.',free:['Static wallpapers','Basic widgets','One local profile'],premium:['Animated wallpapers','Custom widgets','Unlimited profiles']},
{id:'control',name:'Control',category:'work',label:'Productivity',color:'#e4c6a9',price:1490,icon:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h1m4 0h1m4 0h1M6 13h1m4 0h1m4 0h1M8 16h8"/>',desc:'Custom shortcuts, macros and automation.',free:['5 keyboard shortcuts','Basic actions','Local storage'],premium:['Unlimited shortcuts','Macros and action sequences','Per-app profiles']},
{id:'performance',name:'Performance',category:'system',label:'System',color:'#bfd2e5',price:1990,icon:'<path d="M3 19V5m0 14h18M6 15l4-5 4 3 6-7"/>',desc:'System monitoring and performance tuning.',free:['CPU and RAM monitor','Basic system information','Local statistics'],premium:['Automatic optimization','Gaming profiles','Detailed history']},
{id:'audio',name:'Audio',category:'personal',label:'Personalization',color:'#d9c8e9',price:1490,icon:'<path d="M3 10v4m4-8v12m5-15v18m5-15v12m4-8v4"/>',desc:'App volumes, audio devices and sound profiles.',free:['Basic volume mixer','Device switching','Volume control'],premium:['Per-app audio profiles','Equalizer','Automatic profile switching']},
{id:'connect',name:'Connect',category:'work',label:'Productivity',color:'#e3dfa6',price:1990,icon:'<rect x="2" y="4" width="13" height="10" rx="2"/><rect x="16" y="10" width="6" height="11" rx="2"/><path d="M6 17h5M8 14v3"/>',desc:'Sync files, clipboard and settings across devices.',free:['2 connected devices','Local clipboard sync','Basic file transfer'],premium:['Unlimited devices','Cloud sync','Shared profiles']}
];
const plus={id:'plus',name:'Plus',color:'#d8f383',price:4990,icon:'<path d="M12 4v16M4 12h16"/>'};
const all=[...products,plus], $=id=>document.getElementById(id);
const money=n=>new Intl.NumberFormat('en-GB',{style:'currency',currency:'HUF',maximumFractionDigits:0}).format(n);
const yearly=n=>Math.round(n*12*.8);
const cost=(p,cycle)=>cycle==='yearly'?yearly(p.price):p.price;
const byId=id=>all.find(p=>p.id===id);
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function read(key,fallback){try{const v=JSON.parse(localStorage.getItem('nilo:'+key));return v??fallback}catch{return fallback}}
function write(key,value){try{localStorage.setItem('nilo:'+key,JSON.stringify(value))}catch{}}
let cart=read('cart',[]);if(!Array.isArray(cart))cart=[];cart=cart.filter(x=>x&&byId(x.id)&&['monthly','yearly'].includes(x.cycle));
let subscriptions=read('subscriptions',[]);if(!Array.isArray(subscriptions))subscriptions=[];
let library=read('library',[]);if(!Array.isArray(library))library=[];
let filter='all',cycle='monthly',storeCycle='monthly',priceFilter='all',toastTimer;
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
const total=products.reduce((s,p)=>s+cost(p,cycle),0),price=cost(plus,cycle);
$('plus-price').innerHTML=money(price)+' <small>/ '+(cycle==='yearly'?'year':'month')+'</small>';
$('billing-note').textContent=cycle==='yearly'?money(Math.round(price/12))+' per month, billed annually':'Billed monthly. Cancel anytime.';
$('breakdown').innerHTML='<div><span>Individual subscriptions</span><s>'+money(total)+'</s></div><div><span>You save ('+Math.round((1-price/total)*100)+'%)</span><b>'+money(total-price)+'</b></div>';
}
function toast(message){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),3500)}
const modal=$('modal'),content=$('modal-content');
function show(html){content.innerHTML=html;if(!modal.open)modal.showModal();content.scrollTop=0;modal.scrollTop=0}
function title(name,sub=''){return '<h2 id="modal-title" class="modal-title">'+name+'</h2>'+(sub?'<p class="modal-sub">'+sub+'</p>':'')}
function sync(){write('cart',cart);$('count').textContent=cart.length}
function product(id){
const p=byId(id);if(!p||id==='plus')return;
show('<div class="modal-product">'+icon(p)+'<div>'+title('Nilo '+p.name,p.label+' · Windows 10 / 11')+'</div></div><p>'+p.desc+'</p><div class="plans"><div class="plan"><h3>Free</h3><strong>Free forever</strong><ul>'+p.free.map(x=>'<li>'+x+'</li>').join('')+'</ul><button class="btn secondary" data-free="'+id+'">'+(library.includes(id)?'Already in library':'Get free')+'</button></div><div class="plan premium"><h3>Premium</h3><strong>'+money(p.price)+'/mo</strong><ul>'+p.premium.map(x=>'<li>'+x+'</li>').join('')+'</ul><button class="btn primary" data-add="'+id+'" data-period="monthly">Subscribe monthly</button><button class="btn secondary" data-add="'+id+'" data-period="yearly">'+money(yearly(p.price))+'/yr · −20%</button></div></div><p class="notice">These are software concepts. Real installers and payments are not available in this demo.</p>');
}
function add(id,period){
if(!byId(id)||!['monthly','yearly'].includes(period))return;
if(id!=='plus'&&cart.some(x=>x.id==='plus')){toast('Plus already includes this app.');return}
if(subscriptions.some(x=>x.id===id&&x.renew)||id!=='plus'&&subscriptions.some(x=>x.id==='plus'&&x.renew)){toast('This plan is already active in your demo account.');return}
if(id==='plus')cart=[];
cart=cart.filter(x=>x.id!==id);cart.push({id,cycle:period});sync();toast('Nilo '+byId(id).name+' added to your cart.');showCart();
}
function totals(){
return {monthly:cart.filter(x=>x.cycle==='monthly').reduce((s,x)=>s+byId(x.id).price,0),annual:cart.filter(x=>x.cycle==='yearly').reduce((s,x)=>s+yearly(byId(x.id).price),0)}
}
function totalHTML(){const t=totals();return '<div class="cart-summary">'+(t.monthly?'<div><span>Monthly total</span><b>'+money(t.monthly)+'</b></div>':'')+(t.annual?'<div><span>Annual total</span><b>'+money(t.annual)+'</b></div>':'')+'<div><strong>Due today (demo)</strong><strong>'+money(t.monthly+t.annual)+'</strong></div></div>'}
function showCart(){
show(title('Your cart',cart.length+(cart.length===1?' subscription':' subscriptions'))+(cart.length?cart.map(x=>{const p=byId(x.id);return '<div class="cart-row">'+icon(p)+'<div><b>Nilo '+p.name+'</b><small>'+money(cost(p,x.cycle))+' / '+(x.cycle==='yearly'?'year':'month')+'</small></div><button data-remove="'+x.id+'">Remove</button></div>'}).join('')+totalHTML()+'<button class="btn primary full" data-open="checkout">Proceed to checkout ↗</button><p class="notice">Prices are illustrative and inclusive of tax.</p>':'<p>Your cart is empty.</p><button class="btn primary full" data-browse>Browse apps ↗</button>'));
}
function checkout(){
if(!cart.length)return showCart();
show(title('Checkout','Review your selected subscriptions.')+totalHTML()+'<div class="notice">This is an educational demo. Do not enter real payment or personal information. No charge will be made.</div><form class="stack" id="checkout-form"><label>Demo customer name<input required value="Sample Customer" maxlength="80"></label><label>Demo email<input type="email" required value="demo@example.com"></label><label>Payment method<select><option>Simulated payment (no real charge)</option></select></label><label class="checkline"><input type="checkbox" required> I understand this is a simulated purchase, not a real subscription.</label><button class="btn primary full" type="submit">Place demo order ↗</button><button type="button" class="text-button" data-open="cart">Back to cart</button></form>');
}
function account(){
const owned=library.filter(id=>products.some(p=>p.id===id));
show(title('Nilo account','Local demo account · no real sign-in')+'<h3>My subscriptions</h3>'+(subscriptions.length?subscriptions.filter(x=>byId(x.id)).map(x=>'<div class="cart-row">'+icon(byId(x.id))+'<div><b>Nilo '+byId(x.id).name+'</b><small>'+money(cost(byId(x.id),x.cycle))+' / '+(x.cycle==='yearly'?'year':'month')+' · '+(x.renew?'Active · auto-renewing':'Auto-renewal off')+'</small></div><button data-renew="'+x.id+'">'+(x.renew?'Cancel renewal':'Resume renewal')+'</button></div>').join(''):'<p class="modal-sub">You have no subscriptions yet.</p>')+'<h3 style="margin-top:20px">Free app library</h3>'+(owned.length?owned.map(id=>'<div class="cart-row">'+icon(byId(id))+'<div><b>Nilo '+byId(id).name+'</b><small>Free · preview</small></div><button data-product="'+id+'">View app</button></div>').join(''):'<p class="modal-sub">Get free apps from the store to build your library.</p>')+'<p class="notice">Your demo account data is stored only in this browser.</p><button class="text-button" data-reset>Reset demo data</button>');
}
function contact(){show(title('Contact support','How can we help?')+'<p class="notice">Demo form only; messages are not sent.</p><form class="stack" id="contact-form"><label>Topic<select><option>General question</option><option>Subscription</option><option>Technical support</option></select></label><label>Message<textarea required maxlength="500" placeholder="Demo message"></textarea></label><button class="btn primary" type="submit">Submit demo message ↗</button></form>')}
function legal(type){
show('<div class="legal">'+title(type==='privacy'?'Privacy policy':'Terms of service','Educational demo — not a binding legal document')+(type==='privacy'?'<h3>Local data</h3><p>Cart, demo library and subscription state remain in browser storage. Form data is not transmitted.</p><h3>Deletion</h3><p>You can delete demo data from My account. Do not provide real personal or payment information.</p>':'<h3>Service</h3><p>Nilo is a fictional school project. The software cannot be downloaded or purchased.</p><h3>Subscription</h3><p>Orders and renewals are simulated. No contract or charge is created.</p><h3>Production use</h3><p>A real launch requires legal, payment, privacy and billing infrastructure.</p>')+'</div>');
}
function open(type){({cart:showCart,checkout,account,contact,privacy:()=>legal('privacy'),terms:()=>legal('terms')}[type]||(()=>{}))()}
$('promo-apps').innerHTML=products.map(p=>icon(p)).join('');
$('search').addEventListener('input',render);
$('search').addEventListener('keydown',e=>{if(e.key==='Enter')location.hash='products'});
$('sort').addEventListener('change',render);
document.querySelectorAll('[name="price-filter"]').forEach(x=>x.addEventListener('change',()=>{priceFilter=x.value;render()}));
$('clear-filters').addEventListener('click',()=>{$('search').value='';$('sort').value='featured';priceFilter='all';document.querySelector('[name="price-filter"][value="all"]').checked=true;storeCycle='monthly';document.querySelectorAll('[data-store-cycle]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.storeCycle==='monthly')));setCategory('all')});
document.querySelectorAll('#nav a[href="#products"]').forEach(x=>x.addEventListener('click',()=>setCategory(x.dataset.shopCategory||'all')));
$('menu').addEventListener('click',()=>{const state=$('nav').classList.toggle('open');$('menu').setAttribute('aria-expanded',state)});
$('nav').addEventListener('click',()=>{$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false')});
$('close').addEventListener('click',()=>modal.close());
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
$('plus-add').addEventListener('click',()=>add('plus',cycle));
document.addEventListener('click',e=>{
const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.filter){setCategory(d.filter)}
else if(d.storeCycle){storeCycle=d.storeCycle;document.querySelectorAll('[data-store-cycle]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()}
else if(d.cycle){cycle=d.cycle;document.querySelectorAll('[data-cycle]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));renderPrice()}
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
if(e.target.id==='checkout-form'){e.preventDefault();if(!cart.length)return;const ids=cart.map(x=>x.id);if(ids.includes('plus'))subscriptions=[];subscriptions=subscriptions.filter(x=>!ids.includes(x.id)).concat(cart.map(x=>({...x,renew:true})));write('subscriptions',subscriptions);cart=[];sync();show(title('Demo order complete!','No real charge was made.')+'<p>Your subscriptions are now in your local demo account.</p><button class="btn primary full" data-open="account">View my account ↗</button>')}
if(e.target.id==='contact-form'){e.preventDefault();show(title('Demo message submitted','The form works, but no message was sent.'));toast('Form test successful.')}
});
sync();render();renderPrice();
