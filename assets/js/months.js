// Monatsraster: Die Monate stehen schon im HTML, hier wird nur geblättert und der heutige Tag markiert.
function months(root) {
  const tables = [...root.querySelectorAll('.month')];
  const nav = root.querySelector('.months__nav');
  const now = new Date();
  const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  root.querySelector(`[data-day="${month}-${String(now.getDate()).padStart(2, '0')}"]`)?.setAttribute('aria-current', 'date');
  // Der letzte Bau kann im Vormonat gewesen sein
  let index = Math.max(0, tables.findIndex((t) => t.dataset.month === month));
  const [prev, next] = ['prev', 'next'].map((k) => nav.querySelector(`[data-${k}]`));
  const first = index;
  const show = (i) => {
    index = Math.max(first, Math.min(tables.length - 1, i));
    tables.forEach((t, k) => t.classList.toggle('is-shown', k === index));
    nav.querySelector('p').textContent = tables[index].caption.textContent;
    prev.setAttribute('aria-disabled', index === first);
    next.setAttribute('aria-disabled', index === tables.length - 1);
  };
  prev.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  nav.hidden = false;
  show(index);
}

document.querySelectorAll('[data-months]').forEach(months);
