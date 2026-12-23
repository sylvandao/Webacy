/* Theme-aware SVG thumbnails for the three analyses (a1 … a3), drawn from
 * numbers recomputed from compiled_risk_data.xlsx. Registers into
 * window.THUMBS for app.js.
 */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const T = (window.THUMBS = window.THUMBS || {});
  const svg = () => {
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 320 200');
    s.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    return s;
  };
  const el = (p, tag, attrs, style, text) => {
    const n = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
    if (style) n.setAttribute('style', style);
    if (text != null) n.textContent = text;
    p.appendChild(n);
    return n;
  };
  // horizontal bar with a rounded data end, anchored at x0
  const hbar = (s, x0, y, w, h, fill) =>
    el(s, 'path', { d: `M${x0},${y} h${Math.max(w - 4, 0)} a4,4 0 0 1 4,4 v${h - 8} a4,4 0 0 1 -4,4 h-${Math.max(w - 4, 0)} z` }, `fill:${fill}`);
  const txt = (s, x, y, t, anchor, style) =>
    el(s, 'text', { x, y, 'text-anchor': anchor || 'start', 'dominant-baseline': 'middle', 'font-size': 12.5 }, 'fill:var(--text-primary);font-family:inherit;' + (style || ''), t);

  /* a1: the six most common tags (external_dependencies in orange) */
  T.a1 = {
    draw() {
      const s = svg();
      const d = [468, 373, 316, 283, 222, 205], x0 = 30, W = 230, h = 18, gap = 9;
      d.forEach((v, i) => {
        const y = 26 + i * (h + gap), w = (v / 500) * W;
        hbar(s, x0, y, w, h, i === 2 ? 'var(--series-2)' : 'var(--series-1)');
        txt(s, x0 + w + 6, y + h / 2, v, 'start', 'font-weight:700');
      });
      el(s, 'line', { x1: x0, x2: x0, y1: 18, y2: 26 + d.length * (h + gap) }, 'stroke:var(--text-secondary);stroke-width:1.5');
      return s;
    },
  };

  /* a2: strongest pairs by phi coefficient, plus the hidden owner / airdrop link */
  T.a2 = {
    draw() {
      const s = svg();
      const d = [0.71, 0.60, 0.59, 0.33], x0 = 30, W = 230, h = 22, gap = 14;
      [0.25, 0.5, 0.75, 1].forEach((g) => el(s, 'line', { x1: x0 + g * W, x2: x0 + g * W, y1: 22, y2: 22 + d.length * (h + gap) }, 'stroke:var(--grid);stroke-width:1'));
      d.forEach((v, i) => {
        const y = 28 + i * (h + gap), w = v * W;
        hbar(s, x0, y, w, h, i === 3 ? 'var(--series-2)' : 'var(--series-1)');
        txt(s, x0 + w + 6, y + h / 2, 'φ ' + v.toFixed(2), 'start', 'font-weight:700');
      });
      el(s, 'line', { x1: x0, x2: x0, y1: 22, y2: 22 + d.length * (h + gap) }, 'stroke:var(--text-secondary);stroke-width:1.5');
      return s;
    },
  };

  /* a3: contracts per cluster */
  T.a3 = {
    draw() {
      const s = svg();
      const d = [535, 349, 45, 164], base = 168, H = 130, bw = 46, gap = 22, x0 = 52;
      d.forEach((v, i) => {
        const x = x0 + i * (bw + gap), hh = (v / 560) * H;
        el(s, 'path', { d: `M${x},${base} v-${Math.max(hh - 4, 0)} a4,4 0 0 1 4,-4 h${bw - 8} a4,4 0 0 1 4,4 v${Math.max(hh - 4, 0)} z` }, `fill:${['var(--seq-2)', 'var(--series-1)', 'var(--series-2)', 'var(--seq-4)'][i]}`);
        txt(s, x + bw / 2, base - hh - 10, v, 'middle', 'font-weight:700');
      });
      el(s, 'line', { x1: 40, x2: 300, y1: base, y2: base }, 'stroke:var(--text-secondary);stroke-width:1.5');
      return s;
    },
  };
})();
