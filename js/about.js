// About: a band in the shape color starts along the curve from the Figma file (version B, 1440 px wide).
// It rises to the right, meets the photo's bottom left corner, and the photo is cut off along it.
const aboutBg = document.querySelector('.about-bg');
const aboutImg = document.querySelector('.about-photo img');
const BAND = [[1440, 0], [1152.8, 240], [0, 166.1], [0, 166.1]]; // cubic Bézier of the band's top edge
const bandCurve = buildBandCurve(); // right to left

/**
 * Point on the band's Bézier curve.
 * @param {number} t - Position on the curve, 0 to 1.
 * @returns {number[]} The [x, y] point in Figma px.
 */
function bandPoint(t) {
  const m = 1 - t;
  const w = [m * m * m, 3 * m * m * t, 3 * m * t * t, t * t * t];
  return [0, 1].map(i => BAND.reduce((sum, p, k) => sum + w[k] * p[i], 0));
}

/**
 * Samples the band's curve from right to left.
 * @returns {number[][]} 65 [x, y] points in Figma px.
 */
function buildBandCurve() {
  const curve = Array.from({ length: 65 }, (_, i) => bandPoint(i / 64));
  // left of its lowest point (x 380) the curve would rise again: it runs out flat to the left edge instead
  curve.forEach((p, i) => { if (i) p[1] = Math.max(p[1], curve[i - 1][1]); });
  return curve;
}

/**
 * Curve height at the curve point that lies closest to a window x.
 * @param {function(number): number} xAt - Maps Figma x to window x.
 * @param {number} left - Window x to look up.
 * @returns {number} Curve y in Figma px.
 */
function nearestCurveY(xAt, left) {
  return bandCurve.reduce((best, p) => (Math.abs(xAt(p[0]) - left) < Math.abs(xAt(best[0]) - left) ? p : best))[1];
}

/**
 * Places the band and cuts it along the curve.
 * @param {number} top - Band top in the section, in px.
 * @param {number} s - Window width / 1440.
 */
function styleBand(top, s) {
  aboutBg.style.top = top + 'px';
  aboutBg.style.height = 177 * s + 700 + 'px';
  const edge = bandCurve.map(([x, y]) => `${(x / 14.4).toFixed(2)}% ${(y * s).toFixed(1)}px`);
  aboutBg.style.clipPath = `polygon(${edge.join(', ')}, 0 100%, 100% 100%)`;
}

/**
 * The photo keeps everything above the same curve.
 * @param {number} dy - Band top relative to the photo top, in px.
 * @param {number} s - Window width / 1440.
 * @param {function(number): number} xAt - Maps Figma x to window x.
 * @param {number} left - Photo left edge in window px.
 */
function clipPhoto(dy, s, xAt, left) {
  const cut = bandCurve.map(([x, y]) => `${(xAt(x) - left).toFixed(1)}px ${(dy + y * s).toFixed(1)}px`);
  aboutImg.style.clipPath = `polygon(${(xAt(1440) - left).toFixed(1)}px 0, ${cut.join(', ')}, ${(xAt(0) - left).toFixed(1)}px 0)`;
}

/**
 * Lines the band up with the photo's bottom left corner and cuts the photo along the curve.
 */
function alignAboutSlant() {
  aboutImg.style.clipPath = '';
  const section = rectOf(aboutBg.parentElement);
  const band = rectOf(aboutBg); // spans the whole window
  const photo = rectOf(aboutImg);
  const s = band.width / 1440;
  /** @type {function(number): number} Maps Figma x to window x. */
  const xAt = x => band.left + x * s; // Figma x -> window x
  // curve height at the photo's left edge, so the band touches its bottom left corner
  const top = photo.bottom - section.top - nearestCurveY(xAt, photo.left) * s; // band top in the section
  styleBand(top, s);
  clipPhoto(top - (photo.top - section.top), s, xAt, photo.left);
}
