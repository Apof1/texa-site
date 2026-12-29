// The page: exam setup, the box, class list, reading files, review and the results table.
// Nothing here talks to a server: files are read in the browser and the session lives on this device.
"use strict";
(function () {
  const O = window.Optik, HARF = O.HARF, $ = id => document.getElementById(id);
  const el = (ad, oz, ...cocuk) => {
    const e = document.createElement(ad);
    for (const [k, v] of Object.entries(oz || {})) {
      if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (v === true) e.setAttribute(k, "");
      else if (v !== false && v != null) e.setAttribute(k, v);
    }
    e.append(...cocuk);
    return e;
  };
  const yuvarla = v => Math.round(v * 100) / 100;
  const tr = v => String(yuvarla(v)).replace(".", ",");
  const cm = mm => (mm / 10).toFixed(1).replace(".", ",");
  const sade = no => String(no).replace(/^0+(?=.)/, "");   // 0057 and 57 are the same student
  const dosyaAdi = () => (D.ad || "sinav").replace(/[\\/:*?"<>|]+/g, " ").trim() || "sinav";
  const indir = (blob, ad) => {
    const a = el("a", { href: URL.createObjectURL(blob), download: ad });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  };

  // ---------- the sessions: small things in localStorage, box pictures in IndexedDB
  // T holds every exam, D is the open one.
  const KAYIT = "optik-v2";
  const bosDurum = () => ({ id: "", tarih: 0, basladi: false, ad: "", soru: 20, sik: 5, hane: 8, anahtar: [], puan: [], elle: false, liste: "", kagit: [], okunmayan: [] });
  const T = { acik: "", adim: "sinav", sinavlar: [] };
  try { Object.assign(T, JSON.parse(localStorage.getItem(KAYIT) || "{}")); } catch { /* start fresh */ }
  let D = T.sinavlar.find(s => s.id === T.acik) || bosDurum();
  const kaydet = () => { try { localStorage.setItem(KAYIT, JSON.stringify(T)); } catch { $("uyari").hidden = false; } cizSekme(); };
  const yeniId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  function uydur() {
    D.okunmayan ||= [];
    D.anahtar.length = D.puan.length = D.soru;
    for (let i = 0; i < D.soru; i++) {
      if (!(D.anahtar[i] >= 0 && D.anahtar[i] < D.sik)) D.anahtar[i] = -1;
      if (!D.elle) D.puan[i] = 100 / D.soru; else if (!(D.puan[i] >= 0)) D.puan[i] = 0;
    }
  }

  const bellek = new Map();
  const vt = new Promise((tamam, olmadi) => {
    const r = indexedDB.open("optik", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("resim");
    r.onsuccess = () => tamam(r.result); r.onerror = () => olmadi(r.error);
  });
  vt.catch(() => { });
  // If the device has no IndexedDB the pictures only live until the page closes; the answers are still saved.
  const depo = (mod, is) => vt.then(v => new Promise((tamam, olmadi) => {
    const t = v.transaction("resim", mod), q = is(t.objectStore("resim"));
    t.oncomplete = () => tamam(q.result); t.onerror = t.onabort = () => olmadi(t.error);
  })).catch(() => undefined);
  const resimYaz = (id, url) => { bellek.set(id, url); return depo("readwrite", s => s.put(url, id)); };
  const resimSil = id => { bellek.delete(id); depo("readwrite", s => s.delete(id)); };
  const resimYukle = async id => {
    const url = bellek.get(id) || await depo("readonly", s => s.get(id));
    if (!url) return null;
    const im = new Image(); im.src = url;
    try { await im.decode(); return im; } catch { return null; }
  };

  // ---------- class list and scoring
  const ogrenciler = (liste = D.liste) => liste.split(/\r?\n/).map(O.ogrenciCoz).filter(Boolean);
  function puanla(k) {
    let d = 0, y = 0, b = 0, p = 0;
    for (let i = 0; i < D.soru; i++) {
      if (k.cevap[i] === -1) b++;
      else if (k.cevap[i] === D.anahtar[i]) { d++; p += +D.puan[i] || 0; }
      else y++;
    }
    return { d, y, b, p: yuvarla(p) };
  }
  // Everything the results need, in one place: sheets matched to the list, plus students with no sheet.
  function tablo() {
    const ogr = ogrenciler(), adlar = new Map(ogr.map(o => [sade(o.no), o.ad])), sayim = new Map();
    for (const k of D.kagit) sayim.set(sade(k.no), (sayim.get(sade(k.no)) || 0) + 1);
    const sorun = k => {
      const s = [];
      if (k.noSorun === "yok" || !k.no) s.push("numara yok");
      else if (k.noSorun) s.push("numara şüpheli");
      else if (sayim.get(sade(k.no)) > 1) s.push("aynı numara iki kâğıtta");
      else if (adlar.size && !adlar.has(sade(k.no))) s.push("numara listede yok");
      const n = k.isaret.filter(Boolean).length;
      if (n) s.push(n + " şüpheli işaret");
      if (k.dusuk) s.push("fotoğraf küçük");
      if (k.uyumsuz) s.push("kutu bu sınavın kutusuna tam uymuyor");
      return s;
    };
    const satir = D.kagit.map(k => ({ k, no: k.no, ad: adlar.get(sade(k.no)) || "", sorun: sorun(k), ...puanla(k) }));
    const girdi = new Set(D.kagit.map(k => sade(k.no)));
    for (const o of ogr) if (!girdi.has(sade(o.no))) satir.push({ k: null, no: o.no, ad: o.ad, sorun: [] });
    satir.sort((a, b) => (parseInt(a.no) || 1e12) - (parseInt(b.no) || 1e12));
    return { satir, adlar };
  }

  const anahtarEksik = () => D.anahtar.filter(v => v < 0).length;
  const puanYaz = p => anahtarEksik() ? "–" : tr(p); // a score from half a key would look like a real one
  // A row of round choices. Real radio buttons underneath, so the keyboard and screen readers work.
  const balonlar = (ad, etiket, secenekler, secili, degisti) => el("div", { class: "siklar", role: "radiogroup", "aria-label": etiket },
    ...secenekler.map(([deger, yazi, sinif]) => el("label", { class: sinif },
      el("input", { type: "radio", name: ad, value: deger, checked: secili === deger, onchange: () => degisti(deger) }), el("span", null, String(yazi)))));
  const sikSatiri = (ad, etiket, secili, bosVar, degisti) =>
    balonlar(ad, etiket, [...HARF.slice(0, D.sik)].map((h, k) => [k, h]).concat(bosVar ? [[-1, "Boş", "bos"]] : []), secili, degisti);
  // Redrawing replaces the radio that was just pressed; this puts the keyboard back on it.
  function odakKoru(ciz) {
    const { name, value } = document.activeElement || {};
    ciz();
    if (name) document.querySelector(`input[name="${name}"][value="${value}"]`)?.focus({ preventScroll: true });
  }

  // ---------- 1 exam and 3 answer key
  function cizToplam() {
    let top = 0, eksik = 0;
    for (let i = 0; i < D.soru; i++) { top += +D.puan[i] || 0; if (D.anahtar[i] < 0) eksik++; }
    $("toplam").replaceChildren(...(eksik ? [el("mark", null, `${eksik} soru eksik`), ` ${tr(top)} puan`] : [`${D.soru} soru, ${tr(top)} puan`]));
    $("cevap").classList.toggle("hazir", !eksik);
    return eksik;
  }
  function cizSinav() {
    $("ad").value = D.ad; $("soru").value = D.soru;
    $("sik").replaceChildren(balonlar("sik", "Şık sayısı", [2, 3, 4, 5].map(v => [v, v]), D.sik, sik => kutuDegisti({ sik })));
    $("hane").replaceChildren(balonlar("hane", "Öğrenci numarası kaç haneli", [4, 5, 6, 7, 8, 9, 10].map(v => [v, v]), D.hane, hane => kutuDegisti({ hane })));
    cizKutu();
  }
  let cevapSorun = {}, cevapKaynak = null; // question index -> why the uploaded key needs a look; the uploaded box itself
  function cizCevap() {
    $("anahtar").replaceChildren(...D.anahtar.map((dogru, i) => el("div", { class: "soru" + (cevapSorun[i] ? " bak" : "") }, el("span", { class: "sno" }, String(i + 1)),
      sikSatiri("a" + i, `${i + 1}. sorunun doğru şıkkı`, dogru, false, v => { D.anahtar[i] = v; delete cevapSorun[i]; kaydet(); odakKoru(cizCevap); }),
      el("input", {
        class: "puan", type: "number", min: "0", step: "any", inputmode: "decimal", "aria-label": `${i + 1}. sorunun puanı`, value: yuvarla(D.puan[i]),
        oninput: e => { D.puan[i] = Math.max(0, parseFloat(e.target.value) || 0); D.elle = true; kaydet(); cizToplam(); },
      }), el("span", { class: "not" }, cevapSorun[i] || "", cevapSorun[i] && cevapKaynak ? kesit(cevapKaynak, i) : ""))));
    cizToplam();
  }
  function kagitlariSil() { [...D.kagit, ...D.okunmayan].forEach(k => resimSil(k.id)); D.kagit = []; D.okunmayan = []; }
  function cevapResmiSil() { cevapSorun = {}; cevapKaynak = null; $("cevapOkuma").replaceChildren(); $("cevapKutu").hidden = true; }
  function kutuDegisti(fark) {
    const yeni = { soru: D.soru, sik: D.sik, hane: D.hane, ...fark };
    yeni.soru = Math.min(60, Math.max(1, yeni.soru || D.soru));
    const ayni = yeni.soru === D.soru && yeni.sik === D.sik && yeni.hane === D.hane;
    if (!ayni && (!D.kagit.length || confirm(`Kutu değişecek. Okunan ${D.kagit.length} kâğıt silinecek ve yeni kutuyla yeniden okuman gerekecek. Devam edilsin mi?`))) {
      kagitlariSil(); cevapResmiSil(); Object.assign(D, yeni); uydur(); kaydet();
    }
    odakKoru(cizSinav);
  }
  $("ad").addEventListener("input", e => { D.ad = e.target.value; kaydet(); });
  $("soru").addEventListener("change", e => kutuDegisti({ soru: parseInt(e.target.value) }));
  $("soruAz").addEventListener("click", () => kutuDegisti({ soru: D.soru - 1 }));
  $("soruCok").addEventListener("click", () => kutuDegisti({ soru: D.soru + 1 }));
  let onceki = null; // key and points as they were before a bulk change
  const sakla = () => { onceki = JSON.stringify([D.anahtar, D.puan, D.elle]); $("geriAl").hidden = false; };
  $("yapistir").addEventListener("focus", sakla);
  $("yapistir").addEventListener("input", e => {
    let n = 0;
    for (const h of e.target.value.toLocaleUpperCase("tr")) { // a dash leaves its question empty
      const k = h === "-" ? -1 : HARF.indexOf(h);
      if (n < D.soru && (h === "-" || k >= 0 && k < D.sik)) { delete cevapSorun[n]; D.anahtar[n++] = k; }
    }
    $("yapistirSay").textContent = `${n} / ${D.soru}`;
    kaydet(); cizCevap();
  });
  $("esitle").addEventListener("click", () => { sakla(); D.elle = false; uydur(); kaydet(); cizCevap(); });
  $("geriAl").addEventListener("click", () => { [D.anahtar, D.puan, D.elle] = JSON.parse(onceki); $("geriAl").hidden = true; $("yapistir").value = $("yapistirSay").textContent = ""; kaydet(); cizCevap(); });

  // ---------- the box
  const YAZICI = 300 / 25.4; // 300 dpi
  function cizKutu() {
    const d = O.duzen(D), q = 2 * O.BOSLUK;
    O.ciz($("onizleme"), d, 12);
    O.ciz($("a4kutu"), d, 4).style.width = (d.W + q) / 210 * 100 + "%";
    $("olcu").replaceChildren(el("b", null, `${cm(d.W + q)} × ${cm(d.H + q)} cm`), ` Kâğıtta genişliği ${cm((d.W + q) * .85)} cm'nin altına düşmesin.`);
  }
  $("pngIndir").addEventListener("click", () => O.ciz(el("canvas"), O.duzen(D), YAZICI).toBlob(b => indir(b, `optik-kutu-${D.soru}-soru.png`)));
  async function yazdir(...icerik) {
    $("baski").replaceChildren(...icerik);
    await Promise.all([...$("baski").querySelectorAll("img")].map(i => i.decode().catch(() => { })));
    window.print();
  }
  $("kutuYazdir").addEventListener("click", () => {
    const d = O.duzen(D);
    yazdir(el("h1", null, D.ad || "Optik kutu denemesi"), el("p", null, "Kutuyu kurşun kalemle doldur, fotoğrafını çek ya da tara, sonra yükle."),
      el("img", { src: O.ciz(el("canvas"), d, YAZICI).toDataURL(), alt: "Optik kutu", style: `width:${d.W + 2 * O.BOSLUK}mm` }));
  });

  // ---------- 2 class list and the signature sheet
  function listeDurum() {
    const o = ogrenciler(), bos = D.liste.split(/\r?\n/).filter(s => s.trim() && !/\d/.test(s)).length;
    const tekrar = o.length - new Set(o.map(x => sade(x.no))).size;
    const uymaz = o.filter(x => D.hane > 5 ? x.no.length !== D.hane : x.no.length > D.hane).length;
    const not = [uymaz && `${uymaz} numara ${D.hane} haneli değil`, tekrar && `${tekrar} numara tekrar ediyor`, bos && `${bos} satırda numara yok, atlandı`].filter(Boolean).join(", ");
    $("listeDurum").replaceChildren(o.length ? `${o.length} öğrenci ` : "", not ? el("mark", null, not) : "");
    $("listeBas").hidden = !o.length && !not; $("imzaYazdir").hidden = !o.length;
    $("sinif").classList.toggle("hazir", o.length > 0);
    $("listeGoster").replaceChildren(...o.map(x => el("li", null, el("b", null, x.no), x.ad)));
  }
  function cizSinif() { $("liste").value = D.liste; listeDurum(); if (!D.liste.trim()) $("listeElle").open = true; }
  $("liste").addEventListener("input", e => { D.liste = e.target.value; kaydet(); listeDurum(); });
  $("imzaYazdir").addEventListener("click", () => {
    const o = ogrenciler().sort((a, b) => a.no - b.no);
    if (!o.length) return alert("Önce sınıf listesini gir.");
    yazdir(el("h1", null, (D.ad || "Sınav") + " imza tablosu"), el("p", null, "Tarih: ____ / ____ / ________        Derslik: ____________        Öğretim elemanı: ______________________"),
      el("table", null, el("thead", null, el("tr", null, el("th", { class: "dar" }, "Sıra"), el("th", { class: "dar" }, "No"), el("th", null, "Ad Soyad"), el("th", { class: "imza" }, "İmza"))),
        el("tbody", null, ...o.map((x, i) => el("tr", null, el("td", { class: "dar" }, String(i + 1)), el("td", { class: "dar" }, x.no), el("td", null, x.ad), el("td", { class: "imza" }))))));
  });

  // ---------- reading photos, scans and PDFs
  const UZUN = 2200; // long side the page is brought to before reading: plenty for the bubbles, light for a phone
  let mesgul = false, pdfSoz;
  const pdfYukle = () => pdfSoz ||= import("./pdfjs/pdf.min.mjs").then(m => { m.GlobalWorkerOptions.workerSrc = new URL("pdfjs/pdf.worker.min.mjs", location.href).href; return m; });
  const tuval = (w, h) => { const cv = el("canvas"); cv.width = w; cv.height = h; const c = cv.getContext("2d"); c.fillStyle = "#fff"; c.fillRect(0, 0, w, h); return [cv, c]; };

  async function resimden(f, uzun) {
    const url = URL.createObjectURL(f);
    try {
      const im = new Image(); im.src = url; await im.decode();
      const o = Math.min(1, uzun / Math.max(im.naturalWidth, im.naturalHeight));
      const [cv, c] = tuval(Math.round(im.naturalWidth * o), Math.round(im.naturalHeight * o));
      c.drawImage(im, 0, 0, cv.width, cv.height);
      return cv;
    } finally { URL.revokeObjectURL(url); }
  }
  const pdfMi = f => f.type === "application/pdf" || /\.pdf$/i.test(f.name);
  async function* pdfSayfalari(f, uzun, say) {
    const pdfjs = await pdfYukle(), is = pdfjs.getDocument({ data: await f.arrayBuffer() });
    try {
      const belge = await is.promise;
      say?.(belge.numPages);
      for (let n = 1; n <= belge.numPages; n++) {
        const s = await belge.getPage(n), g0 = s.getViewport({ scale: 1 }), g = s.getViewport({ scale: uzun / Math.max(g0.width, g0.height) });
        const [cv, c] = tuval(Math.ceil(g.width), Math.ceil(g.height));
        await s.render({ canvas: cv, canvasContext: c, viewport: g }).promise;
        s.cleanup();
        yield cv;
      }
    } finally { is.destroy(); }
  }
  // Every page of a file as a canvas, whether it is a photo or a PDF.
  async function* sayfalar(f, uzun = UZUN, say) { if (pdfMi(f)) yield* pdfSayfalari(f, uzun, say); else yield resimden(f, uzun); }
  const bekle = () => el("span", { class: "bekle", "aria-hidden": "true" }, ...[..."ABCDE"].map(() => el("i")));
  const kutuOku = cv => O.oku(O.griYap(cv.getContext("2d").getImageData(0, 0, cv.width, cv.height)), O.duzen(D));
  const UYMUYOR = "Kutu bulundu ama bu sınavın kutusu değil. Soru, şık ya da numara hanesi sayısı kâğıttakiyle aynı olmalı.", ACILMADI = "Dosya açılamadı. JPG, PNG ya da PDF olmalı.";
  // One job at a time; the steps stay locked meanwhile so the exam cannot change under it.
  async function mesgulken(is) {
    if (mesgul) return;
    const kilit = () => {
      document.body.classList.toggle("mesgul", mesgul);
      for (const e of document.querySelectorAll("input[type=file], .altlik button, #eve")) e.disabled = mesgul;
      cizSekme();
    };
    mesgul = true; kilit();
    try { await is(); } finally {
      mesgul = false; kilit();
      for (const i of document.querySelectorAll("input[type=file]")) i.value = "";
    }
  }
  function griTuval(R) {
    const [cv, c] = tuval(R.w, R.h), im = c.createImageData(R.w, R.h);
    for (let i = 0, j = 0; i < R.g.length; i++, j += 4) { im.data[j] = im.data[j + 1] = im.data[j + 2] = R.g[i]; im.data[j + 3] = 255; }
    c.putImageData(im, 0, 0);
    return cv;
  }
  const griUrl = R => griTuval(R).toDataURL("image/jpeg", .75);
  const kucuk = kaynak => { const o = 260 / kaynak.width, [cv, c] = tuval(260, Math.round(kaynak.height * o)); c.drawImage(kaynak, 0, 0, cv.width, cv.height); return cv.toDataURL("image/jpeg", .6); };

  const dosyalariOku = dosyalar => (dosyalar = [...dosyalar]).length && mesgulken(async () => {
    let yeni = 0, kotu = 0, toplam = dosyalar.length, dur = false;
    // One mark per page, the way the results show answers: filled = read, cross = not read, ring = waiting.
    const isler = [], serit = bitti => el("div", { class: "serit", "aria-hidden": "true" }, ...isler.map(c => el("i", { class: c })), ...Array.from({ length: bitti ? 0 : toplam - isler.length }, (_, i) => el("i", { class: i ? "b" : "b simdi" })));
    const durum = () => $("ilerleme").replaceChildren(el("p", null, `${isler.length + 1} / ${toplam} okunuyor…`), serit(),
      el("button", { type: "button", class: "ikincil", onclick: e => { dur = true; e.target.disabled = true; } }, "Durdur"));
    $("birak").hidden = true;
    for (const dosya of dosyalar) {
      let s = 0;
      if (dur) break;
      try {
        durum();
        for await (const cv of sayfalar(dosya, UZUN, n => { toplam += n - 1; })) {
          if (dur) break;
          const kaynak = pdfMi(dosya) ? `${dosya.name}, sayfa ${++s}` : dosya.name;
          durum();
          await new Promise(r => setTimeout(r)); // let the marks above show
          const r = kutuOku(cv);
          if (!r.ok) { kotu++; isler.push("y"); const id = yeniId(); await resimYaz(id, kucuk(cv)); D.okunmayan.push({ id, kaynak, neden: r.neden ? UYMUYOR : "" }); continue; }
          const id = yeniId();
          await resimYaz(id, griUrl(r.duz));
          D.kagit.push({ id, kaynak, no: r.no, noSorun: r.noSorun, cevap: r.cevap, isaret: r.isaret, dusuk: r.dusuk, uyumsuz: r.uyumsuz });
          kaydet(); yeni++; isler.push("d");
        }
      } catch (e) { console.error(e); kotu++; isler.push("y"); D.okunmayan.push({ id: yeniId(), kaynak: dosya.name, neden: ACILMADI }); }
    }
    $("ilerleme").replaceChildren(el("p", null, (dur ? "Durduruldu. " : "") + `${yeni} kâğıt okundu` + (kotu ? `, ${kotu} sayfa okunamadı` : "") + "."), isler.length > 1 ? serit(true) : "");
    kaydet(); cizOku();
  });

  // The answer key from a box filled in by hand: the first page that holds the box counts.
  const cevapOku = f => f && mesgulken(async () => {
    const yaz = (...ic) => $("cevapOkuma").replaceChildren(...ic);
    cevapResmiSil(); yaz("Optik okunuyor…", bekle());
    let r = { ok: false };
    try { for await (const cv of sayfalar(f)) { const y = kutuOku(cv); if (y.ok) { r = y; break; } if (y.neden) r = y; } }
    catch (e) { console.error(e); return yaz(el("mark", null, ACILMADI)); }
    if (!r.ok) return yaz(el("mark", null, r.neden ? UYMUYOR : "Kutu bulunamadı. Dört köşe karesi de görünecek şekilde yeniden çek."));
    if (D.anahtar.some(v => v >= 0) && !confirm("Seçili cevapların yerine yüklediğin optiktekiler gelsin mi?")) return yaz("Cevaplar değişmedi.");
    D.anahtar = r.cevap.map(v => Math.max(-1, v));
    r.cevap.forEach((v, i) => { const n = v === -1 ? "boş bırakılmış" : NEDEN[r.isaret[i]]; if (n) cevapSorun[i] = n; });
    const okunan = D.anahtar.filter(v => v >= 0).length, bak = Object.keys(cevapSorun).length + (r.uyumsuz ? 1 : 0);
    yaz(`${okunan} sorunun cevabı seçildi. `, bak ? el("mark", null, r.uyumsuz ? "Kutu bu sınavın kutusuna tam uymuyor, hepsini kontrol et" : `${bak} soruya bak`) : "");
    cevapKaynak = griTuval(r.duz);
    kutuCiz($("cevapResim"), cevapKaynak, r.cevap, r.isaret); $("cevapKutu").hidden = false;
    kaydet(); cizCevap();
  });
  $("cevapDosya").addEventListener("change", e => cevapOku(e.target.files[0]));

  // The class list from a PDF or photos. New students are added; numbers already in the list are left alone.
  const listeOku = dosyalar => (dosyalar = [...dosyalar]).length && mesgulken(async () => {
    const yaz = (...ic) => $("listeOkuma").replaceChildren(...ic), bulunan = [];
    let resimli = false, acilmayan = 0;
    for (const f of dosyalar) {
      try {
        yaz(`${f.name} okunuyor…`, bekle());
        let o = [];
        if (pdfMi(f)) {
          const is = (await pdfYukle()).getDocument({ data: await f.arrayBuffer() });
          try { o = O.listeAyikla(await O.pdfSatirlari(await is.promise)); } finally { is.destroy(); }
        }
        if (!o.length) { // a photo, or a PDF that is only scanned pictures
          resimli = true; let s = 0;
          for await (const cv of sayfalar(f, 3200)) { yaz(`${f.name}, ${++s}. sayfadaki yazılar okunuyor, birkaç saniye sürebilir…`, bekle()); o.push(...O.listeAyikla(await O.fotografSatirlari(cv))); }
        }
        bulunan.push(...o);
      } catch (e) { console.error(e); acilmayan++; }
    }
    const var_ = new Set(ogrenciler().map(x => sade(x.no))), yeni = bulunan.filter(x => !var_.has(sade(x.no)) && var_.add(sade(x.no)));
    if (yeni.length) { D.liste = [D.liste.trimEnd(), ...yeni.map(x => `${x.no} ${x.ad}`)].filter(Boolean).join("\n"); kaydet(); cizSinif(); $("listeElle").open = false; }
    const not = [acilmayan && `${acilmayan} dosya okunamadı`, !bulunan.length && "Öğrenci bulunamadı. Numara ve isimler net görünüyor mu?"].filter(Boolean).join(", ");
    yaz(yeni.length ? `${yeni.length} öğrenci eklendi. ` : bulunan.length ? "Listedeki herkes zaten ekli. " : "", not ? el("mark", null, not) : resimli ? el("mark", null, "Fotoğraftan okundu, bir göz at") : "");
  });
  $("listeDosya").addEventListener("change", e => listeOku(e.target.files));

  $("dosya").addEventListener("change", e => dosyalariOku(e.target.files));
  const birak = $("oku"); // the whole step takes dropped files
  birak.addEventListener("dragover", e => { e.preventDefault(); birak.classList.add("ustunde"); });
  birak.addEventListener("dragleave", e => { if (!birak.contains(e.relatedTarget)) birak.classList.remove("ustunde"); });
  birak.addEventListener("drop", e => { e.preventDefault(); birak.classList.remove("ustunde"); dosyalariOku(e.dataTransfer.files); });

  // Paper to white and pencil a little darker, so a dim photo stays readable.
  function beyazla(c, w, h) {
    const veri = c.getImageData(0, 0, w, h), v = veri.data, ton = [];
    for (let i = 0; i < v.length; i += 64) ton.push(v[i]);
    const kagit = Math.max(60, ton.sort((p, q) => p - q)[Math.floor(ton.length * .7)] * .95);
    for (let i = 0; i < v.length; i += 4) v[i] = v[i + 1] = v[i + 2] = 255 * Math.min(1, v[i] / kagit) ** 1.8;
    c.putImageData(veri, 0, 0);
  }
  // One question's row cut out of the straightened box, and where its bubbles fall in that cut (in percent).
  const kesitYeri = i => { const d = O.duzen(D), s = d.cevap[i], x = s.x0 + .6, w = d.etiket - .6 + d.C * d.P + .4; return { d, s, x, y: s.y - d.P / 2 - .3, w, h: d.P + .6 }; };
  function kesit(kaynak, i) {
    const { x, y, w, h } = kesitYeri(i), S = 8, [cv, c] = tuval(Math.round(w * S), Math.round(h * S));
    c.drawImage(kaynak, x * S, y * S, cv.width, cv.height, 0, 0, cv.width, cv.height);
    beyazla(c, cv.width, cv.height);
    cv.setAttribute("aria-hidden", "true");
    return cv;
  }
  // The student's own row, big enough to tap: the choices lie right on the printed bubbles.
  function kesitSatiri(kaynak, i, secili, neden, degisti) {
    const { d, s, x, w } = kesitYeri(i), kap = sikSatiri("s" + i, `${i + 1}. soru${neden && ", " + neden}`, secili, true, degisti);
    [...kap.children].slice(0, D.sik).forEach((l, k) => { l.style.left = (s.sik[k].x - d.P / 2 - x) / w * 100 + "%"; l.style.width = d.P / w * 100 + "%"; });
    kap.prepend(el("p", null, el("b", null, `${i + 1}. soru`), " " + neden), kap.lastChild, el("div", { class: "alan" }, kesit(kaynak, i), ...[...kap.children].slice(0, D.sik)));
    kap.className = "kesit";
    return kap;
  }

  // The handwritten name, cut out of the straightened box.
  function adResmi(k) {
    const a = O.duzen(D).adKutu, S = 8, [cv, c] = tuval(Math.round((a.x1 - a.x0) * S), Math.round((a.y1 - a.y0) * S));
    cv.setAttribute("role", "img"); cv.setAttribute("aria-label", "Elle yazılmış ad soyad");
    resimYukle(k.id).then(im => {
      if (!im) return;
      c.drawImage(im, a.x0 * S, a.y0 * S, cv.width, cv.height, 0, 0, cv.width, cv.height);
      beyazla(c, cv.width, cv.height);
    });
    return cv;
  }
  function kagitSatiri(s) {
    return el("li", null, el("button", { type: "button", "data-id": s.k.id, onclick: () => incele(s.k.id) },
      el("span", { class: "kim" }, el("b", null, s.ad || "İsim bulunamadı"), s.ad ? "" : adResmi(s.k), el("small", null, s.no || "numara yok")),
      el("span", { class: "not-puan" }, puanYaz(s.p)),
      s.sorun.length ? el("mark", null, s.sorun.join(", ")) : ""));
  }
  function cizOku() {
    // Sheets that need a look come first, the finished ones stay folded.
    const hepsi = tablo().satir.filter(s => s.k), bak = hepsi.filter(s => s.sorun.length), tamam = hepsi.filter(s => !s.sorun.length);
    $("birak").hidden = hepsi.length > 0; $("okuAlt").hidden = !hepsi.length;
    $("kagitlar").replaceChildren(...bak.map(kagitSatiri));
    $("tamamlar").replaceChildren(...tamam.map(kagitSatiri));
    $("tamamKap").hidden = !tamam.length; $("tamamKap").firstChild.textContent = `${tamam.length} kâğıt sorunsuz`;
    $("bakBasla").textContent = bak.length ? `${bak.length} kâğıda bak` : "Sonuçları gör";
    $("bakBasla").onclick = () => { if (!mesgul) bak.length ? incele(bak[0].k.id) : goster("sonuc"); };
    $("okunmayanKap").hidden = !D.okunmayan.length;
    $("okunmayan").replaceChildren(...D.okunmayan.map(o => {
      const im = el("img", { alt: "", hidden: true });
      resimYukle(o.id).then(r => { if (r) { im.src = r.src; im.hidden = false; } });
      return el("li", null, im, el("p", null, el("b", null, o.kaynak), " ", o.neden || "Kutu bulunamadı."),
        el("button", { type: "button", class: "ikincil", onclick: () => { resimSil(o.id); D.okunmayan = D.okunmayan.filter(x => x !== o); kaydet(); cizOku(); } }, "Yok say"));
    }));
  }

  // ---------- review of one sheet
  const NEDEN = { silik: "silik işaret", iz: "ikinci bir iz var", cift: "iki işaret" };
  let acik = null, acikResim = null, bakilacak = [];
  const gorulen = new Set(); // sheets already looked at in this round, so "next" always moves on
  let geldi = 0; // when this sheet appeared: a double tap must not approve the next one unseen
  const siradaki = () => tablo().satir.find(s => s.k && s.sorun.length && !gorulen.has(s.k.id));
  async function incele(id) {
    const k = D.kagit.find(k => k.id === id);
    if (!k) return;
    const resim = await resimYukle(id);
    acik = k; acikResim = resim; gorulen.add(id);
    bakilacak = acik.isaret.map((f, i) => f ? i : -1).filter(i => i >= 0);
    $("no").value = acik.no;
    cizIncele();
    const g = $("incele"), ic = $("inceleIc");
    if (!g.open) g.showModal();
    else { ic.classList.remove("geldi"); void ic.offsetWidth; ic.classList.add("geldi"); } // the next sheet slides in
    geldi = performance.now();
    g.scrollTop = 0; $("inceleBaslik").focus({ preventScroll: true });
  }
  function cizNoAd() {
    const s = tablo().satir.find(x => x.k === acik);
    const not = s.sorun.filter(x => x.includes("numara")).join(", ");
    $("no").setAttribute("aria-invalid", String(!!not));
    $("noAd").replaceChildren(not ? el("mark", null, not) : "");
  }
  // The straightened box with what was read drawn over it.
  function kutuCiz(cv, resim, cevap, isaret) {
    const d = O.duzen(D), S = 8;
    cv.width = Math.round(d.W * S); cv.height = Math.round(d.H * S);
    const c = cv.getContext("2d");
    c.fillStyle = "#fff"; c.fillRect(0, 0, cv.width, cv.height);
    if (resim) c.drawImage(resim, 0, 0, cv.width, cv.height);
    else { c.fillStyle = "#333"; c.font = "22px sans-serif"; c.fillText("Bu kâğıdın resmi cihazda kalmamış.", 20, 40); }
    d.cevap.forEach((s, i) => {
      if (isaret[i]) { c.fillStyle = "rgb(255 197 61/.5)"; c.fillRect(s.x0 * S, (s.y - d.P / 2) * S, (d.etiket + d.C * d.P) * S, d.P * S); }
      if (cevap[i] >= 0) { const b = s.sik[cevap[i]]; c.beginPath(); c.arc(b.x * S, b.y * S, d.R * S + 3, 0, 7); c.lineWidth = 3.5; c.strokeStyle = "#1769e0"; c.stroke(); }
    });
  }
  function baslikYaz() { $("inceleBaslik").textContent = tablo().satir.find(x => x.k === acik)?.ad || (acik.no ? "Kâğıt " + acik.no : "Numarası okunmayan kâğıt"); }
  function cizIncele() {
    const k = acik, d = O.duzen(D), cv = $("buyuk");
    kutuCiz(cv, acikResim, k.cevap, k.isaret);
    baslikYaz();
    $("kaynak").textContent = k.kaynak + (k.dusuk ? ". Fotoğraf küçük kalmış, daha yakından çekilirse daha güvenli okunur." : "");
    const sec = (i, v) => { k.cevap[i] = v; k.isaret[i] = ""; kaydet(); odakKoru(cizIncele); };
    const satir = (on, i) => el("div", { class: "soru" + (k.isaret[i] ? " bak" : "") }, el("span", { class: "sno" }, String(i + 1)),
      sikSatiri(on + i, `${i + 1}. soru`, k.cevap[i], true, v => sec(i, v)), el("span", { class: "not" }, k.isaret[i] ? NEDEN[k.isaret[i]] : ""));
    $("supheliBaslik").hidden = !bakilacak.length;
    $("supheli").replaceChildren(...bakilacak.map(i => acikResim ? kesitSatiri(acikResim, i, k.cevap[i], k.isaret[i] ? NEDEN[k.isaret[i]] : "", v => sec(i, v)) : satir("s", i)));
    const kalan = tablo().satir.filter(s => s.k && s.sorun.length && !gorulen.has(s.k.id)).length;
    $("onayla").textContent = kalan ? "Onayla, sıradaki" : "Onayla";
    $("onayNot").textContent = kalan ? `${kalan} kâğıt daha var` : "";
    $("hepsi").replaceChildren(...d.cevap.map((_, i) => satir("h", i)));
    // The bubbles here are too small for a thumb: a tap brings that row up large instead of changing it.
    cv.onclick = e => {
      const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * d.W, y = (e.clientY - r.top) / r.height * d.H;
      const i = d.cevap.findIndex(s => Math.abs(s.y - y) < d.P / 2 && x > s.x0 && x < s.x0 + d.etiket + d.C * d.P);
      if (i < 0) return;
      if (!bakilacak.includes(i)) { bakilacak.push(i); cizIncele(); }
      document.querySelector(`#supheli input[name="s${i}"]`).closest(".kesit, .soru").scrollIntoView({ block: "center" });
    };
    cizNoAd();
  }
  $("no").addEventListener("input", e => { acik.no = e.target.value.replace(/\D/g, ""); acik.noSorun = acik.no ? "" : "yok"; kaydet(); cizNoAd(); baslikYaz(); });
  $("kapat").addEventListener("click", () => $("incele").close());
  $("onayla").addEventListener("click", () => {
    if (performance.now() - geldi < 400) return;
    const acikSoru = acik.cevap.findIndex((v, i) => v === -2 && acik.isaret[i]);
    if (acikSoru >= 0) {
      $("onayNot").replaceChildren(el("mark", null, `${acikSoru + 1}. soruda birini ya da Boş'u seç`));
      document.querySelector(`#supheli input[name="s${acikSoru}"]`)?.closest(".kesit, .soru").scrollIntoView({ block: "center" });
      return;
    }
    acik.isaret = acik.isaret.map(() => ""); acik.dusuk = acik.uyumsuz = false; if (acik.noSorun === "supheli") acik.noSorun = ""; kaydet(); const s = siradaki(); s ? incele(s.k.id) : $("incele").close(); });
  $("sil").addEventListener("click", () => {
    if (!confirm("Bu kâğıt silinsin mi?")) return;
    resimSil(acik.id); D.kagit = D.kagit.filter(k => k !== acik); kaydet(); $("incele").close();
  });
  $("incele").addEventListener("close", () => { 
    gorulen.clear(); goster(aktif);
    document.querySelector(`main [data-id="${acik.id}"]`)?.focus();
  });

  // ---------- 5 results
  function cizSonuc() {
    const { satir } = tablo(), girenler = satir.filter(s => s.k), bak = girenler.filter(s => s.sorun.length).length;
    const eksik = anahtarEksik(), var_ = girenler.length > 0;
    $("ozet").textContent = !var_ ? "Henüz sonuç yok" : `${girenler.length} kâğıt` + (eksik ? "" : `, ortalama ${tr(girenler.reduce((p, s) => p + s.p, 0) / girenler.length)}`);
    $("ozetBak").replaceChildren(
      var_ && eksik ? el("button", { type: "button", class: "bak-dugme", "data-git": "cevap" }, `Cevap anahtarında ${eksik} soru eksik, tamamla`) : "",
      bak ? el("button", { type: "button", class: "bak-dugme", onclick: () => incele(girenler.find(s => s.sorun.length).k.id) }, `${bak} kâğıda bak`) : "");
    $("bosSonuc").hidden = var_; $("sonucDolu").hidden = !var_;
    const serit = k => el("div", { class: "serit", "aria-hidden": "true" }, ...Array.from({ length: Math.ceil(D.soru / 5) }, (_, g) => el("span", null, ...D.anahtar.slice(g * 5, g * 5 + 5).map((a, j) => {
      const c = k.cevap[g * 5 + j];
      return el("i", { class: c === -1 ? "b" : c === a ? "d" : "y" });
    }))));
    const h = (ad, sinif) => el("th", { scope: "col", class: sinif }, ad), td = (sinif, ...ic) => el("td", { class: sinif }, ...ic);
    $("tablo").replaceChildren(
      el("thead", null, el("tr", null, h("No", "no"), h("Ad soyad", "isim"), h("Doğru", "orta"), h("Yanlış", "orta"), h("Boş", "orta"), h("Puan"))),
      el("tbody", null, ...satir.map(s => s.k
        ? el("tr", { class: "acilir", onclick: () => incele(s.k.id) }, td("no", s.no || "?"),
          td("isim", s.ad ? "" : adResmi(s.k), el("button", { type: "button", "data-id": s.k.id }, s.ad || "Kâğıdı aç"),
            serit(s.k), el("div", { class: "sayilar" }, `${s.d} doğru, ${s.y} yanlış, ${s.b} boş`), s.sorun.length ? el("mark", null, s.sorun.join(", ")) : ""),
          td("orta", String(s.d)), td("orta", String(s.y)), td("orta", String(s.b)), td("not-puan", puanYaz(s.p)))
        : el("tr", { class: "yok" }, td("no", s.no), td("isim", s.ad), td("orta"), td("orta"), td("orta"), td(null, "Girmedi")))));
    $("sonucAlt").hidden = !var_;
  }
  // Rows for the file: header, key, points per question, one row per student, average.
  function dosyaSatirlari() {
    const { satir } = tablo(), sorular = Array.from({ length: D.soru }, (_, i) => i), girenler = satir.filter(s => s.k);
    const harf = v => v >= 0 ? HARF[v] : v === -2 ? "*" : "";
    const out = [
      ["No", "Ad Soyad", "Doğru", "Yanlış", "Boş", "Puan", ...sorular.map(i => i + 1)].map(v => ({ v, s: 1 })),
      ["", "Cevap anahtarı", "", "", "", "", ...sorular.map(i => harf(D.anahtar[i]))].map(v => ({ v, s: 2 })),
      ["", "Soru puanı", "", "", "", yuvarla(sorular.reduce((p, i) => p + (+D.puan[i] || 0), 0)), ...sorular.map(i => yuvarla(+D.puan[i] || 0))].map(v => ({ v, s: 2 })),
    ];
    for (const s of satir) {
      const no = /^[1-9]\d*$/.test(s.no) ? +s.no : s.no; // a number, unless that would drop its leading zeros
      if (!s.k) out.push([{ v: no, s: 4 }, { v: s.ad, s: 6 }, { v: "Girmedi", s: 6 }]);
      else out.push([{ v: no, s: 4 }, { v: s.ad, s: 5 }, { v: s.d, s: 4 }, { v: s.y, s: 4 }, { v: s.b, s: 4 }, { v: s.p, s: 7 },
        ...sorular.map(i => ({ v: harf(s.k.cevap[i]), s: s.k.cevap[i] !== -1 && s.k.cevap[i] !== D.anahtar[i] ? 3 : 4 }))]);
    }
    if (girenler.length) out.push([{ v: "", s: 2 }, { v: "Ortalama", s: 2 }, { v: "", s: 2 }, { v: "", s: 2 }, { v: "", s: 2 }, { v: yuvarla(girenler.reduce((p, s) => p + s.p, 0) / girenler.length), s: 2 }]);
    return out;
  }
  const eksikle = () => !anahtarEksik() || confirm(`Cevap anahtarında ${anahtarEksik()} soru eksik, dosyadaki puanlar doğru olmaz. Yine de insin mi?`);
  $("xlsx").addEventListener("click", () => eksikle() && indir(O.xlsx("Sonuçlar", dosyaSatirlari(), [11, 28, 8, 8, 8, 9, ...Array(D.soru).fill(4.5)]), dosyaAdi() + ".xlsx"));
  $("csv").addEventListener("click", () => {
    if (!eksikle()) return;
    // Semicolons and decimal commas, the way Excel in Turkish opens it without questions.
    const h = v => { v = typeof v === "number" ? String(v).replace(".", ",") : String(v ?? ""); return /[;"\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };
    indir(new Blob(["\ufeff" + dosyaSatirlari().map(s => s.map(c => h(c.v)).join(";")).join("\r\n")], { type: "text/csv;charset=utf-8" }), dosyaAdi() + ".csv");
  });
  $("kagitSil").addEventListener("click", () => { if (confirm("Okunan bütün kâğıtlar silinsin mi? Sınav ayarları ve sınıf listesi kalır.")) { kagitlariSil(); kaydet(); cizSonuc(); } });
  // ---------- the exams on this device
  function cop(etiket, is) {
    const b = el("button", { type: "button", class: "cop", "aria-label": etiket, onclick: is });
    b.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v5M14 11v5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
    return b;
  }
  function cizSinavlar() {
    $("bosSinav").hidden = T.sinavlar.length > 0;
    $("sinavListe").replaceChildren(...T.sinavlar.map(s => {
      const ad = s.ad || "Adsız sınav", bak = s.kagit.filter(k => k.noSorun || k.dusuk || k.uyumsuz || k.isaret.some(Boolean)).length;
      return el("li", null,
        el("button", { type: "button", class: "ac", onclick: () => ac(s) }, el("b", null, ad),
          el("small", null, `${new Date(s.tarih).toLocaleDateString("tr", { day: "numeric", month: "long" })}, ${s.soru} soru, ${ogrenciler(s.liste).length} öğrenci, ${s.kagit.length} kâğıt`),
          !s.basladi ? el("mark", null, "Kurulum bitmedi") : bak ? el("mark", null, `${bak} kâğıda bak`) : ""),
        cop(`${ad} sınavını sil`, () => {
          if (!confirm(`${ad} silinsin mi? Sınıf listesi, cevaplar ve ${s.kagit.length} kâğıt da silinir, geri alınamaz.`)) return;
          [...s.kagit, ...(s.okunmayan || [])].forEach(k => resimSil(k.id)); T.sinavlar = T.sinavlar.filter(x => x !== s); kaydet(); cizSinavlar();
        }));
    }));
  }
  function ac(s, adim = s.basladi ? "oku" : "sinav") {
    D = s; T.acik = s.id; cevapResmiSil();
    for (const id of ["ilerleme", "listeOkuma"]) $(id).replaceChildren();
    $("yapistir").value = $("yapistirSay").textContent = ""; $("geriAl").hidden = true;
    uydur(); goster(adim); kaydet();
  }
  $("yeni").addEventListener("click", () => { const s = { ...bosDurum(), id: yeniId(), tarih: Date.now() }; T.sinavlar.unshift(s); ac(s); $("listeElle").open = false; });
  $("eve").addEventListener("click", () => { 
    if (mesgul) return;
    if (!D.ad && !D.liste && !D.basladi && !D.kagit.length && D.anahtar.every(v => v < 0)) T.sinavlar = T.sinavlar.filter(s => s !== D);
    D = bosDurum(); T.acik = ""; uydur(); goster("sinavlar"); kaydet(); });
  $("baslat").addEventListener("click", () => {
    if (mesgul) return;
    const eksik = [cizToplam() && `${cizToplam()} sorunun doğru cevabı seçilmedi`, !ogrenciler().length && "Sınıf listesi boş"].filter(Boolean);
    if (eksik.length && !confirm(`${eksik.join(". ")}. Yine de başlasın mı? Sonra da ekleyebilirsin.`)) return;
    D.basladi = true; kaydet(); goster("oku");
  });

  // ---------- steps
  const CIZ = { sinavlar: cizSinavlar, sinav: cizSinav, sinif: cizSinif, cevap: cizCevap, oku: cizOku, sonuc: cizSonuc };
  let aktif = "";
  // What each step holds right now, under its name.
  function cizSekme() {
    const { satir } = tablo(), n = ogrenciler().length, bak = satir.filter(s => s.sorun.length).length, eksik = D.anahtar.filter(v => v < 0).length;
    const durum = {
      sinav: `${D.soru} soru`, sinif: n ? `${n} kişi` : "Liste yok", cevap: eksik ? `${eksik} eksik` : "Tamam",
      oku: !D.basladi ? "Kilitli" : `${D.kagit.length} kâğıt`, sonuc: !D.basladi ? "Kilitli" : bak ? `${bak} bakılacak` : D.kagit.length ? "Hazır" : "Boş",
    };
    for (const b of $("sekme").children) { b.lastChild.textContent = durum[b.dataset.git]; b.disabled = mesgul || !D.basladi && /oku|sonuc/.test(b.dataset.git); }
    for (const b of document.querySelectorAll(".kurulum")) b.hidden = D.basladi;
    $("hangi").textContent = D.id ? D.ad || "Adsız sınav" : "";
  }
  function goster(ad) {
    if (ad !== aktif) scrollTo(0, 0);
    aktif = T.adim = ad;
    const evde = ad === "sinavlar";
    $("sekme").hidden = $("eve").hidden = $("hangi").hidden = evde; document.body.classList.toggle("evde", evde);
    [...$("sekme").children].forEach((b, i) => {
      const bu = b.dataset.git === ad;
      bu ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current");
      $("marka").children[i].classList.toggle("dolu", bu);
    });
    for (const s of document.querySelectorAll("main > section")) s.hidden = s.id !== ad;
    cizSekme();
    CIZ[ad]();
  }
  document.addEventListener("click", e => { const b = e.target.closest("[data-git]"); if (b && !mesgul) { goster(b.dataset.git); kaydet(); $(b.dataset.git).querySelector("h2").focus({ preventScroll: true }); } });
  for (const b of document.querySelectorAll("main h2")) b.tabIndex = -1;
  uydur();
  goster(D.id ? T.adim : "sinavlar");
})();
