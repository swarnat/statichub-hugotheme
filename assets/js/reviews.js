// „Weiterlesen“ nur dort zeigen, wo wirklich Text fehlt. Den Platz für den Knopf hält das CSS frei.
function reviews(root) {
  const cards = [...root.querySelectorAll('.review')].filter((c) => c.querySelector('.review__more'));
  const check = () => cards.forEach((card) => {
    const text = card.querySelector('.review__text');
    if (!card.classList.contains('is-open')) card.classList.toggle('is-long', text.scrollHeight > text.clientHeight + 2);
  });
  cards.forEach((card) => {
    const button = card.querySelector('.review__more');
    const more = button.textContent;
    const label = () => button.setAttribute('aria-label', `${button.textContent}: ${button.dataset.name}`);
    label();
    button.addEventListener('click', () => {
      const open = card.classList.toggle('is-open');
      button.setAttribute('aria-expanded', open);
      button.textContent = open ? button.dataset.less : more;
      label();
    });
  });
  new ResizeObserver(check).observe(root);
  document.fonts?.ready.then(check);
}

document.querySelectorAll('[data-reviews]').forEach(reviews);
