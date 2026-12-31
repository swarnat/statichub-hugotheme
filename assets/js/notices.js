// Weggeklickte Hinweise merkt sich der Browser. Das Ausblenden beim nächsten Besuch übernimmt until.html.
export default function notices() {
  document.querySelectorAll('[data-notice-close]').forEach((button) => button.addEventListener('click', () => {
    const notice = button.closest('.notice');
    try { localStorage.setItem(`notice-${notice.dataset.id}`, '1'); } catch { /* privater Modus: bleibt nur bis zum Neuladen weg */ }
    notice.hidden = true;
    document.getElementById('content').focus({ preventScroll: true });
  }));
}
