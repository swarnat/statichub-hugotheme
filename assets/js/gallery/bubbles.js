import random from './random';

/* Kreispackung: Ein Kreis nach dem anderen kommt an die oberste (bei Gleichstand linke) freie Stelle, an der er zwei
   Nachbarn oder Ränder berührt. Die größte Skalierung, bei der alle hineinpassen, wird durch Halbieren gesucht. */
function place(radii, scale, aspect, lean) {
  const placed = [];
  for (const radius of radii) {
    const r = radius * scale;
    const x0 = r, x1 = aspect - r, y0 = r, y1 = 1 - r;
    if (x0 > x1 || y0 > y1) return null;
    let best = null;
    const consider = (x, y) => {
      if (x < x0 - 1e-9 || x > x1 + 1e-9 || y < y0 - 1e-9 || y > y1 + 1e-9) return;
      const score = y + lean * x;
      if (best && score >= best.score) return;
      for (const p of placed) {
        const need = r + p.r - 1e-7;
        if ((x - p.x) ** 2 + (y - p.y) ** 2 < need * need) return;
      }
      best = { x, y, r, score };
    };
    consider(x0, y0); consider(x1, y0); consider(x0, y1); consider(x1, y1);
    placed.forEach((a, j) => {
      const ra = r + a.r;
      for (const wall of [x0, x1]) {
        const d = ra * ra - (wall - a.x) ** 2;
        if (d >= 0) { consider(wall, a.y - Math.sqrt(d)); consider(wall, a.y + Math.sqrt(d)); }
      }
      for (const wall of [y0, y1]) {
        const d = ra * ra - (wall - a.y) ** 2;
        if (d >= 0) { consider(a.x - Math.sqrt(d), wall); consider(a.x + Math.sqrt(d), wall); }
      }
      for (let k = j + 1; k < placed.length; k++) {
        const b = placed[k];
        const dx = b.x - a.x, dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        const rb = r + b.r;
        if (dist > ra + rb || dist < 1e-9) continue;
        const along = (ra * ra - rb * rb + dist * dist) / (2 * dist);
        const h2 = ra * ra - along * along;
        if (h2 < 0) continue;
        const h = Math.sqrt(h2);
        const mx = a.x + (along * dx) / dist, my = a.y + (along * dy) / dist;
        consider(mx + (h * dy) / dist, my - (h * dx) / dist);
        consider(mx - (h * dy) / dist, my + (h * dx) / dist);
      }
    });
    if (!best) return null;
    placed.push(best);
  }
  return placed;
}

export default function bubbles(items, aspect, seed) {
  const radii = items.map((it) => Math.sqrt(it.weight));
  const lean = seed ? 0.02 + random(seed)() * 0.9 : 0.15;
  const area = items.reduce((s, it) => s + it.weight, 0);
  let low = 0;
  let high = Math.min(Math.sqrt(aspect / (Math.PI * area)), Math.min(aspect, 1) / (2 * Math.max(...radii)));
  let best = place(radii, high, aspect, lean);
  if (!best) {
    for (let i = 0; i < 14; i++) {
      const mid = i ? (low + high) / 2 : high * 0.45;
      const result = place(radii, mid, aspect, lean);
      if (result) { best = result; low = mid; } else high = mid;
    }
  }
  // Restplatz gleichmäßig an die Ränder verteilen
  const min = (f) => Math.min(...best.map(f));
  const max = (f) => Math.max(...best.map(f));
  const dx = (aspect - max((c) => c.x + c.r) - min((c) => c.x - c.r)) / 2;
  const dy = (1 - max((c) => c.y + c.r) - min((c) => c.y - c.r)) / 2;
  return best.map(({ x, y, r }) => ({
    x: ((x + dx - r) / aspect) * 100, y: (y + dy - r) * 100, w: ((2 * r) / aspect) * 100, h: 2 * r * 100,
  }));
}
