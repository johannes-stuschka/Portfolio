// Hero: "I am" spans exactly from the top of the J in the name to the bottom of the F in the role
const heroIam = document.querySelector('.hero-iam');
const heroName = document.querySelector('.hero h1');
const heroRole = document.querySelector('.hero-role');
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

/**
 * Sets the font size of "I am" so its ink is as long as the distance between J top and F bottom.
 * @param {function(): number} jTop - Returns the current ink top of the J.
 * @param {number} fBottom - Ink bottom of the F.
 */
function sizeHeroIam(jTop, fBottom) {
  // ink length scales linearly with font size
  const m = measure(heroIam, heroIam.textContent);
  heroIam.style.fontSize = m.size * (fBottom - jTop()) / (m.inkRight - m.inkLeft) + 'px';
}

/**
 * Moves "I am" up or down so its ink starts at the top of the J.
 * @param {function(): number} jTop - Returns the current ink top of the J.
 */
function placeHeroIam(jTop) {
  const m = measure(heroIam, heroIam.textContent);
  // a shorter "I am" can make the centered name block lower, which moves the name: measure the J again
  const top = jTop();
  // rotated 180deg: the text runs bottom to top, so its ink starts (advance - right edge) below the box top
  const inkTopInBox = m.width - m.inkRight;
  const boxTop = rectOf(heroIam).top;
  heroIam.style.marginTop = (top - boxTop - inkTopInBox) + 'px';
}

/**
 * Fits "I am" between the top of the J and the bottom of the F.
 */
function fitHeroIam() {
  heroIam.style.fontSize = '';
  heroIam.style.marginTop = '';
  // only the first letters: the h and k of the name reach higher than the J
  /** @returns {number} Current ink top of the first letter of the name. */
  const jTop = () => inkEdges(heroName, heroName.textContent.trim()[0]).top;
  const fBottom = inkEdges(heroRole, heroRole.textContent.trim()[0]).bottom;
  sizeHeroIam(jTop, fBottom);
  placeHeroIam(jTop);
}

// About: a band in the shape color starts along the curve from the Figma file (version B, 1440 px wide).
// It rises to the right, meets the photo's bottom left corner, and the photo is cut off along it.
const hero = document.querySelector('.hero');
const heroNameBlock = document.querySelector('.hero-name');
const heroBottom = document.querySelector('.hero-bottom');
const aboutBg = document.querySelector('.about-bg');
const aboutImg = document.querySelector('.about-photo img');
const BAND = [[1440, 0], [1152.8, 240], [0, 166.1], [0, 166.1]]; // cubic Bézier of the band's top edge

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
const bandCurve = Array.from({ length: 65 }, (_, i) => bandPoint(i / 64)); // right to left
// left of its lowest point (x 380) the curve would rise again: it runs out flat to the left edge instead
bandCurve.forEach((p, i) => { if (i) p[1] = Math.max(p[1], bandCurve[i - 1][1]); });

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

/**
 * Ratio by which name and role must shrink to fit the hero (1 = fits).
 * @returns {number} Shrink ratio.
 */
function heroFitRatio() {
  const inner = heroNameBlock.parentElement;
  const pad = getComputedStyle(inner);
  const room = inner.clientWidth - parseFloat(pad.paddingLeft) - parseFloat(pad.paddingRight);
  const box = rectOf(heroNameBlock);
  // content height against the screen; hero.scrollHeight would also count the color spots that hang out of it
  const overflow = Math.max(inner.scrollHeight, inner.offsetHeight) + heroBottom.offsetHeight - hero.clientHeight;
  return Math.min(room / box.width, overflow > 0 ? (box.height - overflow) / box.height : 1);
}

/**
 * Multiplies the current font sizes of name and role.
 * @param {number} ratio - Factor to apply.
 */
function scaleHeroFonts(ratio) {
  heroName.style.fontSize = parseFloat(getComputedStyle(heroName).fontSize) * ratio + 'px';
  heroRole.style.fontSize = parseFloat(getComputedStyle(heroRole).fontSize) * ratio + 'px';
}

/**
 * Name and role shrink together when the name block is wider than the hero or the hero is taller than the screen.
 */
function fitHeroName() {
  heroName.style.fontSize = '';
  heroRole.style.fontSize = '';
  fitHeroIam();
  for (let i = 0; i < 2; i++) {
    const ratio = heroFitRatio();
    if (ratio >= 1) break;
    scaleHeroFonts(ratio);
    fitHeroIam();
  }
}

/**
 * Fits the hero texts and realigns the About band.
 */
function layoutHero() {
  fitHeroName();
  alignAboutSlant();
}

layoutHero();
window.addEventListener('resize', layoutHero);
document.fonts.ready.then(layoutHero);

// Menu: the section in the middle of the screen gets the active look (green text, line under it)
const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
/**
 * Marks the menu link of each section that enters or leaves the middle of the screen.
 * @param {IntersectionObserverEntry[]} entries - Changed sections.
 */
function markActiveNav(entries) {
  entries.forEach(entry => {
    const link = navLinks.find(a => a.getAttribute('href') === '#' + entry.target.id);
    if (entry.isIntersecting) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}
const navObserver = new IntersectionObserver(markActiveNav, { rootMargin: '-50% 0px -50% 0px' });
navLinks.forEach(a => navObserver.observe(document.querySelector(a.getAttribute('href'))));

// Mobile menu
const menuToggle = document.querySelector('.menu-toggle');
menuToggle.setAttribute('aria-label', t('menu.open'));

// On phones the menu sits right after the header instead of inside it: Safari on iPhone stalls ~300 ms
// before every fade of a fixed menu inside the fixed header, so the menu popped in instead of fading
const nav = document.getElementById('nav');
const phoneLayout = matchMedia('(max-width: 768px)');
/**
 * Puts the menu after the header on phones, after the toggle button otherwise.
 */
const placeNav = () => phoneLayout.matches ? document.querySelector('.header').after(nav) : menuToggle.after(nav);
phoneLayout.addEventListener('change', placeNav);
placeNav();

/**
 * Opens or closes the mobile menu.
 */
function toggleMenu() {
  const isOpen = document.body.classList.toggle('menu-open');
  menuToggle.setAttribute('aria-expanded', isOpen);
  menuToggle.setAttribute('aria-label', t(isOpen ? 'menu.close' : 'menu.open'));
}

/**
 * Closes the mobile menu.
 */
function closeMenu() {
  document.body.classList.remove('menu-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', t('menu.open'));
}

menuToggle.addEventListener('click', toggleMenu);
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', closeMenu));


// Testimonials slider
// Real testimonials only. Each one has its text and role in both languages; add more here and the
// arrows and dots come back by themselves (they are hidden while there is only one).
// Without a photo the circle shows the initials instead. Raise ?v= when a photo file changes.
const testimonials = [
  {
    name: 'Sebastian Dymarz',
    initials: 'SD',
    photo: 'assets/sebastian-dymarz.webp?v=2026-12-15',
    role: { de: 'Teamkollege bei Join', en: 'Teammate on Join' },
    text: {
      de: 'Bei unserer Gruppenarbeit war Johannes sehr engagiert dabei. Ebenso hat er sich mit guten Ideen und Fachwissen eingebracht. Absprachen und Termine hat er immer eingehalten.',
      en: 'Johannes was highly committed throughout our group project. He also contributed good ideas and solid technical knowledge, and he always kept to agreements and deadlines.',
    },
  },
];
let currentQuote = 0;
const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const dotsBox = document.getElementById('quoteDots');

/**
 * Draws one dot button per testimonial.
 */
function renderDots() {
  dotsBox.innerHTML = testimonials
    .map((_, i) => `<button type="button" class="dot${i === currentQuote ? ' active' : ''}" aria-label="Testimonial ${i + 1}" data-index="${i}"></button>`)
    .join('');
}

/**
 * Shows the current testimonial: text, author, photo or initials, and dots.
 */
function renderQuote() {
  const q = testimonials[currentQuote];
  quoteText.textContent = q.text[lang];
  quoteAuthor.querySelector('.q-name').textContent = q.name;
  quoteAuthor.querySelector('.q-role').textContent = q.role[lang];
  if (q.photo) quotePhoto.innerHTML = `<img src="${q.photo}" width="600" height="600" alt="" loading="lazy">`;
  else quotePhoto.textContent = q.initials;
  renderDots();
}

// Slide the quote and author out and the next ones in from the side we are moving to (fade only for reduced motion).
// The photo only fades in place, inside its black ring: ring and line stay where they are and never fade or move.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const quotePhoto = document.querySelector('.quote-photo-fill');
const quoteParts = [quoteText, quoteAuthor.parentElement, quotePhoto];
/**
 * Horizontal shift of a quote part: the photo only fades in place.
 * @param {Element} el - Quote part.
 * @param {number} shift - Shift in px.
 * @returns {number} Shift for this part.
 */
const slideOf = (el, shift) => (el === quotePhoto ? 0 : shift);
let quoteBusy = false;

/**
 * Slides the quote parts out (they stay faded out until cancelled).
 * @param {number} shift - Distance in px, 0 for reduced motion.
 * @returns {Animation[]} The running animations.
 */
function slideOut(shift) {
  return quoteParts.map(el => el.animate(
    [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${-slideOf(el, shift)}px)` }],
    { duration: 250, easing: 'ease-in', fill: 'forwards' }));
}

/**
 * Slides the quote parts in from the side.
 * @param {number} shift - Distance in px, 0 for reduced motion.
 */
function slideIn(shift) {
  quoteParts.forEach(el => el.animate(
    [{ opacity: 0, transform: `translateX(${slideOf(el, shift)}px)` }, { opacity: 1, transform: 'none' }],
    { duration: 400, easing: 'ease-out' }));
}

/**
 * Swaps to another testimonial with a slide animation.
 * @param {number} index - Index of the testimonial to show, wraps around.
 * @param {number} [dir] - 1 moves forward, -1 backward.
 * @returns {Promise<void>} Resolves when the new quote is in.
 */
async function showQuote(index, dir = index > currentQuote ? 1 : -1) {
  const next = (index + testimonials.length) % testimonials.length;
  if (quoteBusy || next === currentQuote) return;
  quoteBusy = true;
  const shift = reduceMotion.matches ? 0 : 40 * dir;
  const out = slideOut(shift);
  await Promise.all(out.map(a => a.finished));
  currentQuote = next;
  renderQuote();
  out.forEach(a => a.cancel());
  slideIn(shift);
  quoteBusy = false;
}

// Autoplay every 6 s; pauses while keyboard focus is in the slider, off for reduced motion.
// No pause on mouse hover: a pointer resting mid-screen sits on the section and kept it from ever moving.
const slider = document.querySelector('.testimonials');
let quoteTimer = null;
let quotePaused = false;
const singleQuote = testimonials.length < 2;
document.querySelector('.slider-controls').hidden = singleQuote;
/**
 * (Re)starts the autoplay timer unless there is one quote, a focus pause or reduced motion.
 */
function scheduleQuotes() {
  clearInterval(quoteTimer);
  if (singleQuote) return;
  if (!quotePaused && !reduceMotion.matches) quoteTimer = setInterval(() => showQuote(currentQuote + 1, 1), 6000);
}
slider.addEventListener('focusin', e => { quotePaused = e.target.matches(':focus-visible'); scheduleQuotes(); });
slider.addEventListener('focusout', () => { quotePaused = false; scheduleQuotes(); });
reduceMotion.addEventListener('change', scheduleQuotes);

document.getElementById('prevQuote').addEventListener('click', () => { showQuote(currentQuote - 1, -1); scheduleQuotes(); });
document.getElementById('nextQuote').addEventListener('click', () => { showQuote(currentQuote + 1, 1); scheduleQuotes(); });
dotsBox.addEventListener('click', e => {
  if (e.target.dataset.index) { showQuote(Number(e.target.dataset.index)); scheduleQuotes(); }
});
renderQuote();
scheduleQuotes();

// Contact form validation
// Each field shows its own message under it once you leave it, and the message updates while you type.
// The send button looks inactive until everything is valid; clicking it anyway shows every problem
// and puts the cursor into the first field that needs fixing.
const CONTACT_URL = 'https://mail-backend-production-41d7cf84.up.railway.app/contact';
const formOpenedAt = Date.now(); // the backend ignores forms sent within 3 seconds (bots)
const form = document.getElementById('contactForm');
const sendBtn = document.getElementById('sendBtn');
const controls = [form.elements.name, form.elements.email, form.elements.message, form.elements.privacy];
const NAME_PATTERN = /^\p{L}[\p{L}\p{M} .'’-]*$/u; // letters (umlauts too), spaces, hyphen, apostrophe, dot
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/; // same rule as the mail backend
const touched = new Set(); // fields the visitor has already left once

/**
 * Problem with a name.
 * @param {string} value - Trimmed value.
 * @returns {string} i18n key, or '' when fine.
 */
function nameError(value) {
  if (!value) return 'err.nameRequired';
  if (value.length < 2) return 'err.nameShort';
  return NAME_PATTERN.test(value) ? '' : 'err.nameChars';
}

/**
 * Problem with an email address.
 * @param {HTMLInputElement} el - The email field.
 * @param {string} value - Trimmed value.
 * @returns {string} i18n key, or '' when fine.
 */
function emailError(el, value) {
  if (!value) return 'err.emailRequired';
  return EMAIL_PATTERN.test(value) && el.checkValidity() ? '' : 'err.emailInvalid';
}

/**
 * Problem with a message.
 * @param {string} value - Trimmed value.
 * @returns {string} i18n key, or '' when fine.
 */
function messageError(value) {
  if (!value) return 'err.messageRequired';
  return value.length < 10 ? 'err.messageShort' : '';
}

/**
 * Finds the first problem of a form control.
 * @param {HTMLInputElement|HTMLTextAreaElement} el - Field to check.
 * @returns {string} i18n key of the first problem, or '' when the field is fine.
 */
function errorFor(el) {
  if (el.type === 'checkbox') return el.checked ? '' : 'err.privacy';
  const value = el.value.trim();
  if (el.name === 'name') return nameError(value);
  if (el.name === 'email') return emailError(el, value);
  return messageError(value);
}

/**
 * Shows or clears the message under a field and sets its valid / invalid look.
 * @param {HTMLInputElement|HTMLTextAreaElement} el - Field.
 * @param {string} key - i18n key of the problem, or '' to clear.
 */
function showError(el, key) {
  const box = document.getElementById(`${el.id}Error`);
  box.dataset.key = key;
  box.textContent = key ? t(key) : '';
  el.classList.toggle('invalid', Boolean(key));
  // a filled-in field that passes gets the green "done" look (Figma), the checkbox keeps its own tick
  el.classList.toggle('valid', !key && el.type !== 'checkbox' && el.value.trim() !== '');
  if (key) el.setAttribute('aria-invalid', 'true');
  else el.removeAttribute('aria-invalid');
}

/**
 * Tells whether every field passes.
 * @returns {boolean} True when the form can be sent.
 */
const isFormValid = () => controls.every(c => !errorFor(c));
/**
 * Dims the send button while the form is invalid.
 */
const updateSendBtn = () => sendBtn.setAttribute('aria-disabled', String(!isFormValid()));

/**
 * Marks a field as visited and shows its current problem.
 * @param {HTMLInputElement|HTMLTextAreaElement} el - Field.
 */
function checkField(el) {
  touched.add(el);
  showError(el, errorFor(el));
}

form.addEventListener('input', e => {
  if (touched.has(e.target)) showError(e.target, errorFor(e.target));
  updateSendBtn();
});
form.elements.privacy.addEventListener('change', () => checkField(form.elements.privacy));
controls.forEach(c => c.addEventListener('blur', () => checkField(c)));

// the language switch translates messages that are already showing
document.addEventListener('langchange', () => {
  form.querySelectorAll('.field-error').forEach(box => { box.textContent = box.dataset.key ? t(box.dataset.key) : ''; });
});

// Send button: a spinning ring while the message goes out, then "Sent" with a tick for 3 seconds
const SEND_ICONS = {
  sending: '<span class="send-spinner" aria-hidden="true"></span>',
  sent: '<svg class="send-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
};
let sendState = ''; // '', 'sending' or 'sent'

/**
 * Writes the label for the current send state into the button.
 */
function renderSendBtn() {
  sendBtn.innerHTML = sendState ? SEND_ICONS[sendState] + t(`form.${sendState}`) : t('form.send');
}

/**
 * Switches the send button between idle, sending and sent.
 * @param {string} state - '', 'sending' or 'sent'.
 */
function setSendState(state) {
  sendBtn.style.minWidth = state ? `${sendBtn.offsetWidth}px` : ''; // keeps its width, so it does not jump between the states
  sendState = state;
  sendBtn.disabled = Boolean(state); // no second message while one goes out or the tick shows
  sendBtn.classList.toggle('is-busy', Boolean(state));
  renderSendBtn();
}

// the language switch puts the plain label back into the button: show the current state again
document.addEventListener('langchange', () => { if (sendState) renderSendBtn(); });

/**
 * Clears all messages and marks after a successful send.
 */
function resetValidation() {
  touched.clear();
  controls.forEach(c => showError(c, ''));
  updateSendBtn();
}

/**
 * Sends the form to the mail backend.
 * @returns {Promise<void>} Resolves on success, rejects with the status as message.
 */
async function postContact() {
  const response = await fetch(CONTACT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: form.elements.name.value,
      email: form.elements.email.value,
      message: form.elements.message.value,
      website: form.elements.website.value, // hidden field, stays empty for humans
      fillTime: Date.now() - formOpenedAt,
    }),
  });
  if (!response.ok) throw new Error(response.status);
}

/**
 * Shows every problem and puts the cursor into the first field that needs fixing.
 */
function showAllErrors() {
  controls.forEach(checkField);
  controls.find(c => errorFor(c)).focus();
}

/**
 * Resets the form and shows "Sent" for 3 seconds.
 * @param {HTMLElement} status - Status line.
 */
function showSent(status) {
  form.reset();
  resetValidation();
  setSendState('sent');
  status.textContent = t('form.sent');
  setTimeout(() => { setSendState(''); status.textContent = ''; }, 3000);
}

/**
 * Shows the error message after a failed send.
 * @param {HTMLElement} status - Status line.
 * @param {Error} error - Error whose message is the HTTP status.
 */
function showSendError(status, error) {
  setSendState('');
  status.className = 'form-status error';
  status.innerHTML = t(error.message === '429' ? 'form.tooMany' : 'form.error');
}

/**
 * Shows that the message is being sent.
 * @param {HTMLElement} status - Status line.
 */
function showSending(status) {
  setSendState('sending');
  status.className = 'form-status sr-only'; // the button shows the progress, screen readers hear it from here
  status.textContent = t('form.sending');
}

/**
 * Validates and sends the contact form.
 * @param {SubmitEvent} e - Submit event.
 * @returns {Promise<void>} Resolves when the attempt is finished.
 */
async function onSubmit(e) {
  e.preventDefault();
  if (sendBtn.disabled) return; // already sending
  if (!isFormValid()) return showAllErrors();
  const status = document.getElementById('formStatus');
  showSending(status);
  try {
    await postContact();
    showSent(status);
  } catch (error) {
    showSendError(status, error);
  }
}
form.addEventListener('submit', onSubmit);

// Back to top: shows up once at least half of the hero has scrolled out of view
const toTop = document.querySelector('.to-top');
new IntersectionObserver(([entry]) => {
  toTop.classList.toggle('is-hidden', entry.intersectionRatio >= 0.5);
}, { threshold: 0.5 }).observe(hero);

// Language switch (i18n.js): re-fit the hero and re-render the current quote
document.addEventListener('langchange', () => {
  layoutHero();
  renderQuote();
  menuToggle.setAttribute('aria-label', t(document.body.classList.contains('menu-open') ? 'menu.close' : 'menu.open'));
});
