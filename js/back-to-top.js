// Back to top: shows up once at least half of the hero has scrolled out of view
const toTop = document.querySelector('.to-top');

/**
 * Hides the button while at least half of the hero is on screen.
 * @param {IntersectionObserverEntry[]} entries - The hero's entry.
 */
function toggleToTop([entry]) {
  toTop.classList.toggle('is-hidden', entry.intersectionRatio >= 0.5);
}

/**
 * Watches how much of the hero is on screen.
 */
function initBackToTop() {
  new IntersectionObserver(toggleToTop, { threshold: 0.5 }).observe(hero);
}
