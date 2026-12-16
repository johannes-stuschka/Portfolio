// Measuring helpers for the hero texts and the About band: boxes without the page zoom, and the ink of glyphs
const measureCanvas = document.createElement('canvas');
const measureCtx = measureCanvas.getContext('2d', { willReadFrequently: true });
const INK_SIZE = 200; // glyphs are drawn this big and scanned, then scaled to the element's font size

/**
 * Bounding box in unzoomed CSS px. On screens above 1920 x 1080 scale.js zooms the page, and getBoundingClientRect
 * then reports zoomed px while font sizes, offsets and the styles set here use unzoomed ones.
 * @param {Element} el - Element to measure.
 * @returns {DOMRect} Box in unzoomed CSS px.
 */
function rectOf(el) {
  const r = el.getBoundingClientRect();
  const zoom = pageZoom();
  return new DOMRect(r.x / zoom, r.y / zoom, r.width / zoom, r.height / zoom);
}

/**
 * Finds the ink edges in canvas pixels by scanning the alpha channel.
 * @param {Uint8ClampedArray} data - RGBA pixels.
 * @param {number} width - Canvas width in px.
 * @param {number} height - Canvas height in px.
 * @returns {{left: number, right: number, top: number, bottom: number}} Outermost inked pixels.
 */
function scanInk(data, width, height) {
  let left = width, right = -1, top = height, bottom = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] < 128) continue;
      if (x < left) left = x;
      if (x > right) right = x;
      if (y < top) top = y;
      if (y > bottom) bottom = y;
    }
  }
  return { left, right, top, bottom };
}

/**
 * Draws the text big on the scratch canvas and scans it.
 * @param {string} text - Text to draw.
 * @param {string} font - CSS font shorthand at INK_SIZE.
 * @returns {object} Text metrics, the drawing origin and the ink edges.
 */
function drawInk(text, font) {
  measureCtx.font = font;
  const m = measureCtx.measureText(text);
  const x0 = INK_SIZE / 2, y0 = INK_SIZE * 1.5;
  measureCanvas.width = Math.ceil(m.width + INK_SIZE); // resizing clears the canvas and resets the font
  measureCanvas.height = INK_SIZE * 2;
  measureCtx.font = font;
  measureCtx.fillText(text, x0, y0);
  const { data, width, height } = measureCtx.getImageData(0, 0, measureCanvas.width, measureCanvas.height);
  return { m, x0, y0, ...scanInk(data, width, height) };
}

/**
 * Text metrics at the element's font size. The ink edges come from drawing the glyphs and scanning the
 * pixels: Safari's measureText reports the advance box instead of the ink, which left "I am" too short.
 * @param {Element} el - Element whose font is used.
 * @param {string} text - Text to measure.
 * @returns {object} Width, ink edges, font ascent and descent, line height and font size in px.
 */
function measure(el, text) {
  const style = getComputedStyle(el);
  const size = parseFloat(style.fontSize);
  const { m, x0, y0, left, right, top, bottom } = drawInk(text, `${style.fontWeight} ${INK_SIZE}px ${style.fontFamily}`);
  const k = size / INK_SIZE;
  return {
    width: m.width * k,
    inkLeft: (left - x0) * k, inkRight: (right + 1 - x0) * k, // from the text's start
    inkAscent: (y0 - top) * k, inkDescent: (bottom + 1 - y0) * k, // from the baseline
    fontAscent: m.fontBoundingBoxAscent * k, fontDescent: m.fontBoundingBoxDescent * k,
    lineHeight: parseFloat(style.lineHeight), size,
  };
}

/**
 * Ink top / bottom of some text set in a single-line element, in page coordinates.
 * @param {Element} el - Single-line element.
 * @param {string} text - Text to measure.
 * @returns {{top: number, bottom: number}} Ink edges.
 */
function inkEdges(el, text) {
  const m = measure(el, text);
  const baseline = rectOf(el).top + (m.lineHeight - m.fontAscent - m.fontDescent) / 2 + m.fontAscent;
  return { top: baseline - m.inkAscent, bottom: baseline + m.inkDescent };
}
