// Mağaza verisi: ürün eklemek, fiyat veya menü değiştirmek için yalnızca bu dosyayı düzenle.
// Ürün alanları: id = petboxkit.com/products/<id>, etiket = menü süzgeçleri, ikon = foto yüklenmezse çizim, stok = false ise "Tükendi".
// Fiyat ve stok 2026-12-29'da siteden elle alındı.
const PRODUCTS=[
 {"id":"premium-7-parcali-kedi-ve-kopek-bakim-seti","ad":"Premium 7 Parçalı Kedi ve Köpek Bakım Seti","fiyat":2700,"etiket":["kopek","kedi","set","bakim-seti","tarak-firca","makas"],"ikon":"kutu","renk":"#ffe08a","foto":"Gemini_Generated_Image_c7e5084597b2ba55.jpg","stok":true},
 {"id":"premium-kopek-egitim-ve-oyun-seti","ad":"Premium Köpek Eğitim ve Oyun Seti","fiyat":1599,"etiket":["kopek","set","oyun-seti","oyuncak","top","cigneme","egitim"],"ikon":"top","renk":"#bfe9dc","foto":"Premium_Evcil_Hayvan_Oyun_Seti_1_7b94945d-9806-480c-b308-3e0e7c61dca1.png","stok":true},
 {"id":"360-ikili-otomatik-kopek-gezdirme-tasmasi","ad":"360 İkili Otomatik Köpek Gezdirme Tasması","fiyat":2460,"etiket":["kopek","tasma"],"ikon":"tasma","renk":"#d3dcfd","foto":"Ikidosticintektasma-3.png","stok":true},
 {"id":"5-parca-kedi-ve-kopek-banyo-tuy-bakim-ve-tarama-seti","ad":"5 Parça Kedi ve Köpek Banyo, Tüy Bakım ve Tarama Seti","fiyat":695,"etiket":["kopek","kedi","set","bakim-seti","banyo","tarak-firca"],"ikon":"kutu","renk":"#ffcbb5","foto":"5_parca_bakim_seti.png","stok":true},
 {"id":"3lu-bakim-fircasi-seti","ad":"3'lü Bakım Fırçası Seti","fiyat":240,"etiket":["kopek","kedi","set","bakim-seti","tarak-firca"],"ikon":"firca","renk":"#f9d6e0","foto":"EleganSiyahBakimAletleriDuzeni.png","stok":true},
 {"id":"rainbow-play-3-lu-premium-oyun-topu-seti","ad":"Rainbow Play – 3'lü Premium Oyun Topu Seti","fiyat":450,"etiket":["kopek","set","oyun-seti","oyuncak","top"],"ikon":"top","renk":"#d5efbc","foto":"PetBoxKitRainbowPlayGokkusagiToplari.png","stok":true},
 {"id":"kedi-ve-kopek-tiras-makasi-seti-4-makas-metal-tarak-ve-ozel-canta","ad":"Kedi ve Köpek Tıraş Makası Seti – 4 Makas, Metal Tarak ve Özel Çanta","fiyat":4499,"etiket":["kopek","kedi","set","bakim-seti","makas"],"ikon":"makas","renk":"#ffe08a","foto":"Gokkusagi_ve_Siyah_Kuafor_Setleri.png","stok":true},
 {"id":"portatif-seyahat-sulugu","ad":"Portatif Seyahat Suluğu","fiyat":779,"etiket":["kopek","kedi","suluk"],"ikon":"suluk","renk":"#bfe9dc","foto":"Gemini_Generated_Image_d60d38ac8acbf2d8_1.jpg","stok":true},
 {"id":"led-isikli-kedi-ve-kopek-tirnak-makasi","ad":"LED Işıklı Kedi ve Köpek Tırnak Makası","fiyat":895,"etiket":["kopek","kedi","makas"],"ikon":"makas","renk":"#d3dcfd","foto":"Gemini_Generated_Image_d867800a9def9f0d.jpg","stok":true},
 {"id":"cift-baslikli-kedi-ve-kopek-dis-fircasi","ad":"Çift Başlıklı Kedi ve Köpek Diş Fırçası","fiyat":189,"etiket":["kopek","kedi","dis","banyo"],"ikon":"firca","renk":"#ffcbb5","foto":"Krem_zeminde_mavi_pet_dis_fircasi-1.png","stok":true},
 {"id":"kedi-kopek-kitik-acici-tarak","ad":"Kedi Köpek Kıtık Açıcı Tarak","fiyat":210,"etiket":["kopek","kedi","tarak-firca"],"ikon":"tarak","renk":"#f9d6e0","foto":"Mavi_Sapli_Metal_Tuy_Taragi.png","stok":true},
 {"id":"active-stick-kopek-egitim-cigneme-oyuncagi","ad":"Active Stick – Premium Eğitim ve Çiğneme Oyuncağı","fiyat":650,"etiket":["kopek","oyuncak","egitim","cigneme"],"ikon":"top","renk":"#d5efbc","foto":"RenkliKopekEgitimOyuncagiveEvcilDostlar_1.png","stok":true},
 {"id":"chew-ring-premium-dokulu-cigneme-halkasi","ad":"Chew Ring – Premium Dokulu Çiğneme Halkası","fiyat":629,"etiket":["kopek","oyuncak","cigneme"],"ikon":"halka","renk":"#ffe08a","foto":"KahverengiDokuluKopekCignemeHalkasi.png","stok":true},
 {"id":"kedi-ve-kopek-kitik-acici","ad":"Kedi ve Köpek Kıtık Açıcı","fiyat":759,"etiket":["kopek","kedi","tarak-firca"],"ikon":"tarak","renk":"#bfe9dc","foto":"Yesil_evcil_hayvan_tuy_acma_taragi-2.png","stok":true},
 {"id":"kendini-temizleyen-kedi-ve-kopek-tuy-taragi","ad":"Kendini Temizleyen Kedi ve Köpek Tüy Tarağı","fiyat":589,"etiket":["kopek","kedi","tarak-firca"],"ikon":"firca","renk":"#d3dcfd","foto":"Pistachio_Yesili_PetBoxKit_Tuy_Fircasi-4.png","stok":true},
 {"id":"olu-tuy-toplayici-bakim-fircasi","ad":"Ölü Tüy Toplayıcı Bakım Fırçası","fiyat":350,"etiket":["kopek","kedi","tarak-firca"],"ikon":"firca","renk":"#ffcbb5","foto":"Gemini_Generated_Image_6e3je66e3je66e3j_1_6f4f0bc9-d7ea-44f7-9a88-0ddcce64dab7.jpg","stok":true},
 {"id":"pire-tasmasi","ad":"Pire Tasması","fiyat":366,"etiket":["kopek","kedi","tasma","banyo"],"ikon":"halka","renk":"#f9d6e0","foto":"Gemini_Generated_Image_9933ce3a69aface0_2.jpg","stok":true},
 {"id":"sampuan-hazneli-silikon-kedi-kopek-banyo-fircasi","ad":"Şampuan Hazneli Silikon Kedi ve Köpek Banyo Fırçası","fiyat":179,"etiket":["kopek","kedi","banyo"],"ikon":"firca","renk":"#d5efbc","foto":"GulumseyenTurkuazSilikonFirca.png","stok":true},
 {"id":"kedi-kopek-tuy-toplama-eldiveni","ad":"Tüy Toplama Eldiveni","fiyat":190,"etiket":["kopek","kedi","tarak-firca"],"ikon":"eldiven","renk":"#ffe08a","foto":"Siyah_Pet_Tuyu_Temizleme_Eldiveni.png","stok":true},
 {"id":"bakim-seti","ad":"Bakım Seti","fiyat":1799,"etiket":["kopek","kedi","set","bakim-seti","tarak-firca"],"ikon":"kutu","renk":"#bfe9dc","foto":"PetBoxKit_Premium_Evcil_Hayvan_Bakim_Seti.png","stok":false},
 {"id":"tirnak-bakim-seti","ad":"İlk Yardım Seti","fiyat":1299,"etiket":["kopek","kedi","set","gezi-seti"],"ikon":"kutu","renk":"#d3dcfd","foto":"aidkit.png","stok":false},
 {"id":"kedi-kopek-kitik-acici-firca","ad":"Kıtık Açıcı Fırça","fiyat":599,"etiket":["kopek","kedi","tarak-firca"],"ikon":"firca","renk":"#ffcbb5","foto":"Yesil_Turuncu_Evcil_Hayvan_Taragi.png","stok":false},
 {"id":"metal-bakim-taragi","ad":"Premium Paslanmaz Çelik Kedi ve Köpek Tarağı","fiyat":349,"etiket":["kopek","kedi","tarak-firca"],"ikon":"tarak","renk":"#f9d6e0","foto":"Sade_Metalik_Tuy_Bakim_Taragi.png","stok":false},
 {"id":"kitik-acici-set","ad":"Seyahat Seti","fiyat":1499,"etiket":["kopek","kedi","set","gezi-seti"],"ikon":"kutu","renk":"#d5efbc","foto":"Premium_Yesil_Evcil_Hayvan_Bakim_Seti-5.png","stok":false},
 {"id":"tarak-seti","ad":"Tarama Seti","fiyat":1199,"etiket":["kopek","kedi","set","bakim-seti","tarak-firca"],"ikon":"tarak","renk":"#ffe08a","foto":"PetBoxKit_Evcil_Bakim_Seti.png","stok":false}
];
// Sol menü: f = süzgeç. tum: tüm etiketler olmalı, max/min: TL sınırı. Alt menüsü olan başlığın süzgeci alt menülerin birleşimidir.
const MENU=[
 {ad:'Tüm Ürünler',ikon:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',f:{}},
 {ad:'Köpek',ikon:'M12 11c3 0 6 3 6 6 0 2-1.5 3-3 3-1 0-2-.5-3-.5s-2 .5-3 .5c-1.5 0-3-1-3-3 0-3 3-6 6-6zM5 10a2 2.5 0 104 0 2 2.5 0 10-4 0M9 5a2 2.5 0 104 0 2 2.5 0 10-4 0M13 5a2 2.5 0 104 0 2 2.5 0 10-4 0M17 10a2 2.5 0 104 0 2 2.5 0 10-4 0',f:{tum:['kopek']},alt:[
  {ad:'Oyuncak ve Eğitim',f:{tum:['kopek','oyuncak']}},
  {ad:'Tasma ve Gezdirme',f:{tum:['kopek','tasma']}},
  {ad:'Tüy Bakımı',f:{tum:['kopek','tarak-firca']}},
  {ad:'Banyo ve Hijyen',f:{tum:['kopek','banyo']}}]},
 {ad:'Kedi',ikon:'M5 20V8l3-4 2 4h4l2-4 3 4v12zM9 13h.01M15 13h.01M10 16.5c1 .8 3 .8 4 0',f:{tum:['kedi']},alt:[
  {ad:'Tüy Bakımı',f:{tum:['kedi','tarak-firca']}},
  {ad:'Banyo ve Hijyen',f:{tum:['kedi','banyo']}},
  {ad:'Tırnak ve Tıraş',f:{tum:['kedi','makas']}}]},
 {ad:'Setler ve Kutular',ikon:'M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10',f:{tum:['set']},alt:[
  {ad:'Bakım Setleri',f:{tum:['bakim-seti']}},
  {ad:'Oyun Setleri',f:{tum:['oyun-seti']}},
  {ad:'Seyahat ve İlk Yardım',f:{tum:['gezi-seti']}}]},
 {ad:'Bakım',ikon:'M4 7h16v4H4zM6 11v7M10 11v7M14 11v7M18 11v7',alt:[
  {ad:'Tarak ve Fırça',f:{tum:['tarak-firca']}},
  {ad:'Makas ve Tırnak',f:{tum:['makas']}},
  {ad:'Banyo ve Hijyen',f:{tum:['banyo']}},
  {ad:'Diş Bakımı',f:{tum:['dis']}}]},
 {ad:'Oyuncak',ikon:'M12 3a9 9 0 100 18 9 9 0 000-18zM5 7c5 2 5 8 0 10M19 7c-5 2-5 8 0 10',alt:[
  {ad:'Toplar',f:{tum:['top']}},
  {ad:'Çiğneme',f:{tum:['cigneme']}},
  {ad:'Eğitim',f:{tum:['egitim']}}]},
 {ad:'Gezi ve Seyahat',ikon:'M12 4a7 7 0 100 14 7 7 0 000-14zM12 18v3',alt:[
  {ad:'Tasmalar',f:{tum:['tasma']}},
  {ad:'Suluklar',f:{tum:['suluk']}},
  {ad:'Seyahat Setleri',f:{tum:['gezi-seti']}}]},
 {ad:'Fırsatlar',ikon:'M3 12l9-9h8v8l-9 9zM15.5 8.5h.01',alt:[
  {ad:'500 TL Altı',f:{max:500}},
  {ad:'1.000 TL Altı',f:{max:1000}},
  {ad:'Tek Başına Kargo Bedava',f:{min:600}}]}
];
// Mağaza ayarları. whatsapp: başında 90 olan numara, örnek 905551112233. Boşsa düğme "numara eklenmedi" der.
const STORE={whatsapp:'',kargoEsik:600};
// Kendi setini oluştur: set olmayan farklı ürünlerden en az "adet" kadar seçilirse "oran" yüzde indirim (taslak oranlar)
const SET_KURAL=[{adet:5,oran:15},{adet:3,oran:10}];
// Fiyat süzgeci aralıkları (TL)
const FIYAT=[{ad:'500 TL altı',min:0,max:499},{ad:'500–1.000 TL',min:500,max:1000},{ad:'1.000 TL üstü',min:1001,max:1e9}];
// Etiketlerin ekranda görünen adları
const ETIKET={kopek:'Köpek',kedi:'Kedi',set:'Set','bakim-seti':'Bakım seti','oyun-seti':'Oyun seti','gezi-seti':'Seyahat seti',oyuncak:'Oyuncak',top:'Top',cigneme:'Çiğneme',egitim:'Eğitim',tasma:'Tasma',suluk:'Suluk',banyo:'Banyo ve hijyen','tarak-firca':'Tarak ve fırça',makas:'Makas',dis:'Diş bakımı'};
// Ürün bulucu soruları: her seçenek bir süzgeç parçası verir
const TEST=[
 {s:'Kimin için bakıyorsun?',c:[{ad:'Köpeğim',f:{pet:'kopek'}},{ad:'Kedim',f:{pet:'kedi'}}]},
 {s:'Ne arıyorsun?',c:[{ad:'Oyun ve eğitim',f:{tag:['oyuncak']}},{ad:'Tüy bakımı',f:{tag:['tarak-firca']}},{ad:'Banyo ve hijyen',f:{tag:['banyo','dis']}},{ad:'Gezi ve tasma',f:{tag:['tasma','suluk']}},{ad:'Hepsi bir arada set',f:{tag:['set']}}]},
 {s:'Bütçen ne kadar?',c:[{ad:'500 TL altı',f:{max:499}},{ad:'500–1.500 TL',f:{min:500,max:1500}},{ad:'Fark etmez',f:{}}]}];
// Kategori renk dünyaları: sol menüdeki grup adına göre arka plan renkleri (3 renk lekesi)
const DUNYA={'Köpek':['#ff9a3d','#ff5f6d','#ffd36e'],'Kedi':['#9b6bff','#4b3bd6','#e48bd8'],'Setler ve Kutular':['#ffcf3f','#1f3fd6','#8fdcc8'],'Bakım':['#7fd1c7','#4f7bff','#c9f2e1'],'Oyuncak':['#ff7a59','#ffcf3f','#6fd3ff'],'Gezi ve Seyahat':['#6fb7ff','#3a5bd9','#b8f0ff'],'Fırsatlar':['#ff4d6d','#ffb703','#fb8500'],'Favorilerim':['#ff6b8b','#c86bff','#ffd1dc']};
// Yılbaşı teması bu tarihten sonra kendiliğinden kapanır
const YILBASI_BITIS='2027-01-07';
// Sık sorulan sorular. Cevabı boş olan soru gösterilmez (mağaza bilgisi gelince doldurulur).
const SSS=[
 {s:'Kargo ücreti ne kadar?',c:`${STORE.kargoEsik.toLocaleString('tr-TR')} TL ve üzeri siparişlerde kargo ücretsiz. Altındaki siparişlerde kargo ücreti ödeme adımında gösterilir.`},
 {s:'Siparişim kaç günde gelir?',c:''},
 {s:'Ürünü iade edebilir miyim?',c:'Mesafeli satışlarda teslimattan itibaren 14 gün içinde cayma hakkın var. Ürünü kullanılmamış ve paketiyle göndermen yeterli.'},
 {s:'Kendi setini oluştur indirimi nasıl çalışıyor?',c:'Set olmayan farklı ürünlerden '+SET_KURAL.slice().reverse().map(r=>`${r.adet} tane seçersen %${r.oran}`).join(', ')+' indirim sepette kendiliğinden uygulanır.'},
 {s:'Hangi ürün evcil hayvanıma uygun?',c:'Sayfadaki "Sana uygun ürünü bul" testindeki 3 soruyu cevapla, sana en uygun ürünleri önerelim.'},
 {s:'Hediye paketi yapıyor musunuz?',c:'Evet. Sepette "Hediye paketi olsun" kutusunu işaretleyip bir not yazabilirsin.'}];
// Patili müşterilerimiz: gerçek müşteri fotoğrafları gelince {foto:'dosya.jpg', ad:'Pamuk', not:'...'} şeklinde eklenir. Boşsa bölüm görünmez.
const MUSTERI=[];
