// Ein Link wie /anreise/#mit-dem-zug öffnet die Antwort gleich
const show = () => {
  const item = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (item?.matches?.('.faq__item')) item.open = true;
};
addEventListener('hashchange', show);
show();
