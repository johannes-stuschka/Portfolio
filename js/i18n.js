// Language switch (all pages): the German texts come from translations.js, English is what the HTML contains

let lang = localStorage.getItem('lang') === 'de' ? 'de' : 'en';
const original = new Map(); // element -> its English HTML and attributes

/**
 * Text for a key in the current language; English falls back to the key itself.
 * @param {string} key - i18n key.
 * @returns {string} The text.
 */
function t(key) {
  return (lang === 'de' ? DE[key] : EN[key]) ?? key;
}

/**
 * German text for a data-i18n-attr spec like "key" or "key|argument".
 * @param {string} spec - Key, optionally followed by | and an argument for function entries.
 * @returns {string} The German text.
 */
function lookup(spec) {
  const [key, arg] = spec.split('|');
  const value = DE[key];
  return typeof value === 'function' ? value(arg) : value;
}

/**
 * The name:spec pairs of an element's data-i18n-attr.
 * @param {HTMLElement} el - Translated element.
 * @returns {string[][]} List of [name, spec].
 */
function attrPairs(el) {
  return (el.dataset.i18nAttr || '').split(';').filter(Boolean).map(pair => pair.split(':'));
}

/**
 * Stores the English HTML and attributes of an element before it is translated for the first time.
 * @param {HTMLElement} el - Translated element.
 */
function rememberOriginal(el) {
  const attrs = {};
  attrPairs(el).forEach(([name]) => { attrs[name] = el.getAttribute(name); });
  original.set(el, { html: el.innerHTML, attrs });
}

/**
 * Sets the HTML and attributes of one element to the current language.
 * @param {HTMLElement} el - Element with data-i18n or data-i18n-attr.
 */
function translateEl(el) {
  if (!original.has(el)) rememberOriginal(el);
  const en = original.get(el);
  if (el.dataset.i18n) el.innerHTML = lang === 'de' ? DE[el.dataset.i18n] : en.html;
  attrPairs(el).forEach(([name, spec]) => {
    el.setAttribute(name, lang === 'de' ? lookup(spec) : en.attrs[name]);
  });
}

/**
 * Marks the language button of the current language.
 * @param {HTMLElement} btn - A DE / EN button.
 */
function markLangButton(btn) {
  const active = btn.textContent.trim().toLowerCase() === lang;
  btn.classList.toggle('active', active);
  btn.setAttribute('aria-pressed', active);
}

/**
 * Translates the whole page to the current language and announces it with a langchange event.
 */
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n], [data-i18n-attr]').forEach(translateEl);
  document.querySelectorAll('.lang-btn').forEach(markLangButton);
  document.dispatchEvent(new Event('langchange'));
}

/**
 * Switches the language, stores it and translates the page.
 * @param {string} next - 'de' or 'en'.
 */
function setLang(next) {
  lang = next;
  localStorage.setItem('lang', lang);
  applyLang();
}

/**
 * Wires up the DE / EN buttons and translates the page to the stored language.
 */
function initLanguage() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.textContent.trim().toLowerCase()));
  });
  applyLang();
}
