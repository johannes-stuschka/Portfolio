// Scroll progress: the line in the right margin (scroll-progress.css). The green part runs from dot to dot,
// so it reaches a section's dot exactly at the point where that section snaps in (scroll-snap.js).
const progress = document.querySelector('.progress');
const progressValue = document.querySelector('.progress-value');
const progressDots = [...progress.querySelectorAll('.progress-dot')];
const progressTargets = progressDots.map(dot => (dot.hash === '#top' ? hero : document.querySelector(dot.hash)));
let progressStops = []; // scroll position at which each dot is reached

/**
 * Scroll position where a section counts as reached: where it snaps in, i.e. its top less its scroll margin.
 * @param {HTMLElement} section - Section of a dot.
 * @param {number} maxScroll - Largest possible scroll position.
 * @returns {number} Scroll position in px.
 */
function snapPosition(section, maxScroll) {
  // above 1920 x 1080 the page is zoomed (scale.js): the rect and scrollY already count the zoom, the CSS margin does not
  const zoom = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--zoom')) || 1;
  const margin = (parseFloat(getComputedStyle(section).scrollMarginTop) || 0) * zoom;
  const top = section.getBoundingClientRect().top + scrollY - margin;
  return Math.min(maxScroll, Math.max(0, top));
}

/**
 * Measures where each dot is reached; again whenever the page changes height (resize, language, fonts).
 */
function measureProgressStops() {
  const maxScroll = document.documentElement.scrollHeight - innerHeight;
  progressStops = progressTargets.map(section => snapPosition(section, maxScroll));
  updateProgress();
}

/**
 * Progress from 0 to 1 along the line: whole dots passed plus the share of the way to the next one.
 * @param {number} y - Scroll position.
 * @returns {number} Progress.
 */
function progressAt(y) {
  const last = progressStops.length - 1;
  for (let i = 0; i < last; i++) {
    const from = progressStops[i], to = progressStops[i + 1];
    if (y < to) return (i + Math.max(0, (y - from) / (to - from || 1))) / last;
  }
  return 1;
}

/**
 * Sets the length of the green part and marks passed and current dots.
 */
function updateProgress() {
  const y = scrollY;
  const p = progressAt(y);
  progress.style.setProperty('--p', p.toFixed(4));
  progressValue.textContent = Math.round(p * 100);
  const reached = Math.round(p * (progressStops.length - 1));
  progressDots.forEach((dot, i) => {
    dot.classList.toggle('is-passed', i < reached);
    dot.classList.toggle('is-current', i === reached);
  });
}

/**
 * Hides the line while at least half of the hero is on screen.
 * @param {IntersectionObserverEntry[]} entries - The hero's entry.
 */
function toggleProgress([entry]) {
  progress.classList.toggle('is-hidden', entry.intersectionRatio >= 0.5);
}

/**
 * Hides the line while the footer is on screen: there it would cross the dark footer and the back-to-top button.
 * @param {IntersectionObserverEntry[]} entries - The footer's entry.
 */
function toggleProgressAtEnd([entry]) {
  progress.classList.toggle('is-ending', entry.isIntersecting);
}

/**
 * Measures the stops, follows the scroll position once per frame and remeasures when the page height changes.
 */
function initScrollProgress() {
  let frame = 0;
  addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(() => { frame = 0; updateProgress(); });
  }, { passive: true });
  new ResizeObserver(measureProgressStops).observe(document.querySelector('main'));
  addEventListener('resize', measureProgressStops);
  new IntersectionObserver(toggleProgress, { threshold: 0.5 }).observe(hero);
  new IntersectionObserver(toggleProgressAtEnd).observe(document.querySelector('.footer'));
  measureProgressStops();
}
