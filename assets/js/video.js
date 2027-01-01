// YouTube erst nach Klick. Ohne Skript führt der Knopf zu YouTube.
function youtube(stage) {
  stage.querySelector('.video__play').addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const { youtube: id, start, title } = stage.dataset;
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&start=${start}`;
    frame.title = title;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    // Ohne Herkunft zeigt YouTube nur Fehler 153
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    stage.replaceChildren(frame);
    frame.focus();
  });
}

// Endlosschleifen laufen nur, solange sie zu sehen sind, und nie bei reduzierter Bewegung
function loop(video) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let stopped = false;
  let own = false;
  video.muted = true;
  // Von Hand angehalten bleibt angehalten
  video.addEventListener('pause', () => { if (!own) stopped = true; own = false; });
  video.addEventListener('play', () => { stopped = false; });
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      if (!stopped) video.play().catch(() => {});
    } else if (!video.paused) {
      own = true;
      video.pause();
    }
  }, { threshold: 0.25 }).observe(video);
}

document.querySelectorAll('[data-youtube]').forEach(youtube);
document.querySelectorAll('video[data-loop]').forEach(loop);
