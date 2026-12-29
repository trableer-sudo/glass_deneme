# Glass site deneme (PetBoxKit)

www.petboxkit.com ürünleriyle yapılmış, cam menülü satış sitesi görünüm denemesi. Canlı Shopify sitesine bağlı değildir.

## Dosyalar
- `index.html`: sayfa iskeleti ve kutu sahnesinin SVG'si
- `style.css`: tüm stiller; renkler ve ölçüler `:root` içinde
- `app.js`: ürün listesi (`P`), kategoriler (`C`), sepet, kaydırma hareketleri, sepete uçma, kutu açılışı (`PARTS`, `paint`)
- `img/`: kutudan çıkan ürünlerin arka planı silinmiş görselleri

Kütüphane ve derleme adımı yok. `index.html` tarayıcıda doğrudan açılır.

## Hazır olanlar
- Cam kategori menüsü; telefonda sağa kaydırınca açılır, sola kaydırınca kapanır
- Arama, kategori süzme, cam sepet paneli, 600 TL ücretsiz kargo hesabı
- Sepete uçma efekti
- Sayfa kaydıkça açılan kutu (Köpek Eğitim ve Oyun Seti) ve hareketli arka plan

- Patili kargo çubuğu (`cargo`, `confetti`): sepette ve sağ alttaki küçük panelde; sınır `FREE`
- "Kendi setini oluştur" (`drawSet`, `toggle`): stoktaki tekil ürünlerden 2 ile `MAX` arası seçim, indirim yok
- Üst kargo şeridi, kaydırınca dolan üst çubuk, geniş kartlar (`WIDE`), alt bölüm

## Bilinmesi gerekenler
- Teslimat süresi, iade ve iletişim bilgisi eksik; mağaza sahibinden gelince alt bölüme eklenecek
- Fiyat ve stok 2026-12-29'da siteden elle alındı, kendiliğinden güncellenmez
- Ürün kartı fotoğrafları cdn.shopify.com adresinden yüklenir; yüklenmezse çizim görünür
- Kategori grupları ve kutudaki parça açıklamaları taslaktır, mağaza sahibi onaylamadı
- Ödeme bağlı değil, renk gibi varyant seçimi yok

## Sıradaki fikirler
1. Shopify temasına çevirme: ürün, stok ve ödeme mağazadan gelsin

## Çalışma kuralları
- Türkçe ve kısa yanıt ver, kodu sohbette tekrarlama
- Mevcut tasarımı ve özellikleri koru, yalnızca ilgili dosyayı oku
- Hareketlerde `prefers-reduced-motion` desteğini koru
- İş sonunda kısa rapor: yapılanlar, değişen dosyalar, test sonucu, kalan sorunlar
