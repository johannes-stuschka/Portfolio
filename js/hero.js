// Hero: "I am" spans exactly from the top of the J in the name to the bottom of the F in the role;
// name and role shrink together when they do not fit the screen
const hero = document.querySelector('.hero');
const heroIam = document.querySelector('.hero-iam');
const heroName = document.querySelector('.hero h1');
const heroRole = document.querySelector('.hero-role');
const heroNameBlock = document.querySelector('.hero-name');
const heroBottom = document.querySelector('.hero-bottom');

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


/**
 * Lays out hero and About band now, after the web fonts load, on resize and on every language switch.
 */
function initHeroLayout() {
  layoutHero();
  window.addEventListener('resize', layoutHero);
  document.fonts.ready.then(layoutHero);
  // the language switch changes "I am" and the role: re-fit the hero
  document.addEventListener('langchange', layoutHero);
}
