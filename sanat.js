// Görünüm: gece modu, saate göre ışık, yılbaşı teması, ışıltılı cam. Ürünler ve manşet hareket etmez.
const H=document.documentElement, koyuMq=matchMedia('(prefers-color-scheme:dark)');
// Gece modu: sayfanın teması (data-theme) varsa ona, yoksa cihazın ayarına uyar
function tema(){const t=H.dataset.theme; H.classList.toggle('koyu',t?t==='dark':koyuMq.matches);}
koyuMq.addEventListener?.('change',tema);
new MutationObserver(tema).observe(H,{attributes:true,attributeFilter:['data-theme']}); tema();
// Saate göre ışık: sabah, gün, akşam, gece
function saat(){const h=new Date().getHours(); B.dataset.saat=h<6||h>=22?'gece':h<11?'sabah':h<17?'gun':'aksam';}
saat(); setInterval(saat,600000);
// Yılbaşı teması: YILBASI_BITIS tarihine kadar kar ve duyuru bandı
const yb=new Date()<new Date(YILBASI_BITIS+'T00:00:00');
B.classList.toggle('yilbasi',yb); $('#duyuru').hidden=!yb;
// Işıltılı cam: fare menü öğeleri, araç kartları ve çiplerin üstünde gezince ışık izi
addEventListener('pointermove',e=>{
  const t=e.target.closest?.('.item,.tool,.chip'); if(!t||e.pointerType!=='mouse') return;
  const r=t.getBoundingClientRect(); t.style.setProperty('--mx',e.clientX-r.left+'px'); t.style.setProperty('--my',e.clientY-r.top+'px');
},{passive:true});
