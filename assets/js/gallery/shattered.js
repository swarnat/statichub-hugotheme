import random from './random';

/* Scherben: ein Voronoi-Diagramm. Erst verteilen sich die Mittelpunkte gleichmäßig und werden in Lesefolge den Bildern
   zugeordnet, dann verschieben Gewichte die Kanten, bis jede Scherbe die gewünschte Fläche hat. */
const cross = (p, q) => p[0] * q[1] - q[0] * p[1];
const each = (cell, fn) => cell.forEach((p, i) => fn(p, cell[(i + 1) % cell.length]));
const area = (cell) => { let s = 0; each(cell, (p, q) => { s += cross(p, q); }); return Math.abs(s) / 2; };

// Teil des Vielecks mit a*x + b*y <= c
function clip(cell, a, b, c) {
  const out = [];
  each(cell, (p, q) => {
    const dp = a * p[0] + b * p[1] - c;
    const dq = a * q[0] + b * q[1] - c;
    if (dp <= 0) out.push(p);
    if (dp <= 0 !== dq <= 0) {
      const t = dp / (dp - dq);
      out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
    }
  });
  return out;
}

function cells(sites, power, aspect) {
  return sites.map((s, i) => sites.reduce((cell, o, j) => (j === i || !cell.length ? cell : clip(cell,
    2 * (o[0] - s[0]), 2 * (o[1] - s[1]),
    o[0] ** 2 + o[1] ** 2 - power[j] - (s[0] ** 2 + s[1] ** 2 - power[i]))),
  [[0, 0], [aspect, 0], [aspect, 1], [0, 1]]));
}

const centroids = (list, sites) => list.map((cell, i) => {
  let sum = 0, x = 0, y = 0;
  each(cell, (p, q) => {
    const c = cross(p, q);
    sum += c; x += (p[0] + q[0]) * c; y += (p[1] + q[1]) * c;
  });
  return Math.abs(sum) < 1e-12 ? sites[i] : [x / (3 * sum), y / (3 * sum)];
});

function start(count, aspect, rnd) {
  const sites = [];
  for (let i = 0; i < count; i++) {
    let best, distance = -1;
    for (let c = 0; c < 12; c++) {
      const p = [rnd() * aspect, rnd()];
      const d = Math.min(...sites.map((s) => (s[0] - p[0]) ** 2 + (s[1] - p[1]) ** 2), 1e9);
      if (d > distance) { distance = d; best = p; }
    }
    sites.push(best);
  }
  return sites;
}

// Verschiebt alle inneren Kanten um die halbe Fuge nach innen, der äußere Rand bleibt bündig
function inset(cell, gap, aspect) {
  let out = cell;
  each(cell, (p, q) => {
    const edge = (k, v) => Math.abs(p[k] - v) < 1e-6 && Math.abs(q[k] - v) < 1e-6;
    const length = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (length < 1e-9 || edge(0, 0) || edge(0, aspect) || edge(1, 0) || edge(1, 1)) return;
    const nx = (q[1] - p[1]) / length, ny = -(q[0] - p[0]) / length;
    out = clip(out, nx, ny, nx * p[0] + ny * p[1] - gap / 2);
  });
  return out.length > 2 && area(out) > area(cell) / 4 ? out : cell;
}

export default function shattered(items, aspect, seed, gap) {
  const n = items.length;
  const none = items.map(() => 0);
  let sites = start(n, aspect, random(seed));
  sites = centroids(cells(sites, none, aspect), sites);
  const bands = Math.max(1, Math.round(Math.sqrt(n / aspect)));
  const band = (p) => Math.min(bands - 1, Math.floor(p[1] * bands));
  sites.sort((p, q) => band(p) - band(q) || p[0] - q[0]);

  const total = items.reduce((s, it) => s + it.weight, 0);
  const target = items.map((it) => (aspect * it.weight) / total);
  const limit = (2 * aspect) / n;
  let power = none;
  let result = cells(sites, power, aspect);
  for (let step = 0; step < 18 && n > 1; step++) {
    if (step < 2) sites = centroids(result, sites);
    const now = step < 2 ? cells(sites, power, aspect) : result;
    power = power.map((v, i) => v + Math.max(-limit / 4, Math.min(limit / 4, 0.35 * (target[i] - area(now[i])))));
    result = cells(sites, power, aspect);
  }
  // Zu starke Gewichte können eine Scherbe ganz verdrängen
  for (let i = 0; i < 6 && result.some((c, k) => c.length < 3 || area(c) < 0.3 * target[k]); i++) {
    power = power.map((v) => v / 2);
    result = cells(sites, power, aspect);
  }
  return result.map((cell) => {
    const shape = inset(cell, gap, aspect);
    const xs = shape.map((p) => p[0]), ys = shape.map((p) => p[1]);
    const x = Math.min(...xs), y = Math.min(...ys);
    const w = Math.max(...xs) - x, h = Math.max(...ys) - y;
    const points = shape.map((p) => `${(((p[0] - x) / w) * 100).toFixed(2)}% ${(((p[1] - y) / h) * 100).toFixed(2)}%`);
    return { x: (x / aspect) * 100, y: y * 100, w: (w / aspect) * 100, h: h * 100, clip: `polygon(${points})` };
  });
}
