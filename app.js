const art={
 kutu:'<path d="M16 34l34-16 34 16v36L50 86 16 70zM16 34l34 16 34-16M50 50v36"/>',
 top:'<circle cx="50" cy="50" r="30"/><path d="M26 32c16 8 16 28 0 36M74 32c-16 8-16 28 0 36"/>',
 tasma:'<rect x="18" y="20" width="44" height="34" rx="14"/><path d="M30 37h18M62 44c26 0 26 36 4 36H44"/><circle cx="38" cy="80" r="6"/>',
 firca:'<rect x="24" y="16" width="52" height="24" rx="10"/><path d="M50 40v46M32 16V8M44 16V8M56 16V8M68 16V8"/>',
 tarak:'<path d="M14 34h72v14H14zM20 48v26M32 48v26M44 48v26M56 48v26M68 48v26M80 48v26"/>',
 makas:'<circle cx="30" cy="76" r="10"/><circle cx="70" cy="76" r="10"/><path d="M36 68L66 16M64 68L34 16"/>',
 suluk:'<path d="M38 32h24l4 12v40a6 6 0 01-6 6H40a6 6 0 01-6-6V44zM42 32V14h16v18M34 60h32"/>',
 halka:'<circle cx="50" cy="50" r="32"/><circle cx="50" cy="50" r="18"/>',
 eldiven:'<path d="M32 88V58L20 44c-4-6 4-12 9-7l7 8V22c0-8 10-8 10 0v-6c0-8 10-8 10 0v6c0-7 10-7 10 0v8c0-6 9-6 9 1v30L70 88z"/>'};
// Maskot: kutudan bakan köpek, boş ekranlarda görünür
const MASKOT='<svg class="maskot" viewBox="0 0 120 100" aria-hidden="true"><path class="mk-kulak" d="M34 30c-10-4-16 8-10 20M86 30c10-4 16 8 10 20"/><circle class="mk-bas" cx="60" cy="42" r="26"/><circle cx="50" cy="38" r="3" class="mk-goz"/><circle cx="70" cy="38" r="3" class="mk-goz"/><ellipse cx="60" cy="48" rx="5" ry="3.5" class="mk-goz"/><path d="M54 55c3 3 9 3 12 0"/><path class="mk-kutu" d="M18 60h84l-6 36H24z"/><path d="M18 60l-8-12h40M102 60l8-12H70"/><text x="60" y="84" text-anchor="middle">PetBoxKit</text></svg>';
const bos=t=>`<div class="bos">${MASKOT}<p>${t}</p></div>`;
const CDN='https://cdn.shopify.com/s/files/1/0972/1462/8124/files/';
const photo=(p,w)=>pic(p.ikon)+`<img src="${CDN+p.foto}?width=${w}" alt="${p.ad}" loading="lazy" onerror="this.remove()">`;
const pic=k=>`<svg viewBox="0 0 100 100" style="stroke-width:3.5" aria-hidden="true">${art[k]}</svg>`;
const ico=d=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const $=s=>document.querySelector(s), B=document.body, tl=n=>n.toLocaleString('tr-TR')+' TL';
const byId=Object.fromEntries(PRODUCTS.map(p=>[p.id,p]));
// Sepet tarayıcıda saklanır (ürün id'si → adet); silinen ürünler sessizce düşer
const KEY='pbk-sepet';
const load=()=>{try{const c=JSON.parse(localStorage.getItem(KEY))||{};for(const k in c) if(!byId[k]||!(c[k]>0)) delete c[k];return c;}catch{return {};}};
let cart=load();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(cart));}catch{}};
// Favoriler: ürün id listesi, tarayıcıda saklanır
const FKEY='pbk-fav';
const favs=new Set((()=>{try{return (JSON.parse(localStorage.getItem(FKEY))||[]).filter(i=>byId[i]);}catch{return [];}})());
const saveFav=()=>{try{localStorage.setItem(FKEY,JSON.stringify([...favs]));}catch{}};
// Süzgeçler: fiyat aralıkları (FIYAT sırası) ve yalnız stokta olanlar
const flt={fiyat:new Set(),stok:false};
// Menü: her başlığın ve alt başlığın bir yolu var ("Köpek/Tüy Bakımı"), adres çubuğunda #yol olarak tutulur
MENU.forEach(m=>{m.yol=m.ad; if(m.alt){m.alt.forEach(a=>a.yol=m.ad+'/'+a.ad); m.f??={veya:m.alt.map(a=>a.f)};}});
const fits=(p,f)=>f.fav?favs.has(p.id):f.veya?f.veya.some(x=>fits(p,x)):(!f.tum||f.tum.every(t=>p.etiket.includes(t)))&&(f.max==null||p.fiyat<=f.max)&&(f.min==null||p.fiyat>=f.min);
const inNode=n=>PRODUCTS.filter(p=>fits(p,n.f));
MENU.forEach(m=>{if(m.alt) m.alt=m.alt.filter(a=>inNode(a).length);});
const FAVNODE={ad:'Favorilerim',yol:'Favorilerim',f:{fav:1}};
const nodes=[...MENU.flatMap(m=>[m,...(m.alt||[])]),FAVNODE];
const find=y=>nodes.find(n=>n.yol===y)||MENU[0];
const fromHash=()=>{try{return find(decodeURIComponent(location.hash.slice(1)));}catch{return MENU[0];}};
let cur=fromHash(), sort='oneri';
const chev='<svg class="i chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
$('#nav').innerHTML=MENU.map((m,i)=>!m.alt?`<button class="item" type="button" title="${m.ad}" data-cat="${m.yol}">${ico(m.ikon)}${m.ad}<span class="n">${inNode(m).length}</span></button>`:
 `<div class="grp" data-grp="${m.yol}"><button class="item head" type="button" title="${m.ad}" aria-expanded="false" aria-controls="sub${i}">${ico(m.ikon)}${m.ad}${chev}</button>`+
 `<div class="sub" id="sub${i}"><div>${[{ad:'Tümünü gör',yol:m.yol,f:m.f},...m.alt].map(a=>`<button class="item subi" type="button" data-cat="${a.yol}">${a.ad}<span class="n">${inNode(a).length}</span></button>`).join('')}</div></div></div>`).join('');
const grps=[...document.querySelectorAll('.grp')];
[...$('#nav').children].forEach((e,i)=>e.style.setProperty('--i',i));
document.querySelectorAll('.sub>div').forEach(d=>[...d.children].forEach((e,i)=>e.style.setProperty('--i',i)));
function expand(g,on){
  grps.forEach(x=>{const o=x===g?on:false; x.classList.toggle('on',o); x.querySelector('.head').setAttribute('aria-expanded',o);});
}
function draw(){
  const q=$('.search').value.trim().toLocaleLowerCase('tr');
  const base=q?PRODUCTS.filter(p=>p.ad.toLocaleLowerCase('tr').includes(q)):inNode(cur);
  const list=base.filter(p=>(!flt.stok||p.stok)&&(!flt.fiyat.size||[...flt.fiyat].some(i=>p.fiyat>=FIYAT[i].min&&p.fiyat<=FIYAT[i].max)));
  const by={oneri:0,artan:(a,b)=>a.fiyat-b.fiyat,azalan:(a,b)=>b.fiyat-a.fiyat,ad:(a,b)=>a.ad.localeCompare(b.ad,'tr')}[sort];
  list.sort((a,b)=>(b.stok-a.stok)||(by?by(a,b):0));
  $('#title').textContent=q?`“${$('.search').value.trim()}” araması`:cur.yol.replace('/',' › ');
  $('#found').textContent=list.length?list.length+' ürün':'';
  document.querySelectorAll('[data-cat]').forEach(b=>b.setAttribute('aria-pressed',!q&&b.dataset.cat===cur.yol));
  grps.forEach(g=>g.classList.toggle('has',!q&&cur.yol.split('/')[0]===g.dataset.grp));
  dunya(q?'':cur.yol.split('/')[0]);
  drawFilters(base);
  $('#grid').innerHTML=list.map(p=>`<article class="card"><div class="pic" data-open="${p.id}" style="background:${p.renk}">${photo(p,500)}</div>${favBtn(p.id)}<div class="body"><h3><button class="nm" type="button" data-open="${p.id}">${p.ad}</button></h3><div class="price">${tl(p.fiyat)}</div><button class="add" type="button" ${p.stok?`data-add="${p.id}">Sepete ekle`:"disabled>Tükendi"}</button></div></article>`).join('')||bos(`${cur===FAVNODE&&!q?'Henüz favorin yok. Beğendiğin üründeki kalbe dokun.':flt.stok||flt.fiyat.size?'Bu süzgeçlere uyan ürün yok. Süzgeçleri temizleyebilirsin.':'Bu aramada ürün yok. Başka bir kelime dene.'}`);
  $('#favN').textContent=favs.size; $('#favN').dataset.n=favs.size;
}
// Kategoriye göre renk dünyası (DUNYA): arka plandaki renk lekeleri değişir
function dunya(g){const c=DUNYA[g]; ['--b1','--b2','--b3'].forEach((k,i)=>c?B.style.setProperty(k,c[i]):B.style.removeProperty(k)); B.dataset.dunya=c?g:'';}
const favBtn=(id,big)=>`<button class="fav${big?' big':''}" type="button" data-fav="${id}" aria-pressed="${favs.has(id)}" aria-label="Favorilere ekle"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/></svg>${big?'<span>Favori</span>':''}</button>`;
function drawFilters(base){
  const n=(f)=>base.filter(f).length;
  const chip=(on,attr,txt,c)=>`<button class="chip" type="button" ${attr} aria-pressed="${on}">${txt}<span class="n">${c}</span></button>`;
  $('#filters').innerHTML=FIYAT.map((r,i)=>chip(flt.fiyat.has(i),`data-fprice="${i}"`,r.ad,n(p=>p.fiyat>=r.min&&p.fiyat<=r.max))).join('')
    +chip(flt.stok,'data-fstock',"Stokta olanlar",n(p=>p.stok))
    +(flt.stok||flt.fiyat.size?'<button class="chip clear" type="button" data-fclear>Süzgeçleri temizle</button>':'');
}
function drawCart(){
  const ids=Object.keys(cart).filter(i=>cart[i]>0&&byId[i]);
  const n=ids.reduce((s,i)=>s+cart[i],0); $('#count').textContent=n; $('#count').dataset.n=n;
  const sum=ids.reduce((s,i)=>s+cart[i]*byId[i].fiyat,0), d=setDisc(ids), pay=sum-d.tl, E=STORE.kargoEsik;
  $('#total').textContent=tl(pay);
  $('#disc').innerHTML=d.tl?`<span>Set indirimi (%${d.oran}, ${d.adet} ürün)</span><span>−${tl(d.tl)}</span>`:d.kalan&&sum?`<span>${d.kalan} farklı ürün daha ekle, %${d.sonraki} set indirimi kazan.</span>`:'';
  $('#ship').textContent=!sum?'':pay>=E?'Kargo ücretsiz.':`Ücretsiz kargo için ${tl(E-pay)} daha ekle.`;
  const kalan=E-pay, tags=new Set(ids.flatMap(i=>byId[i].etiket));
  const oner=kalan>0&&sum?PRODUCTS.filter(p=>p.stok&&!cart[p.id]&&p.fiyat<=kalan+250).map(p=>({p,s:p.etiket.filter(t=>tags.has(t)&&t!=='kopek'&&t!=='kedi').length-Math.abs(p.fiyat-kalan)/1000})).sort((x,y)=>y.s-x.s).slice(0,2).map(o=>o.p):[];
  $('#oner').innerHTML=oner.length?`<p>Kargoyu bedava yapmak için bunlar tam uyar:</p>${oner.map(p=>`<div class="line"><span>${p.ad}<small>${tl(p.fiyat)}</small></span><button class="q plus" type="button" data-add="${p.id}" aria-label="${p.ad} ekle">+</button></div>`).join('')}`:'';
  $('#shipFill').style.width=Math.min(100,pay/E*100)+'%'; $('#shipFill').parentNode.hidden=!sum;
  $('#pay').disabled=!ids.length; $('#pay').style.opacity=ids.length?1:.5; $('#pay').textContent='Siparişi tamamla';
  $('#lines').innerHTML=ids.map(i=>`<div class="line"><span>${byId[i].ad}<small>${tl(byId[i].fiyat)}</small></span><button class="q" type="button" data-q="${i},-1" aria-label="Azalt">−</button><b>${cart[i]}</b><button class="q" type="button" data-q="${i},1" aria-label="Artır">+</button></div>`).join('')||bos('Sepetin boş. Bir ürün ekleyerek başla.');
  save();
}
// Kendi setin: set olmayan farklı ürün sayısına göre indirim (SET_KURAL)
function setDisc(ids){
  const el=ids.filter(i=>!byId[i].etiket.includes('set')), k=SET_KURAL.find(r=>el.length>=r.adet);
  const low=SET_KURAL[SET_KURAL.length-1], up=SET_KURAL.filter(r=>r.adet>el.length).pop();
  const tl0=k?Math.round(el.reduce((s,i)=>s+cart[i]*byId[i].fiyat,0)*k.oran/100):0;
  return {tl:tl0,oran:k?.oran,adet:el.length,kalan:up?up.adet-el.length:0,sonraki:up?.oran??low.oran};
}
// Sepete ekleyince yalnızca sepet rozeti zıplar
const toList=()=>$('#title').scrollIntoView({behavior:calm.matches?'auto':'smooth',block:'start'});
const calm=matchMedia('(prefers-reduced-motion:reduce)');
function bump(){
  drawCart();
  if(calm.matches) return;
  $('#count').animate([{transform:'scale(1)'},{transform:'scale(1.7)'},{transform:'scale(.9)'},{transform:'scale(1)'}],{duration:480,easing:'cubic-bezier(.3,1.6,.5,1)'});
}
function added(btn){
  btn.dataset.label??=btn.textContent;
  btn.textContent='Eklendi ✓';
  clearTimeout(btn.t); btn.t=setTimeout(()=>btn.textContent=btn.dataset.label,1200);
}
const wide=()=>innerWidth>820;
function setSide(o){
  B.classList.toggle('open',o); $('.menu').setAttribute('aria-expanded',o);
}
// Menü içeriğin üstüne açılır; dışarı tıklayınca, Esc ile veya kategori seçince kapanır
const shut=()=>B.classList.remove('open','cart-open');
let wasWide=wide();
addEventListener('resize',()=>{if(wide()!==wasWide){wasWide=wide(); B.classList.remove('open');}});
function select(y){
  cur=find(y); $('.search').value='';
  history.replaceState(null,'',cur===MENU[0]?location.pathname+location.search:'#'+encodeURIComponent(cur.yol));
  draw();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return;
  if(b.classList.contains('side-close')){setSide(wide()&&!B.classList.contains('open'));return;}
  if(wide()&&!B.classList.contains('open')&&b.closest('#side')){setSide(true);if(b.classList.contains('head')){expand(b.closest('.grp'),true);return;}}
  if(b.classList.contains('head')){const g=b.closest('.grp');expand(g,!g.classList.contains('on'));}
  if(b.dataset.cat){select(b.dataset.cat);shut();toList();}
  if(b.dataset.add&&byId[b.dataset.add]){cart[b.dataset.add]=(cart[b.dataset.add]||0)+1;bump();added(b);}
  if(b.dataset.fav){const i=b.dataset.fav; favs.has(i)?favs.delete(i):favs.add(i); saveFav(); document.querySelectorAll(`[data-fav="${i}"]`).forEach(x=>x.setAttribute('aria-pressed',favs.has(i))); if(cur===FAVNODE) draw(); else {$('#favN').textContent=favs.size;$('#favN').dataset.n=favs.size;}}
  if(b.dataset.fprice){const i=+b.dataset.fprice; flt.fiyat.has(i)?flt.fiyat.delete(i):flt.fiyat.add(i); draw();}
  if('fstock' in b.dataset){flt.stok=!flt.stok; draw();}
  if('fclear' in b.dataset){flt.fiyat.clear(); flt.stok=false; draw();}
  if(b.id==='favBtn'){select(FAVNODE.yol);shut();toList();}
  if(b.dataset.q){const [i,d]=b.dataset.q.split(',');cart[i]=(cart[i]||0)+ +d;if(cart[i]<=0)delete cart[i];drawCart();}
});
function sideLabel(){const t=B.classList.contains('open')?'Menüyü kapat':'Menüyü aç',c=$('.side-close');c.setAttribute('aria-label',t);c.title=t;}
new MutationObserver(sideLabel).observe(B,{attributes:true,attributeFilter:['class']});sideLabel();
$('#trustShip').textContent=tl(STORE.kargoEsik)+' üzeri ücretsiz kargo';
$('#kitNote').textContent=SET_KURAL.slice().reverse().map(r=>r.adet+' ürüne %'+r.oran).join(', ')+' indirim';
addEventListener('storage',e=>{if(e.key===FKEY){favs.clear();try{(JSON.parse(e.newValue)||[]).forEach(i=>byId[i]&&favs.add(i));}catch{} draw();}});
addEventListener('hashchange',()=>{cur=fromHash();draw();});
addEventListener('storage',e=>{if(e.key===KEY){cart=load();drawCart();}}); // başka sekmede değişirse
$('#sort').onchange=e=>{sort=e.target.value;draw();};
$('.search').oninput=()=>{draw();toList();};
$('.menu').onclick=()=>setSide(!wide()||!B.classList.contains('open'));
$('#cartBtn').onclick=()=>B.classList.add('cart-open');
$('#close').onclick=$('.scrim').onclick=shut;
$('#pay').onclick=()=>$('#pay').textContent='Örnek görünüm: ödeme bağlı değil';
addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
// Parmakla kaydırma: sağa = menüyü aç, sola = kapat; sepet açıkken sağa = sepeti kapat
const side=$('#side'); let g=null;
addEventListener('touchstart',e=>{
  g=innerWidth<=820&&e.touches.length===1&&!e.target.closest('input')?{x:e.touches[0].clientX,y:e.touches[0].clientY,dx:0,on:false,open:B.classList.contains('open'),cart:B.classList.contains('cart-open')}:null;
},{passive:true});
addEventListener('touchmove',e=>{
  if(!g) return;
  const dx=e.touches[0].clientX-g.x, dy=e.touches[0].clientY-g.y;
  if(!g.on){
    if(Math.abs(dx)<10&&Math.abs(dy)<10) return;
    if(Math.abs(dy)>=Math.abs(dx)){g=null;return;}
    g.on=true; if(!g.cart) B.classList.add('drag');
  }
  g.dx=dx; if(g.cart) return;
  const w=side.offsetWidth+30;
  side.style.transform=`translateX(${Math.max(-w,Math.min(0,(g.open?0:-w)+dx))}px)`;
},{passive:true});
function endSwipe(e){
  if(g&&g.on){
    const d=e.type==='touchcancel'?0:g.dx;
    B.classList.remove('drag'); side.style.transform='';
    if(g.cart){if(d>60)shut();}
    else B.classList.toggle('open',g.open?d>-60:d>60);
  }
  g=null;
}
addEventListener('touchend',endSwipe); addEventListener('touchcancel',endSwipe);
expand(grps.find(g=>g.dataset.grp===cur.yol.split('/')[0]),true);
draw();drawCart();

// Kutu: açık hâliyle sabit durur, parçalara dokununca açıklama çıkar
const IMG={stick:'img/stick.webp',ring:'img/ring.webp',ball:'img/ball.webp'}; // mağaza fotoğraflarından kesildi
const cut=(k,w,h,a=0)=>`<image href="${IMG[k]}" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" transform="rotate(${a})"/>`;
const PARTS=[
 {x:186,y:42,r:32,h:88,n:'Active Stick eğitim oyuncağı',d:'Çekiştirme ve getir oyunları için.',s:cut('stick',99,176)},
 {x:72,y:118,r:-10,h:64,n:'Chew Ring çiğneme halkası',d:'Dokulu yüzeyiyle çiğneme oyunu için.',s:cut('ring',112,120)},
 {x:304,y:62,r:16,h:38,n:'Gökkuşağı topu 1',d:'Atıp getirme oyunu için.',s:cut('ball',66,66)},
 {x:280,y:158,r:-12,h:38,n:'Gökkuşağı topu 2',d:'Eğitimde ödül olarak kullanılabilir.',s:cut('ball',66,66,75)},
 {x:178,y:182,r:10,h:38,n:'Gökkuşağı topu 3',d:'Yedek top, oyun yarıda kalmasın.',s:cut('ball',66,66,-50)}];
$('#parts').innerHTML=PARTS.map((q,i)=>`<g class="part" role="button" data-i="${i}" aria-label="${q.n}"><g class="bob" style="animation-delay:-${i*.8}s"><circle class="halo" r="${q.h}"/><g stroke="none">${q.s}</g></g></g>`).join('');
const parts=[...document.querySelectorAll('.part')], unbox=$('#unbox'), stage=$('.stage');
const clamp=v=>Math.max(0,Math.min(1,v)), back=t=>1+2.2*(t-1)**3+1.2*(t-1)**2;
let now=-1, goal=0, raf=0, pick=-1, phase='';
function tip(){
  const f=pick>=0?'p'+pick:now>.8?'open':'shut';
  if(f===phase) return; phase=f;
  $('#tip').innerHTML=pick>=0?`<b>${PARTS[pick].n}.</b> ${PARTS[pick].d}`:f==='open'?'5 parça tek sette. Tanımak için bir parçaya dokun.':'Kutuyu açmak için aşağı kaydır veya kutuya dokun.';
  parts.forEach((g,i)=>g.classList.toggle('on',i===pick));
}
function paint(p){
  const a=clamp(p/.35)*2.45, c=Math.cos(a), n=Math.sin(a);
  $('#lidL').setAttribute('points',`95,275 115,245 ${115+65*c},${245-65*n} ${95+85*c},${275-85*n}`);
  $('#lidR').setAttribute('points',`265,275 245,245 ${245-65*c},${245-65*n} ${265-85*c},${275-85*n}`);
  parts.forEach((g,i)=>{
    const q=PARTS[i], t=clamp((p-.24-i*.09)/.32), e=back(t), u=clamp(t*1.4);
    g.setAttribute('transform',`translate(${180+(q.x-180)*u*u},${326+(q.y-326)*e}) rotate(${q.r*e+(1-t)*70}) scale(${.42+.58*t})`);
    g.style.visibility=t>0?'visible':'hidden';
    g.setAttribute('tabindex',t>.9?0:-1);
  });
  stage.style.setProperty('--p',p.toFixed(3));
  if(p<.7) pick=-1;
  tip();
}
function step(){
  raf=0; now+=(goal-now)*.18;
  if(Math.abs(goal-now)<.002) now=goal; else raf=requestAnimationFrame(step);
  paint(now);
}
const span=()=>Math.max(1,unbox.offsetHeight-stage.offsetHeight);
function track(){
  now=goal=1;paint(1);return; // kutu sabit, açık hâliyle durur (mağaza sahibi istedi)
  goal=clamp((76-unbox.getBoundingClientRect().top)/span()/.85);
  if(now<0){now=goal;paint(now);} else if(!raf&&now!==goal) raf=requestAnimationFrame(step);
}
new IntersectionObserver(e=>stage.classList.toggle('off',!e[0].isIntersecting)).observe(stage);
track();
function choose(e){
  if(e.type==='keydown'){if(e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();}
  const g=e.target.closest('.part');
  if(g){pick=pick===+g.dataset.i?-1:+g.dataset.i;tip();}
  else if(e.target.closest('#box')&&goal<1) scrollTo({top:scrollY+unbox.getBoundingClientRect().top-76+span()*.9,behavior:'smooth'});
}
$('#scene').addEventListener('click',choose); $('#scene').addEventListener('keydown',choose);
