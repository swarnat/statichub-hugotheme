import swipe from './swipe';

export default function lightbox() {
  const box = document.querySelector('.lightbox');
  if (!box || !document.querySelector('.lb')) return;
  const img = box.querySelector('img');
  const caption = box.querySelector('figcaption');
  const count = box.querySelector('.lightbox__count');
  const prev = box.querySelector('[data-prev]');
  const next = box.querySelector('[data-next]');
  let group = [];
  let index = 0;

  const show = (i) => {
    index = (i + group.length) % group.length;
    const link = group[index];
    img.classList.add('is-loading');
    img.src = link.href;
    img.alt = link.querySelector('img').alt;
    caption.textContent = link.dataset.caption || '';
    count.textContent = group.length > 1 ? `${index + 1} / ${group.length}` : '';
    prev.hidden = next.hidden = group.length < 2;
    if (group.length > 1) new Image().src = group[(index + 1) % group.length].href;
  };
  const step = (d) => { if (group.length > 1) show(index + d); };

  img.addEventListener('load', () => img.classList.remove('is-loading'));
  document.addEventListener('click', (e) => {
    const link = e.target.closest('.lb');
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const id = link.dataset.group;
    // Einzelbilder (ohne Gruppe) lassen sich seitenweit gemeinsam durchblättern
    group = [...document.querySelectorAll('.lb')].filter((l) => l.dataset.group === id);
    show(group.indexOf(link));
    box.showModal();
  });
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  box.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]') || e.target.matches('dialog, figure')) box.close();
  });
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
  swipe(box, step);
}
