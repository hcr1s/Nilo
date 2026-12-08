'use strict';
const products=[
{id:'desktop',name:'Desktop',category:'personal',label:'Testreszabás',color:'#c7dba4',price:990,icon:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',desc:'Alakítsd saját térré az asztalod. Widgetek, hátterek és személyes munkakörnyezet.',free:['Statikus hátterek','Alap widgetek','Egy helyi profil'],premium:['Animált hátterek','Egyedi widgetek','Korlátlan profil']},
{id:'control',name:'Control',category:'work',label:'Produktivitás',color:'#e4c6a9',price:1490,icon:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h1m4 0h1m4 0h1M6 13h1m4 0h1m4 0h1M8 16h8"/>',desc:'A kedvenc műveleteid egyetlen mozdulattal. Billentyűparancsok és automatizáció.',free:['5 billentyűparancs','Alap műveletek','Helyi mentés'],premium:['Korlátlan parancs','Makrók és műveletsorok','Alkalmazásonkénti profil']},
{id:'performance',name:'Performance',category:'system',label:'Rendszer',color:'#bfd2e5',price:1990,icon:'<path d="M3 19V5m0 14h18M6 15l4-5 4 3 6-7"/>',desc:'Lásd, mi történik a háttérben, és finomhangold a géped teljesítményét.',free:['CPU és RAM monitor','Alap rendszeradatok','Helyi statisztikák'],premium:['Automatikus optimalizálás','Játékprofilok','Részletes előzmények']},
{id:'audio',name:'Audio',category:'personal',label:'Testreszabás',color:'#d9c8e9',price:1490,icon:'<path d="M3 10v4m4-8v12m5-15v18m5-15v12m4-8v4"/>',desc:'A hangzás, amit szeretsz. Kezeld a hangerőt és a profilokat egyetlen felületen.',free:['Alap hangkeverő','Eszközváltás','Hangerőszabályzás'],premium:['Alkalmazásprofilok','Hangszínszabályzó','Automatikus profilváltás']},
{id:'connect',name:'Connect',category:'work',label:'Produktivitás',color:'#e3dfa6',price:1990,icon:'<rect x="2" y="4" width="13" height="10" rx="2"/><rect x="16" y="10" width="6" height="11" rx="2"/><path d="M6 17h5M8 14v3"/>',desc:'Folytasd ott, ahol abbahagytad. Fájlok, vágólap és beállítások az eszközeiden.',free:['2 összekapcsolt eszköz','Helyi vágólap','Alap fájlátvitel'],premium:['Korlátlan eszköz','Felhőszinkronizáció','Közös profilok']}
];
const plus={id:'plus',name:'Plus',color:'#d8f383',price:4990,icon:'<path d="M12 4v16M4 12h16"/>'};
const all=[...products,plus], $=id=>document.getElementById(id);
const money=n=>new Intl.NumberFormat('hu-HU',{style:'currency',currency:'HUF',maximumFractionDigits:0}).format(n);
const yearly=n=>Math.round(n*12*.8);
const cost=(p,cycle)=>cycle==='yearly'?yearly(p.price):p.price;
const byId=id=>all.find(p=>p.id===id);
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function read(key,fallback){try{const v=JSON.parse(localStorage.getItem('nilo:'+key));return v??fallback}catch{return fallback}}
function write(key,value){try{localStorage.setItem('nilo:'+key,JSON.stringify(value))}catch{}}
let cart=read('cart',[]);if(!Array.isArray(cart))cart=[];cart=cart.filter(x=>x&&byId(x.id)&&['monthly','yearly'].includes(x.cycle));
let subscriptions=read('subscriptions',[]);if(!Array.isArray(subscriptions))subscriptions=[];
let library=read('library',[]);if(!Array.isArray(library))library=[];
let filter='all',cycle='monthly',toastTimer;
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
function render(){
const q=$('search').value.toLocaleLowerCase('hu').trim();
const list=products.filter(p=>(filter==='all'||p.category===filter||(filter==='system'&&p.id==='audio'))&&('nilo '+p.name+' '+p.desc+' '+p.label).toLocaleLowerCase('hu').includes(q));
$('catalog').innerHTML=list.map(p=>'<article class="product" style="--app:'+p.color+'"><div class="product-art"><span class="art-number">APP / 0'+(products.indexOf(p)+1)+'</span>'+mock(p)+'</div><div class="product-body"><div class="product-title">'+icon(p)+'<div><h3>Nilo '+p.name+'</h3><small>'+p.label+'</small></div></div><p>'+p.desc+'</p><div class="product-foot"><div><strong>Ingyenes</strong><small>Premium: '+money(p.price)+'/hó</small></div><button data-product="'+p.id+'">Részletek ↗</button></div></div></article>').join('')+(filter==='all'&&!q?'<article class="product bundle"><div class="eyebrow">MINDEN EGYBEN / 06</div><div><div class="plus-logo">nilo<span>+</span></div><h3>Öt app. Egy előfizetés.</h3><p>Az összes prémium funkció egyetlen csomagban.</p></div><a class="btn" href="#plus">Fedezd fel a Plus-t ↗</a></article>':'')||'<div class="no-results">Nincs találat. Próbálj más keresést!</div>';
}
function renderPrice(){
const total=products.reduce((s,p)=>s+cost(p,cycle),0),price=cost(plus,cycle);
$('plus-price').innerHTML=money(price)+' <small>/ '+(cycle==='yearly'?'év':'hó')+'</small>';
$('billing-note').textContent=cycle==='yearly'?money(Math.round(price/12))+' havonta, egy összegben számlázva':'Havonta számlázva, rugalmas előfizetés.';
$('breakdown').innerHTML='<div><span>Külön előfizetések</span><s>'+money(total)+'</s></div><div><span>Megtakarítás ('+Math.round((1-price/total)*100)+'%)</span><b>'+money(total-price)+'</b></div>';
}
function toast(message){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),3500)}
const modal=$('modal'),content=$('modal-content');
function show(html){content.innerHTML=html;if(!modal.open)modal.showModal();content.scrollTop=0;modal.scrollTop=0}
function title(name,sub=''){return '<h2 id="modal-title" class="modal-title">'+name+'</h2>'+(sub?'<p class="modal-sub">'+sub+'</p>':'')}
function sync(){write('cart',cart);$('count').textContent=cart.length}
function product(id){
const p=byId(id);if(!p||id==='plus')return;
show('<div class="modal-product">'+icon(p)+'<div>'+title('Nilo '+p.name,p.label+' · Windows 10 / 11')+'</div></div><p>'+p.desc+'</p><div class="plans"><div class="plan"><h3>Free</h3><strong>0 Ft · örökre</strong><ul>'+p.free.map(x=>'<li>'+x+'</li>').join('')+'</ul><button class="btn secondary" data-free="'+id+'">'+(library.includes(id)?'Már a könyvtárban':'Hozzáadás ingyen')+'</button></div><div class="plan premium"><h3>Premium</h3><strong>'+money(p.price)+'/hó</strong><ul>'+p.premium.map(x=>'<li>'+x+'</li>').join('')+'</ul><button class="btn primary" data-add="'+id+'" data-period="monthly">Havi csomag</button><button class="btn secondary" data-add="'+id+'" data-period="yearly">'+money(yearly(p.price))+'/év · −20%</button></div></div><p class="notice">A termékek bemutató koncepciók; valódi telepítő vagy fizetés nem érhető el.</p>');
}
function add(id,period){
if(!byId(id)||!['monthly','yearly'].includes(period))return;
if(id!=='plus'&&cart.some(x=>x.id==='plus')){toast('A Plus már tartalmazza ezt a terméket.');return}
if(subscriptions.some(x=>x.id===id&&x.renew)||id!=='plus'&&subscriptions.some(x=>x.id==='plus'&&x.renew)){toast('Ez a csomag már aktív a demó fiókodban.');return}
if(id==='plus')cart=[];
cart=cart.filter(x=>x.id!==id);cart.push({id,cycle:period});sync();toast('Nilo '+byId(id).name+' a kosárba került.');showCart();
}
function totals(){
return {monthly:cart.filter(x=>x.cycle==='monthly').reduce((s,x)=>s+byId(x.id).price,0),annual:cart.filter(x=>x.cycle==='yearly').reduce((s,x)=>s+yearly(byId(x.id).price),0)}
}
function totalHTML(){const t=totals();return '<div class="cart-summary">'+(t.monthly?'<div><span>Havi díj</span><b>'+money(t.monthly)+'</b></div>':'')+(t.annual?'<div><span>Éves díj</span><b>'+money(t.annual)+'</b></div>':'')+'<div><strong>Ma fizetendő (demó)</strong><strong>'+money(t.monthly+t.annual)+'</strong></div></div>'}
function showCart(){
show(title('Kosarad',cart.length+' előfizetés')+(cart.length?cart.map(x=>{const p=byId(x.id);return '<div class="cart-row">'+icon(p)+'<div><b>Nilo '+p.name+'</b><small>'+money(cost(p,x.cycle))+' / '+(x.cycle==='yearly'?'év':'hó')+'</small></div><button data-remove="'+x.id+'">Eltávolítás</button></div>'}).join('')+totalHTML()+'<button class="btn primary full" data-open="checkout">Tovább a pénztárhoz ↗</button><p class="notice">A feltüntetett árak fiktív bruttó fogyasztói árak.</p>':'<p>A kosarad még üres.</p><button class="btn primary full" data-browse>Alkalmazások felfedezése ↗</button>'));
}
function checkout(){
if(!cart.length)return showCart();
show(title('Pénztár','Ellenőrizd a kiválasztott előfizetéseket.')+totalHTML()+'<div class="notice">Ez egy oktatási demó. Ne adj meg valódi fizetési vagy személyes adatot. Nem történik fizetés.</div><form class="stack" id="checkout-form"><label>Demó vásárló neve<input required value="Minta Vásárló" maxlength="80"></label><label>Demó e-mail<input type="email" required value="demo@example.com"></label><label>Fizetési mód<select><option>Szimulált fizetés (0 Ft valódi terhelés)</option></select></label><label class="checkline"><input type="checkbox" required> Elfogadom, hogy ez egy fiktív vásárlás, valódi előfizetés nélkül.</label><button class="btn primary full" type="submit">Demó rendelés leadása ↗</button><button type="button" class="text-button" data-open="cart">Vissza a kosárhoz</button></form>');
}
function account(){
const owned=library.filter(id=>products.some(p=>p.id===id));
show(title('Nilo fiók','Helyi demó fiók · nincs valódi bejelentkezés')+'<h3>Előfizetéseim</h3>'+(subscriptions.length?subscriptions.filter(x=>byId(x.id)).map(x=>'<div class="cart-row">'+icon(byId(x.id))+'<div><b>Nilo '+byId(x.id).name+'</b><small>'+money(cost(byId(x.id),x.cycle))+' / '+(x.cycle==='yearly'?'év':'hó')+' · '+(x.renew?'Aktív, megújul':'Megújulás kikapcsolva')+'</small></div><button data-renew="'+x.id+'">'+(x.renew?'Lemondás':'Megújítás')+'</button></div>').join(''):'<p class="modal-sub">Még nincs előfizetésed.</p>')+'<h3 style="margin-top:20px">Ingyenes könyvtár</h3>'+(owned.length?owned.map(id=>'<div class="cart-row">'+icon(byId(id))+'<div><b>Nilo '+byId(id).name+'</b><small>Free · előnézet</small></div><button data-product="'+id+'">Megnyitás</button></div>').join(''):'<p class="modal-sub">Adj hozzá ingyenes alkalmazásokat a katalógusból.</p>')+'<p class="notice">A fiók adatai csak ebben a böngészőben tárolódnak.</p><button class="text-button" data-reset>Demó adatok törlése</button>');
}
function contact(){show(title('Kapcsolat','Hogyan segíthetünk?')+'<p class="notice">Bemutató űrlap; az üzenet nem kerül elküldésre.</p><form class="stack" id="contact-form"><label>Téma<select><option>Általános kérdés</option><option>Előfizetés</option><option>Technikai segítség</option></select></label><label>Üzenet<textarea required maxlength="500" placeholder="Demó üzenet"></textarea></label><button class="btn primary" type="submit">Üzenet kipróbálása ↗</button></form>')}
function legal(type){
show('<div class="legal">'+title(type==='privacy'?'Adatvédelem':'Felhasználási feltételek','Oktatási demó — nem éles jogi dokumentum')+(type==='privacy'?'<h3>Helyi adatok</h3><p>A kosár, a demó könyvtár és az előfizetési állapot a böngésző helyi tárhelyén marad. A bemutató nem küldi el az űrlapadatokat.</p><h3>Törlés</h3><p>A Fiókom felületén törölheted a demó adatokat. Ne adj meg valós személyes vagy fizetési adatokat.</p>':'<h3>Szolgáltatás</h3><p>A Nilo fiktív iskolai projekt, a szoftverek nem tölthetők le és nem értékesíthetők.</p><h3>Előfizetés</h3><p>A rendelés és a megújítás szimuláció. Nem történik szerződéskötés vagy terhelés.</p><h3>Éles működés</h3><p>Valódi szolgáltatás indítása előtt teljes jogi, fizetési, adatvédelmi és számlázási rendszer szükséges.</p>')+'</div>');
}
function open(type){({cart:showCart,checkout,account,contact,privacy:()=>legal('privacy'),terms:()=>legal('terms')}[type]||(()=>{}))()}
$('dock').innerHTML=products.map(p=>'<button data-product="'+p.id+'" aria-label="Nilo '+p.name+'" style="--app:'+p.color+'">'+svg(p)+'</button>').join('');
$('search').addEventListener('input',render);
$('minimal').addEventListener('change',e=>$('desktop').classList.toggle('minimal',e.target.checked));
$('menu').addEventListener('click',()=>{const state=$('nav').classList.toggle('open');$('menu').setAttribute('aria-expanded',state)});
$('nav').addEventListener('click',()=>{$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false')});
$('close').addEventListener('click',()=>modal.close());
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
$('plus-add').addEventListener('click',()=>add('plus',cycle));
document.addEventListener('click',e=>{
const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.filter){filter=d.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()}
else if(d.theme){$('art').dataset.palette=d.theme;document.querySelectorAll('[data-theme]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))}
else if(d.cycle){cycle=d.cycle;document.querySelectorAll('[data-cycle]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));renderPrice()}
else if(d.product)product(d.product);
else if(d.open)open(d.open);
else if(d.add)add(d.add,d.period);
else if(d.remove){cart=cart.filter(x=>x.id!==d.remove);sync();showCart()}
else if(d.free){if(!library.includes(d.free)){library.push(d.free);write('library',library);toast('Hozzáadva az ingyenes könyvtárhoz.')}account()}
else if(d.renew){subscriptions=subscriptions.map(x=>x.id===d.renew?{...x,renew:!x.renew}:x);write('subscriptions',subscriptions);account();toast('Megújulási beállítás mentve.')}
else if('browse'in d){modal.close();location.hash='products'}
else if('reset'in d){if(confirm('Törlöd a helyi demó előfizetéseket, könyvtárat és kosarat?')){cart=[];subscriptions=[];library=[];sync();write('subscriptions',[]);write('library',[]);account();toast('Demó adatok törölve.')}}
});
document.addEventListener('submit',e=>{
if(e.target.id==='checkout-form'){e.preventDefault();if(!cart.length)return;const ids=cart.map(x=>x.id);if(ids.includes('plus'))subscriptions=[];subscriptions=subscriptions.filter(x=>!ids.includes(x.id)).concat(cart.map(x=>({...x,renew:true})));write('subscriptions',subscriptions);cart=[];sync();show(title('Sikeres demó rendelés!','Nem történt valódi pénzlevonás.')+'<p>Az előfizetések megjelentek a helyi fiókodban.</p><button class="btn primary full" data-open="account">Megnyitom a fiókom ↗</button>')}
if(e.target.id==='contact-form'){e.preventDefault();show(title('Demó üzenet rögzítve','Az űrlap működik, de üzenetet nem küldtünk.'));toast('Sikeres űrlapteszt.')}
});
function clock(){const d=new Date();const t=d.toLocaleTimeString('hu-HU',{hour:'2-digit',minute:'2-digit'});$('clock').textContent=t;$('topclock').textContent=t;$('date').textContent=d.toLocaleDateString('hu-HU',{weekday:'long',month:'long',day:'numeric'}).toUpperCase()}
clock();setInterval(clock,15000);sync();render();renderPrice();
