// A tiny .xlsx writer: one sheet, a few fixed styles, zip without compression. Enough for a results table.
"use strict";
(function () {
  const O = window.Optik;
  const kac = s => String(s).replace(/[<>&"]/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c])).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, "");
  const harf = n => { let s = ""; for (n++; n; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + (n - 1) % 26) + s; return s; };

  // Styles, by index: 0 plain, 1 header, 2 key rows, 3 wrong answer, 4 centred, 5 text, 6 absent, 7 score
  const STIL = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
<fonts count="4"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFC00000"/><name val="Calibri"/></font><font><i/><sz val="11"/><color rgb="FF7A7A7A"/><name val="Calibri"/></font></fonts>
<fills count="5"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFFC53D"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFDE2E2"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFEEF1F5"/></patternFill></fill></fills>
<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFB4BCC8"/></left><right style="thin"><color rgb="FFB4BCC8"/></right><top style="thin"><color rgb="FFB4BCC8"/></top><bottom style="thin"><color rgb="FFB4BCC8"/></bottom><diagonal/></border></borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="8">
<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>
<xf numFmtId="0" fontId="1" fillId="4" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>
<xf numFmtId="0" fontId="2" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>
<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>
<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1"/>
<xf numFmtId="0" fontId="3" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1"/>
<xf numFmtId="0" fontId="1" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>
</cellXfs>
<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;

  const CRC = new Uint32Array(256).map((_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n; });
  const crc = b => { let c = -1; for (const v of b) c = CRC[(c ^ v) & 255] ^ (c >>> 8); return ~c >>> 0; };

  function zip(dosyalar) {
    const kod = new TextEncoder(), parca = [], merkez = [];
    let yer = 0;
    for (const [ad, yazi] of dosyalar) {
      const a = kod.encode(ad), v = kod.encode(yazi), b = new DataView(new ArrayBuffer(30)), m = new DataView(new ArrayBuffer(46));
      const ortak = (g, o) => { g.setUint16(o, 20, true); g.setUint16(o + 2, 0x800, true); g.setUint16(o + 6, 0, true); g.setUint16(o + 8, 33, true); g.setUint32(o + 10, crc(v), true); g.setUint32(o + 14, v.length, true); g.setUint32(o + 18, v.length, true); g.setUint16(o + 22, a.length, true); };
      b.setUint32(0, 0x04034b50, true); ortak(b, 4);
      m.setUint32(0, 0x02014b50, true); m.setUint16(4, 20, true); ortak(m, 6); m.setUint32(42, yer, true);
      parca.push(b, a, v); merkez.push(m, a);
      yer += 30 + a.length + v.length;
    }
    const boy = merkez.reduce((p, q) => p + q.byteLength, 0), son = new DataView(new ArrayBuffer(22));
    son.setUint32(0, 0x06054b50, true); son.setUint16(8, dosyalar.length, true); son.setUint16(10, dosyalar.length, true); son.setUint32(12, boy, true); son.setUint32(16, yer, true);
    return new Blob([...parca, ...merkez, son], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  }

  // satirlar: rows of cells; a cell is a value or {v, s: style index}. genislik: column widths in characters.
  O.xlsx = function (sayfaAdi, satirlar, genislik) {
    const govde = satirlar.map((satir, r) => `<row r="${r + 1}">` + satir.map((h, c) => {
      const v = h && typeof h === "object" ? h.v : h, s = h && typeof h === "object" ? h.s : 0, yer = `r="${harf(c)}${r + 1}" s="${s}"`;
      if (v === "" || v == null) return `<c ${yer}/>`;
      return typeof v === "number" ? `<c ${yer}><v>${v}</v></c>` : `<c ${yer} t="inlineStr"><is><t xml:space="preserve">${kac(v)}</t></is></c>`;
    }).join("") + "</row>").join("");
    const ust = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
    return zip([
      ["[Content_Types].xml", ust + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
      ["_rels/.rels", ust + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
      ["xl/workbook.xml", ust + `<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${kac(sayfaAdi)}" sheetId="1" r:id="rId1"/></sheets></workbook>`],
      ["xl/_rels/workbook.xml.rels", ust + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
      ["xl/styles.xml", STIL],
      ["xl/worksheets/sheet1.xml", ust + `<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane xSplit="2" ySplit="1" topLeftCell="C2" activePane="bottomRight" state="frozen"/></sheetView></sheetViews><cols>${genislik.map((g, i) => `<col min="${i + 1}" max="${i + 1}" width="${g}" customWidth="1"/>`).join("")}</cols><sheetData>${govde}</sheetData></worksheet>`],
    ]);
  };
})();
