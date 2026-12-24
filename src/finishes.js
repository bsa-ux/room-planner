/* Floor and wall finishes. One canvas tile is drawn per pattern and color, then used by both the 2D plan and the 3D view. */
export const FLOORS = { planks: 'Wood planks', herring: 'Herringbone', tile: 'Square tile', checker: 'Checkerboard', carpet: 'Carpet tile', terrazzo: 'Terrazzo', plain: 'Plain' };
export const WALLS = { plain: 'Painted', twotone: 'Two-tone', stripes: 'Stripes', brick: 'Brick', panel: 'Wood panel' };
export const FCOL = { Oak: '#c9a77c', Walnut: '#7a5438', Ash: '#ddd0b8', Sand: '#d8d0c2', Gray: '#a9aeb4', Charcoal: '#565b62', Blue: '#6f8fae', Green: '#7f9c86' };
export const WCOL = { 'Warm white': '#f4f1ea', White: '#fbfcfd', Gray: '#d5d9dd', Beige: '#e4d8c4', 'Light blue': '#cfe0ec', Sage: '#c9d6c6', Yellow: '#f3e2a9', Navy: '#33486b', Teal: '#2f6f73', Terracotta: '#c77b5b' };
export const LOOKS = {
  Natural: { fp: 'planks', fc: '#c9a77c', wp: 'plain', wc: '#f4f1ea', ac: '#c9d6c6', aw: true },
  'Cool blue': { fp: 'carpet', fc: '#6f8fae', wp: 'plain', wc: '#fbfcfd', ac: '#33486b', aw: true },
  Fresh: { fp: 'tile', fc: '#d8d0c2', wp: 'twotone', wc: '#fbfcfd', ac: '#c9d6c6', aw: false },
  Loft: { fp: 'plain', fc: '#a9aeb4', wp: 'brick', wc: '#d5d9dd', ac: '#c77b5b', aw: true },
  Classic: { fp: 'checker', fc: '#d8d0c2', wp: 'twotone', wc: '#f4f1ea', ac: '#2f6f73', aw: false },
  Studio: { fp: 'herring', fc: '#ddd0b8', wp: 'plain', wc: '#fbfcfd', ac: '#f3e2a9', aw: true }
};
export const STYLE = () => ({ ...LOOKS.Natural });

const parts = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
export const tone = (h, k) => 'rgb(' + parts(h).map(v => Math.max(0, Math.min(255, Math.round(k > 1 ? v + (255 - v) * (k - 1) : v * k)))).join() + ')';
export const isDark = h => { const [r, g, b] = parts(h); return r * .3 + g * .59 + b * .11 < 128; };

const cache = new Map();
function make(key, w, h, scale, draw) {
  if (cache.has(key)) return cache.get(key);
  if (cache.size > 60) cache.clear();
  const c = document.createElement('canvas'); c.width = w * scale; c.height = h * scale;
  const x = c.getContext('2d'); x.scale(scale, scale);
  let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  draw(x, rnd);
  const t = { canvas: c, w, h, url: c.toDataURL() }; cache.set(key, t); return t;
}
function grain(x, rnd, X, Y, W, H, c, n = 5) {
  x.save(); x.beginPath(); x.rect(X, Y, W, H); x.clip(); x.strokeStyle = c; x.lineWidth = .18;
  for (let i = 0; i < n; i++) { const along = W > H, o = rnd() * (along ? H : W); x.beginPath(); along ? (x.moveTo(X, Y + o), x.lineTo(X + W, Y + o + rnd() - .5)) : (x.moveTo(X + o, Y), x.lineTo(X + o + rnd() - .5, Y + H)); x.stroke(); }
  x.restore();
}
/* sizes are in inches */
export function floorTile(kind, col) {
  return make('f' + kind + col, 48, 48, 8, (x, rnd) => {
    const fill = (c, ...r) => { x.fillStyle = c; x.fillRect(...r); };
    fill(col, 0, 0, 48, 48);
    const seam = tone(col, .72), plank = (X, Y, W, H) => { fill(tone(col, .93 + rnd() * .15), X, Y, W, H); grain(x, rnd, X, Y, W, H, tone(col, .84)); x.strokeStyle = seam; x.lineWidth = .16; x.strokeRect(X, Y, W, H); };
    if (kind === 'planks') for (let i = 0; i < 8; i++) { const o = i * 19 % 48; plank(i * 6, 0, 6, 48); x.fillStyle = seam; x.fillRect(i * 6, o, 6, .2); }
    else if (kind === 'herring') {
      /* fixed shade per plank so the tile repeats without a visible edge */
      for (let j = -8; j < 16; j++) for (let n = -2; n < 3; n++) for (const v of [0, 1]) {
        const X = j * 6 + n * 48 + (v ? 42 : 0), Y = j * 6, W = v ? 6 : 24, H = v ? 24 : 6;
        fill(tone(col, v ? .9 : 1.08), X, Y, W, H); x.strokeStyle = seam; x.lineWidth = .16; x.strokeRect(X, Y, W, H);
      }
    }
    else if (kind === 'tile') for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { fill(tone(col, .97 + rnd() * .08), i * 12, j * 12, 12, 12); x.strokeStyle = tone(col, .82); x.lineWidth = .3; x.strokeRect(i * 12, j * 12, 12, 12); }
    else if (kind === 'checker') for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) fill((i + j) % 2 ? tone(col, .74) : tone(col, 1.35), i * 12, j * 12, 12, 12);
    else if (kind === 'carpet') { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) fill((i + j) % 2 ? tone(col, .92) : tone(col, 1.06), i * 24, j * 24, 24, 24); for (let i = 0; i < 5200; i++) fill(rnd() > .5 ? 'rgba(0,0,0,.07)' : 'rgba(255,255,255,.09)', rnd() * 48, rnd() * 48, .3, .3); }
    else if (kind === 'terrazzo') for (let i = 0; i < 420; i++) { x.save(); x.translate(1 + rnd() * 46, 1 + rnd() * 46); x.rotate(rnd() * 6); fill([tone(col, .7), tone(col, 1.5), tone(col, .85), '#b98d6a'][i % 4], 0, 0, .4 + rnd() * .9, .3 + rnd() * .7); x.restore(); }
    else for (let i = 0; i < 900; i++) fill(rnd() > .5 ? 'rgba(0,0,0,.025)' : 'rgba(255,255,255,.04)', rnd() * 48, rnd() * 48, .8, .8);
  });
}
/* wall tiles: canvas top is the top of the wall. height is the full wall for two-tone only */
export function wallTile(kind, col, acc, H) {
  return make('w' + kind + col + acc, 48, kind === 'twotone' ? H : 48, 6, (x, rnd) => {
    const h = kind === 'twotone' ? H : 48; x.fillStyle = col; x.fillRect(0, 0, 48, h);
    if (kind === 'twotone') { x.fillStyle = acc; x.fillRect(0, h - 36, 48, 36); x.fillStyle = tone(acc, .75); x.fillRect(0, h - 37.5, 48, 1.8); }
    else if (kind === 'stripes') { x.fillStyle = tone(col, .9); for (const i of [0, 24]) x.fillRect(i, 0, 12, 48); }
    else if (kind === 'brick') { x.fillStyle = tone(col, isDark(col) ? 1.3 : .8); x.fillRect(0, 0, 48, 48); for (let j = 0; j < 16; j++) for (let i = -1; i < 6; i++) { x.fillStyle = tone(col, .94 + ((i + 6) % 6 * 5 + j * 3) % 7 / 50); x.fillRect(i * 8 + (j % 2 ? 4 : 0) + .2, j * 3 + .2, 7.6, 2.6); } }
    else if (kind === 'panel') for (let i = 0; i < 6; i++) { x.fillStyle = tone(col, .95 + rnd() * .08); x.fillRect(i * 8, 0, 8, 48); grain(x, rnd, i * 8, 0, 8, 48, tone(col, .88), 4); x.fillStyle = tone(col, .7); x.fillRect(i * 8, 0, .4, 48); }
  });
}
