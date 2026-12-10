// Hero: "I am" as tall as the name + role block next to it
const heroIam = document.querySelector('.hero-iam');
const heroNameBlock = heroIam.nextElementSibling;

function fitHeroIam() {
  heroIam.style.fontSize = '';
  for (let i = 0; i < 2; i++) {
    const size = parseFloat(getComputedStyle(heroIam).fontSize);
    heroIam.style.fontSize = size * heroNameBlock.offsetHeight / heroIam.offsetHeight + 'px';
  }
}

fitHeroIam();
window.addEventListener('resize', fitHeroIam);
document.fonts.ready.then(fitHeroIam);

// Mobile menu
const menuToggle = document.querySelector('.menu-toggle');

menuToggle.addEventListener('click', () => {
  const isOpen = document.body.classList.toggle('menu-open');
  menuToggle.setAttribute('aria-expanded', isOpen);
  menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    document.body.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Language buttons (only toggles the active state for now)
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.lang-btn').forEach(b => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-pressed', b === btn);
    });
  });
});

// Testimonials slider
const testimonials = [
  { text: "Michael really kept the team together with his great organization and clear communication. We wouldn't have got this far without his commitment.", author: 'V. Schuster - Team Partner' },
  { text: '[Testimonial 2]', author: '[Name - Team Partner]' },
  { text: '[Testimonial 3]', author: '[Name - Team Partner]' },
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

function showQuote(index) {
  currentQuote = (index + testimonials.length) % testimonials.length;
  quoteText.textContent = testimonials[currentQuote].text;
  quoteAuthor.textContent = testimonials[currentQuote].author;
  renderDots();
}

document.getElementById('prevQuote').addEventListener('click', () => showQuote(currentQuote - 1));
document.getElementById('nextQuote').addEventListener('click', () => showQuote(currentQuote + 1));
dotsBox.addEventListener('click', e => {
  if (e.target.dataset.index) showQuote(Number(e.target.dataset.index));
});
renderDots();

// Contact form: button only active when everything is valid
const form = document.getElementById('contactForm');
const sendBtn = document.getElementById('sendBtn');
const fields = [form.elements.name, form.elements.email, form.elements.message];

function isFormValid() {
  return fields.every(f => f.value.trim() && f.checkValidity()) && form.elements.privacy.checked;
}

form.addEventListener('input', () => {
  sendBtn.disabled = !isFormValid();
});

fields.forEach(f => f.addEventListener('blur', () => {
  f.classList.toggle('invalid', !f.value.trim() || !f.checkValidity());
}));

form.addEventListener('submit', e => {
  e.preventDefault();
  if (!isFormValid()) return;
  // shortcut: no backend yet, the message is not sent anywhere; hook up mail sending before going live
  document.getElementById('formStatus').textContent = 'Thank you! Your message has been sent.';
  form.reset();
  sendBtn.disabled = true;
});
