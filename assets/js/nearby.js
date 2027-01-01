// Nächstgelegene Orte. Der Standort bleibt im Browser, gerechnet wird hier.
const rad = (d) => (d * Math.PI) / 180;
function meters(a, b) {
  const h = Math.sin(rad(b.lat - a.lat) / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lon - a.lon) / 2) ** 2;
  return 2 * 6371000 * Math.asin(Math.sqrt(h));
}

function nearby(root) {
  const button = root.querySelector('button');
  const status = root.querySelector('.nearby__status');
  const list = root.querySelector('ol');
  const items = [...list.children];
  const format = (m) => new Intl.NumberFormat(root.dataset.lang, m < 1000
    ? { style: 'unit', unit: 'meter', maximumFractionDigits: 0 }
    : { style: 'unit', unit: 'kilometer', maximumFractionDigits: m < 10000 ? 1 : 0 }).format(m < 1000 ? Math.round(m / 10) * 10 : m / 1000);
  const fail = () => { status.textContent = status.dataset.denied; button.disabled = false; };

  button.addEventListener('click', () => {
    if (!navigator.geolocation) { fail(); return; }
    status.textContent = status.dataset.search;
    button.disabled = true;
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      const here = { lat: coords.latitude, lon: coords.longitude };
      const sorted = items.map((el) => ({ el, m: meters(here, { lat: +el.dataset.lat, lon: +el.dataset.lon }) })).sort((a, b) => a.m - b.m);
      list.replaceChildren(...sorted.slice(0, +root.dataset.nearby).map(({ el, m }) => {
        const link = el.querySelector('a');
        const out = link.querySelector('small') ?? link.appendChild(document.createElement('small'));
        out.textContent = format(m);
        return el;
      }));
      root.classList.add('is-ready');
      status.textContent = '';
      button.disabled = false;
    }, fail, { enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 });
  });
}

document.querySelectorAll('[data-nearby]').forEach(nearby);
