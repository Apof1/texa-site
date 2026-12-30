<p align="right"><a href="README.md"><img src="docs/dil/tr-off.svg" height="30" alt="Türkçe"></a> <a href="README.en.md"><img src="docs/dil/en-on.svg" height="30" alt="English"></a></p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/kapak-en-dark.svg">
  <img src="docs/kapak-en-light.svg" alt="texa.anlayana.com" width="100%">
</picture>

My personal site: **[texa.anlayana.com](https://texa.anlayana.com)**. On the first screen my name sits on the land of a real place in Türkiye, one of nine, picked at random on each visit. As you scroll the letters sink into the ground and my projects stand on the ridges of the same land. Tap the place name and the land turns into the next place. The moon in the sky is in tonight's real phase.

<p align="center"><img src="img/kart.jpg" alt="My name on the slope of Mount Erciyes, drawn as a point cloud" width="80%"></p>

On [/ucus](https://texa.anlayana.com/ucus/) you visit the same projects with a drone, and you can take the controls and fly it yourself.

<p align="center"><img src="img/paylasim.jpg" alt="The flight page: a drone over a field at sunset" width="80%"></p>

```mermaid
flowchart LR
    Y[src-ana/yap.py<br>texts] --> I[index.html]
    C[ana.css + ana.js] --> I
    K[src-ana/konum.py<br>elevation data] --> H[konum/*.webp] --> W[isci.js<br>prepares in the background] --> L[lidar.js + sahne.js<br>WebGL 2] --> I
    U[ucus/src] -- derle.sh --> J[ucus/site.js<br>Three.js]
    I --> G[GitHub Pages] --> S[texa.anlayana.com]
    J --> G
```

| Where | What |
|---|---|
| `src-ana/yap.py` | The home page texts. Running it writes `index.html` |
| `ana.css`, `ana.js` | Look and motion of the home page |
| `isci.js` | Prepares a place in the background: opens the map, finds a slope for the name. The page never freezes for it |
| `lidar.js` | The engine that draws the land. It sends only the squares of points that are on screen and turns one place into another |
| `sahne.js` | Intro, camera, and the models that live on the land. If a phone gets slow it lowers the number of points first |
| `src-ana/konum.py` | Makes a new terrain map from a coordinate |
| `src-ana/yap404.py` | Builds the 404 page |
| `src-ana/yazi.py` | Adds the missing Turkish letters to the B612 typeface |
| `optik/` | Exam reader: reads multiple choice papers from photos, all in the browser |
| `ucus/` | The Three.js flight page, built with `ucus/src/derle.sh` |

Terrain data: [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) (SRTM, Copernicus EU-DEM).

Typefaces: Ufuk (adapted from B612), Anybody and Atkinson Hyperlegible Next. All three are under the SIL Open Font License.
