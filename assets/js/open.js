// Knöpfe und Suchleisten, die ein Fenster öffnen (data-overlay) oder eine Funktion der Site aufrufen (data-call)
const find = (name) => name.split('.').reduce(([, value], key) => [value, value?.[key]], [null, window]);

function openOverlay(box, url) {
  const area = box.querySelector('.overlay__frame');
  let frame = area.querySelector('iframe');
  // Dieselbe Adresse noch einmal: Eine angefangene Buchung bleibt stehen
  if (frame?.dataset.url !== url) {
    frame?.remove();
    frame = document.createElement('iframe');
    frame.title = box.getAttribute('aria-label');
    frame.allow = 'payment; fullscreen';
    frame.dataset.url = url;
    frame.src = url;
    area.append(frame);
  }
  box.querySelector('.overlay__bar a').href = url;
  box.showModal();
}

export default function open() {
  const box = document.querySelector('.overlay');
  box?.querySelector('[data-close]').addEventListener('click', () => box.close());
  box?.addEventListener('click', (e) => { if (e.target === box) box.close(); });

  const run = (e, el, url, data) => {
    if (el.dataset.call) {
      const [owner, fn] = find(el.dataset.call);
      if (typeof fn !== 'function') {
        console.warn(`Funktion ${el.dataset.call} gibt es nicht, es öffnet sich die normale Adresse.`);
        return;
      }
      e.preventDefault();
      fn.call(owner, data, { url, element: el });
    } else if (box) {
      e.preventDefault();
      openOverlay(box, url);
    }
  };
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-call], a[data-overlay]');
    if (link && !e.ctrlKey && !e.metaKey && !e.shiftKey) run(e, link, link.href, {});
  });
  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (!form.matches('[data-call], [data-overlay]')) return;
    // getAttribute: Ein Feld namens „action“ würde form.action verdecken
    const url = new URL(form.getAttribute('action'), location.href);
    const data = new FormData(form);
    url.search = new URLSearchParams(data);
    run(e, form, url.href, Object.fromEntries(data));
  });
}
