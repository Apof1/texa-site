<p align="right"><a href="README.md"><img src="docs/dil/tr-on.svg" height="30" alt="Türkçe"></a> <a href="README.en.md"><img src="docs/dil/en-off.svg" height="30" alt="English"></a></p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/kapak-dark.svg">
  <img src="docs/kapak-light.svg" alt="texa.anlayana.com" width="100%">
</picture>

Kişisel sitem: **[texa.anlayana.com](https://texa.anlayana.com)**. İlk ekran bir yapay ufuk göstergesi, aşağı kaydırdıkça tono atıyor ve hava kararıyor. Altında projelerim var.

[/ucus](https://texa.anlayana.com/ucus/) sayfasında aynı projeleri bir drone'la geziyorsun, istersen kumandayı alıp kendin uçuruyorsun.

<p align="center"><img src="img/paylasim.jpg" alt="Uçuş sayfası: gün batımında tarlanın üstünde bir drone" width="80%"></p>

```mermaid
flowchart LR
    Y[src-ana/yap.py<br>yazılar] --> I[index.html]
    C[ana.css + ana.js] --> I
    U[ucus/src] -- derle.sh --> J[ucus/site.js<br>Three.js]
    I --> G[GitHub Pages] --> S[texa.anlayana.com]
    J --> G
```

| Yer | Ne |
|---|---|
| `src-ana/yap.py` | Ana sayfanın yazıları. Çalıştırınca `index.html` üretiliyor |
| `ana.css`, `ana.js` | Ana sayfanın görünümü ve hareketleri |
| `src-ana/yazi.py` | B612 yazı tipine eksik Türkçe harfleri ekliyor |
| `ucus/` | Three.js uçuş sayfası, `ucus/src/derle.sh` ile derleniyor |

Yazı tipleri: Ufuk (B612'den uyarlandı), Anybody ve Atkinson Hyperlegible Next. Üçü de SIL Open Font License.
