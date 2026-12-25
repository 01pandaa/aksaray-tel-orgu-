# Aksaray Tel Çit web sitesi

Astro ve TypeScript ile hazırlanmış statik site. 122 sayfa: hizmetler, ilçeler, ilçe × hizmet sayfaları, blog ve kurumsal sayfalar.

## Yayına alma

1. GitHub'da **Settings > Pages > Source** alanında **GitHub Actions** seçin.
2. **Actions > Derle ve GitHub Pages'te yayınla > Run workflow** ile çalıştırın. Sonraki her `main` gönderiminde kendiliğinden yayınlanır.
3. Kendi alan adınız için **Settings > Pages > Custom domain** alanına `aksaraytelorgu.com` yazın, alan adı panelinde DNS kayıtlarını GitHub Pages'e yönlendirin, ardından iş akışını yeniden çalıştırın.

`canonical` ve `sitemap.xml` her zaman `https://aksaraytelorgu.com` adresini gösterir. Başka alan adı kullanacaksanız `astro.config.mjs` içindeki `site` değerini ve `src/config/site.ts` içindeki `gtmHost` değerini değiştirin.

## Renk paletini değiştirme

Bütün renkler `src/styles/tema.css` dosyasındadır. En çok işe yarayanlar:

| Değişken | Nerede görünür | Şimdiki |
|---|---|---|
| `--vurgu` | Arama butonu, ölçü formu, vurgular | `#ffc20e` güvenlik sarısı |
| `--vurgu-koyu` | Sarı butonun üstüne gelince | `#e6ab00` |
| `--murekkep` | Başlıklar, footer | `#1b232a` antrasit |
| `--zemin` | Sayfa zemini | `#eff1f1` |

Bakır turuncu denemek için: `--vurgu: #d9742b; --vurgu-koyu: #bd5f1d;`

## Görselleri güncelleme

- **Gerçek uygulama fotoğrafı ekleme:** `public/images/uygulamalar/<klasör>/` içine atın. `jiletli-tel/`, `eskil/` veya `eskil-jiletli-tel/` gibi klasörler ilgili sayfanın galerisinde en başa otomatik eklenir. Dosya adı alt metin olur, açıklayıcı ad verin. Klasör listesi: `public/images/uygulamalar/OKUBENI.txt`
- **Ürün görseli değiştirme:** `public/images/urunler/` içindeki dosyayı aynı adla değiştirin. Alt metinleri `src/data/image-manifest.json` içindedir.
- **Ürün görsellerinin orijinallerini eski siteden çekme:** **Actions > Eski siteden ürün görsellerini indir**. Bunu alan adını bu siteye taşımadan **önce** yapın. Bilgisayarda: `npm run images`
- **Ana kapak:** `public/images/kapak.webp` (2400x1200). Mobilde `sahneler/merkez-jiletli-tel*.webp` kullanılır. Gerçek fotoğrafa geçince `src/pages/index.astro` içindeki `hero` satırında `srcset` alanını silin ve `illustration: false` yapın.
- **Temsili çizimler:** `public/images/sahneler/`. `scripts/render_scenes.py` ile üretilir, sayfada "Temsili görsel" olarak etiketlenir.

Eksik dosya kırık görsel olarak görünmez, yerine `yedek.svg` gelir ve derleme uyarı verir.

## İçerik düzenleme

| Ne | Dosya |
|---|---|
| Telefon, e-posta, adres, sosyal medya, GTM | `src/config/site.ts` |
| İlçeler ve ilçeye özel metinler | `src/data/districts.ts` |
| Ürünler, ölçüler, sorular | `src/data/services.ts` |
| Referanslar | `src/data/projects.ts` |
| Blog | `src/data/posts.ts` |
| Etiket bulutu | `src/data/keywords.ts` |
| Eski adres yönlendirmeleri | `src/data/redirects.ts` |

Yeni ilçe için `districts.ts` dosyasına kayıt ekleyin; sayfaları, menüsü ve sitemap'i oluşur. Kapak sahnesi için `render_scenes.py` içindeki `scene()` ve `S` listesine de aynı kısa adı ekleyin, yoksa yedek görsel çıkar.

## Dönüşüm ölçümü

Eski sitedeki Google Tag Manager kabı (`GTM-P9D8279W`) yalnızca `aksaraytelorgu.com` üzerinde yüklenir. Butonlar `arama_tiklama` ve `whatsapp_tiklama` olaylarını `dataLayer`'a gönderir.

## Bilgisayarda çalıştırma

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # tip denetimi, derleme, kırık bağlantı ve görsel denetimi
```
