// Self-check: draws fake exam pages with a filled-in box, "photographs" them, reads them back. Open deneme.html.
"use strict";
(function () {
  const O = window.Optik, PX = 8; // fake page: A4 at 8 px/mm
  let tohum = 7;
  const rast = () => (tohum = (tohum * 1664525 + 1013904223) >>> 0) / 4294967296;
  const tam = n => Math.floor(rast() * n);

  // An A4 exam page with text, bullets and a column line, and the box somewhere on it.
  O.sahteSayfa = function (d, yatay) {
    const cv = document.createElement("canvas"), kutu = document.createElement("canvas");
    cv.width = (yatay ? 297 : 210) * PX; cv.height = (yatay ? 210 : 297) * PX;
    const c = cv.getContext("2d");
    c.fillStyle = "#fff"; c.fillRect(0, 0, cv.width, cv.height);
    c.fillStyle = "#000"; c.fillRect(cv.width / 2 - 2, 12 * PX, 4, cv.height - 24 * PX);
    c.font = `${3.6 * PX}px Arial`;
    for (let y = 16; y < (yatay ? 195 : 280); y += 6.5) for (const x of [12, (yatay ? 297 : 210) / 2 + 6]) {
      if (rast() < .12) c.fillRect(x * PX, (y - 3) * PX, 5 * PX, 5 * PX);          // black squares that are not ours
      c.fillText("■ Aşağıdakilerden hangisi doğrudur? ● A) 12  B) 34".slice(0, 20 + tam(26)), (x + 7) * PX, y * PX);
    }
    O.ciz(kutu, d, PX);
    const x = cv.width - kutu.width - (8 + tam(10)) * PX, y = cv.height - kutu.height - (8 + tam(30)) * PX;
    c.drawImage(kutu, x, y);

    const beklenen = { no: "", cevap: [], kesin: [] }, q = O.BOSLUK;
    const boya = (b, ton, r) => {
      c.fillStyle = `rgb(${ton},${ton},${ton})`; c.beginPath();
      c.arc(x + (b.x + q + (rast() - .5) * .5) * PX, y + (b.y + q + (rast() - .5) * .5) * PX, r * PX, 0, 7); c.fill();
    };
    d.no.forEach(s => { const v = tam(10); beklenen.no += v; boya(s[v], 50 + tam(50), 1.6); });
    d.cevap.forEach(s => {
      const z = rast(), k = tam(d.C), k2 = (k + 1 + tam(d.C - 1)) % d.C;
      if (z < .1) return beklenen.cevap.push(-1), beklenen.kesin.push(true);        // left empty
      boya(s.sik[k], 50 + tam(60), 1.5 + rast() * .25);
      if (z < .18) { boya(s.sik[k2], 50 + tam(60), 1.6); return beklenen.cevap.push(-2), beklenen.kesin.push(true); } // two marks
      if (z < .26) boya(s.sik[k2], 215, 1.6);                                        // a badly erased second mark
      beklenen.cevap.push(k); beklenen.kesin.push(true);
    });
    return { cv, beklenen };
  };

  // Turns the clean page into a "photo": perspective, a table behind it, uneven light, blur, noise.
  O.sahteFoto = function (kaynak, a) {
    const w = a.w, h = Math.round(a.w * (a.dik ? 4 / 3 : 3 / 4)), sw = kaynak.width, sh = kaynak.height;
    const j = () => (rast() - .5) * a.egri * w;
    let k = [[.1 * w + j(), .07 * h + j()], [.9 * w + j(), .07 * h + j()], [.9 * w + j(), .93 * h + j()], [.1 * w + j(), .93 * h + j()]];
    for (let i = 0; i < (a.cevir || 0); i++) k.push(k.shift());
    const H = O._homografi(k, [{ x: 0, y: 0 }, { x: sw, y: 0 }, { x: sw, y: sh }, { x: 0, y: sh }]);
    const src = kaynak.getContext("2d").getImageData(0, 0, sw, sh).data;
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    const c = cv.getContext("2d"), im = c.createImageData(w, h), o = im.data;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const p = H[6] * x + H[7] * y + 1, sx = (H[0] * x + H[1] * y + H[2]) / p, sy = (H[3] * x + H[4] * y + H[5]) / p;
      let v = a.masa;
      if (sx >= 0 && sy >= 0 && sx < sw - 1 && sy < sh - 1) {
        const x0 = sx | 0, y0 = sy | 0, fx = sx - x0, fy = sy - y0, i = (y0 * sw + x0) * 4;
        v = (src[i] * (1 - fx) + src[i + 4] * fx) * (1 - fy) + (src[i + sw * 4] * (1 - fx) + src[i + sw * 4 + 4] * fx) * fy;
      }
      v = v * (1 - a.golge * (x / w * .7 + y / h * .3)) * .93 + (rast() - .5) * a.kum;
      const i = (y * w + x) * 4; o[i] = o[i + 1] = o[i + 2] = v; o[i + 3] = 255;
    }
    c.putImageData(im, 0, 0);
    if (a.bulanik) { const t = document.createElement("canvas"); t.width = w; t.height = h; const tc = t.getContext("2d"); tc.filter = `blur(${a.bulanik}px)`; tc.drawImage(cv, 0, 0); return t; }
    return cv;
  };

  const TARAMA = { w: 1654, dik: true, egri: 0, masa: 255, golge: 0, kum: 4, bulanik: 0 };      // flatbed, 200 dpi
  const FOTO = { w: 3024, dik: true, egri: .04, masa: 95, golge: .35, kum: 14, bulanik: 1.2 };  // phone, held roughly
  O.DENEMELER = [
    ["tarama, 20 soru", { soru: 20, sik: 5, hane: 4 }, TARAMA],
    ["tarama baş aşağı", { soru: 20, sik: 5, hane: 4 }, { ...TARAMA, cevir: 2 }],
    ["tarama, 40 soru 4 şık", { soru: 40, sik: 4, hane: 4 }, TARAMA],
    ["tarama, 60 soru", { soru: 60, sik: 5, hane: 5 }, TARAMA],
    ["tarama, 10 soru", { soru: 10, sik: 5, hane: 3 }, TARAMA],
    ["tarama, yatay sayfa", { soru: 25, sik: 5, hane: 4 }, { ...TARAMA, yatay: true, dik: false, w: 2339 }],
    ["telefon, 20 soru", { soru: 20, sik: 5, hane: 4 }, FOTO],
    ["telefon, yan çekilmiş", { soru: 20, sik: 5, hane: 4 }, { ...FOTO, cevir: 1, dik: false }],
    ["telefon, 40 soru açık masa", { soru: 40, sik: 5, hane: 4 }, { ...FOTO, masa: 200 }],
    ["telefon, çok eğik", { soru: 30, sik: 4, hane: 4 }, { ...FOTO, egri: .09 }],
    ["telefon, küçük ve bulanık", { soru: 20, sik: 5, hane: 4 }, { ...FOTO, w: 1400, bulanik: 1.6 }],
    ["telefon, 60 soru", { soru: 60, sik: 5, hane: 6 }, FOTO],
    ["tarama, 8 haneli numara", { soru: 25, sik: 5, hane: 8 }, TARAMA],
    ["telefon, 8 haneli numara", { soru: 40, sik: 5, hane: 8 }, FOTO],
    ["telefon, 8 hane 5 soru", { soru: 5, sik: 4, hane: 8 }, FOTO],
  ];

  O.griCanvas = cv => O.griYap(cv.getContext("2d").getImageData(0, 0, cv.width, cv.height));

  O.denemeCalistir = function (yaz) {
    let hata = 0;
    for (const [ad, ayar, foto] of O.DENEMELER) {
      const d = O.duzen(ayar), s = O.sahteSayfa(d, foto.yatay), cv = O.sahteFoto(s.cv, foto);
      const t0 = performance.now(), r = O.oku(O.griCanvas(cv), d), ms = Math.round(performance.now() - t0);
      let not = "kutu bulunamadı", iyi = false;
      if (r.ok) {
        const yanlis = r.cevap.map((v, i) => v === s.beklenen.cevap[i] ? "" : `${i + 1}: ${v} (beklenen ${s.beklenen.cevap[i]})`).filter(Boolean);
        const supheli = r.isaret.filter(Boolean).length;
        iyi = !yanlis.length && r.no === s.beklenen.no;
        not = `no ${r.no}${r.no === s.beklenen.no ? "" : " (beklenen " + s.beklenen.no + ")"}, yanlış okunan ${yanlis.length}, şüpheli ${supheli}${r.dusuk ? ", düşük çözünürlük" : ""} ${yanlis.join("; ")}`;
      }
      if (!iyi) hata++;
      yaz(`${iyi ? "GEÇTİ " : "KALDI "} ${ad} [${cv.width}x${cv.height}, ${ms} ms]: ${not}`, cv);
    }
    // A box printed for another exam must never be read quietly.
    for (const [kagit, ayar] of [[{ soru: 20, sik: 5, hane: 8 }, { soru: 25, sik: 5, hane: 8 }], [{ soru: 25, sik: 5, hane: 8 }, { soru: 24, sik: 5, hane: 8 }], [{ soru: 20, sik: 5, hane: 8 }, { soru: 20, sik: 4, hane: 8 }], [{ soru: 20, sik: 5, hane: 8 }, { soru: 20, sik: 5, hane: 7 }]])
      for (const foto of [TARAMA, FOTO]) {
        const r = O.oku(O.griCanvas(O.sahteFoto(O.sahteSayfa(O.duzen(kagit), false).cv, foto)), O.duzen(ayar)), iyi = !r.ok || r.uyumsuz;
        if (!iyi) hata++;
        yaz(`${iyi ? "GEÇTİ " : "KALDI "} başka kutu: kâğıt ${Object.values(kagit)}, ayar ${Object.values(ayar)}`);
      }
    yaz(hata ? `${hata} deneme KALDI` : "HEPSİ GEÇTİ");
    return hata;
  };
})();
