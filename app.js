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
// Menü: her başlığın ve alt başlığın bir yolu var ("Köpek/Tüy Bakımı"), adres çubuğunda #yol olarak tutulur
MENU.forEach(m=>{m.yol=m.ad; if(m.alt){m.alt.forEach(a=>a.yol=m.ad+'/'+a.ad); m.f??={veya:m.alt.map(a=>a.f)};}});
const fits=(p,f)=>f.veya?f.veya.some(x=>fits(p,x)):(!f.tum||f.tum.every(t=>p.etiket.includes(t)))&&(f.max==null||p.fiyat<=f.max)&&(f.min==null||p.fiyat>=f.min);
const inNode=n=>PRODUCTS.filter(p=>fits(p,n.f));
MENU.forEach(m=>{if(m.alt) m.alt=m.alt.filter(a=>inNode(a).length);});
const nodes=MENU.flatMap(m=>[m,...(m.alt||[])]);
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
  const list=(q?PRODUCTS.filter(p=>p.ad.toLocaleLowerCase('tr').includes(q)):inNode(cur)).slice();
  const by={oneri:0,artan:(a,b)=>a.fiyat-b.fiyat,azalan:(a,b)=>b.fiyat-a.fiyat}[sort];
  list.sort((a,b)=>(b.stok-a.stok)||(by?by(a,b):0));
  const t0=$('#title').textContent;
  $('#title').textContent=q?`“${$('.search').value.trim()}” araması`:cur.yol.replace('/',' › ');
  if(t0!==$('#title').textContent&&!calm.matches) $('#title').animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'});
  $('#found').textContent=list.length?list.length+' ürün':'';
  document.querySelectorAll('[data-cat]').forEach(b=>b.setAttribute('aria-pressed',!q&&b.dataset.cat===cur.yol));
  grps.forEach(g=>g.classList.toggle('has',!q&&cur.yol.split('/')[0]===g.dataset.grp));
  $('#grid').innerHTML=list.map((p,k)=>`<article class="card" style="--i:${Math.min(k,12)}"><div class="pic" style="background:${p.renk}">${photo(p,500)}</div><div class="body"><h3><a href="https://petboxkit.com/products/${p.id}" target="_blank" rel="noopener">${p.ad}</a></h3><div class="price">${tl(p.fiyat)}</div><button class="add" type="button" ${p.stok?`data-add="${p.id}">Sepete ekle`:"disabled>Tükendi"}</button></div></article>`).join('')||'<p class="empty">Bu aramada ürün yok. Başka bir kelime dene.</p>';
}
function drawCart(){
  const ids=Object.keys(cart).filter(i=>cart[i]>0&&byId[i]);
  const n=ids.reduce((s,i)=>s+cart[i],0); $('#count').textContent=n; $('#count').dataset.n=n;
  const sum=ids.reduce((s,i)=>s+cart[i]*byId[i].fiyat,0);
  $('#total').textContent=tl(sum);
  $('#ship').textContent=!sum?'':sum>=600?'Kargo ücretsiz.':`Ücretsiz kargo için ${tl(600-sum)} daha ekle.`;
  $('#pay').disabled=!ids.length; $('#pay').style.opacity=ids.length?1:.5; $('#pay').textContent='Siparişi tamamla';
  $('#lines').innerHTML=ids.map(i=>`<div class="line"><span>${byId[i].ad}<small>${tl(byId[i].fiyat)}</small></span><button class="q" type="button" data-q="${i},-1" aria-label="Azalt">−</button><b>${cart[i]}</b><button class="q" type="button" data-q="${i},1" aria-label="Artır">+</button></div>`).join('')||'<p class="empty">Sepetin boş. Bir ürün ekleyerek başla.</p>';
  save();
}
// Sepete uçma: ürün görseli kavis çizerek sepet düğmesine gider, sepet zıplar
const toList=()=>$('#title').scrollIntoView({behavior:calm.matches?'auto':'smooth',block:'start'});
const calm=matchMedia('(prefers-reduced-motion:reduce)');
function bump(){
  drawCart();
  if(calm.matches) return;
  $('#count').animate([{transform:'scale(1)'},{transform:'scale(1.7)'},{transform:'scale(.9)'},{transform:'scale(1)'}],{duration:480,easing:'cubic-bezier(.3,1.6,.5,1)'});
  $('#cartBtn').animate([{transform:'scale(1)'},{transform:'scale(1.22) rotate(-5deg)'},{transform:'scale(.94) rotate(3deg)'},{transform:'scale(1)'}],{duration:420,easing:'ease-out'});
}
function fly(btn){
  const set=btn.closest('[data-fly]'), src=set?set.querySelector('.scene'):btn.closest('.card')?.querySelector('.pic');
  if(!src||calm.matches||!B.animate){bump();return;}
  const a=src.getBoundingClientRect(), z=$('#cartBtn').getBoundingClientRect(), w=Math.min(150,a.width);
  const x=a.left+a.width/2-w/2, y=Math.max(70,Math.min(innerHeight-w,a.top+a.height/2-w/2));
  const el=document.createElement('div'); el.className='fly'; el.setAttribute('aria-hidden','true');
  el.innerHTML=set?pic('kutu'):src.innerHTML;
  el.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${w}px;background:${set?'#d9ad78':getComputedStyle(src).backgroundColor}`;
  B.append(el);
  const dx=z.left+z.width/2-x-w/2, dy=z.top+z.height/2-y-w/2, f=[];
  const cx=dx*.25-30, cy=Math.min(dy,0)-40; // kavisin tepe noktası
  for(let i=0;i<=16;i++){
    const t=i/16, k=2*t*(1-t);
    f.push({transform:`translate(${k*cx+t*t*dx}px,${k*cy+t*t*dy}px) scale(${1-.84*t}) rotate(${t*18}deg)`,opacity:t>.9?.5:1});
  }
  const an=el.animate(f,{duration:680,easing:'cubic-bezier(.45,.05,.6,1)',fill:'forwards'});
  an.onfinish=an.oncancel=()=>{el.remove();bump();};
}
function added(btn){
  btn.dataset.label??=btn.textContent;
  btn.textContent='Eklendi ✓';
  clearTimeout(btn.t); btn.t=setTimeout(()=>btn.textContent=btn.dataset.label,1200);
}
const wide=()=>innerWidth>820, MK='pbk-menu';
function setSide(o){
  B.classList.toggle('open',o); $('.menu').setAttribute('aria-expanded',o);
  if(wide()) try{localStorage.setItem(MK,o?'1':'0');}catch{}
}
const sidePref=()=>{try{return localStorage.getItem(MK)!=='0';}catch{return true;}};
const shut=()=>{B.classList.remove('cart-open'); if(!wide()) B.classList.remove('open');};
let wasWide=wide(); if(wasWide) B.classList.toggle('open',sidePref());
addEventListener('resize',()=>{if(wide()!==wasWide){wasWide=wide(); B.classList.toggle('open',wasWide&&sidePref());}});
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
  if(b.dataset.add&&byId[b.dataset.add]){cart[b.dataset.add]=(cart[b.dataset.add]||0)+1;fly(b);added(b);}
  if(b.dataset.q){const [i,d]=b.dataset.q.split(',');cart[i]=(cart[i]||0)+ +d;if(cart[i]<=0)delete cart[i];drawCart();}
});
function sideLabel(){const t=B.classList.contains('open')?'Menüyü kapat':'Menüyü aç',c=$('.side-close');c.setAttribute('aria-label',t);c.title=t;}
new MutationObserver(sideLabel).observe(B,{attributes:true,attributeFilter:['class']});sideLabel();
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

// Kutu açılışı: sayfa kaydıkça kapaklar açılır, parçalar sırayla çıkar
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
  if(calm.matches){now=goal=1;paint(1);return;}
  goal=clamp((76-unbox.getBoundingClientRect().top)/span()/.85);
  if(now<0){now=goal;paint(now);} else if(!raf&&now!==goal) raf=requestAnimationFrame(step);
}
new IntersectionObserver(e=>stage.classList.toggle('off',!e[0].isIntersecting)).observe(stage);
addEventListener('scroll',track,{passive:true}); addEventListener('resize',track); track();
function choose(e){
  if(e.type==='keydown'){if(e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();}
  const g=e.target.closest('.part');
  if(g){pick=pick===+g.dataset.i?-1:+g.dataset.i;tip();}
  else if(e.target.closest('#box')&&goal<1) scrollTo({top:scrollY+unbox.getBoundingClientRect().top-76+span()*.9,behavior:'smooth'});
}
$('#scene').addEventListener('click',choose); $('#scene').addEventListener('keydown',choose);
