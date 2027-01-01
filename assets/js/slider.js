import swipe from './swipe';

function slider(root) {
  const slides = [...root.querySelectorAll('.slide')];
  if (slides.length < 2) return;

  const ui = root.querySelector('.slider__ui');
  const dotBox = root.querySelector('.slider__dots');
  const pause = root.querySelector('[data-pause]');
  const seconds = Number(root.dataset.interval);
  let index = 0;
  let timer;
  let hold = false;
  let stopped = !seconds || matchMedia('(prefers-reduced-motion: reduce)').matches;

  const dots = slides.map((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.dot = '';
    b.setAttribute('aria-label', `${dotBox.dataset.label} ${i + 1}`);
    b.addEventListener('click', () => show(i));
    dotBox.append(b);
    return b;
  });

  function schedule() {
    clearTimeout(timer);
    if (!stopped && !hold && !document.hidden) timer = setTimeout(() => show(index + 1), seconds * 1000);
  }
  function show(i) {
    index = (i + slides.length) % slides.length;
    slides.forEach((s, n) => {
      s.classList.toggle('is-active', n === index);
      s.classList.toggle('is-before', n < index);
      s.inert = n !== index;
      dots[n].toggleAttribute('aria-current', n === index);
    });
    // Das nächste Bild vorab laden, damit der Wechsel nicht ins Leere blendet
    slides[(index + 1) % slides.length].querySelector('img').loading = 'eager';
    schedule();
  }
  const setHold = (v) => { hold = v; schedule(); };

  root.querySelector('[data-prev]').addEventListener('click', () => show(index - 1));
  root.querySelector('[data-next]').addEventListener('click', () => show(index + 1));
  root.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') setHold(true); });
  root.addEventListener('pointerleave', () => setHold(false));
  root.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) setHold(true); });
  root.addEventListener('focusout', () => setHold(false));
  document.addEventListener('visibilitychange', schedule);
  swipe(root, (d) => show(index + d));
  if (pause) {
    pause.setAttribute('aria-pressed', stopped);
    pause.addEventListener('click', () => {
      stopped = !stopped;
      pause.setAttribute('aria-pressed', stopped);
      schedule();
    });
  }
  ui.hidden = false;
  show(0);
}

document.querySelectorAll('.slider').forEach(slider);
