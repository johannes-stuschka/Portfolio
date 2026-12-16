// German texts. English is what the HTML already contains, so it needs no dictionary.
const DE = {
  'home': 'Johannes Stuschka, Startseite',
  'nav.about': 'Über mich',
  'nav.contact': 'Kontakt',
  'hero.iam': 'Ich bin',
  'hero.role': 'FRONTEND-ENTWICKLER',
  'hero.btn': 'Sag Hallo :)',
  'hero.scroll': 'Scroll weiter',
  'about.intro': 'Ich bin Frontend-Entwickler. Am Programmieren reizt mich, wie aus einer Idee etwas wird, das Leute wirklich verwenden. KI-Tools setze ich dabei bewusst ein, als ein Werkzeug von vielen. Was am Ende im Projekt landet, verstehe und prüfe ich selbst.',
  'about.1': 'Ich wohne in Gols im Burgenland. Für das richtige Team pendle ich gern nach Wien, remote passt mir aber genauso.',
  'about.2': 'Neben dem Kurs arbeite ich an eigenen Projekten: einer Lern-App mit Spaced Repetition, einem Dienstplaner und kleinen Tools, die KI-Assistenten mit Alltags-Apps verbinden.',
  'about.3': 'An der Developer Akademie mochte ich die Gruppenprojekte am liebsten, zum Beispiel Join. Probleme gemeinsam zu knacken macht mir Spaß.',
  'skills.learning': 'Immer am<br>Lernen',
  'skills.tip': 'Besonders gern lerne ich gerade',
  'skills.title': 'Meine Skills <span class="line" aria-hidden="true"></span>',
  'skills.text': 'Mit diesen Werkzeugen habe ich in meinen Projekten gearbeitet, von HTML, CSS und JavaScript bis zu TypeScript, Angular, Supabase und Firebase.',
  'skills.cta': 'Dir fehlt <span class="accent">ein bestimmter Skill</span>?',
  'skills.more': 'Ich lerne schnell dazu und arbeite mich gern in neue Themen ein. Sag mir, was du brauchst.',
  'skills.btn': 'Wunsch-Skill nennen',
  'portfolio.intro': 'Ein paar meiner Projekte. Klick auf einen Bildschirm, dann kannst du das Projekt live ausprobieren.',
  'p.join': 'Ein Kanban-Board, das wir im Team gebaut haben. Aufgaben zwischen Spalten verschieben, Kontakte und Kategorien zuweisen und auf einen Blick sehen, wo was steht. Von mir stammen Login, Add Task und Kontakte samt Untermenüs, dazu die Anbindung an die Datenbank. Knifflige Fehler haben wir gemeinsam gelöst.',
  'p.live': 'Live testen',
  'p.fox': 'Ein Jump-and-Run in objektorientiertem JavaScript, das ich allein gebaut habe. Der Fuchs rettet seine Entenfreunde, sammelt Beeren und vertreibt die Jäger aus dem Wald.',
  'p.poll': 'Umfragen anlegen, abstimmen und zuschauen, wie sich das Ergebnis live ändert. Supabase Realtime schickt neue Umfragen und Stimmen sofort an jeden offenen Browser. Die App habe ich allein gebaut.',
  'open': name => `${name} live ausprobieren`,
  'shot': name => `Screenshot von ${name}`,
  'testimonials': 'Referenzen',
  'prev': 'Zurück',
  'next': 'Weiter',
  'contact.title': '<span class="line" aria-hidden="true"></span>Kontakt',
  'contact.h3': 'Du hast eine Aufgabe für mich?',
  'contact.text': 'Gerade suche ich eine Stelle als Frontend-Entwickler. Sauberer Code ist mir wichtig, ich bin neugierig und bleibe dran, bis es läuft. Mit neuen Tools werde ich schnell warm. Erzähl mir von deinem Projekt.',
  'contact.cta': 'Du suchst einen Frontend-Entwickler? <a href="#contact" class="bold">Melde dich!</a>',
  'form.name': 'Dein Name',
  'form.email': 'Deine E-Mail',
  'form.message': 'Deine Nachricht',
  'form.privacy': 'Ich habe die <a href="privacy-policy.html" class="accent">Datenschutzerklärung</a> gelesen und stimme der beschriebenen Verarbeitung meiner Daten zu.',
  'form.send': 'Nachricht senden',
  'form.sent': 'Gesendet',
  'form.sending': 'Wird gesendet …',
  'form.error': 'Das hat leider nicht geklappt. Schreibe mir bitte direkt an <a href="mailto:johannes.stuschka@icloud.com">johannes.stuschka@icloud.com</a>.',
  'form.tooMany': 'Du hast gerade mehrere Nachrichten geschickt. Probiere es bitte später noch einmal.',
  'err.nameRequired': 'Bitte gib deinen Namen ein.',
  'err.nameShort': 'Der Name braucht mindestens 2 Zeichen.',
  'err.nameChars': 'Bitte nur Buchstaben und Bindestriche verwenden.',
  'err.emailRequired': 'Bitte gib deine E-Mail-Adresse ein.',
  'err.emailInvalid': 'Bitte prüfe deine E-Mail-Adresse, z. B. name@firma.at',
  'err.messageRequired': 'Bitte schreibe mir eine Nachricht.',
  'err.messageShort': 'Die Nachricht braucht mindestens 10 Zeichen.',
  'err.privacy': 'Bitte bestätige die Datenschutzerklärung.',
  'totop': 'Nach oben',
  'menu.open': 'Menü öffnen',
  'menu.close': 'Menü schließen',
  'legal': 'Impressum',
  'privacy': 'Datenschutz',
  'legalNav': 'Rechtliches',
  'legal.title': 'Impressum | Johannes Stuschka',
  'legal.back': '&larr; Zurück zum Portfolio',
  'legal.backTo': '&larr; Zurück zu ',
  'legal.copyFox': 'Brave Fox: Die Sprites stammen aus kostenlosen Pixel-Art-Asset-Paketen. Die Schrift „Press Start 2P“ stammt von CodeMan38 (SIL Open Font License). Sounds und Musik sind selbst gemachte Chiptune-Sounds.',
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
  'legal.copy': 'Texte, Bilder und Code dieser Website stammen von Johannes Stuschka, sofern nicht anders angegeben. Die Logos der Werkzeuge sind Marken ihrer jeweiligen Inhaber und werden über die Open-Source-Bibliotheken Devicon und Simple Icons angezeigt.',
  'pp.title': 'Datenschutzerklärung | Johannes Stuschka',
  'pp.h1': 'Datenschutz&shy;erklärung',
  'pp.sub': 'Informationen nach Art. 13 DSGVO und dem österreichischen Datenschutzgesetz (DSG)',
  'pp.controller': 'Verantwortlicher',
  'pp.overviewH': 'Auf einen Blick',
  'pp.overview': 'Diese Website ist mein persönliches Portfolio. Sie setzt keine Cookies, verwendet keine Analyse- oder Tracking-Tools und lädt nichts von anderen Anbietern nach. Ausnahme sind die Live-Versionen meiner Projekte Join und PollApp, siehe unten. Personenbezogene Daten fallen nur an, wenn du die Seite aufrufst, wenn du mir schreibst und wenn du eines meiner Projekte ausprobierst. Was dabei genau passiert, steht hier.',
  'pp.hostingH': 'Hosting und Server-Logfiles',
  'pp.hosting': 'Diese Website wird bei Railway Corporation, 548 Market St PMB 68956, San Francisco, CA 94104, USA, auf Servern in der EU-Region gehostet. Bei jedem Aufruf verarbeitet der Server automatisch Daten, die dein Browser mitschickt: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Referrer sowie Browser und Betriebssystem. Das ist nötig, um die Seite auszuliefern und sicher zu betreiben. Rechtsgrundlage ist mein berechtigtes Interesse daran (Art. 6 Abs. 1 lit. f DSGVO). Railway ist ein US-Unternehmen und gibt an, Daten hauptsächlich in den USA zu verarbeiten. Deine Daten können daher auch in die USA übermittelt werden. Mehr dazu in der <a href="https://railway.com/legal/privacy" target="_blank" rel="noopener">Datenschutzerklärung von Railway</a>. Die Logfiles werden nach 90 Tagen gelöscht.',
  'pp.contactH': 'Kontaktformular und E-Mail',
  'pp.contactText': 'Wenn du mir über das Kontaktformular oder per E-Mail schreibst, verarbeite ich deinen Namen, deine E-Mail-Adresse und deine Nachricht, um dir zu antworten. Rechtsgrundlage ist deine Einwilligung, die du mit dem Häkchen im Formular gibst (Art. 6 Abs. 1 lit. a DSGVO), und bei Anfragen zu einer Zusammenarbeit auch die Anbahnung eines Vertrags (Art. 6 Abs. 1 lit. b DSGVO). Nachrichten aus dem Formular gehen an einen kleinen Server von mir bei Railway (EU-Region). Er speichert sie nicht, sondern schickt sie sofort über mein iCloud-Mail-Konto (Apple Distribution International Ltd., Irland) als E-Mail an mich weiter. Damit niemand das Formular für Massenversand missbraucht, merkt sich der Server deine IP-Adresse kurz im Arbeitsspeicher, längstens bis zum Ende des Tages. Ich gebe deine Daten nicht an Dritte weiter und lösche sie, sobald deine Anfrage erledigt ist und keine gesetzliche Aufbewahrungspflicht besteht. Deine Einwilligung kannst du jederzeit per E-Mail widerrufen.',
  'pp.projectsH': 'Live-Versionen meiner Projekte',
  'pp.projects': 'Auf dieser Website laufen Live-Versionen von drei Projekten zum Ausprobieren: Join (/join/), Brave Fox (/brave-fox/) und PollApp (/pollapp/). Brave Fox läuft komplett in deinem Browser und speichert nur deine Sound-Einstellung (an oder aus) im Local Storage.',
  'pp.join': 'Join speichert seine Daten in einer Firebase Realtime Database von Google auf Servern in Belgien (Region europe-west1). Wenn du Join benutzt, verbindet sich dein Browser direkt mit Firebase, dabei wird deine IP-Adresse verarbeitet. Gespeichert wird alles, was du einträgst: Aufgaben, Kontakte und bei einer Registrierung dein Name, deine E-Mail-Adresse und dein Passwort. Join ist ein Lernprojekt: Das Passwort wird unverschlüsselt gespeichert, und die Daten sind nicht vor dem Zugriff anderer geschützt. Nutze deshalb bitte den Gast-Login oder erfundene Daten und nie ein echtes Passwort. Damit du eingeloggt bleibst, speichert dein Browser Name und E-Mail-Adresse des angemeldeten Kontos im Local Storage. Rechtsgrundlage für die Verbindung ist mein berechtigtes Interesse, meine Projekte funktionsfähig zu zeigen (Art. 6 Abs. 1 lit. f DSGVO), für Daten, die du selbst einträgst, deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Google ist ein US-Unternehmen, deine Daten können daher auch in die USA übermittelt werden. Mehr dazu in der <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Datenschutzerklärung von Google</a>. Schreib mir, wenn ich deine Daten löschen soll.',
  'pp.poll': 'PollApp speichert Umfragen und Stimmen in einer Datenbank von Supabase, Inc. auf Servern in der EU. Wenn du PollApp benutzt, verbindet sich dein Browser direkt mit Supabase, dabei wird deine IP-Adresse verarbeitet. Umfragen und Stimmen werden ohne Namen gespeichert. Bitte schreib keine persönlichen Daten in Umfragen. Damit du nicht doppelt abstimmst, merkt sich dein Browser im Local Storage, bei welchen Umfragen du schon abgestimmt hast. Rechtsgrundlage ist mein berechtigtes Interesse, meine Projekte funktionsfähig zu zeigen (Art. 6 Abs. 1 lit. f DSGVO). Supabase ist ein US-Unternehmen, deine Daten können daher auch in die USA übermittelt werden. Mehr dazu in der <a href="https://supabase.com/privacy" target="_blank" rel="noopener">Datenschutzerklärung von Supabase</a>.',
  'pp.storageH': 'Sprachwahl im Browser',
  'pp.storage': 'Damit deine Sprachwahl (DE oder EN) beim nächsten Besuch erhalten bleibt, speichert dein Browser sie lokal im sogenannten Local Storage (Eintrag „lang“). Dieser Wert bleibt auf deinem Gerät, wird nicht an mich übertragen und lässt sich jederzeit in den Browser-Einstellungen löschen. Gespeichert wird er nur, weil du die Sprache selbst umstellst (§ 165 Abs. 3 TKG 2021).',
  'pp.linksH': 'Links zu anderen Websites',
  'pp.links': 'Diese Website verlinkt auf GitHub und LinkedIn. Diese Seiten werden erst geladen, wenn du einen Link anklickst. Ab dann gelten die Datenschutzbestimmungen des jeweiligen Anbieters.',
  'pp.rightsH': 'Deine Rechte',
  'pp.rights': 'Du hast das Recht auf Auskunft über deine gespeicherten Daten, auf Berichtigung, Löschung und Einschränkung der Verarbeitung, auf Datenübertragbarkeit und auf Widerspruch gegen die Verarbeitung (Art. 15 bis 21 DSGVO). Eine erteilte Einwilligung kannst du jederzeit mit Wirkung für die Zukunft widerrufen. Schreib mir dafür einfach an die oben genannte E-Mail-Adresse.',
  'pp.complaintH': 'Beschwerde bei der Datenschutzbehörde',
  'pp.complaint': 'Wenn du meinst, dass die Verarbeitung deiner Daten gegen das Datenschutzrecht verstößt, kannst du dich bei der Österreichischen Datenschutzbehörde beschweren: Barichgasse 40–42, 1030 Wien, <a href="mailto:dsb@dsb.gv.at">dsb@dsb.gv.at</a>, <a href="https://www.dsb.gv.at" target="_blank" rel="noopener">www.dsb.gv.at</a>.',
  'pp.date': 'Stand: Dezember 2026',
};

// English texts that only exist in script.js
const EN = {
  'form.send': 'Send message',
  'form.sent': 'Sent',
  'form.sending': 'Sending …',
  'form.error': 'Sorry, that didn\'t work. Please email me directly at <a href="mailto:johannes.stuschka@icloud.com">johannes.stuschka@icloud.com</a>.',
  'form.tooMany': 'You\'ve just sent several messages. Please try again later.',
  'err.nameRequired': 'Please enter your name.',
  'err.nameShort': 'Your name needs at least 2 characters.',
  'err.nameChars': 'Please use only letters and hyphens.',
  'err.emailRequired': 'Please enter your email address.',
  'err.emailInvalid': 'Please check your email address, e.g. you@mail.com',
  'err.messageRequired': 'Please write me a message.',
  'err.messageShort': 'Your message needs at least 10 characters.',
  'err.privacy': 'Please confirm the privacy policy.',
  'menu.open': 'Open menu',
  'menu.close': 'Close menu',
  'legal.backTo': '&larr; Back to ',
};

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
  applyBackLink();
  document.dispatchEvent(new Event('langchange'));
}

/**
 * Returns the project folder of a same-origin referrer, e.g. "join", or "".
 * @param {string} url - Referrer URL.
 * @returns {string} Folder name or empty string.
 */
function projectOf(url) {
  const ref = url ? new URL(url, location.href) : null;
  if (!ref || ref.origin !== location.origin) return '';
  return /^\/(join|brave-fox|pollapp)\//.test(ref.pathname) ? ref.pathname.split('/')[1] : '';
}

/**
 * Remembers the project URL we came from, keeps it when hopping between legal pages, else clears it.
 */
function rememberProject() {
  const ref = document.referrer;
  const legal = /\/(legal-notice|privacy-policy)(\.html)?$/.test(ref.split(/[?#]/)[0]);
  if (projectOf(ref)) sessionStorage.setItem('backProject', ref);
  else if (!legal || new URL(ref).origin !== location.origin) sessionStorage.removeItem('backProject');
}

/**
 * Points the back link at the remembered project and names it, in the current language.
 */
function applyBackLink() {
  const link = document.querySelector('.back-link');
  const url = sessionStorage.getItem('backProject');
  if (!link || !url) return;
  const names = { join: 'Join', 'brave-fox': 'Brave Fox', pollapp: 'PollApp' };
  link.href = url;
  link.innerHTML = t('legal.backTo') + names[projectOf(url)];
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

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => setLang(btn.textContent.trim().toLowerCase()));
});

if (document.querySelector('.back-link')) rememberProject();
applyLang();

// Header (all pages): frosted and more compact once the page is scrolled
const siteHeader = document.querySelector('.header');
/**
 * Toggles the compact look of the header depending on the scroll position.
 */
const markScrolled = () => siteHeader.classList.toggle('is-scrolled', scrollY > 0);
addEventListener('scroll', markScrolled, { passive: true });
markScrolled();
