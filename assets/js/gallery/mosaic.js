import random from './random';

/* Treemap in Lesefolge: Die Bilder werden so auf Zeilen verteilt, dass jede Kachel eine Fläche nach Gewicht bekommt und
   möglichst wenig beschnitten wird. Zwei benachbarte Bilder dürfen sich übereinander eine Spalte teilen. */
const MAX_ROW = 10;

function tileCost(item, aspect) {
  const square = Math.log(aspect);
  const crop = Math.log(aspect / item.ar);
  const excess = Math.max(0, Math.abs(square) - Math.log(2.5));
  return item.weight * (square ** 2 + 0.35 * crop ** 2 + 120 * excess ** 2);
}

// Beste Aufteilung einer Zeile in Spalten mit einem oder zwei Bildern
function bestRow(items, total, aspect) {
  const rowWeight = items.reduce((s, it) => s + it.weight, 0);
  const height = rowWeight / total;
  const best = [{ cost: 0, cells: [] }];
  items.forEach((b, k) => {
    const single = best[k].cost + tileCost(b, (aspect * b.weight) / rowWeight / height);
    let option = { cost: single, cells: [...best[k].cells, 1] };
    if (k > 0 && items.length > 2) {
      const a = items[k - 1];
      const cell = a.weight + b.weight;
      const width = (aspect * cell) / rowWeight;
      const pair = best[k - 1].cost
        + tileCost(a, (width / height) * (cell / a.weight)) + tileCost(b, (width / height) * (cell / b.weight));
      if (pair < option.cost) option = { cost: pair, cells: [...best[k - 1].cells, 2] };
    }
    best.push(option);
  });
  return best[items.length];
}

export default function mosaic(items, aspect, seed) {
  const n = items.length;
  const total = items.reduce((s, it) => s + it.weight, 0);
  const rnd = random(seed);
  const best = [{ cost: 0 }];
  for (let end = 1; end <= n; end++) {
    best[end] = { cost: Infinity };
    for (let start = Math.max(0, end - MAX_ROW); start < end; start++) {
      const row = bestRow(items.slice(start, end), total, aspect);
      const cost = best[start].cost + row.cost * (1 + (seed ? 0.5 : 0.1) * rnd());
      if (cost < best[end].cost) best[end] = { cost, start, cells: row.cells };
    }
  }
  const boxes = [];
  for (let end = n; end > 0; end = best[end].start) {
    const { start, cells } = best[end];
    const sum = (a, b) => items.slice(a, b).reduce((s, it) => s + it.weight, 0);
    const rowWeight = sum(start, end);
    const y = (sum(0, start) / total) * 100;
    const h = (rowWeight / total) * 100;
    let x = 0;
    let i = start;
    for (const size of cells) {
      const cell = sum(i, i + size);
      const w = (cell / rowWeight) * 100;
      let top = y;
      for (let k = i; k < i + size; k++) {
        const part = (h * items[k].weight) / cell;
        boxes[k] = { x, y: top, w, h: part };
        top += part;
      }
      x += w;
      i += size;
    }
  }
  return boxes;
}
