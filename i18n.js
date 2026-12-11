// German texts. English is what the HTML already contains, so it needs no dictionary.
const DE = {
  'home': 'Johannes Stuschka, Startseite',
  'nav.about': 'Über mich',
  'slot.photo': 'Dein Foto',
  'slot.portrait': 'Porträt',
  'slot.quote': 'Foto',
  'hero.btn': 'Lass uns reden!',
  'hero.scroll': 'Scroll weiter',
  'about.intro': 'Ich bin Frontend-Entwickler und KI-Fan durch und durch. Am Programmieren reizt mich, wie schnell aus einer Idee etwas wird, das Leute wirklich verwenden. Mit KI geht das noch schneller. Ich arbeite jeden Tag damit, lerne damit und probiere Dinge aus, die ich vor ein paar Jahren allein kaum geschafft hätte.',
  'about.1': 'Ich wohne in Gols im Burgenland. Für das richtige Team pendle ich gern nach Wien, remote passt mir aber genauso.',
  'about.2': 'Neben dem Kurs baue ich eigene KI-Projekte: eine Lern-App mit Spaced Repetition, einen Dienstplaner mit KI-Agent und Tools, die KI-Assistenten mit Alltags-Apps verbinden.',
  'about.3': 'An der Developer Akademie mochte ich die Gruppenprojekte am liebsten, zum Beispiel Join. Probleme gemeinsam zu knacken macht mir Spaß, und KI-Tools gehören bei mir einfach dazu.',
  'skills.learning': 'Immer am<br>Lernen',
  'skills.title': 'Meine Skills <span class="line" aria-hidden="true"></span>',
  'skills.text': 'Mit diesen Werkzeugen habe ich in meinen Projekten gearbeitet, von HTML, CSS und JavaScript bis zu TypeScript, Angular und Supabase.',
  'skills.cta': 'Dir fehlt <span class="accent">ein bestimmter Skill</span>?',
  'skills.more': 'Ich lerne schnell dazu, und bei allem rund um KI bin ich sofort dabei. Sag mir, was du brauchst, dann arbeite ich mich ein.',
  'skills.btn': 'Schreib mir',
  'portfolio.intro': 'Ein paar meiner Projekte. Klick auf einen Bildschirm, dann siehst du den Code auf GitHub.',
  'p.join': 'Ein Kanban-Board, das wir im Team gebaut haben. Aufgaben zwischen Spalten verschieben, Kontakte und Kategorien zuweisen und auf einen Blick sehen, wo was steht.',
  'p.fox': 'Ein Jump-and-Run in objektorientiertem JavaScript. Der Fuchs rettet seine Entenfreunde, sammelt Beeren und vertreibt die Jäger aus dem Wald.',
  'p.poll': 'Umfragen anlegen, abstimmen und zuschauen, wie sich das Ergebnis live ändert. Supabase Realtime schickt neue Umfragen und Stimmen sofort an jeden offenen Browser.',
  'p.memory': 'Memory für zwei Personen mit vier Themen und drei Spielfeldgrößen, geschrieben in TypeScript und SCSS.',
  'p.pokedex': 'Ein Pokédex auf Basis der PokéAPI: Pokémon laden, suchen und mit ihren Typen und Werten durchblättern.',
  'open': name => `${name} auf GitHub öffnen`,
  'shot': name => `Screenshot von ${name}`,
  'testimonials': 'Referenzen',
  'prev': 'Zurück',
  'next': 'Weiter',
  'contact.title': '<span class="line" aria-hidden="true"></span>Kontakt',
  'contact.h3': 'Du hast eine Aufgabe für mich?',
  'contact.text': 'Ich suche eine Stelle als Frontend-Entwickler, am liebsten in einem Team, das mit KI arbeitet. Ich schreibe sauberen Code, bin neugierig und bleibe dran, bis es läuft. Erzähl mir von deinem Projekt.',
  'contact.cta': 'Du suchst einen Frontend-Entwickler? <a href="#contact" class="bold">Melde dich!</a>',
  'form.name': 'Dein Name',
  'form.email': 'Deine E-Mail',
  'form.message': 'Deine Nachricht',
  'form.privacy': 'Ich habe die <a href="#" class="accent">Datenschutzerklärung</a> gelesen und stimme der beschriebenen Verarbeitung meiner Daten zu.',
  'form.send': 'Nachricht senden :)',
  'form.sent': 'Danke! Deine Nachricht wurde gesendet.',
  'totop': 'Nach oben',
  'menu.open': 'Menü öffnen',
  'menu.close': 'Menü schließen',
  'quote.partner': 'Teampartner',
  'legal': 'Impressum',
  'legal.title': 'Impressum | Johannes Stuschka',
  'legal.back': '&larr; Zurück zum Portfolio',
  'legal.sub': 'Impressum und Offenlegung gemäß § 5 ECG und § 25 MedienG (Österreich)',
  'legal.owner': 'Websitebetreiber und Medieninhaber',
  'legal.address': 'Johannes Stuschka<br>\n      Untere Hauptstraße 61<br>\n      7122 Gols<br>\n      Burgenland, Österreich',
  'legal.contact': 'Kontakt',
  'legal.phone': 'Telefon: <a href="tel:+4369919297707">+43 699 1929 7707</a><br>\n      E-Mail: <a href="mailto:johannes.stuschka@icloud.com">johannes.stuschka@icloud.com</a>',
  'legal.purposeH': 'Zweck dieser Website',
  'legal.purpose': 'Das ist das private Portfolio von Johannes Stuschka. Er zeigt hier seine Projekte als Frontend-Entwickler, und Arbeitgeber oder Auftraggeber können ihn darüber erreichen.',
  'legal.contentH': 'Haftung für Inhalte',
  'legal.content': 'Die Inhalte dieser Website wurden mit großer Sorgfalt erstellt. Für ihre Richtigkeit, Vollständigkeit und Aktualität kann jedoch keine Gewähr übernommen werden.',
  'legal.linksH': 'Haftung für Links',
  'legal.links': 'Diese Website enthält Links zu externen Websites, zum Beispiel zu GitHub. Für deren Inhalte sind ausschließlich die jeweiligen Betreiber verantwortlich. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Werden solche bekannt, wird der Link umgehend entfernt.',
  'legal.copyH': 'Urheberrecht',
  'legal.copy': 'Texte, Bilder und Code dieser Website stammen von Johannes Stuschka, sofern nicht anders angegeben. Die Logos der Werkzeuge sind Marken ihrer jeweiligen Inhaber und werden über die Open-Source-Bibliothek Devicon angezeigt.',
};

// English texts that only exist in script.js
const EN = {
  'form.sent': 'Thank you! Your message has been sent.',
  'menu.open': 'Open menu',
  'menu.close': 'Close menu',
  'quote.partner': 'Team Partner',
};

let lang = localStorage.getItem('lang') === 'de' ? 'de' : 'en';
const original = new Map(); // element -> its English HTML and attributes

function t(key) {
  return (lang === 'de' ? DE[key] : EN[key]) ?? key;
}

function lookup(spec) {
  const [key, arg] = spec.split('|');
  const value = DE[key];
  return typeof value === 'function' ? value(arg) : value;
}

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n], [data-i18n-attr]').forEach(el => {
    if (!original.has(el)) {
      const attrs = {};
      (el.dataset.i18nAttr || '').split(';').filter(Boolean).forEach(pair => {
        const name = pair.split(':')[0];
        attrs[name] = el.getAttribute(name);
      });
      original.set(el, { html: el.innerHTML, attrs });
    }
    const en = original.get(el);
    if (el.dataset.i18n) el.innerHTML = lang === 'de' ? DE[el.dataset.i18n] : en.html;
    (el.dataset.i18nAttr || '').split(';').filter(Boolean).forEach(pair => {
      const [name, spec] = pair.split(':');
      el.setAttribute(name, lang === 'de' ? lookup(spec) : en.attrs[name]);
    });
  });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const active = btn.textContent.trim().toLowerCase() === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active);
  });
  document.dispatchEvent(new Event('langchange'));
}

function setLang(next) {
  lang = next;
  localStorage.setItem('lang', lang);
  applyLang();
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => setLang(btn.textContent.trim().toLowerCase()));
});

applyLang();
