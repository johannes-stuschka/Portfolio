// Entrance animations (reveal.css): marks content and decorative lines and lets them come in once they scroll into view.
// The content itself stays as it is; only classes and a delay (--d) are added. Nothing happens with reduced motion.

// [selector, animation, delay step in s]: elements of one selector come in one after another
const revealGroups = [
  ['.hero-iam, .hero h1, .hero-role, .hero-btn', 'rise', .12],
  ['.hero-bottom > .line', 'draw', 0],
  ['.hero-bottom .socials > *', 'pop', .08],
  ['.scroll-down', 'fade', 0],
  ['.about-text > h2, .about-text > p', 'rise', .1],
  ['.about-list li', 'from-left', .12],
  ['.about-photo', 'from-right', 0],
  ['.skills-text > *', 'rise', .1],
  ['.skill-grid > li', 'pop', .05],
  ['.portfolio-head > *', 'rise', .1],
  ['.project:not(.reverse) .laptop-box', 'from-left', 0],
  ['.project.reverse .laptop-box', 'from-right', 0],
  ['.project-info > *', 'rise', .1],
  ['.quote-mark', 'pop', 0],
  ['.quote-card, .quote-photo', 'rise', .15],
  ['.contact-title', 'from-right', 0],
  ['.contact-text > *', 'rise', .1],
  ['.contact-form > *', 'rise', .07],
  ['main .line', 'draw', .2],
];

/**
 * Plays the animation of every marked element that scrolls into view, once.
 * @param {IntersectionObserverEntry[]} entries - Changed elements.
 * @param {IntersectionObserver} observer - The observer itself.
 */
function revealInView(entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-in');
    observer.unobserve(entry.target);
  });
}

/**
 * Marks the elements of every group with their animation and delay. Elements of one parent count from 0,
 * so tiles further down a grid do not wait for the whole grid.
 * @returns {HTMLElement[]} All marked elements.
 */
function markReveals() {
  const marked = new Set();
  revealGroups.forEach(([selector, anim, step]) => {
    const counts = new Map();
    document.querySelectorAll(selector).forEach(el => {
      if (marked.has(el)) return;
      const n = counts.get(el.parentElement) ?? 0;
      counts.set(el.parentElement, n + 1);
      el.classList.add('reveal');
      el.style.setProperty('--anim', anim);
      el.style.setProperty('--d', (n * step).toFixed(2) + 's');
      marked.add(el);
    });
  });
  return [...marked];
}

/**
 * Switches the animations on, unless the visitor asked for reduced motion.
 */
function initReveal() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('motion-ok');
  const observer = new IntersectionObserver(revealInView, { rootMargin: '0px 0px -8% 0px' });
  markReveals().forEach(el => {
    // the first screen plays right away: its bottom row would otherwise wait in the margin below
    if (el.closest('.hero')) el.classList.add('is-in');
    else observer.observe(el);
  });
}
