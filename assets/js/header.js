export default function header() {
  const el = document.querySelector('.header');
  if (!el) return;

  const topbar = el.querySelector('.topbar');
  const notices = document.querySelector('.notices');
  const onScroll = () => {
    el.classList.toggle('is-stuck', el.hasAttribute('data-sticky') && scrollY > (notices?.offsetHeight || 0) + (topbar?.offsetHeight || 0) + 4);
    document.body.classList.toggle('is-scrolled', scrollY > innerHeight * 0.6);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const drawer = document.getElementById('mobile-menu');
  el.querySelector('.burger').addEventListener('click', () => drawer.showModal());
  drawer.addEventListener('click', (e) => {
    // Klick auf den Hintergrund oder einen Link (auch Sprungmarken derselben Seite) schließt
    if (e.target === drawer || e.target.closest('a')) drawer.close();
  });

  const items = [...el.querySelectorAll('.has-sub')];
  const close = (li) => {
    li.classList.remove('is-open');
    li.querySelector(':scope > .sub-toggle').setAttribute('aria-expanded', 'false');
  };
  const open = (li) => {
    items.forEach((o) => { if (o !== li && !o.contains(li)) close(o); });
    li.classList.add('is-open'); // erst anzeigen, dann messen
    const sub = li.querySelector(':scope > .sub');
    if (!sub.classList.contains('mega')) {
      sub.classList.remove('flip');
      sub.classList.toggle('flip', sub.getBoundingClientRect().right > document.documentElement.clientWidth);
    }
    li.querySelector(':scope > .sub-toggle').setAttribute('aria-expanded', 'true');
  };

  items.forEach((li) => {
    const toggle = li.querySelector(':scope > .sub-toggle');
    let timer;
    li.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(timer);
      open(li);
    });
    // Kurze Gnadenfrist, damit das Menü beim schrägen Ansteuern nicht zuklappt
    li.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse') timer = setTimeout(() => close(li), 180);
    });
    toggle.addEventListener('click', () => (li.classList.contains('is-open') ? close(li) : open(li)));
    li.addEventListener('focusout', (e) => { if (!li.contains(e.relatedTarget)) close(li); });
    li.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || !li.classList.contains('is-open')) return;
      e.stopPropagation();
      close(li);
      toggle.focus();
    });
  });
  // Sprungmarken laden keine neue Seite, das offene Menü würde sonst das Ziel verdecken
  el.addEventListener('click', (e) => { if (e.target.closest('a')) items.forEach(close); });
  document.addEventListener('pointerdown', (e) => { if (!e.target.closest('.has-sub')) items.forEach(close); });
}
