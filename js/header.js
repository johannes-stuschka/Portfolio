// Header (all pages): frosted and more compact once the page is scrolled
const siteHeader = document.querySelector('.header');

/**
 * Toggles the compact look of the header depending on the scroll position.
 */
function markScrolled() {
  siteHeader.classList.toggle('is-scrolled', scrollY > 0);
}

/**
 * Sets the header look for the current scroll position and keeps it updated while scrolling.
 */
function initHeaderScroll() {
  addEventListener('scroll', markScrolled, { passive: true });
  markScrolled();
}
