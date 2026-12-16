// Why no defer: this script is loaded in the head without defer so the first paint already has the right size;
// with defer, large screens would briefly show the page too small. It only touches <html>, which already exists there.
// Screens larger than 1920 x 1080 (4K, ultrawide) show the page like a zoomed-in 1920 x 1080 screen,
// so every section keeps the look agreed with the designer instead of floating in empty space.

/**
 * Zoom factor of the page: 1 up to 1920 x 1080, above that the side that reaches its limit first decides.
 * @returns {number} Zoom factor, at least 1.
 */
function pageZoom() {
  if (!CSS.supports('zoom', '2')) return 1; // Firefox before 126: no zoom, so the page stays as it is
  return Math.max(1, Math.min(innerWidth / 1920, innerHeight / 1080));
}

/**
 * Hands the zoom factor to the CSS (base.css), which zooms the page with it and divides viewport units by it.
 */
function applyPageZoom() {
  document.documentElement.style.setProperty('--zoom', pageZoom());
}

/**
 * Applies the zoom now and again whenever the window changes size.
 */
function initPageZoom() {
  applyPageZoom();
  window.addEventListener('resize', applyPageZoom);
}

// runs right away instead of from main.js: the zoom must be set before the first paint
initPageZoom();
