// Karte aus Bildkacheln (XYZ, Web Mercator), ohne Bibliothek.
// Alle Orte rechnen in Weltkoordinaten von 0 bis 1, die Mitte des Ausschnitts ist x/y, die Zoomstufe z.
const project = (lat, lon) => {
  const s = Math.sin((lat * Math.PI) / 180);
  return { x: lon / 360 + 0.5, y: 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI) };
};
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const PIN = 44; // Höhe des Markers samt Abstand zum Popup
const FIT = 16; // näher geht es beim Anzeigen aller Marker nicht heran
const waiting = [];

function start(root, o) {
  const view = root.querySelector('.map__view');
  view.querySelector('.map__consent').remove();
  view.append(view.querySelector('template').content);
  view.tabIndex = 0;
  view.classList.add('is-live');
  const part = (name) => view.querySelector(`.map__${name}`);
  const [tiles, markers, popup, body, hint] = ['tiles', 'markers', 'popup', 'body', 'hint'].map(part);
  const [zoomIn, zoomOut] = view.querySelectorAll('[data-zoom]');

  let w = 0, h = 0, x = 0.5, y = 0.5, z = 2;
  let min = o.min;
  let moved = false; // erst nach einer Bewegung bleibt der Ausschnitt bei neuer Fenstergröße stehen
  let frame = 0, goal = null, active = null, shown = false;
  let me = null; // eigener Standort, nur auf Knopfdruck
  const levels = new Map(); // Zoomstufe → { el, ox, oy, tiles }

  // ---- Kacheln
  const address = (tx, ty, tz) => {
    const n = 2 ** tz;
    const col = ((tx % n) + n) % n;
    return o.url.replace('{z}', tz).replace('{x}', col).replace('{y}', ty).replace('{-y}', n - 1 - ty)
      .replace('{s}', o.sub[(col + ty) % o.sub.length]).replace('{r}', devicePixelRatio > 1 ? '@2x' : '');
  };
  const settle = (tz) => {
    const level = levels.get(tz);
    if (!level || goal || tz !== Math.round(z) || [...level.tiles.values()].some((t) => !t.done)) return;
    // Erst wenn die neue Stufe vollständig ist, verschwindet die alte darunter
    levels.forEach((old, key) => { if (key !== tz) { old.el.remove(); levels.delete(key); } });
    if (!shown && level.tiles.size) { hint.classList.add('is-fixed'); say('error'); }
  };
  const load = (cx, cy, cz) => {
    const tz = clamp(Math.round(cz), min, o.max);
    const n = 2 ** tz;
    const s = o.size * 2 ** (cz - tz);
    let level = levels.get(tz);
    // Weit weg vom Ursprung der Stufe würden die Pixelwerte zu groß für genaue Transformationen
    if (level && Math.abs(cx * n - level.ox) + Math.abs(cy * n - level.oy) > 9999) {
      level.el.remove();
      levels.delete(tz);
      level = null;
    }
    if (!level) {
      level = { el: document.createElement('div'), ox: Math.floor(cx * n), oy: Math.floor(cy * n), tiles: new Map() };
      levels.set(tz, level);
    }
    if (tiles.lastChild !== level.el) tiles.append(level.el);
    const range = [cx * n - w / 2 / s, cy * n - h / 2 / s, cx * n + w / 2 / s, cy * n + h / 2 / s].map(Math.floor);
    level.tiles.forEach((t, key) => {
      if (t.x < range[0] - 2 || t.x > range[2] + 2 || t.y < range[1] - 2 || t.y > range[3] + 2) {
        t.img.remove();
        level.tiles.delete(key);
      }
    });
    for (let ty = Math.max(0, range[1]); ty <= Math.min(n - 1, range[3]); ty++) {
      for (let tx = range[0]; tx <= range[2]; tx++) {
        const key = `${tx}/${ty}`;
        if (level.tiles.has(key)) continue;
        const img = new Image(o.size, o.size);
        const tile = { img, x: tx, y: ty, done: false };
        level.tiles.set(key, tile);
        const finish = (ok) => () => {
          tile.done = true;
          if (ok) { shown = true; if (hint.classList.contains('is-fixed')) hint.className = 'map__hint'; } else img.remove();
          settle(tz);
        };
        img.onload = finish(true);
        img.onerror = finish(false);
        img.alt = '';
        img.draggable = false;
        // OpenStreetMap verlangt die Herkunft, auch wenn die Site sie sonst verschweigt
        img.referrerPolicy = 'strict-origin-when-cross-origin';
        img.style.left = `${(tx - level.ox) * o.size}px`;
        img.style.top = `${(ty - level.oy) * o.size}px`;
        img.src = address(tx, ty, tz);
        level.el.append(img);
      }
    }
    settle(tz);
  };

  // ---- Zeichnen
  const screen = (p, cx = x, cy = y, cz = z) => {
    const world = o.size * 2 ** cz;
    return [Math.round((p.x - cx) * world + w / 2), Math.round((p.y - cy) * world + h / 2)];
  };
  // Strecken: Punkte in Weltkoordinaten, dazu das SVG, in das sie bei jeder Bewegung neu gezeichnet werden
  const svg = view.querySelector('.map__lines');
  const lines = JSON.parse(root.dataset.lines ?? '[]').map((line) => {
    const paths = ['map__casing', 'map__line'].map((name) => {
      const el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      el.setAttribute('class', name);
      if (line.color) el.style.setProperty('--pin', line.color);
      return el;
    });
    svg.append(...paths);
    return { paths, points: line.points.split(',').map((p) => { const [lon, lat] = p.split(' '); return project(+lat, +lon); }) };
  });
  const drawLines = () => lines.forEach(({ paths, points }) => {
    let d = '';
    let last = null;
    points.forEach((p, i) => {
      const at = screen(p);
      // Punkte im selben Pixel sieht niemand
      if (last && i < points.length - 1 && Math.abs(at[0] - last[0]) + Math.abs(at[1] - last[1]) < 3) return;
      d += `${last ? 'L' : 'M'}${at}`;
      last = at;
    });
    paths.forEach((el) => el.setAttribute('d', d));
  });
  const place = (el, p) => { const [px, py] = screen(p); el.style.transform = `translate(${px}px,${py}px)`; };
  const draw = () => {
    levels.forEach((level, tz) => {
      const [px, py] = screen({ x: level.ox / 2 ** tz, y: level.oy / 2 ** tz });
      level.el.style.transform = `translate(${px}px,${py}px) scale(${2 ** (z - tz)})`;
    });
    drawLines();
    pins.forEach((pin) => place(pin.el, pin));
    if (me) place(me.el, me);
    if (active) place(popup, active);
    zoomIn.disabled = (goal?.z ?? z) >= o.max;
    zoomOut.disabled = (goal?.z ?? z) <= min;
  };
  const inside = (cx, cy, cz) => {
    const half = h / 2 / (o.size * 2 ** cz);
    return { x: clamp(cx, 0, 1), y: half >= 0.5 ? 0.5 : clamp(cy, half, 1 - half), z: cz };
  };
  const set = (to) => { ({ x, y, z } = to); };
  const jump = (cx, cy, cz = z) => {
    cancelAnimationFrame(frame);
    goal = null;
    set(inside(cx, cy, cz));
    load(x, y, z);
    draw();
  };
  // Die Kacheln des Ziels laden sofort, die Bewegung dorthin überbrückt die Wartezeit
  const glide = (to, path) => {
    cancelAnimationFrame(frame);
    goal = to;
    load(to.x, to.y, to.z);
    const begin = performance.now();
    const step = (now) => {
      const t = calm.matches ? 1 : clamp((now - begin) / 260, 0, 1);
      if (t === 1) { jump(to.x, to.y, to.z); return; }
      set(path(1 - (1 - t) ** 3));
      draw();
      frame = requestAnimationFrame(step);
    };
    step(begin);
  };
  const panBy = (dx, dy) => {
    const from = { x, y, z };
    const world = o.size * 2 ** z;
    const to = inside(x + dx / world, y + dy / world, z);
    glide(to, (t) => ({ x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t, z }));
  };
  // Der Punkt unter dem Zeiger bleibt beim Zoomen an seiner Stelle
  const around = (from, px, py, cz) => {
    const world = o.size * 2 ** from.z;
    const [ax, ay] = [from.x + (px - w / 2) / world, from.y + (py - h / 2) / world];
    const f = 2 ** (from.z - cz);
    return inside(ax + (from.x - ax) * f, ay + (from.y - ay) * f, cz);
  };
  const zoomTo = (cz, px = w / 2, py = h / 2) => {
    const to = clamp(Math.round(cz), min, o.max);
    const from = { x, y, z };
    moved = true;
    if (to !== z) glide(around(from, px, py, to), (t) => around(from, px, py, from.z + (to - from.z) * t));
  };

  // ---- Marker und Popup
  const close = (focus) => {
    if (!active) return;
    active.el.setAttribute('aria-expanded', 'false');
    if (focus) active.el.focus({ preventScroll: true });
    active = null;
    popup.hidden = true;
  };
  const open = (pin) => {
    close();
    active = pin;
    pin.el.setAttribute('aria-expanded', 'true');
    body.replaceChildren(pin.text.cloneNode(true));
    popup.setAttribute('aria-label', pin.label);
    popup.hidden = false;
    body.style.maxHeight = `${h - PIN - 24}px`;
    body.scrollTop = 0;
    moved = true;
    // Ausschnitt so weit verschieben, dass das ganze Popup zu sehen ist
    const at = goal ?? { x, y, z };
    const [px, py] = screen(pin, at.x, at.y, at.z);
    const half = popup.offsetWidth / 2 + 12;
    const dx = px - clamp(px, half, Math.max(half, w - half));
    const dy = py - clamp(py, popup.offsetHeight + PIN + 12, h - 24);
    draw();
    if (goal) set(goal);
    if (dx || dy || goal) panBy(dx, dy);
    popup.focus({ preventScroll: true });
  };
  const pins = [...root.querySelectorAll('.map__place')].map((li) => {
    const text = li.querySelector('.map__text').cloneNode(true);
    const label = text.querySelector('strong')?.textContent || hint.dataset.marker;
    const el = document.createElement(text.children.length ? 'button' : 'span');
    const pin = { ...project(+li.dataset.lat, +li.dataset.lon), el, text, label };
    el.className = 'map__marker';
    el.append(li.querySelector('.map__pin').cloneNode(true));
    el.style.zIndex = Math.round(pin.y * 1e6); // südliche Marker liegen vorn
    if (text.children.length) {
      el.type = 'button';
      el.setAttribute('aria-label', label);
      el.setAttribute('aria-haspopup', 'dialog');
      el.setAttribute('aria-expanded', 'false');
      el.addEventListener('click', (e) => { e.stopPropagation(); if (active === pin) close(true); else open(pin); });
      el.addEventListener('focus', () => {
        const [px, py] = screen(pin);
        if (el.matches(':focus-visible') && (px < 0 || px > w || py < 40 || py > h)) { moved = true; panBy(px - w / 2, py - h / 2); }
      });
      const title = root.classList.contains('map--list') && li.querySelector('strong');
      if (title) {
        const show = document.createElement('button');
        show.type = 'button';
        show.textContent = title.textContent;
        show.addEventListener('click', () => { view.scrollIntoView({ block: 'nearest' }); open(pin); });
        title.replaceChildren(show);
      }
    }
    markers.append(el);
    return pin;
  });
  popup.querySelector('[data-close]').addEventListener('click', () => close(true));
  root.addEventListener('keydown', (e) => { if (e.key === 'Escape' && active) close(true); });

  // ---- Ausschnitt
  const fit = () => {
    if (o.lat !== undefined) {
      const c = project(o.lat, o.lon);
      jump(c.x, c.y, Math.max(min, o.zoom ?? 13));
      return;
    }
    // Schleife statt Math.min(...liste): Aufgezeichnete Wege haben oft Zehntausende Punkte
    let [x1, x2, y1, y2] = [1, 0, 1, 0];
    [pins, ...lines.map((l) => l.points)].forEach((list) => list.forEach((p) => {
      [x1, x2, y1, y2] = [Math.min(x1, p.x), Math.max(x2, p.x), Math.min(y1, p.y), Math.max(y2, p.y)];
    }));
    const room = Math.min(Math.max(80, w - 80) / (x2 - x1), Math.max(80, h - 100) / (y2 - y1)); // Infinity bei einem Marker
    const cz = o.zoom ?? clamp(Math.floor(Math.log2(room / o.size)), min, Math.min(o.max, x1 === x2 && y1 === y2 ? 15 : FIT));
    // Marker ragen nach oben, die Mitte rückt deshalb ein Stück hinauf
    jump((x1 + x2) / 2, (y1 + y2) / 2 - 18 / (o.size * 2 ** cz), Math.max(min, cz));
  };
  new ResizeObserver(() => {
    if (!view.clientWidth) return; // in einem geschlossenen Reiter
    [w, h] = [view.clientWidth, view.clientHeight];
    min = clamp(Math.ceil(Math.log2(h / o.size)), o.min, o.max);
    if (moved) jump(x, y, Math.max(min, Math.round(z))); else fit();
  }).observe(view);

  // ---- Bedienung
  let timer;
  const say = (kind, time = 1600) => {
    hint.textContent = hint.dataset[kind];
    hint.classList.add('is-on');
    clearTimeout(timer);
    timer = setTimeout(() => { if (!hint.classList.contains('is-fixed')) hint.classList.remove('is-on'); }, time);
  };
  const local = (e) => { const r = view.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const control = (e) => e.target.closest('.map__popup, .map__zoom, .map__credit');
  view.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => zoomTo((goal?.z ?? z) + +b.dataset.zoom)));

  const locate = view.querySelector('[data-locate]');
  locate?.addEventListener('click', () => {
    if (!navigator.geolocation) { say('denied', 5000); return; }
    say('search', 15000);
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      hint.classList.remove('is-on');
      if (!me) {
        me = { el: document.createElement('span') };
        me.el.className = 'map__me';
        markers.append(me.el);
      }
      Object.assign(me, project(coords.latitude, coords.longitude));
      moved = true;
      jump(me.x, me.y, clamp(Math.max(15, Math.round(z)), min, o.max));
    }, () => say('denied', 5000), { enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 });
  });

  let wheel = 0;
  view.addEventListener('wheel', (e) => {
    if (e.target.closest('.map__popup')) return;
    if (!o.scroll && !e.ctrlKey && !e.metaKey) { say('wheel'); return; }
    e.preventDefault();
    if (goal) return;
    wheel += e.deltaY * (e.deltaMode ? 30 : 1);
    if (Math.abs(wheel) < 40) return;
    zoomTo(z - Math.sign(wheel), ...local(e));
    wheel = 0;
  }, { passive: false });

  let drag = null, dragged = false;
  view.addEventListener('pointerdown', (e) => {
    dragged = false;
    if (e.pointerType !== 'touch' && e.button === 0 && !control(e)) drag = { px: e.clientX, py: e.clientY };
  });
  view.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const [dx, dy] = [e.clientX - drag.px, e.clientY - drag.py];
    if (!dragged) {
      if (Math.hypot(dx, dy) < 4) return;
      dragged = true;
      moved = true;
      if (goal) jump(goal.x, goal.y, goal.z);
      view.setPointerCapture(e.pointerId);
      view.classList.add('is-dragging');
    }
    drag = { px: e.clientX, py: e.clientY };
    const world = o.size * 2 ** z;
    jump(x - dx / world, y - dy / world);
  });
  const drop = () => { drag = null; view.classList.remove('is-dragging'); };
  view.addEventListener('pointerup', drop);
  view.addEventListener('pointercancel', drop);
  view.addEventListener('click', (e) => {
    if (dragged) { e.stopPropagation(); e.preventDefault(); } else if (!control(e) && !e.target.closest('.map__marker')) close();
  }, true);
  view.addEventListener('dblclick', (e) => { if (!control(e) && !e.target.closest('.map__marker')) zoomTo(z + 1, ...local(e)); });

  // Ein Finger scrollt die Seite, zwei bewegen die Karte
  let pinch = null;
  const fingers = (e) => {
    const [a, b] = [...e.touches].map(local);
    return { px: (a[0] + b[0]) / 2, py: (a[1] + b[1]) / 2, d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1 };
  };
  view.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 2) return;
    e.preventDefault();
    if (goal) jump(goal.x, goal.y, goal.z);
    pinch = { ...fingers(e), from: { x, y, z } };
  }, { passive: false });
  view.addEventListener('touchmove', (e) => {
    if (e.touches.length === 1 && !pinch && !control(e)) say('touch');
    if (!pinch || e.touches.length !== 2) return;
    e.preventDefault();
    moved = true;
    const now = fingers(e);
    const cz = clamp(pinch.from.z + Math.log2(now.d / pinch.d), min, o.max);
    const to = around(pinch.from, pinch.px, pinch.py, cz);
    const world = o.size * 2 ** cz;
    jump(to.x - (now.px - pinch.px) / world, to.y - (now.py - pinch.py) / world, cz);
  }, { passive: false });
  const release = (e) => {
    if (!pinch || e.touches.length > 1) return;
    const { px, py } = pinch;
    pinch = null;
    if (z !== Math.round(z)) zoomTo(z, px, py); // nur ganze Stufen sind scharf
  };
  view.addEventListener('touchend', release);
  view.addEventListener('touchcancel', release);

  view.addEventListener('keydown', (e) => {
    if (e.target !== view || e.ctrlKey || e.metaKey || e.altKey) return;
    const pan = { ArrowLeft: [-100, 0], ArrowRight: [100, 0], ArrowUp: [0, -100], ArrowDown: [0, 100] }[e.key];
    const by = { '+': 1, '=': 1, '-': -1 }[e.key];
    if (!pan && !by) return;
    e.preventDefault();
    if (goal) jump(goal.x, goal.y, goal.z);
    if (by) { zoomTo(z + by); return; }
    moved = true;
    panBy(...pan);
  });
}

document.querySelectorAll('[data-map]').forEach((root) => {
  const o = JSON.parse(root.dataset.map);
  const view = root.querySelector('.map__view');
  if (o.consent) {
    // Alle Karten einer Seite nutzen denselben Server: Ein Klick gilt für alle
    waiting.push(() => start(root, o));
    view.querySelector('button').addEventListener('click', () => {
      waiting.splice(0).forEach((run) => run());
      view.focus({ preventScroll: true });
    });
    return;
  }
  const seen = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    seen.disconnect();
    start(root, o);
  }, { rootMargin: '200px' });
  seen.observe(view);
});
