// Hero: "I am" spans exactly from the top of the name to the bottom of the role
const heroIam = document.querySelector('.hero-iam');
const heroName = document.querySelector('.hero h1');
const heroRole = document.querySelector('.hero-role');
const measureCtx = document.createElement('canvas').getContext('2d');

function measure(el, text) {
  const style = getComputedStyle(el);
  measureCtx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  return { m: measureCtx.measureText(text), lineHeight: parseFloat(style.lineHeight), size: parseFloat(style.fontSize) };
}

// Ink top / bottom of a single-line text element, in page coordinates
function inkEdges(el) {
  const { m, lineHeight } = measure(el, el.textContent);
  const baseline = el.getBoundingClientRect().top + (lineHeight - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent;
  return { top: baseline - m.actualBoundingBoxAscent, bottom: baseline + m.actualBoundingBoxDescent };
}

function fitHeroIam() {
  heroIam.style.fontSize = '';
  heroIam.style.marginTop = '';
  const top = inkEdges(heroName).top;
  const bottom = inkEdges(heroRole).bottom;
  // ink length scales linearly with font size
  let { m, size } = measure(heroIam, heroIam.textContent);
  size = size * (bottom - top) / (m.actualBoundingBoxLeft + m.actualBoundingBoxRight);
  heroIam.style.fontSize = size + 'px';
  ({ m } = measure(heroIam, heroIam.textContent));
  // rotated 180deg: the text runs bottom to top, so its ink starts (advance - right edge) below the box top
  const inkTopInBox = m.width - m.actualBoundingBoxRight;
  const boxTop = heroIam.getBoundingClientRect().top;
  heroIam.style.marginTop = (top - boxTop - inkTopInBox) + 'px';
}

// Hero: the slanted background edge and the photo's slanted bottom are one line
const heroBg = document.querySelector('.hero-bg');
const heroPhoto = document.querySelector('.hero-photo');

function alignHeroSlant() {
  heroPhoto.style.clipPath = '';
  const bg = heroBg.getBoundingClientRect();
  const photo = heroPhoto.getBoundingClientRect();
  const slope = window.innerWidth > 768 ? 0.289 : 0.2; // rise per px, from the design
  const x0 = photo.left - bg.left;
  const y0 = photo.top - bg.top + photo.height * 0.96;
  const yAt = x => y0 - slope * (x - x0);
  const w = bg.width;
  heroBg.style.height = yAt(0) + 'px';
  heroBg.style.clipPath = `polygon(0 0, ${w}px 0, ${w}px ${yAt(w)}px, 0 ${yAt(0)}px)`;
  const yRight = yAt(x0 + photo.width) - (photo.top - bg.top);
  heroPhoto.style.clipPath = `polygon(0 0, 100% 0, 100% ${yRight}px, 0 ${photo.height * 0.96}px)`;
}

// Hero is exactly one screen high: if its content does not fit, shrink the photo by the overflow
const hero = document.querySelector('.hero');
function fitHeroPhoto() {
  heroPhoto.style.height = '';
  const overflow = hero.scrollHeight - hero.clientHeight;
  if (overflow > 0) heroPhoto.style.height = Math.max(120, heroPhoto.offsetHeight - overflow) + 'px';
}

// Name and role shrink together when the name block would run past the right edge
const heroNameBlock = document.querySelector('.hero-name');
function fitHeroName() {
  heroName.style.fontSize = '';
  heroRole.style.fontSize = '';
  for (let i = 0; i < 2; i++) {
    const box = heroNameBlock.getBoundingClientRect();
    const right = Math.min(hero.getBoundingClientRect().right, document.documentElement.clientWidth) - 30;
    const ratio = (right - box.left) / box.width;
    if (ratio >= 1) break;
    heroName.style.fontSize = parseFloat(getComputedStyle(heroName).fontSize) * ratio + 'px';
    heroRole.style.fontSize = parseFloat(getComputedStyle(heroRole).fontSize) * ratio + 'px';
    fitHeroIam();
  }
}

function layoutHero() {
  fitHeroIam();
  fitHeroPhoto();
  fitHeroName();
  // the button lines up with the name, not with "I am"
  hero.style.setProperty('--name-x', heroName.getBoundingClientRect().left - heroNameBlock.getBoundingClientRect().left + 'px');
  fitHeroPhoto();
  alignHeroSlant();
}

layoutHero();
window.addEventListener('resize', layoutHero);
document.fonts.ready.then(layoutHero);

// Mobile menu
const menuToggle = document.querySelector('.menu-toggle');
menuToggle.setAttribute('aria-label', t('menu.open'));

menuToggle.addEventListener('click', () => {
  const isOpen = document.body.classList.toggle('menu-open');
  menuToggle.setAttribute('aria-expanded', isOpen);
  menuToggle.setAttribute('aria-label', t(isOpen ? 'menu.close' : 'menu.open'));
});

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    document.body.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});


// Testimonials slider
// Real testimonials only. Each one has its text and role in both languages; add more here and the
// arrows and dots come back by themselves (they are hidden while there is only one).
// Without a photo the circle shows the initials instead. Raise ?v= when a photo file changes.
const testimonials = [
  {
    name: 'Sebastian Dymarz',
    initials: 'SD',
    photo: 'assets/sebastian-dymarz.webp?v=2026-12-14',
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

function renderDots() {
  dotsBox.innerHTML = testimonials
    .map((_, i) => `<button type="button" class="dot${i === currentQuote ? ' active' : ''}" aria-label="Testimonial ${i + 1}" data-index="${i}"></button>`)
    .join('');
}

function renderQuote() {
  const q = testimonials[currentQuote];
  quoteText.textContent = q.text[lang];
  quoteAuthor.querySelector('.q-name').textContent = q.name;
  quoteAuthor.querySelector('.q-role').textContent = q.role[lang];
  if (q.photo) quotePhoto.innerHTML = `<img src="${q.photo}" width="460" height="460" alt="" loading="lazy">`;
  else quotePhoto.textContent = q.initials;
  renderDots();
}

// Slide the quote and author out and the next ones in from the side we are moving to (fade only for reduced motion).
// The photo only fades in place, inside its black ring: ring and line stay where they are and never fade or move.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const quotePhoto = document.querySelector('.quote-photo-fill');
const quoteParts = [quoteText, quoteAuthor.parentElement, quotePhoto];
const slideOf = (el, shift) => (el === quotePhoto ? 0 : shift);
let quoteBusy = false;

async function showQuote(index, dir = index > currentQuote ? 1 : -1) {
  const next = (index + testimonials.length) % testimonials.length;
  if (quoteBusy || next === currentQuote) return;
  quoteBusy = true;
  const shift = reduceMotion.matches ? 0 : 40 * dir;
  const out = quoteParts.map(el => el.animate(
    [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${-slideOf(el, shift)}px)` }],
    { duration: 250, easing: 'ease-in', fill: 'forwards' }));
  await Promise.all(out.map(a => a.finished));
  currentQuote = next;
  renderQuote();
  out.forEach(a => a.cancel());
  quoteParts.forEach(el => el.animate(
    [{ opacity: 0, transform: `translateX(${slideOf(el, shift)}px)` }, { opacity: 1, transform: 'none' }],
    { duration: 400, easing: 'ease-out' }));
  quoteBusy = false;
}

// Autoplay every 6 s; pauses while keyboard focus is in the slider, off for reduced motion.
// No pause on mouse hover: a pointer resting mid-screen sits on the section and kept it from ever moving.
const slider = document.querySelector('.testimonials');
let quoteTimer = null;
let quotePaused = false;
const singleQuote = testimonials.length < 2;
document.querySelector('.slider-controls').hidden = singleQuote;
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

// returns the i18n key of the first problem, or '' when the field is fine
function errorFor(el) {
  if (el.type === 'checkbox') return el.checked ? '' : 'err.privacy';
  const value = el.value.trim();
  if (el.name === 'name') {
    if (!value) return 'err.nameRequired';
    if (value.length < 2) return 'err.nameShort';
    return NAME_PATTERN.test(value) ? '' : 'err.nameChars';
  }
  if (el.name === 'email') {
    if (!value) return 'err.emailRequired';
    return EMAIL_PATTERN.test(value) && el.checkValidity() ? '' : 'err.emailInvalid';
  }
  if (!value) return 'err.messageRequired';
  return value.length < 10 ? 'err.messageShort' : '';
}

function showError(el, key) {
  const box = document.getElementById(`${el.id}Error`);
  box.dataset.key = key;
  box.textContent = key ? t(key) : '';
  el.classList.toggle('invalid', Boolean(key));
  if (key) el.setAttribute('aria-invalid', 'true');
  else el.removeAttribute('aria-invalid');
}

const isFormValid = () => controls.every(c => !errorFor(c));
const updateSendBtn = () => sendBtn.setAttribute('aria-disabled', String(!isFormValid()));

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

function resetValidation() {
  touched.clear();
  controls.forEach(c => showError(c, ''));
  updateSendBtn();
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  if (sendBtn.disabled) return; // already sending
  if (!isFormValid()) {
    controls.forEach(checkField);
    controls.find(c => errorFor(c)).focus();
    return;
  }
  const status = document.getElementById('formStatus');
  sendBtn.disabled = true;
  status.classList.remove('error');
  status.textContent = t('form.sending');
  try {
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
    form.reset();
    resetValidation();
    showSentDialog(status);
  } catch (error) {
    status.classList.add('error');
    status.innerHTML = t(error.message === '429' ? 'form.tooMany' : 'form.error');
  } finally {
    sendBtn.disabled = false;
  }
});

// Success dialog: opens after a message went through; closes with its button, Esc or a click next to it
const sentDialog = document.getElementById('sentDialog');

function showSentDialog(status) {
  if (typeof sentDialog.showModal !== 'function') { // very old browsers: the status line has to do
    status.textContent = t('form.sent');
    return;
  }
  status.textContent = '';
  sentDialog.showModal();
  sentDialog.focus(); // focus the dialog, not its button: no focus ring until you press Tab
}

sentDialog.addEventListener('click', e => {
  if (e.target !== sentDialog) return; // a click on the text or the button
  const box = sentDialog.getBoundingClientRect();
  const inside = e.clientX >= box.left && e.clientX <= box.right && e.clientY >= box.top && e.clientY <= box.bottom;
  if (!inside) sentDialog.close(); // the click landed on the dark backdrop
});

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
