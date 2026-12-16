# Portfolio

My personal portfolio website as a frontend developer. It introduces me, shows my skills and my projects, quotes feedback from a teammate and lets visitors write to me. I designed and built it at the Developer Akademie, based on a Figma design.

**Visit it live:** [johannesstuschka.at](https://johannesstuschka.at/)

## Features

- Sections for hero, about me, skills, projects, testimonials and contact
- German and English, switchable at any time; the choice is remembered
- Responsive from small phones up to 4K: above 1920 × 1080 the whole page scales up evenly
- Live versions of my projects Join, Brave Fox and PollApp, each with a link to its GitHub repository
- Contact form with checks under every field and a confirmation dialog; messages go to a small mail backend
- Legal notice and privacy policy in both languages
- Keyboard focus, hover and press states for every button and link; reduced motion is respected

## Tech

HTML, CSS and JavaScript, no framework and no libraries. Fonts and icons are served from the site itself.

## Structure

```
index.html            portfolio page
legal-notice.html     legal notice
privacy-policy.html   privacy policy
css/                  styles, one file per part of the page, linked in cascade order
js/                   scripts, one file per part of the page
  scale.js            scales the page on screens larger than 1920 × 1080 (loaded before first paint)
  translations.js     German and English texts
  i18n.js             language switch
  main.js             starts everything on the portfolio page
  legal.js            starts everything on the legal pages
assets/               images, icons and fonts
Dockerfile            build for the live site (see below)
```

## Deployment

The site runs on [Railway](https://railway.com/). The Dockerfile serves this repository with Caddy and adds the live versions of my projects at build time, straight from their own repositories:

- [Join](https://github.com/johannes-stuschka/Join) under `/join/`
- [Brave Fox](https://github.com/johannes-stuschka/Brave-Fox) under `/brave-fox/`
- [PollApp](https://github.com/johannes-stuschka/PollApp) under `/pollapp/` (built with Angular during the build)

So this repository only contains the portfolio itself.

## Run locally

1. Clone the repository.
2. Open `index.html` with a local web server, e.g. the Live Server extension in VS Code.

The project links only work on the live site, because the projects are not part of this repository.
