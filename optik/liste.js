// Class lists: turns lines of text into students, and gets those lines out of a PDF or a photo.
"use strict";
(function () {
  const O = window.Optik;

  // One line -> {no, ad}, or null when it has no number. Copes with a leading row number, 9/A, ID numbers and Kız/Erkek.
  O.ogrenciCoz = function (satir) {
    const once = [], sonra = [];
    let ad = [];
    const temiz = satir.replace(/(^|\s)\d{1,2}\s*[/-]\s*\p{L}(?!\p{L})/gu, " ").replace(/(\d)[-.):]*(?=\p{L})/gu, "$1 ").replace(/(\p{L})(?=\d)/gu, "$1 ").replace(/[|;,_[\]{}=~"“”‘’]+/g, " ");
    for (const p of temiz.trim().split(/\s+/)) {
      if (/^\d{1,10}[.):-]?$/.test(p)) (ad.length ? sonra : once).push(p.replace(/\D/g, ""));
      else if (/\p{L}/u.test(p) && !/\d/.test(p) && !/^\p{Ll}{1,2}$/u.test(p)) ad.push(p); // "ıl": what a table line looks like to the recognizer
    }
    // A long number is the student number wherever it stands; short ones come right before the name, after the row number.
    const no = [...once, ...sonra].find(n => n.length > 5) ?? once.at(-1) ?? sonra[0];
    if (no === undefined) return null;
    // Specks read as letters: lone letters without a dot, and short scraps next to a name written in capitals.
    const buyuk = ad.some(p => /^\p{Lu}{3,}$/u.test(p));
    const cinsiyet = /^[KE]$/;
    ad = ad.filter((p, i) => p.length > 1 ? !(buyuk && p.length < 4 && /\p{Ll}/u.test(p)) : i === ad.length - 1 && cinsiyet.test(p));
    const kucuk = ad.map(p => p.toLocaleLowerCase("tr").replace(/\./g, ""));
    let son = kucuk.findIndex((p, i) => i > 0 && /^(kız|erkek|bay|bayan)$/.test(p));
    if (son < 0 && ad.length > 2 && /^[ke]$/.test(kucuk.at(-1))) son = ad.length - 1;
    return { no, ad: (son < 0 ? ad : ad.slice(0, son)).join(" ") };
  };

  // Lines of a whole document: keeps the ones that look like a student, drops titles and page numbers.
  O.listeAyikla = function (satirlar) {
    const baslik = /sınıf|şube|sayfa|toplam|liste|mevcud|müdür|öğretmen|öğretim|öğrenci no|okul no/;
    return satirlar.filter(s => !baslik.test(s.toLocaleLowerCase("tr"))).map(O.ogrenciCoz)
      .filter(o => o && o.ad.split(" ").filter(p => p.length > 1).length > 1);
  };

  // A PDF made by a program holds its text; pieces at the same height are one line.
  O.pdfSatirlari = async function (belge) {
    const out = [];
    for (let n = 1; n <= belge.numPages; n++) {
      const s = await belge.getPage(n), satir = [];
      const parca = (await s.getTextContent()).items.filter(i => i.str && i.str.trim())
        .map(i => ({ t: i.str, x: i.transform[4], y: i.transform[5], w: i.width, h: i.height || Math.abs(i.transform[3]) || 10 }));
      for (const p of parca.sort((a, b) => b.y - a.y)) {
        const son = satir.at(-1);
        son && son.y - p.y < p.h * .5 ? son.p.push(p) : satir.push({ y: p.y, p: [p] });
      }
      for (const { p } of satir) out.push(p.sort((a, b) => a.x - b.x).reduce((t, q, i) => t + (i && q.x - p[i - 1].x - p[i - 1].w > q.h * .12 ? " " : "") + q.t, ""));
    }
    return out;
  };

  // Text recognition for photos and scans. Loaded only when needed (about 6 MB), runs on this device.
  let isci;
  const isciYukle = () => isci ||= (async () => {
    const yol = new URL("tesseract/", location.href).href;
    if (!window.Tesseract) await new Promise((tamam, olmadi) => {
      const s = document.createElement("script"); s.src = yol + "tesseract.min.js"; s.onload = tamam; s.onerror = () => olmadi(new Error("tesseract yuklenemedi")); document.head.append(s);
    });
    const w = await Tesseract.createWorker("tur", 1, { workerPath: yol + "worker.min.js", corePath: yol + "tesseract-core-simd-lstm.wasm.js", langPath: yol, workerBlobURL: false, cacheMethod: "none" });
    await w.setParameters({ tessedit_pageseg_mode: "6" }); // the page is one block of rows
    return w;
  })().catch(e => { isci = null; throw e; });
  // Table lines confuse the recognizer. The grid is one huge connected shape, letters are small ones: paint the grid out.
  function cizgisiz(kaynak) {
    const w = kaynak.width, h = kaynak.height, cv = document.createElement("canvas"), c = cv.getContext("2d");
    cv.width = w; cv.height = h; c.drawImage(kaynak, 0, 0);
    const im = c.getImageData(0, 0, w, h), v = im.data, b = O.ikili(O.griYap(im)), yigin = new Int32Array(w * h), sil = [];
    for (let i0 = 0; i0 < b.length; i0++) {
      if (b[i0] !== 1) continue;
      let son = 1, x0 = w, x1 = 0, y0 = h, y1 = 0;
      yigin[0] = i0; b[i0] = 2;
      for (let k = 0; k < son; k++) {
        const i = yigin[k], x = i % w, y = (i - x) / w;
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const X = x + dx, Y = y + dy, j = Y * w + X;
          if (X >= 0 && Y >= 0 && X < w && Y < h && b[j] === 1) { b[j] = 2; yigin[son++] = j; }
        }
      }
      if (x1 - x0 > w * .12 || y1 - y0 > h * .08) sil.push(yigin.slice(0, son));
    }
    for (const parca of sil) for (const i of parca) {
      const x = i % w, y = (i - x) / w;
      for (let Y = Math.max(0, y - 2); Y <= Math.min(h - 1, y + 2); Y++) for (let X = Math.max(0, x - 2); X <= Math.min(w - 1, x + 2); X++) { const j = (Y * w + X) * 4; v[j] = v[j + 1] = v[j + 2] = 255; }
    }
    c.putImageData(im, 0, 0);
    return cv;
  }
  O.cizgisiz = cizgisiz;
  O.fotografSatirlari = async cv => (await (await isciYukle()).recognize(cizgisiz(cv))).data.text.split("\n");
})();
