<p align="right"><a href="README.md"><img src="docs/dil/tr-off.svg" height="30" alt="Türkçe"></a> <a href="README.en.md"><img src="docs/dil/en-on.svg" height="30" alt="English"></a></p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/kapak-en-dark.svg">
  <img src="docs/kapak-en-light.svg" alt="texa.anlayana.com" width="100%">
</picture>

My personal site: **[texa.anlayana.com](https://texa.anlayana.com)**. The first screen is an artificial horizon; as you scroll it rolls over and the sky turns to night. My projects are below it.

On [/ucus](https://texa.anlayana.com/ucus/) you visit the same projects with a drone, and you can take the controls and fly it yourself.

<p align="center"><img src="img/paylasim.jpg" alt="The flight page: a drone over a field at sunset" width="80%"></p>

```mermaid
flowchart LR
    Y[src-ana/yap.py<br>texts] --> I[index.html]
    C[ana.css + ana.js] --> I
    U[ucus/src] -- derle.sh --> J[ucus/site.js<br>Three.js]
    I --> G[GitHub Pages] --> S[texa.anlayana.com]
    J --> G
```

| Where | What |
|---|---|
| `src-ana/yap.py` | The home page texts. Running it writes `index.html` |
| `ana.css`, `ana.js` | Look and motion of the home page |
| `src-ana/yazi.py` | Adds the missing Turkish letters to the B612 typeface |
| `ucus/` | The Three.js flight page, built with `ucus/src/derle.sh` |

Typefaces: Ufuk (adapted from B612), Anybody and Atkinson Hyperlegible Next. All three are under the SIL Open Font License.
