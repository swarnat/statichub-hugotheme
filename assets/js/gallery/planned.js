import mosaic from './mosaic';
import bubbles from './bubbles';
import shattered from './shattered';

const planners = { mosaic, bubbles, shattered };

/* Anordnungen, die sich nicht mit CSS allein beschreiben lassen. Jeder Planer bekommt die Bilder (ar, weight), das
   Seitenverhältnis der Fläche, eine Startzahl und den Abstand (als Anteil der Flächenhöhe) und liefert je Bild
   x, y, w, h in Prozent, dazu bei Bedarf clip. Gleiche Eingaben ergeben immer dieselbe Anordnung. */
function planned(root) {
  const list = root.querySelector('.gallery__items');
  const nodes = [...list.children];
  const weights = { 1: 1, 2: 1.8, 3: 3 };
  const items = nodes.map((el, i) => {
    el.style.setProperty('--n', (i * 7) % 11);
    return {
      ar: Number(el.style.getPropertyValue('--ar')) || 1.5,
      weight: weights[el.style.getPropertyValue('--emphasis').trim()] || 1,
    };
  });
  let current = 0;

  new ResizeObserver(() => {
    const width = root.clientWidth;
    // dieselben Stufen wie in gallery.css, darunter bleibt es beim zweispaltigen Raster
    const step = width >= 1024 ? 3 : width >= 720 ? 2 : width >= 480 ? 1 : 0;
    if (step === current) return;
    current = step;
    list.classList.toggle('is-planned', step > 0);
    if (!step) return;
    const style = getComputedStyle(root);
    const aspect = Number(style.getPropertyValue(`--a${step}`));
    const gap = (parseFloat(style.getPropertyValue('--gap')) / width) * aspect;
    planners[root.dataset.plan](items, aspect, Number(root.dataset.seed), gap).forEach((box, i) => {
      for (const key in box) nodes[i].style.setProperty(`--${key}`, key === 'clip' ? box[key] : box[key].toFixed(3));
    });
  }).observe(root);
}

document.querySelectorAll('[data-plan]').forEach(planned);
