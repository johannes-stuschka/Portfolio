// Menu: the section in the middle of the screen gets the active look (green text, line under it),
// and on phones the menu opens from the burger button
const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
const menuToggle = document.querySelector('.menu-toggle');
// On phones the menu sits right after the header instead of inside it: Safari on iPhone stalls ~300 ms
// before every fade of a fixed menu inside the fixed header, so the menu popped in instead of fading
const nav = document.getElementById('nav');
const phoneLayout = matchMedia('(max-width: 768px)');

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

/**
 * Puts the menu after the header on phones, after the toggle button otherwise.
 */
function placeNav() {
  if (phoneLayout.matches) document.querySelector('.header').after(nav);
  else menuToggle.after(nav);
}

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

/**
 * Gives the burger button the label for its current state in the current language.
 */
function labelMenuToggle() {
  menuToggle.setAttribute('aria-label', t(document.body.classList.contains('menu-open') ? 'menu.close' : 'menu.open'));
}

/**
 * Watches which section is in the middle of the screen.
 */
function initActiveNav() {
  const navObserver = new IntersectionObserver(markActiveNav, { rootMargin: '-50% 0px -50% 0px' });
  navLinks.forEach(a => navObserver.observe(document.querySelector(a.getAttribute('href'))));
}

/**
 * Labels the burger button, places the menu for the current layout and wires up opening and closing.
 */
function initMenu() {
  menuToggle.setAttribute('aria-label', t('menu.open'));
  phoneLayout.addEventListener('change', placeNav);
  placeNav();
  menuToggle.addEventListener('click', toggleMenu);
  document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('langchange', labelMenuToggle);
}
