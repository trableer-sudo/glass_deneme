# Glass site deneme (PetBoxKit)

www.petboxkit.com ürünleriyle yapılmış, cam menülü satış sitesi görünüm denemesi. Canlı Shopify sitesine bağlı değildir.

## Dosyalar
- `index.html`: sayfa iskeleti ve kutu sahnesinin SVG'si
- `style.css`: tüm stiller; renkler ve ölçüler `:root` içinde
- `data.js`: mağaza verisi. Ürünler `PRODUCTS` (id, ad, fiyat, etiket, ikon, renk, foto, stok), sol menü `MENU`, ayarlar `STORE` (WhatsApp numarası, kargo eşiği), set indirimi `SET_KURAL`, fiyat süzgeci `FIYAT`, etiket adları `ETIKET`, ürün bulucu soruları `TEST`. Veri işi için yalnızca bu dosyayı oku
- `app.js`: davranış. Bölümler sırayla: çizimler (`art`), menü ve süzme (`fits`, `draw`), sepet (`drawCart`, localStorage anahtarı `pbk-sepet`), tıklamalar (`select`), kaydırma hareketleri, kutu (`PARTS`, `paint`). Süzgeçler `flt`/`drawFilters`, favoriler `favs` (`pbk-fav`), set indirimi `setDisc`
- `sanat.js`: gece modu (`koyu` sınıfı), saate göre ışık, yılbaşı teması (`YILBASI_BITIS`), ışıltılı cam
- `yeni-nesil.html` + `yeni-nesil.css`: aynı veri ve kodla "sıvı cam" görünümlü ikinci sayfa (bento manşet, yüzen üst çubuk, telefonda altta çubuk). Görünüm işi için yalnızca `yeni-nesil.css`
- `docs/shopify-kurulum.md`: Shopify'a geçişte kurulacaklar
- `pencereler.js`: açılan pencereler: ürün detayı (`detail`), kendi setini oluştur (`kit`), ürün bulucu (`finder`), WhatsApp düğmesi, karşılaştır (`compare`), son baktıkların (`pbk-son`), hediye paketi (`pbk-hediye`), SSS ve müşteri fotoğrafları
- `img/`: kutudan çıkan ürünlerin arka planı silinmiş görselleri

Kütüphane ve derleme adımı yok. `index.html` tarayıcıda doğrudan açılır.

## Hazır olanlar
- Cam kategori menüsü; telefonda sağa kaydırınca açılır, sola kaydırınca kapanır
- Açılır alt menüler (akordeon, aynı anda bir grup açık), seçili kategori adres çubuğunda `#Köpek/Tüy Bakımı` olarak kalır
- Tüm ürünlerde arama, fiyata göre sıralama, tükenenler sonda
- Cam sepet paneli; sepet tarayıcıda saklanır, ücretsiz kargo çubuğu, set indirimi satırı
- Kategoriye göre renk dünyası (`DUNYA`), gece modu, rüya manşeti, el çizimi not, dalgalı bölüm kenarları, arka planda yavaşça yüzen cam küreler, yılbaşı karı ve bandı, maskot (boş ekranlar), Fredoka ve Caveat yazı tipleri
- Sepette tamamlayıcı ürün önerisi, hediye paketi ve not, karşılaştır, son baktıkların, ölçü rehberi, foto galerisi (`fotolar` alanı), SSS (`SSS`), müşteri fotoğrafları (`MUSTERI`, boşsa gizli)
- Kendi setini oluştur, ürün bulucu test, ürün detay penceresi (birlikte alınanlar), favoriler, fiyat ve stok süzgeçleri, güven bandı, WhatsApp düğmesi
- Masaüstünde menü kapalıyken yalnız simgeler görünür; açılınca içeriğin üstüne açılır, manşet ve ürünler kaymaz. Dışarı tıklayınca, Esc ile veya kategori seçince kapanır
- Hareketler `style.css` sonundaki "Hareketler" bölümünde: sepete ekle düğmesi üstüne gelince kayarak çıkar, ürün eklenince sepet rozeti zıplar, alt menüler kayarak açılır
- Açık hâliyle sabit duran kutu (Köpek Eğitim ve Oyun Seti); parçaya dokununca açıklama çıkar

## Bilinmesi gerekenler
- Fiyat ve stok 2026-12-29'da siteden elle alındı, kendiliğinden güncellenmez
- Ürün kartı fotoğrafları cdn.shopify.com adresinden yüklenir; yüklenmezse çizim görünür
- Menü başlıkları, ürün etiketleri ve kutudaki parça açıklamaları taslaktır, mağaza sahibi onaylamadı
- Ödeme bağlı değil, renk gibi varyant seçimi yok
- WhatsApp numarası `STORE.whatsapp` boş; set indirim oranları taslak, mağaza sahibi onaylamadı

## Sıradaki fikirler
1. Shopify temasına çevirme: ürün, stok ve ödeme mağazadan gelsin
2. Shopify'da gerçek yorumlar ve müşteri fotoğrafları, taksit ve kapıda ödeme gösterimi
3. "En çok satanlar" sıralaması (satış verisi gerekir)

## Stil
Yalnızca menü ve arka plan (yavaş küreler, kar) hareket eder. Ürün kartları, fotoğraflar ve manşet (kutu sahnesi) kendiliğinden hareket etmez (mağaza sahibi istedi, 2026-12-29). Kutu kaydırmayla açılmaz, sepete uçma efekti yok.

`style.css` başındaki `:root`: yazı #14203a, buton #1f3fd6, vurgu #ffcf3f, zemin #d9e4f7. Cam panel `.glass`, 22px köşe. Seçili menü öğesi lacivert.

## Çalışma kuralları (az token)
- Yalnızca işle ilgili dosyayı, mümkünse ilgili bölümünü oku (`grep -n` ile yerini bul). Tüm depoyu tarama; `.git`, `node_modules`, `dist`, `build`, önbellek ve log klasörlerine bakma
- Veri işi `data.js`, görünüm işi `style.css`, davranış işi `app.js`; başka dosyayı açma
- Çalışan kodu gereksiz yere yeniden yazma veya düzenleme; gereksiz web araştırması, alt ajan ve ekran görüntüsü yok
- Mevcut tasarımı ve özellikleri koru; güvenlik ve kod kalitesinden ödün verme
- İş kapsamı dışında, maliyetli bir adım gerekiyorsa önce sor
- Hareketlerde `prefers-reduced-motion` desteğini koru
- Türkçe ve kısa yanıt ver, kodu sohbette tekrarlama, değişikliği doğrudan dosyaya yaz
- İş sonu raporu en fazla 10 satır: 1) yapılan işlemler 2) değiştirilen dosyalar 3) test sonucu 4) kalan sorunlar
