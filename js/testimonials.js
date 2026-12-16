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
const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const dotsBox = document.getElementById('quoteDots');
// Slide the quote and author out and the next ones in from the side we are moving to (fade only for reduced motion).
// The photo only fades in place, inside its black ring: ring and line stay where they are and never fade or move.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const quotePhoto = document.querySelector('.quote-photo-fill');
const quoteParts = [quoteText, quoteAuthor.parentElement, quotePhoto];
// Autoplay every 6 s; pauses while keyboard focus is in the slider, off for reduced motion.
// No pause on mouse hover: a pointer resting mid-screen sits on the section and kept it from ever moving.
const slider = document.querySelector('.testimonials');
const singleQuote = testimonials.length < 2;
let currentQuote = 0;
let quoteBusy = false;
let quoteTimer = null;
let quotePaused = false;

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

/**
 * Horizontal shift of a quote part: the photo only fades in place.
 * @param {Element} el - Quote part.
 * @param {number} shift - Shift in px.
 * @returns {number} Shift for this part.
 */
function slideOf(el, shift) {
  return el === quotePhoto ? 0 : shift;
}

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

/**
 * (Re)starts the autoplay timer unless there is one quote, a focus pause or reduced motion.
 */
function scheduleQuotes() {
  clearInterval(quoteTimer);
  if (singleQuote) return;
  if (!quotePaused && !reduceMotion.matches) quoteTimer = setInterval(() => showQuote(currentQuote + 1, 1), 6000);
}

/**
 * Shows the first testimonial, wires up arrows, dots and autoplay, and re-renders it on every language switch.
 */
function initTestimonials() {
  document.querySelector('.slider-controls').hidden = singleQuote;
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
  document.addEventListener('langchange', renderQuote);
}
