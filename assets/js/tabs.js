// Ohne JavaScript stehen alle Inhalte mit Überschrift untereinander.
function tabs(root) {
  const list = root.querySelector('.tabs__list');
  const panels = [...root.querySelectorAll(':scope > .tab')];
  if (!panels.length) return;

  const buttons = panels.map((panel, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.id = `${panel.id}-tab`;
    b.textContent = panel.querySelector('.tab__title').textContent;
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-controls', panel.id);
    b.addEventListener('click', () => select(i));
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', b.id);
    list.append(b);
    return b;
  });
  function select(i, focus) {
    const n = (i + panels.length) % panels.length;
    panels.forEach((p, k) => {
      p.hidden = k !== n;
      buttons[k].setAttribute('aria-selected', k === n);
      buttons[k].tabIndex = k === n ? 0 : -1;
    });
    if (focus) buttons[n].focus();
  }
  list.addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (d) select(buttons.indexOf(document.activeElement) + d, true);
  });
  list.hidden = false;
  root.classList.add('is-ready');
  select(Math.max(0, panels.findIndex((p) => `#${p.id}` === decodeURIComponent(location.hash))));
}

document.querySelectorAll('.tabs').forEach(tabs);
