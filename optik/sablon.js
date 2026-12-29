// The optical box: one geometry (in mm) shared by the drawing and the reader.
"use strict";
window.Optik = window.Optik || {};

// Everything is measured from the box's top-left corner, in millimetres.
Optik.duzen = function (ayar) {
  const P = 4.2, R = 1.7, M = 5;                 // bubble pitch, bubble radius, corner square side
  const N = ayar.soru, C = ayar.sik, D = ayar.hane;
  const sutun = Math.ceil(N / 25);                // narrow and tall: it goes into one column of a two-column exam page
  const satir = Math.ceil(N / sutun);
  const noX = 3, noY = 23, cevY = 17.8, etiket = 5.5, ara = 2;
  const cevX = noX + D * P + 3, sutW = etiket + C * P;
  const W = cevX + sutun * sutW + (sutun - 1) * ara + 3;
  const H = Math.max(noY + 10 * P, cevY + satir * P) + 6.5;
  const no = [], cevap = [];
  for (let j = 0; j < D; j++) {
    no.push([]);
    for (let v = 0; v < 10; v++) no[j].push({ x: noX + (j + .5) * P, y: noY + (v + .5) * P });
  }
  for (let i = 0; i < N; i++) {
    const x0 = cevX + Math.floor(i / satir) * (sutW + ara), y = cevY + (i % satir + .5) * P;
    cevap.push({ x0, y, sik: Array.from({ length: C }, (_, k) => ({ x: x0 + etiket + (k + .5) * P, y })) });
  }
  return {
    P, R, M, N, C, D, W, H, no, cevap, noX, noY, cevX, cevY, etiket,
    kose: [[M / 2, M / 2], [W - M / 2, M / 2], [W - M / 2, H - M / 2], [M / 2, H - M / 2]], // TL TR BR BL
    cubuk: { x0: W / 2 - 6, y0: 1, x1: W / 2 + 6, y1: 3.5 },   // tells the reader which way is up
    adKutu: { x0: 1.5, y0: 7.2, x1: W - 1.5, y1: 15 },
  };
};

Optik.HARF = "ABCDE";
Optik.BOSLUK = 2; // white margin around the box, so the corner squares never touch what is next to it

// Draws the box on a canvas at s pixels per millimetre.
Optik.ciz = function (cv, d, s) {
  const q = Optik.BOSLUK;
  cv.width = Math.round((d.W + 2 * q) * s);
  cv.height = Math.round((d.H + 2 * q) * s);
  const c = cv.getContext("2d"), m = v => (v + q) * s;
  c.fillStyle = "#fff"; c.fillRect(0, 0, cv.width, cv.height);
  c.fillStyle = "#000";
  for (const [x, y] of d.kose) c.fillRect(m(x - d.M / 2), m(y - d.M / 2), d.M * s, d.M * s);
  c.fillRect(m(d.cubuk.x0), m(d.cubuk.y0), (d.cubuk.x1 - d.cubuk.x0) * s, (d.cubuk.y1 - d.cubuk.y0) * s);

  const yazi = (t, x, y, boy, hiza, renk, kalin) => {
    c.font = `${kalin ? "700 " : ""}${boy * s}px Arial, Helvetica, sans-serif`;
    c.textAlign = hiza; c.textBaseline = "middle"; c.fillStyle = renk; c.fillText(t, m(x), m(y));
  };
  const kutu = (x0, y0, x1, y1) => { c.lineWidth = .25 * s; c.strokeStyle = "#000"; c.strokeRect(m(x0), m(y0), (x1 - x0) * s, (y1 - y0) * s); };
  const balon = (b, t) => {
    c.beginPath(); c.arc(m(b.x), m(b.y), d.R * s, 0, 7); c.lineWidth = .22 * s; c.strokeStyle = "#000"; c.stroke();
    yazi(t, b.x, b.y + .1, 2.1, "center", "#8a8a8a");
  };

  const a = d.adKutu;
  kutu(a.x0, a.y0, a.x1, a.y1);
  yazi("AD SOYAD", a.x0 + .8, a.y0 + 1.5, 1.7, "left", "#555", true);
  yazi("NUMARA", d.noX, 16.4, 1.8, "left", "#000", true);
  yazi("CEVAPLAR", d.cevX + d.etiket, 16.4, 1.8, "left", "#000", true);
  for (let j = 0; j < d.D; j++) {
    kutu(d.noX + j * d.P + .2, 17.8, d.noX + (j + 1) * d.P - .2, 22.3);   // the digit, written by hand
    d.no[j].forEach((b, v) => balon(b, String(v)));
  }
  d.cevap.forEach((s2, i) => {
    yazi(String(i + 1), s2.x0 + d.etiket - .7, s2.y + .1, 2.3, "right", "#000", true);
    s2.sik.forEach((b, k) => balon(b, Optik.HARF[k]));
  });
  return cv;
};
