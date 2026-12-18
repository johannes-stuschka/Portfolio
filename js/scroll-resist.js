// Resistance between sections (mouse wheel and trackpad): a gentle scroll only pulls the page a little
// and it springs back; a firm scroll pushes through and the page glides to the next section, aligned exactly.
// Sections taller than the screen (portfolio, contact) scroll freely, but the page stops exactly at the next section
// instead of overshooting it. Touch and keys keep the glide of scroll-snap.js; nothing of this with reduced motion.
const RESIST_PUSH = 150;   // wheel distance in px that pushes through to the next section (a mouse: two notches)
const RESIST_MEMORY = 800; // ms over which a pull is forgotten, so two slower notches still push through
const RESIST_MAX = 64;     // how far the page gives way at most, in px
const RESIST_RELEASE = 260; // ms without wheel after which a pull that did not push through springs back
const GLIDE_MS = 800;
const pullTargets = [document.querySelector('main'), document.querySelector('.footer')];
let pull = 0;
let lastPullAt = 0;
let releaseTimer;
let gliding = false;
let quietUntilPause = false; // after a glide: ignore the trackpad's momentum until the wheel pauses
let quietTimer;

/**
 * All snap points, page end included, in order.
 * @returns {number[]} Scroll positions.
 */
function resistStops() {
  const maxScroll = document.documentElement.scrollHeight - innerHeight;
  return [...new Set([...progressStops, maxScroll].map(Math.round))].sort((a, b) => a - b);
}

/**
 * Next stop from y in a direction.
 * @param {number} y - Scroll position.
 * @param {number} dir - 1 down, -1 up.
 * @returns {number|undefined} Stop.
 */
function stopAhead(y, dir) {
  const stops = resistStops();
  return dir > 0 ? stops.find(s => s > y + 1) : [...stops].reverse().find(s => s < y - 1);
}

/**
 * Ignores the wheel until it has paused for a moment: the trackpad keeps sending its momentum after a push.
 */
function quietWheel() {
  quietUntilPause = true;
  clearTimeout(quietTimer);
  quietTimer = setTimeout(() => { quietUntilPause = false; }, 220);
}

/**
 * Shifts the page by the pull, with a soft limit: the further the pull, the less it gives way.
 * @param {number} px - Pull in px, + down, - up.
 * @param {boolean} [spring] - true lets it spring back smoothly.
 */
function showPull(px, spring = false) {
  const offset = -Math.sign(px) * RESIST_MAX * (1 - Math.exp(-Math.abs(px) / 220));
  pullTargets.forEach(el => {
    el.style.transition = spring ? 'translate .45s cubic-bezier(.34, 1.56, .64, 1)' : 'none';
    el.style.translate = offset ? `0 ${offset.toFixed(1)}px` : '';
  });
}

/**
 * Springs the page back when a pull did not push through (the pull itself fades over RESIST_MEMORY).
 */
function releasePull() {
  showPull(0, true);
}

/**
 * Glides to a scroll position with an ease-in-out curve, then waits for the wheel to pause.
 * @param {number} target - Scroll position.
 */
function glideTo(target) {
  const start = scrollY, distance = target - start, began = performance.now();
  gliding = true;
  pull = 0;
  showPull(0, true);
  const step = now => {
    const t = Math.min(1, (now - began) / GLIDE_MS);
    const eased = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    scrollTo({ top: start + distance * eased, behavior: 'instant' });
    if (t < 1) requestAnimationFrame(step);
    else { gliding = false; quietWheel(); }
  };
  requestAnimationFrame(step);
}

/**
 * True while the wheel scrolls something inside the page, like the message field.
 * @param {WheelEvent} event - Wheel event.
 * @returns {boolean} Whether to leave the event alone.
 */
function wheelsInner(event) {
  const box = event.target.closest('textarea, [data-scroll-inside]');
  if (!box) return false;
  return event.deltaY > 0 ? box.scrollTop + box.clientHeight < box.scrollHeight : box.scrollTop > 0;
}

/**
 * Turns wheel movement into resistance, a push through, or free scrolling inside tall sections.
 * @param {WheelEvent} event - Wheel event.
 */
function resistWheel(event) {
  if (reducedMotion.matches || event.ctrlKey || wheelsInner(event) || document.documentElement.dataset.snap === 'css') return;
  const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
  if (!delta) return;
  if (gliding || quietUntilPause) {
    event.preventDefault();
    if (!gliding) quietWheel();
    return;
  }
  const dir = Math.sign(delta), y = scrollY;
  const ahead = stopAhead(y, dir);
  if (ahead === undefined) return; // top or end of the page
  const behind = stopAhead(ahead, -dir) ?? 0;
  const tall = Math.abs(ahead - behind) > innerHeight * SNAP_FIT;
  if (tall && Math.abs(ahead - y) > Math.abs(delta)) return; // inside a tall section: scroll freely
  event.preventDefault();
  if (tall) { // the wheel would run past the next section: stop exactly on it
    scrollTo({ top: ahead, behavior: 'instant' });
    quietWheel();
    return;
  }
  const now = performance.now();
  pull = Math.sign(pull) === dir ? pull * Math.exp(-(now - lastPullAt) / RESIST_MEMORY) : 0;
  lastPullAt = now;
  pull += delta;
  if (Math.abs(pull) >= RESIST_PUSH) { glideTo(ahead); return; }
  showPull(pull);
  clearTimeout(releaseTimer);
  releaseTimer = setTimeout(releasePull, RESIST_RELEASE);
}

/**
 * Takes over the mouse wheel and trackpad.
 */
function initScrollResist() {
  addEventListener('wheel', resistWheel, { passive: false });
}
