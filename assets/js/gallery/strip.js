// Karussell, Fokus-Galerie, Rezensionen und Angebote: Der Browser scrollt und rastet selbst, hier kommen nur Knöpfe, Zähler und Vorschaubilder dazu.
function strip(root) {
  const view = root.querySelector('.strip__view');
  const items = [...view.querySelector('ul').children];
  const nav = root.querySelector('.strip__nav');
  const status = root.querySelector('.strip__status');
  const thumbs = [...root.querySelectorAll('.strip__thumbs a, .strip__dots a')];
  const dots = root.querySelector('.strip__dots');
  const centered = getComputedStyle(items[0]).scrollSnapAlign.includes('center');
  let index = -1;

  const offset = (el) => {
    const left = el.offsetLeft - items[0].offsetLeft;
    return centered ? left - (view.clientWidth - el.offsetWidth) / 2 : left;
  };
  const max = () => view.scrollWidth - view.clientWidth;
  const go = (i) => {
    const target = items[Math.max(0, Math.min(items.length - 1, i))];
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    view.scrollTo({ left: offset(target), behavior: still ? 'instant' : 'smooth' });
  };

  function update() {
    const x = view.scrollLeft;
    const end = x >= max() - 2;
    let next = 0;
    items.forEach((el, i) => { if (Math.abs(offset(el) - x) < Math.abs(offset(items[next]) - x)) next = i; });
    if (end && x > 2) next = items.length - 1;
    if (nav) {
      nav.hidden = max() < 3;
      nav.querySelector('[data-prev]').setAttribute('aria-disabled', x < 3);
      nav.querySelector('[data-next]').setAttribute('aria-disabled', end);
      nav.style.setProperty('--mid', `${(items[next].querySelector(':scope > .lb') ?? view).offsetHeight / 2}px`);
    }
    if (dots) {
      // Mehrere Karten sind zugleich zu sehen: nur so viele Punkte, wie es Haltestellen gibt
      const stops = Math.min(items.length, items.filter((el) => offset(el) < max() - 2).length + 1);
      thumbs.forEach((t, i) => { t.parentElement.hidden = i >= stops || stops < 2; });
      next = Math.min(next, stops - 1);
    }
    if (next === index) return;
    index = next;
    if (status) status.textContent = root.dataset.status.replace('{current}', index + 1).replace('{total}', items.length);
    thumbs.forEach((t, i) => t.toggleAttribute('aria-current', i === index));
    const box = root.querySelector('.strip__thumbs');
    const thumb = thumbs[index]?.parentElement;
    // Nur die Leiste scrollen, nicht die Seite
    if (box && thumb) {
      box.scrollTo({
        left: thumb.offsetLeft - box.offsetLeft - (box.clientWidth - thumb.offsetWidth) / 2,
        top: thumb.offsetTop - box.offsetTop - (box.clientHeight - thumb.offsetHeight) / 2,
        behavior: 'smooth',
      });
    }
  }
  const step = (d) => {
    // Am Ende steht das letzte Bild nicht am linken Rand: von der Position ausgehen, nicht vom Zähler
    const x = view.scrollLeft;
    const i = d > 0 ? items.findIndex((el) => offset(el) > x + 3) : items.findLastIndex((el) => offset(el) < x - 3);
    if (i >= 0) go(i);
  };

  nav?.querySelector('[data-prev]').addEventListener('click', () => step(-1));
  nav?.querySelector('[data-next]').addEventListener('click', () => step(1));
  thumbs.forEach((t, i) => t.addEventListener('click', (e) => { e.preventDefault(); go(i); }));
  view.addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (d && e.target === view) { e.preventDefault(); step(d); }
  });
  view.addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(view);
  root.classList.add('is-ready');
  if (status) status.hidden = false;
  update();
}

document.querySelectorAll('[data-strip]').forEach(strip);
