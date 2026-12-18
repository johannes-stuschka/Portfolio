// Snapping between sections: when the reader stops scrolling, the page glides on to the next section
// in the direction they were scrolling. Sections that fit on about one screen always snap;
// in taller ones (portfolio, contact) the page only snaps near their edge, so it never pulls away text being read.
// Only after the reader's own scrolling (wheel, touch, keys), never after Tab or a scroll by the page itself,
// and not at all with reduced motion. Snap points are the ruler's stops (scroll-progress.js) plus the page end.
const SNAP_FIT = 1.5; // a gap between two stops up to 1.5 screens counts as one screen
const SNAP_NEAR = 0.3; // in taller sections: snap only within 30% of a screen from the next stop
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let snapDirection = 0;
let lastSnapY = scrollY;
let userScrolled = false;
let touching = false;
let autoScrolling = false;
let snapTimer;

/**
 * Stop the page should glide to from y, or null to stay.
 * @param {number} y - Current scroll position.
 * @returns {number|null} Target scroll position.
 */
function snapTarget(y) {
  const maxScroll = document.documentElement.scrollHeight - innerHeight;
  const stops = [...progressStops, maxScroll].sort((a, b) => a - b);
  const next = stops.find(s => s > y + 1);
  const prev = [...stops].reverse().find(s => s < y - 1);
  if (stops.some(s => Math.abs(s - y) <= 1)) return null; // already in place
  if (next === undefined || prev === undefined) return null;
  const fits = next - prev <= innerHeight * SNAP_FIT;
  if (snapDirection > 0 && (fits || next - y < innerHeight * SNAP_NEAR)) return next;
  if (snapDirection < 0 && (fits || y - prev < innerHeight * SNAP_NEAR)) return prev;
  return null;
}

/**
 * Called once scrolling has come to rest: glides to the snap target, if there is one.
 */
function snapOnRest() {
  if (autoScrolling) { autoScrolling = false; return; }
  if (!userScrolled || touching || reducedMotion.matches || document.documentElement.dataset.snap === 'css') return;
  userScrolled = false;
  const target = snapTarget(scrollY);
  if (target === null) return;
  autoScrolling = true;
  scrollTo({ top: target, behavior: 'smooth' });
}

/**
 * Remembers the scroll direction and waits for scrolling to rest.
 */
function trackSnapScroll() {
  const y = scrollY;
  if (y !== lastSnapY) snapDirection = Math.sign(y - lastSnapY);
  lastSnapY = y;
  clearTimeout(snapTimer);
  snapTimer = setTimeout(snapOnRest, 160); // fallback where the scrollend event is missing (Safari)
}

/**
 * Marks scrolling the reader started; keys only when they scroll the page, not in form fields and not Tab.
 * @param {Event} event - wheel, touch or key event.
 */
function markUserScroll(event) {
  if (event.type === 'keydown') {
    const scrollKeys = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Home', 'End'];
    if (!scrollKeys.includes(event.key) || event.target.closest('input, textarea, select, [contenteditable]')) return;
  }
  userScrolled = true;
  autoScrolling = false; // the reader takes over from a glide in progress
}

/**
 * Wires up snapping; ?snap=css switches to the plain CSS version for comparison.
 */
function initScrollSnap() {
  if (new URLSearchParams(location.search).get('snap') === 'css') document.documentElement.dataset.snap = 'css';
  addEventListener('scroll', trackSnapScroll, { passive: true });
  if ('onscrollend' in window) addEventListener('scrollend', () => { clearTimeout(snapTimer); snapOnRest(); });
  addEventListener('wheel', markUserScroll, { passive: true });
  addEventListener('keydown', markUserScroll);
  addEventListener('touchstart', e => { touching = true; markUserScroll(e); }, { passive: true });
  addEventListener('touchend', () => { touching = false; clearTimeout(snapTimer); snapTimer = setTimeout(snapOnRest, 160); }, { passive: true });
}
