// Meldet waagerechtes Wischen; senkrechtes Scrollen und Pinch-Zoom bleiben unberührt.
export default function swipe(el, onSwipe) {
  let start = null;
  el.addEventListener('pointerdown', (e) => {
    start = e.isPrimary && e.pointerType !== 'mouse' ? { x: e.clientX, y: e.clientY } : null;
  });
  el.addEventListener('pointercancel', () => { start = null; });
  el.addEventListener('pointerup', (e) => {
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    start = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) onSwipe(dx < 0 ? 1 : -1);
  });
}
