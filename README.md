<p align="right"><a href="README.md"><img src="docs/dil/tr-on.svg" height="34" alt="Türkçe"></a> <a href="README.en.md"><img src="docs/dil/en-off.svg" height="34" alt="English"></a></p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/kapak-dark.svg">
  <img src="docs/kapak-light.svg" alt="texa.anlayana.com" width="100%">
</picture>

Kişisel sitem: **[texa.anlayana.com](https://texa.anlayana.com)**. İlk ekranda adım, Türkiye'den gerçek bir yerin arazisine oturuyor. Her girişte dokuz yerden biri geliyor. Aşağı kaydırınca harfler toprağa batıyor, projelerim o arazinin sırtlarında duruyor. Yer adına dokununca arazi, sıradaki yere dönüşüyor. Gökteki ay o gecenin gerçek evresinde.

<p align="center"><img src="img/kart.jpg" alt="Adım Erciyes'in yamacında, nokta bulutu olarak" width="80%"></p>

[/ucus](https://texa.anlayana.com/ucus/) sayfasında aynı projeleri bir drone'la geziyorsun, istersen kumandayı alıp kendin uçuruyorsun.

<p align="center"><img src="img/paylasim.jpg" alt="Uçuş sayfası: gün batımında tarlanın üstünde bir drone" width="80%"></p>

```mermaid
flowchart LR
    Y[src-ana/yap.py<br>yazılar] --> I[index.html]
    C[ana.css + ana.js] --> I
    K[src-ana/konum.py<br>yükseklik verisi] --> H[konum/*.webp] --> W[isci.js<br>arka planda hazırlık] --> L[lidar.js + sahne.js<br>WebGL 2] --> I
    U[ucus/src] -- derle.sh --> J[ucus/site.js<br>Three.js]
    I --> G[GitHub Pages] --> S[texa.anlayana.com]
    J --> G
```

| Yer | Ne |
|---|---|
| `src-ana/yap.py` | Ana sayfanın yazıları. Çalıştırınca `index.html` üretiliyor |
| `ana.css`, `ana.js` | Ana sayfanın görünümü ve hareketleri |
| `isci.js` | Bir yeri arka planda hazırlıyor: haritayı açıyor, ada uygun yamacı buluyor. Böylece sayfa takılmıyor |
| `lidar.js` | Araziyi çizen motor. Noktaların yalnızca ekranda görünen karelerini çiziyor, bir yeri ötekine dönüştürüyor |
| `sahne.js` | Açılış, kamera, arazide yaşayanlar ve modelleri. Telefon yavaşlarsa önce nokta sayısını azaltıyor |
| `src-ana/konum.py` | Bir koordinattan yeni arazi haritası üretiyor |
| `src-ana/yap404.py` | 404 sayfasını üretiyor |
| `src-ana/yazi.py` | B612 yazı tipine eksik Türkçe harfleri ekliyor |
| `optik/` | Optik okuyucu: test kâğıtlarını fotoğraftan okuyor, her şey tarayıcıda çalışıyor |
| `ucus/` | Three.js uçuş sayfası, `ucus/src/derle.sh` ile derleniyor |

Arazi verisi: [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) (SRTM, Copernicus EU-DEM).

Yazı tipleri: Ufuk (B612'den uyarlandı), Anybody ve Atkinson Hyperlegible Next. Üçü de SIL Open Font License.
