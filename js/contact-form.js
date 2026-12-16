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
// Send button: a spinning ring while the message goes out, then "Sent" with a tick for 3 seconds
const SEND_ICONS = {
  sending: '<span class="send-spinner" aria-hidden="true"></span>',
  sent: '<svg class="send-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
};
let sendState = ''; // '', 'sending' or 'sent'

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
function isFormValid() {
  return controls.every(c => !errorFor(c));
}

/**
 * Dims the send button while the form is invalid.
 */
function updateSendBtn() {
  sendBtn.setAttribute('aria-disabled', String(!isFormValid()));
}

/**
 * Marks a field as visited and shows its current problem.
 * @param {HTMLInputElement|HTMLTextAreaElement} el - Field.
 */
function checkField(el) {
  touched.add(el);
  showError(el, errorFor(el));
}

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

/**
 * Translates the messages that are already showing after a language switch.
 */
function translateErrors() {
  form.querySelectorAll('.field-error').forEach(box => { box.textContent = box.dataset.key ? t(box.dataset.key) : ''; });
}

/**
 * Wires up live validation, the language switch and sending.
 */
function initContactForm() {
  form.addEventListener('input', e => {
    if (touched.has(e.target)) showError(e.target, errorFor(e.target));
    updateSendBtn();
  });
  form.elements.privacy.addEventListener('change', () => checkField(form.elements.privacy));
  controls.forEach(c => c.addEventListener('blur', () => checkField(c)));
  // the language switch translates messages that are already showing
  document.addEventListener('langchange', translateErrors);
  // the language switch puts the plain label back into the button: show the current state again
  document.addEventListener('langchange', () => { if (sendState) renderSendBtn(); });
  form.addEventListener('submit', onSubmit);
}
