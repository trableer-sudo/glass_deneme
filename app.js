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
const photo=(p,w)=>pic(p[3])+`<img src="${CDN+p[6]}?width=${w}" alt="${p[0]}" loading="lazy" onerror="this.remove()">`;
const pic=k=>`<svg viewBox="0 0 100 100" style="stroke-width:3.5" aria-hidden="true">${art[k]}</svg>`;
const P=[["Premium 7 Parçalı Kedi ve Köpek Bakım Seti", 2700, ["Setler"], "kutu", "#ffe08a", "premium-7-parcali-kedi-ve-kopek-bakim-seti", "Gemini_Generated_Image_c7e5084597b2ba55.jpg", 1], ["Premium Köpek Eğitim ve Oyun Seti", 1599, ["Setler", "Oyuncak"], "top", "#bfe9dc", "premium-kopek-egitim-ve-oyun-seti", "Premium_Evcil_Hayvan_Oyun_Seti_1_7b94945d-9806-480c-b308-3e0e7c61dca1.png", 1], ["360 İkili Otomatik Köpek Gezdirme Tasması", 2460, ["Tasma ve Gezdirme"], "tasma", "#d3dcfd", "360-ikili-otomatik-kopek-gezdirme-tasmasi", "Ikidosticintektasma-3.png", 1], ["5 Parça Kedi ve Köpek Banyo, Tüy Bakım ve Tarama Seti", 695, ["Setler"], "kutu", "#ffcbb5", "5-parca-kedi-ve-kopek-banyo-tuy-bakim-ve-tarama-seti", "5_parca_bakim_seti.png", 1], ["3'lü Bakım Fırçası Seti", 240, ["Setler", "Tüy Bakımı"], "firca", "#f9d6e0", "3lu-bakim-fircasi-seti", "EleganSiyahBakimAletleriDuzeni.png", 1], ["Rainbow Play – 3'lü Premium Oyun Topu Seti", 450, ["Setler", "Oyuncak"], "top", "#d5efbc", "rainbow-play-3-lu-premium-oyun-topu-seti", "PetBoxKitRainbowPlayGokkusagiToplari.png", 1], ["Kedi ve Köpek Tıraş Makası Seti – 4 Makas, Metal Tarak ve Özel Çanta", 4499, ["Setler", "Tüy Bakımı"], "makas", "#ffe08a", "kedi-ve-kopek-tiras-makasi-seti-4-makas-metal-tarak-ve-ozel-canta", "Gokkusagi_ve_Siyah_Kuafor_Setleri.png", 1], ["Portatif Seyahat Suluğu", 779, ["Tasma ve Gezdirme"], "suluk", "#bfe9dc", "portatif-seyahat-sulugu", "Gemini_Generated_Image_d60d38ac8acbf2d8_1.jpg", 1], ["LED Işıklı Kedi ve Köpek Tırnak Makası", 895, ["Banyo ve Hijyen"], "makas", "#d3dcfd", "led-isikli-kedi-ve-kopek-tirnak-makasi", "Gemini_Generated_Image_d867800a9def9f0d.jpg", 1], ["Çift Başlıklı Kedi ve Köpek Diş Fırçası", 189, ["Banyo ve Hijyen"], "firca", "#ffcbb5", "cift-baslikli-kedi-ve-kopek-dis-fircasi", "Krem_zeminde_mavi_pet_dis_fircasi-1.png", 1], ["Kedi Köpek Kıtık Açıcı Tarak", 210, ["Tüy Bakımı"], "tarak", "#f9d6e0", "kedi-kopek-kitik-acici-tarak", "Mavi_Sapli_Metal_Tuy_Taragi.png", 1], ["Active Stick – Premium Eğitim ve Çiğneme Oyuncağı", 650, ["Oyuncak"], "top", "#d5efbc", "active-stick-kopek-egitim-cigneme-oyuncagi", "RenkliKopekEgitimOyuncagiveEvcilDostlar_1.png", 1], ["Chew Ring – Premium Dokulu Çiğneme Halkası", 629, ["Oyuncak"], "halka", "#ffe08a", "chew-ring-premium-dokulu-cigneme-halkasi", "KahverengiDokuluKopekCignemeHalkasi.png", 1], ["Kedi ve Köpek Kıtık Açıcı", 759, ["Tüy Bakımı"], "tarak", "#bfe9dc", "kedi-ve-kopek-kitik-acici", "Yesil_evcil_hayvan_tuy_acma_taragi-2.png", 1], ["Kendini Temizleyen Kedi ve Köpek Tüy Tarağı", 589, ["Tüy Bakımı"], "firca", "#d3dcfd", "kendini-temizleyen-kedi-ve-kopek-tuy-taragi", "Pistachio_Yesili_PetBoxKit_Tuy_Fircasi-4.png", 1], ["Ölü Tüy Toplayıcı Bakım Fırçası", 350, ["Tüy Bakımı"], "firca", "#ffcbb5", "olu-tuy-toplayici-bakim-fircasi", "Gemini_Generated_Image_6e3je66e3je66e3j_1_6f4f0bc9-d7ea-44f7-9a88-0ddcce64dab7.jpg", 1], ["Pire Tasması", 366, ["Tasma ve Gezdirme"], "halka", "#f9d6e0", "pire-tasmasi", "Gemini_Generated_Image_9933ce3a69aface0_2.jpg", 1], ["Şampuan Hazneli Silikon Kedi ve Köpek Banyo Fırçası", 179, ["Banyo ve Hijyen"], "firca", "#d5efbc", "sampuan-hazneli-silikon-kedi-kopek-banyo-fircasi", "GulumseyenTurkuazSilikonFirca.png", 1], ["Tüy Toplama Eldiveni", 190, ["Tüy Bakımı"], "eldiven", "#ffe08a", "kedi-kopek-tuy-toplama-eldiveni", "Siyah_Pet_Tuyu_Temizleme_Eldiveni.png", 1], ["Bakım Seti", 1799, ["Setler"], "kutu", "#bfe9dc", "bakim-seti", "PetBoxKit_Premium_Evcil_Hayvan_Bakim_Seti.png", 0], ["İlk Yardım Seti", 1299, ["Setler"], "kutu", "#d3dcfd", "tirnak-bakim-seti", "aidkit.png", 0], ["Kıtık Açıcı Fırça", 599, ["Tüy Bakımı"], "firca", "#ffcbb5", "kedi-kopek-kitik-acici-firca", "Yesil_Turuncu_Evcil_Hayvan_Taragi.png", 0], ["Premium Paslanmaz Çelik Kedi ve Köpek Tarağı", 349, ["Tüy Bakımı"], "tarak", "#f9d6e0", "metal-bakim-taragi", "Sade_Metalik_Tuy_Bakim_Taragi.png", 0], ["Seyahat Seti", 1499, ["Setler"], "kutu", "#d5efbc", "kitik-acici-set", "Premium_Yesil_Evcil_Hayvan_Bakim_Seti-5.png", 0], ["Tarama Seti", 1199, ["Setler"], "tarak", "#ffe08a", "tarak-seti", "PetBoxKit_Evcil_Bakim_Seti.png", 0]];
const C=[['Tüm Ürünler','M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z'],['Setler','M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10'],['Tüy Bakımı','M4 7h16v4H4zM6 11v7M10 11v7M14 11v7M18 11v7'],['Banyo ve Hijyen','M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z'],['Oyuncak','M12 3a9 9 0 100 18 9 9 0 000-18zM5 7c5 2 5 8 0 10M19 7c-5 2-5 8 0 10'],['Tasma ve Gezdirme','M12 4a7 7 0 100 14 7 7 0 000-14zM12 18v3']];
const $=s=>document.querySelector(s), B=document.body, tl=n=>n.toLocaleString('tr-TR')+' TL', cart={};
let cat=C[0][0];
const inCat=c=>P.filter(p=>c===C[0][0]||p[2].includes(c));
$('#nav').innerHTML=C.map(([n,d])=>`<button class="item" type="button" data-cat="${n}"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${n}<span class="n">${inCat(n).length}</span></button>`).join('')+`<button class="item go" type="button" data-go="builder"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Kendi setini oluştur</button>`;
$('#footNav').innerHTML=C.map(([n])=>`<button type="button" data-cat="${n}">${n}</button>`).join('')+'<button type="button" data-go="builder">Kendi setini oluştur</button>';
const FREE=600, WIDE=[0,6]; // ücretsiz kargo sınırı; tüm ürünlerde geniş kartla gösterilenler
function draw(){
  const q=$('.search').value.trim().toLocaleLowerCase('tr');
  const list=inCat(cat).filter(p=>p[0].toLocaleLowerCase('tr').includes(q));
  $('#title').textContent=cat;
  document.querySelectorAll('#nav [data-cat]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cat===cat));
  $('#grid').innerHTML=list.map(p=>`<article class="card${!q&&cat===C[0][0]&&WIDE.includes(P.indexOf(p))?' wide':''}"><div class="pic" style="background:${p[4]}">${photo(p,500)}</div><div class="body"><h3><a href="https://petboxkit.com/products/${p[5]}" target="_blank" rel="noopener">${p[0]}</a></h3><div class="price">${tl(p[1])}${p[7]&&p[1]>=FREE?'<small>Kargo ücretsiz</small>':''}</div><button class="add" type="button" ${p[7]?`data-add="${P.indexOf(p)}">Sepete ekle`:"disabled>Tükendi"}</button></div></article>`).join('')||'<p class="empty">Bu aramada ürün yok. Başka bir kelime dene.</p>';
}
// Patili kargo çubuğu: köpek FREE çizgisine yürür, varınca konfeti patlar
const DOG=`<svg class="dog" viewBox="0 0 64 48" aria-hidden="true"><g stroke="none"><path class="tail" d="M13 22C7 20 4 14 6 9c1-2 4-1 4 1 0 4 3 7 7 8z" fill="#a8622c"/><g fill="#a8622c"><rect class="leg b" x="16" y="28" width="6" height="16" rx="3"/><rect class="leg a" x="36" y="28" width="6" height="16" rx="3"/></g><rect x="10" y="16" width="36" height="18" rx="9" fill="#cf8544"/><g fill="#cf8544"><rect class="leg a" x="12" y="28" width="6" height="16" rx="3"/><rect class="leg b" x="40" y="28" width="6" height="16" rx="3"/></g><path d="M38 24l4-12h8v14l-6 6z" fill="#cf8544"/><circle cx="48" cy="13" r="10" fill="#cf8544"/><rect x="48" y="12" width="14" height="9" rx="4.500" fill="#f3d3ab"/><circle cx="60.500" cy="13.500" r="2.300" fill="#14203a"/><circle cx="51" cy="9.500" r="1.700" fill="#14203a"/><path d="M42 4c-5 1-7 7-5 14 1 3 5 3 6 0l2-11z" fill="#7d431a"/><path d="M39 24l9 3-1 3.500-9-3z" fill="#1f3fd6"/></g></svg>`;
document.querySelectorAll('.track').forEach(t=>t.innerHTML=`<span class="bar"><i></i></span>${DOG}<svg class="goal" viewBox="0 0 40 40" aria-hidden="true"><path d="M5 19L20 6l15 13v16H5z" fill="#fff"/><path d="M14 35V26a6 6 0 0112 0v9" fill="currentColor"/></svg>`);
let last=0, walkT;
function cargo(sum){
  const f=Math.min(1,sum/FREE), text=!sum?`${tl(FREE)} ve üzeri kargo ücretsiz.`:f===1?'Kargon ücretsiz!':`Ücretsiz kargoya <b>${tl(FREE-sum)}</b> kaldı`;
  document.querySelectorAll('.ship').forEach(s=>s.innerHTML=text);
  B.style.setProperty('--f',f);
  B.classList.toggle('has',sum>0); B.classList.toggle('won',f===1);
  if(f!==Math.min(1,last/FREE)&&!calm.matches){
    B.classList.add('walk'); clearTimeout(walkT);
    walkT=setTimeout(()=>{B.classList.remove('walk'); if(f===1) confetti();},900);
  }
  last=sum;
}
function confetti(){
  const r=(B.classList.contains('cart-open')?$('.cart .goal'):$('#pill .goal')).getBoundingClientRect();
  const col=['#ffcf3f','#ff8f5c','#1f3fd6','#e8659a','#8fdcc8'];
  for(let i=0;i<44;i++){
    const s=document.createElement('i'), a=-Math.PI*(.42+Math.random()*.5), v=90+Math.random()*190, x=Math.cos(a)*v, y=Math.sin(a)*v;
    s.className='conf'; s.style.cssText=`left:${r.left+r.width/2}px;top:${r.top}px;background:${col[i%5]};border-radius:${i%3?2:9}px`;
    B.append(s);
    s.animate([{transform:'none',opacity:1},{transform:`translate(${x}px,${y}px) rotate(${v*2}deg)`,opacity:1,offset:.4,easing:'ease-in'},{transform:`translate(${x*1.35}px,${y+260}px) rotate(${v*5}deg)`,opacity:0}],{duration:1300+Math.random()*700,easing:'cubic-bezier(.1,.7,.4,1)'}).onfinish=()=>s.remove();
  }
}
function drawCart(){
  const ids=Object.keys(cart).filter(i=>cart[i]>0);
  $('#count').textContent=ids.reduce((s,i)=>s+cart[i],0);
  const sum=ids.reduce((s,i)=>s+cart[i]*P[i][1],0);
  $('#total').textContent=tl(sum);
  cargo(sum);
  $('#pay').disabled=!ids.length; $('#pay').style.opacity=ids.length?1:.5; $('#pay').textContent='Siparişi tamamla';
  $('#lines').innerHTML=ids.map(i=>`<div class="line"><span>${P[i][0]}<small>${tl(P[i][1])}</small></span><button class="q" type="button" data-q="${i},-1" aria-label="Azalt">−</button><b>${cart[i]}</b><button class="q" type="button" data-q="${i},1" aria-label="Artır">+</button></div>`).join('')||'<p class="empty">Sepetin boş. Bir ürün ekleyerek başla.</p>';
}
// Sepete uçma: ürün görseli kavis çizerek sepet düğmesine gider, sepet zıplar
const toList=()=>$('#title').scrollIntoView({behavior:calm.matches?'auto':'smooth',block:'start'});
const calm=matchMedia('(prefers-reduced-motion:reduce)');
function bump(){
  drawCart();
  if(!calm.matches) $('#cartBtn').animate([{transform:'scale(1)'},{transform:'scale(1.22) rotate(-5deg)'},{transform:'scale(.94) rotate(3deg)'},{transform:'scale(1)'}],{duration:420,easing:'ease-out'});
}
function fly(btn){
  const set=btn.closest('[data-fly]'), src=set?set.querySelector('.scene,.kutu'):btn.closest('.card')?.querySelector('.pic');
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
const shut=()=>B.classList.remove('open','cart-open');
document.addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return;
  if(b.dataset.cat){cat=b.dataset.cat;$('.search').value='';draw();shut();toList();}
  if(b.dataset.go){shut();$('#'+b.dataset.go).scrollIntoView({behavior:calm.matches?'auto':'smooth',block:'start'});}
  if(b.dataset.chip){chip=b.dataset.chip;drawSet();$(`[data-chip="${chip}"]`).focus({preventScroll:true});}
  if(b.dataset.pick) toggle(+b.dataset.pick,b);
  if(b.dataset.add){cart[b.dataset.add]=(cart[b.dataset.add]||0)+1;fly(b);added(b);}
  if(b.dataset.q){const [i,d]=b.dataset.q.split(',');cart[i]+=+d;drawCart();}
});
$('.search').oninput=()=>{draw();toList();};
$('.menu').onclick=()=>B.classList.add('open');
$('#pill').onclick=$('#cartBtn').onclick=()=>B.classList.add('cart-open');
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
// Kendi setini oluştur: stoktaki tekil ürünlerden en çok MAX tanesi kutuya girer
const MAX=5, single=c=>P.filter(p=>p[7]&&!p[2].includes('Setler')&&p[2].includes(c)), kinds=C.slice(1).map(c=>c[0]).filter(c=>single(c).length);
let chip=kinds[0], set=[], done=false;
function drawSet(fresh=-1){
  const sum=set.reduce((s,i)=>s+P[i][1],0), full=set.length===MAX;
  $('#chips').innerHTML=kinds.map(c=>`<button type="button" data-chip="${c}" aria-pressed="${c===chip}">${c}</button>`).join('');
  $('#tiles').innerHTML=single(chip).map(p=>{const i=P.indexOf(p), on=set.includes(i);
    return `<button class="tile" type="button" data-pick="${i}" aria-pressed="${on}" ${full&&!on?'disabled':''}><span class="pic" style="background:${p[4]}">${photo(p,200)}</span><span class="nm">${p[0]}</span><b>${tl(p[1])}</b></button>`}).join('');
  $('#slots').innerHTML=Array.from({length:MAX},(_,k)=>k<set.length?`<button class="slot pic${set[k]===fresh?' drop':''}" type="button" data-pick="${set[k]}" aria-label="${P[set[k]][0]}, setten çıkar" style="background:${P[set[k]][4]}">${photo(P[set[k]],200)}</button>`:'<span class="slot"></span>').join('');
  $('#bTip').textContent=done?'Setin sepete eklendi. İstersen yeni bir set yap.':!set.length?`En fazla ${MAX} ürün seç, kutuna girsin.`:full?'Kutun doldu. Çıkarmak için ürüne dokun.':`${set.length} ürün seçtin, ${MAX-set.length} yer kaldı.`;
  $('#bAdd').disabled=set.length<2;
  $('#bAdd').textContent=set.length<2?'En az 2 ürün seç':`Seti sepete ekle, ${tl(sum)}`;
}
function toggle(i,btn){
  const on=set.includes(i), tile=btn.classList.contains('tile'); done=false;
  if(!on&&set.length===MAX) return;
  set=on?set.filter(x=>x!==i):[...set,i];
  drawSet(on?-1:i);
  (tile&&$(`.tile[data-pick="${i}"]`)||$('#chips [aria-pressed=true]')).focus({preventScroll:true});
}
$('#bAdd').onclick=e=>{
  set.forEach(i=>cart[i]=(cart[i]||0)+1); fly(e.currentTarget);
  set=[]; done=true; drawSet();
};
drawSet();
addEventListener('scroll',()=>B.classList.toggle('moved',scrollY>24),{passive:true});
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
