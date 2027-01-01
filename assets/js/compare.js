// Der Regler selbst dient nur der Tastatur: Auf dem Handy ließe er sich sonst nur am Knopf anfassen.
function compare(stage) {
  const input = stage.querySelector('input');
  const set = (v) => { input.value = v; stage.style.setProperty('--p', input.value); };
  const at = (e) => { const r = stage.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 100); };
  input.step = 'any';
  input.addEventListener('input', () => set(input.value));
  input.addEventListener('keydown', (e) => {
    const d = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }[e.key];
    if (d) { e.preventDefault(); set(+input.value + d); }
  });
  stage.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    e.preventDefault();
    stage.setPointerCapture(e.pointerId);
    if (e.pointerType === 'mouse') at(e);
  });
  stage.addEventListener('pointermove', (e) => { if (stage.hasPointerCapture(e.pointerId)) at(e); });
  stage.addEventListener('click', at);
}

document.querySelectorAll('[data-compare]').forEach(compare);
