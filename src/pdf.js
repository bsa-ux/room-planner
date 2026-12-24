/* A small PDF writer: JPEG pictures, text, lines and filled boxes on US Letter landscape pages. Units are points, y runs down from the top. */
export const PW = 792, PH = 612;
const enc = s => String(s).replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[^\x20-\x7e\xa0-\xff]/g, '?').replace(/[\\()]/g, '\\$&');
const rgb = h => [1, 3, 5].map(i => (parseInt(h.slice(i, i + 2), 16) / 255).toFixed(3)).join(' ');
const bytes = s => Uint8Array.from(s, c => c.charCodeAt(0));
const ruler = typeof document === 'undefined' ? null : document.createElement('canvas').getContext('2d');
const width = (s, z, b) => { ruler.font = `${b ? 'bold ' : ''}${z}px Helvetica, Arial, sans-serif`; return ruler.measureText(s).width; };

export function pdf() {
  const pages = [], pics = [];
  const api = {
    page() { pages.push({ c: '', p: [] }); return api; },
    text(s, x, y, { z = 11, b = false, c = '#1a1f36', right = false } = {}) {
      const X = right ? x - width(String(s), z, b) : x;
      pages.at(-1).c += `BT /F${b ? 2 : 1} ${z} Tf ${rgb(c)} rg ${X.toFixed(2)} ${(PH - y).toFixed(2)} Td (${enc(s)}) Tj ET\n`; return api;
    },
    box(x, y, w, h, c, line) { pages.at(-1).c += `${rgb(c)} rg ${line ? rgb(line) + ' RG .6 w ' : ''}${x} ${PH - y - h} ${w} ${h} re ${line ? 'B' : 'f'}\n`; return api; },
    line(x, y, X, c = '#dce1e7') { pages.at(-1).c += `${rgb(c)} RG .7 w ${x} ${PH - y} m ${X} ${PH - y} l S\n`; return api; },
    /* fits a JPEG data URL inside the box and centers it */
    picture(url, w, h, x, y, W, H) {
      const k = Math.min(W / w, H / h), a = w * k, d = h * k, n = pics.push({ w, h, data: bytes(atob(url.split(',')[1])) }) - 1, P = pages.at(-1);
      P.p.push(n); P.c += `q ${a.toFixed(2)} 0 0 ${d.toFixed(2)} ${(x + (W - a) / 2).toFixed(2)} ${(PH - y - (H + d) / 2).toFixed(2)} cm /P${n} Do Q\n`; return api;
    },
    blob() {
      const out = [], at = []; let len = 0;
      const put = x => { const b = typeof x === 'string' ? bytes(x) : x; out.push(b); len += b.length; };
      const obj = (n, head, body) => { at[n] = len; put(`${n} 0 obj\n${head}\n`); if (body) { put('stream\n'); put(body); put('\nendstream\n'); } put('endobj\n'); };
      const first = 5, pg = i => first + i * 2, pic = i => first + pages.length * 2 + i;
      put('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n');
      obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
      obj(2, `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => pg(i) + ' 0 R').join(' ')}] >>`);
      obj(3, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
      obj(4, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
      pages.forEach((p, i) => {
        obj(pg(i), `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Contents ${pg(i) + 1} 0 R /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /XObject << ${p.p.map(n => `/P${n} ${pic(n)} 0 R`).join(' ')} >> >> >>`);
        const c = bytes(p.c); obj(pg(i) + 1, `<< /Length ${c.length} >>`, c);
      });
      pics.forEach((p, i) => obj(pic(i), `<< /Type /XObject /Subtype /Image /Width ${p.w} /Height ${p.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.data.length} >>`, p.data));
      const start = len, n = at.length;
      put(`xref\n0 ${n}\n0000000000 65535 f \n${at.slice(1).map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<< /Size ${n} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF`);
      return new Blob(out, { type: 'application/pdf' });
    }
  };
  return api;
}
