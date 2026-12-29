// Finds the optical box on a page (photo or scan) and reads its bubbles. No libraries.
"use strict";
(function () {
  const O = window.Optik;

  // How dark a bubble must be, above an empty one, to count (0 = paper, 1 = printed black).
  // shortcut: tuned on synthetic photos only, calibrate with real prints and pencils before trusting it.
  O.ESIK = { dolu: .25, iz: .12 };
  const S = 8; // pixels per mm of the straightened box

  O.griYap = function (resim) {
    const { data, width: w, height: h } = resim, g = new Uint8Array(w * h);
    for (let i = 0, j = 0; i < g.length; i++, j += 4) g[i] = (data[j] * 77 + data[j + 1] * 150 + data[j + 2] * 29) >> 8;
    return { g, w, h };
  };

  // Black = clearly darker than its neighbourhood, so shadows across a photo do not matter.
  function ikili({ g, w, h }) {
    const W1 = w + 1, I = new Uint32Array(W1 * (h + 1)), b = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0, s = 0; x < w; x++) { s += g[y * w + x]; I[(y + 1) * W1 + x + 1] = I[y * W1 + x + 1] + s; }
    const r = Math.max(12, Math.round(Math.max(w, h) / 16));
    for (let y = 0; y < h; y++) {
      const y0 = Math.max(0, y - r), y1 = Math.min(h, y + r + 1);
      for (let x = 0; x < w; x++) {
        const x0 = Math.max(0, x - r), x1 = Math.min(w, x + r + 1);
        const top = I[y1 * W1 + x1] - I[y0 * W1 + x1] - I[y1 * W1 + x0] + I[y0 * W1 + x0];
        if (g[y * w + x] * (x1 - x0) * (y1 - y0) < top * .72) b[y * w + x] = 1;
      }
    }
    return b;
  }

  // Connected black blobs that could be a corner square: solid and compact, whatever way they are turned.
  function lekeler(b, w, h) {
    const yigin = new Int32Array(w * h), out = [], enBuyuk = Math.max(w, h) / 5;
    for (let i0 = 0; i0 < b.length; i0++) {
      if (b[i0] !== 1) continue;
      let n = 0, sx = 0, sy = 0, sxx = 0, syy = 0, x0 = w, x1 = 0, y0 = h, y1 = 0, tepe = 0;
      yigin[tepe++] = i0; b[i0] = 2;
      while (tepe) {
        const i = yigin[--tepe], x = i % w, y = (i - x) / w;
        n++; sx += x; sy += y; sxx += x * x; syy += y * y;
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        if (x > 0 && b[i - 1] === 1) { b[i - 1] = 2; yigin[tepe++] = i - 1; }
        if (x < w - 1 && b[i + 1] === 1) { b[i + 1] = 2; yigin[tepe++] = i + 1; }
        if (y > 0 && b[i - w] === 1) { b[i - w] = 2; yigin[tepe++] = i - w; }
        if (y < h - 1 && b[i + w] === 1) { b[i + w] = 2; yigin[tepe++] = i + w; }
      }
      if (n < 40 || x1 - x0 > enBuyuk || y1 - y0 > enBuyuk) continue;
      // Spread of the blob against its area: 1/6 for a filled square, more for letters, rings and long shapes.
      const x = sx / n, y = sy / n;
      if ((sxx / n - x * x + syy / n - y * y) / n > .19) continue;
      out.push({ x, y, n, k: Math.sqrt(n) });
    }
    return out.sort((p, q) => q.n - p.n).slice(0, 500);
  }

  // Four blobs that sit like the box's corners: right distances for their size, right angle, fourth where expected.
  function dortluler(L, d) {
    const kW = (d.W - d.M) / d.M, kH = (d.H - d.M) / d.M, out = [];
    const benzer = (p, q) => q.n > p.n * .4 && q.n < p.n * 2.5;
    for (const a of L) {
      const B = [], E = [];
      for (const b of L) {
        if (b === a || !benzer(a, b)) continue;
        const x = b.x - a.x, y = b.y - a.y, l = Math.hypot(x, y) / a.k;
        if (l > kW * .75 && l < kW * 1.35) B.push({ b, x, y });
        if (l > kH * .75 && l < kH * 1.35) E.push({ b, x, y });
      }
      for (const u of B) for (const v of E) {
        const ul = Math.hypot(u.x, u.y), vl = Math.hypot(v.x, v.y), oran = ul / vl * kH / kW;
        if (u.b === v.b || u.x * v.y - u.y * v.x <= 0 || Math.abs(u.x * v.x + u.y * v.y) > .35 * ul * vl || oran < .75 || oran > 1.33) continue;
        const px = u.b.x + v.x, py = u.b.y + v.y, tol = .2 * Math.min(ul, vl);
        let c = null, en = tol;
        for (const f of L) { const m = Math.hypot(f.x - px, f.y - py); if (m < en && f !== a && f !== u.b && f !== v.b && benzer(a, f)) { en = m; c = f; } }
        if (c) out.push({ p: [a, u.b, c, v.b], hata: en / tol });
      }
    }
    return out.sort((p, q) => p.hata - q.hata).slice(0, 20000);
  }

  // Homography taking box millimetres to image pixels, from the four corner centres.
  function homografi(mm, px) {
    const A = [];
    for (let i = 0; i < 4; i++) {
      const [X, Y] = mm[i], { x, y } = px[i];
      A.push([X, Y, 1, 0, 0, 0, -x * X, -x * Y, x], [0, 0, 0, X, Y, 1, -y * X, -y * Y, y]);
    }
    for (let i = 0; i < 8; i++) {
      let p = i;
      for (let r = i + 1; r < 8; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
      [A[i], A[p]] = [A[p], A[i]];
      if (Math.abs(A[i][i]) < 1e-9) return null;
      for (let r = 0; r < 8; r++) {
        if (r === i) continue;
        const f = A[r][i] / A[i][i];
        for (let c = i; c < 9; c++) A[r][c] -= f * A[i][c];
      }
    }
    return A.map((r, i) => r[8] / r[i]);
  }

  function al(G, x, y) {
    const { g, w, h } = G;
    if (x < 0 || y < 0 || x >= w - 1 || y >= h - 1) return 255;
    const x0 = x | 0, y0 = y | 0, fx = x - x0, fy = y - y0, i = y0 * w + x0;
    return (g[i] * (1 - fx) + g[i + 1] * fx) * (1 - fy) + (g[i + w] * (1 - fx) + g[i + w + 1] * fx) * fy;
  }
  function ort(G, H, x0, y0, x1, y1) {
    let s = 0;
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
      const X = x0 + (x1 - x0) * (i + .5) / 5, Y = y0 + (y1 - y0) * (j + .5) / 5, p = H[6] * X + H[7] * Y + 1;
      s += al(G, (H[0] * X + H[1] * Y + H[2]) / p, (H[3] * X + H[4] * Y + H[5]) / p);
    }
    return s / 25;
  }

  // Is this really the box, and the right way up? Returns 0 for no, else how sure (higher is better).
  // Corners black with white paper right around each, the bar at the top black, its mirror at the bottom white.
  function kutuMu(G, H, d) {
    const c = d.cubuk, kose = d.kose.map(([x, y]) => ort(G, H, x - 1, y - 1, x + 1, y + 1));
    const kara = kose.reduce((p, q) => p + q) / 4;
    const ak = (ort(G, H, d.M + 1.5, 1, c.x0 - 1.5, 3.5) + ort(G, H, c.x1 + 1.5, 1, d.W - d.M - 1.5, 3.5)) / 2;
    if (ak - kara < 40) return 0;
    const k = v => (ak - v) / (ak - kara);
    const cubuk = k(ort(G, H, c.x0 + 1, c.y0 + .5, c.x1 - 1, c.y1 - .5));
    if (kose.some(v => k(v) < .6) || cubuk < .55 || k(ort(G, H, c.x0 + 1, d.H - c.y1 + .5, c.x1 - 1, d.H - c.y0 - .5)) > .3) return 0;
    let cevre = 0;
    const i = d.M / 2 + .6, o = d.M / 2 + 1.4;
    for (const [x, y] of d.kose) for (const t of [-1, 1]) {
      cevre = Math.max(cevre, k(ort(G, H, x + t * i, y - 1.5, x + t * o, y + 1.5)), k(ort(G, H, x - 1.5, y + t * i, x + 1.5, y + t * o)));
      if (cevre > .35) return 0;
    }
    return cubuk + 1 - cevre;
  }

  function duzelt(G, H, d) {
    const w = Math.round(d.W * S), h = Math.round(d.H * S), g = new Uint8Array(w * h);
    for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) {
      const X = (u + .5) / S, Y = (v + .5) / S, p = H[6] * X + H[7] * Y + 1;
      g[v * w + u] = al(G, (H[0] * X + H[1] * Y + H[2]) / p, (H[3] * X + H[4] * Y + H[5]) / p);
    }
    return { g, w, h, S };
  }

  // Darkness of one bubble, 0..1, against the paper right next to it.
  function koyuluk(R, b, d, kara) {
    const { g, w } = R, cx = b.x * S, cy = b.y * S, r = 1.15 * S;
    let s = 0, n = 0;
    for (let y = Math.ceil(cy - r); y <= cy + r; y++) for (let x = Math.ceil(cx - r); x <= cx + r; x++)
      if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) { s += g[y * w + x]; n++; }
    const kagit = [];
    for (const dx of [-1, 1]) for (const dy of [-1, 1]) {
      const x = Math.round(cx + dx * d.P * S / 2), y = Math.round(cy + dy * d.P * S / 2);
      let t = 0;
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) t += g[(y + j) * w + x + i];
      kagit.push(t / 9);
    }
    kagit.sort((p, q) => q - p);
    const ak = (kagit[0] + kagit[1]) / 2; // the two cleanest of the four gaps around the bubble
    return Math.max(0, Math.min(1, (ak - s / n) / Math.max(1, ak - kara)));
  }

  // Share of printed bubble outlines found where this layout says they are. Low means the paper holds another box.
  function uyum(R, d, kara) {
    const { g, w } = R, hepsi = [...d.no.flat(), ...d.cevap.flatMap(s => s.sik)];
    let var_ = 0;
    for (const b of hepsi) {
      let halka = 0, ak = 0;
      for (let a = 0; a < 16; a++) {
        let en = 255;
        for (const r of [d.R - .2, d.R, d.R + .2]) en = Math.min(en, g[Math.round((b.y + r * Math.sin(a * Math.PI / 8)) * S) * w + Math.round((b.x + r * Math.cos(a * Math.PI / 8)) * S)]);
        halka += en / 16;
      }
      for (const dx of [-1, 1]) for (const dy of [-1, 1]) ak = Math.max(ak, g[Math.round((b.y + dy * d.P / 2) * S) * w + Math.round((b.x + dx * d.P / 2) * S)]);
      if ((ak - halka) / Math.max(1, ak - kara) > .18) var_++;
    }
    return var_ / hepsi.length;
  }

  // One row of bubbles -> which is marked. s: index, -1 empty, -2 more than one. f: why it needs a look.
  function sec(skor) {
    let i0 = 0, u = -1;
    skor.forEach((v, i) => { if (v > skor[i0]) i0 = i; });
    skor.forEach((v, i) => { if (i !== i0 && v > u) u = v; });
    const t = skor[i0], E = O.ESIK;
    if (t < E.iz) return { s: -1, f: "" };
    if (t < E.dolu) return { s: i0, f: "silik" };
    if (u < E.iz) return { s: i0, f: "" };
    return u < t * .6 ? { s: i0, f: "iz" } : { s: -2, f: "cift" };
  }

  // G: {g,w,h} grey page. d: Optik.duzen(...). Returns the answers, or {ok:false}, with neden "uymuyor" for a box of another layout.
  O.ikili = ikili;
  O._homografi = homografi; O._ic = { ikili, lekeler, dortluler, kutuMu }; // for the self-check
  O.oku = function (G, d) {
    const L = lekeler(ikili(G), G.w, G.h);
    let H = null, pxmm = 0, en = 0;
    for (const q of dortluler(L, d)) {
      const h = homografi(d.kose, q.p), puan = h ? kutuMu(G, h, d) : 0;
      if (puan > en) { en = puan; H = h; pxmm = Math.hypot(q.p[1].x - q.p[0].x, q.p[1].y - q.p[0].y) / (d.W - d.M); }
    }
    if (!H) return { ok: false };
    const R = duzelt(G, H, d);
    const kara = d.kose.reduce((p, [x, y]) => p + R.g[Math.round(y * S) * R.w + Math.round(x * S)], 0) / 4;
    const uy = uyum(R, d, kara);
    if (uy < .9) return { ok: false, neden: "uymuyor" };
    const hepsi = [], olc = b => { const v = koyuluk(R, b, d, kara); hepsi.push(v); return v; };
    const noH = d.no.map(s => s.map(olc)), cevH = d.cevap.map(s => s.sik.map(olc));
    const bos = hepsi.slice().sort((p, q) => p - q)[hepsi.length >> 1]; // most bubbles are empty, so the median is "empty"
    const cev = cevH.map(s => sec(s.map(v => v - bos)));
    const no = noH.map(s => sec(s.map(v => v - bos)));

    // A short number may be filled in only some columns; a hole in the middle or a doubtful digit needs a look.
    const hane = no.map(n => n.s >= 0 ? String(n.s) : n.s === -2 ? "?" : "");
    const yazi = hane.join(""), dolu = hane.filter(Boolean).length;
    const delik = hane.join("|").replace(/^\|+|\|+$/g, "").includes("||");
    const eksik = d.D > 5 && dolu < d.D; // long student numbers always fill every column, school numbers may not
    const noSorun = !dolu ? "yok" : (yazi.includes("?") || delik || eksik || no.some(n => n.f)) ? "supheli" : "";
    return { ok: true, duz: R, no: yazi, noSorun, cevap: cev.map(c => c.s), isaret: cev.map(c => c.f), dusuk: pxmm < 3.5, uyumsuz: uy < .97 };
  };
})();
