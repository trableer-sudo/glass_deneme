# Shopify'a geçişte kurulacaklar

Bu deneme site Shopify'a taşınınca aşağıdaki özellikler gerçek mağaza verisiyle çalışır. Numaralar "Glass deneme: Shopify ve sürreal tasarım seçenekleri" belgesindeki numaralardır. Uygulama ve fiyat seçimi kurulum sırasında, mağazanın planına bakılarak yapılmalı; buradaki adlar yol göstermek içindir.

## 1. Temel taşıma
1. Shopify'ın ücretsiz Horizon temasını temel al. Cam menü, renk dünyaları (`DUNYA`), gece modu ve yazı tipleri tema CSS'ine taşınır (`style.css`).
2. `data.js` içindeki ürünler Shopify ürünleri olur. Etiketler (`etiket`) Shopify'da ürün etiketi veya koleksiyon olarak açılır, menü (`MENU`) koleksiyonlara bağlanır.
3. Kendi setini oluştur indirimi (`SET_KURAL`) Shopify'da otomatik indirim olarak tanımlanır: "set olmayan ürünlerden 3 adet %10, 5 adet %15".
4. `pencereler.js` ve `sanat.js` tema dosyalarına eklenir; sepet işlemleri Shopify sepetine (`/cart/add.js`) bağlanır.

## 2. Ödeme ve güven (21, 22, 23)
- **21 Taksit:** iyzico veya PayTR Shopify'a ödeme yöntemi olarak eklenebiliyor. iyzico kurulum sayfası taksitten söz etmiyor; taksit için iyzico ile görüşülmeli (entegrasyon@iyzico.com). Taksit tablosu ürün sayfasına ödeme sağlayıcının verdiği oranlarla eklenir.
- **22 Kapıda ödeme:** Ayarlar > Ödemeler > Manuel ödeme yöntemleri.
- **23 Üyeliksiz ödeme:** Ayarlar > Müşteri hesapları bölümünde hesabı isteğe bağlı bırak.

## 3. Ürün ve liste (12, 14, 20)
- **12 Kartta renk/beden:** Ürünlere varyant eklenince kartta seçim kutusu çıkar.
- **14 En çok satanlar, yeni gelenler:** Shopify koleksiyon sıralamasında "En çok satanlar" ve "En yeni" hazır gelir.
- **20 Azalan stok uyarısı:** Stok 5'in altına inince "Son X ürün" etiketi, temada ürün stok bilgisiyle gösterilir.
- **13 Fotoğraf galerisi:** Ürüne birden çok görsel eklemek yeterli; deneme sitede `fotolar` alanı aynı işi görüyor.

## 4. Yorum ve sosyal kanıt (24, 33)
- **24 Fotoğraflı yorumlar:** Bir yorum uygulaması kurulur; yorum isteği satış sonrası e-postasıyla (28) gider.
- **33 Patili müşterilerimiz:** Müşterilerin izinle paylaştığı fotoğraflar `MUSTERI` listesine veya yorum uygulamasının galerisine eklenir. Sahte ya da izinsiz fotoğraf kullanılmaz.

## 5. E-posta ve geri getirme (27, 28, 29, 30, 31)
- **27 Terk edilen sepet:** 3 mesaj: 2–4 saat sonra hatırlatma, 24 saat sonra ikinci hatırlatma, 48 saat sonra benzer ürün önerisi. İndirimi yalnızca yüksek tutarlı sepetlerde kullan. Shopify'ın pazarlama otomasyonları veya Klaviyo ile kurulur.
- **28 Satış sonrası:** Teşekkür (hemen), kullanım ipucu (3. gün), yorum isteği (10. gün), tamamlayıcı ürün (30. gün).
- **29 Arkadaşını getir:** Getirene ve gelene ayrı indirim kodu veren bir tavsiye uygulaması.
- **30 Evcil hayvan profili:** Müşteri hesabına hayvanın adı ve doğum günü alanı; doğum gününde otomatik indirim e-postası.
- **31 WhatsApp bildirimi:** Sipariş ve kargo durumunu WhatsApp'tan ileten bir uygulama; müşterinin izni alınarak.

## 6. İçerik, SEO, reklam (32, 34, 35)
- **32 Bakım rehberi:** Shopify blogunda tüy dökümü, tırnak kesimi, ilk köpek rehberi gibi yazılar; her yazıdan ilgili sete bağlantı.
- **34 SEO:** Her ürüne özgün başlık ve açıklama; tema ürün yapılandırılmış verisini (Product) kendisi ekler.
- **35 Meta ve Google ürün akışı:** Facebook & Instagram kanalı ile Meta katalog, Google & YouTube kanalı ile Merchant Center bağlanır; mevcut Meta reklamları katalogla çalışır.

## Eksik bilgiler
- WhatsApp numarası (`STORE.whatsapp`)
- Kargo teslim süresi (SSS'deki boş cevap)
- Set indirim oranlarının onayı (`SET_KURAL`)
