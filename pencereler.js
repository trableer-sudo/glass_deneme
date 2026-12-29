// Pencereler: ürün detayı, kendi setini oluştur, ürün bulucu test, WhatsApp. app.js'teki $, byId, cart, favs, bump, tl, photo, favBtn kullanılır.
const dlg=$('#dlg');
const xBtn='<button class="q x" type="button" data-close aria-label="Kapat">×</button>';
function show(html,label){
  dlg.innerHTML=`<div class="dlg-in">${xBtn}${html}</div>`; dlg.setAttribute('aria-label',label);
  if(!dlg.open) dlg.showModal?dlg.showModal():dlg.setAttribute('open','');
  dlg.scrollTop=0;
}
const hide=()=>dlg.close?dlg.close():dlg.removeAttribute('open');
const mini=p=>`<div class="mini"><div class="pic" data-open="${p.id}" style="background:${p.renk}">${photo(p,240)}</div><div><button class="nm" type="button" data-open="${p.id}">${p.ad}</button><b>${tl(p.fiyat)}</b></div><button class="add" type="button" data-add="${p.id}">Ekle</button></div>`;

// Ürün detayı: büyük görsel, etiketler, sepete ekle, favori, birlikte alınanlar
const ORTAK=['kopek','kedi'];
function related(p){
  const t=p.etiket.filter(e=>!ORTAK.includes(e));
  return PRODUCTS.filter(x=>x!==p&&x.stok).map(x=>({x,s:x.etiket.filter(e=>t.includes(e)).length+(x.etiket.includes('set')!==p.etiket.includes('set')?0.5:0)}))
    .filter(o=>o.s>0).sort((a,b)=>b.s-a.s).slice(0,3).map(o=>o.x);
}
function detail(id){
  const p=byId[id]; if(!p) return;
  const r=related(p);
  show(`<div class="det"><div class="dpic" style="background:${p.renk}">${photo(p,900)}</div><div class="dbody">
    <h2>${p.ad}</h2><div class="price big">${tl(p.fiyat)}</div>
    <p class="stock ${p.stok?'ok':''}">${p.stok?'Stokta, hemen kargoya verilir':'Şu an tükendi'}</p>
    <p class="tags">${p.etiket.map(e=>`<span>${ETIKET[e]||e}</span>`).join('')}</p>
    <div class="row"><button class="add" type="button" ${p.stok?`data-add="${p.id}">Sepete ekle`:'disabled>Tükendi'}</button>${favBtn(p.id,1)}</div>
    <a class="more" href="https://petboxkit.com/products/${p.id}" target="_blank" rel="noopener">Mağazada ürün sayfasını aç</a>
  </div></div>${r.length?`<h3 class="sub-h">Bununla birlikte alınanlar</h3><div class="minis">${r.map(mini).join('')}</div>`:''}`,p.ad);
}

// Kendi setini oluştur: set olmayan, stokta olan ürünlerden seçim
const kitPick=new Set();
const kitItems=()=>PRODUCTS.filter(p=>p.stok&&!p.etiket.includes('set'));
function kitSum(){
  const ps=[...kitPick].map(i=>byId[i]), sum=ps.reduce((s,p)=>s+p.fiyat,0);
  const k=SET_KURAL.find(r=>ps.length>=r.adet), up=SET_KURAL.filter(r=>r.adet>ps.length).pop();
  const d=k?Math.round(sum*k.oran/100):0;
  return `<div class="ksum"><div><b>${ps.length} ürün seçtin</b><span>${up?`${up.adet-ps.length} ürün daha seç, %${up.oran} indirim kazan.`:`En yüksek indirimi kazandın.`}</span></div>
    <div class="kt">${d?`<s>${tl(sum)}</s>`:''}<b>${tl(sum-d)}</b>${d?`<span>%${k.oran} set indirimi, −${tl(d)}</span>`:''}</div>
    <button class="add" type="button" data-kitadd ${ps.length?'':'disabled'}>Seti sepete ekle</button></div>`;
}
function kit(){
  show(`<h2>Kendi setini oluştur</h2><p class="lead">İstediğin ürünleri seç. ${SET_KURAL.slice().reverse().map(r=>`${r.adet} ürüne %${r.oran}`).join(', ')} indirim sepette kendiliğinden uygulanır.</p>
    <div class="kgrid">${kitItems().map(p=>`<button class="kitem" type="button" data-kpick="${p.id}" aria-pressed="${kitPick.has(p.id)}"><span class="pic" style="background:${p.renk}">${photo(p,240)}</span><span class="kn">${p.ad}</span><b>${tl(p.fiyat)}</b><i class="tick" aria-hidden="true">✓</i></button>`).join('')}</div>
    <div id="ksum">${kitSum()}</div>`,'Kendi setini oluştur');
}

// Ürün bulucu: 3 soru, cevaplara göre en uygun 3 ürün
let ans=[];
function finder(){
  const i=ans.length;
  if(i<TEST.length){
    const t=TEST[i];
    show(`<p class="step">Soru ${i+1} / ${TEST.length}</p><h2>${t.s}</h2><div class="answers">${t.c.map((c,k)=>`<button class="ans" type="button" data-ans="${k}">${c.ad}</button>`).join('')}</div>${i?'<button class="link" type="button" data-back>Geri dön</button>':''}`,'Ürün bulucu');
    return;
  }
  const f=Object.assign({},...ans.map((k,j)=>TEST[j].c[k].f));
  const ok=(p,bud)=>p.stok&&(!f.pet||p.etiket.includes(f.pet))&&(!f.tag||f.tag.some(t=>p.etiket.includes(t)))&&(!bud||((f.min==null||p.fiyat>=f.min)&&(f.max==null||p.fiyat<=f.max)));
  let list=PRODUCTS.filter(p=>ok(p,1)), note='';
  if(!list.length){list=PRODUCTS.filter(p=>ok(p,0));note='<p class="lead">Bütçene tam uyan ürün bulamadım, en yakın seçenekler bunlar.</p>';}
  list.sort((a,b)=>(b.etiket.includes('set')-a.etiket.includes('set'))||(b.fiyat-a.fiyat));
  show(`<h2>Sana önerilerimiz</h2>${note}<div class="minis">${list.slice(0,3).map(mini).join('')||'<p class="empty">Uygun ürün bulunamadı.</p>'}</div><button class="link" type="button" data-restart>Baştan başla</button>`,'Ürün bulucu sonuçları');
}

// WhatsApp düğmesi
const wa=$('#wa');
if(STORE.whatsapp) wa.href=`https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent('Merhaba, PetBoxKit ürünleri hakkında bilgi almak istiyorum.')}`;
wa.addEventListener('click',e=>{if(!STORE.whatsapp){e.preventDefault();show('<h2>WhatsApp</h2><p class="lead">Mağazanın WhatsApp numarası henüz eklenmedi.</p>','WhatsApp');}});

document.addEventListener('click',e=>{
  const o=e.target.closest('[data-open]'); if(o){detail(o.dataset.open);return;}
  const b=e.target.closest('button');
  if(e.target===dlg){hide();return;} // pencere dışına tıklama
  if(!b) return;
  if('close' in b.dataset) hide();
  if('kit' in b.dataset){shut();kit();}
  if('find' in b.dataset){shut();ans=[];finder();}
  if(b.dataset.kpick){const i=b.dataset.kpick; kitPick.has(i)?kitPick.delete(i):kitPick.add(i); b.setAttribute('aria-pressed',kitPick.has(i)); $('#ksum').innerHTML=kitSum();}
  if('kitadd' in b.dataset){kitPick.forEach(i=>cart[i]=(cart[i]||0)+1); kitPick.clear(); hide(); bump(); B.classList.add('cart-open');}
  if(b.dataset.ans){ans.push(+b.dataset.ans);finder();}
  if('back' in b.dataset){ans.pop();finder();}
  if('restart' in b.dataset){ans=[];finder();}
});
