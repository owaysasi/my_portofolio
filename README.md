# Oways Othman — Portfolio

My personal portfolio site: a single-page site introducing me, my work
experience and education, and a showcase of projects I've built.

## Screenshots

**Hero / About** — light and dark mode

<p>
  <img src="docs/screenshots/hero-light.png" alt="Hero and About section in light mode" width="49%" />
  <img src="docs/screenshots/hero-dark.png" alt="Hero and About section in dark mode" width="49%" />
</p>

**Experience** — with company logos on the timeline

<img src="docs/screenshots/experience.png" alt="Experience section with company logos" width="100%" />

**Projects** — each card has a screenshot carousel and links to the repo

<img src="docs/screenshots/projects.png" alt="Projects section with screenshot carousels" width="100%" />

## Features

- **Sections**: Hero, About (bio + skills + languages), Experience (with
  company logos), Education, Projects, Contact.
- **Project carousels**: each project card cycles through multiple
  screenshots, with hover arrows (always visible on mobile) and a click
  anywhere on the card to open its GitHub repo.
- **Light / dark theme**: toggle in the navbar, persisted across visits,
  defaults to system preference.
- **English / German**: full UI and content translation via a language
  switcher in the navbar, persisted across visits.
- **Skill icons**: each technology in the About section shows its real
  brand icon (HTML5, CSS3, TypeScript, React, Next.js, Git, PostgreSQL,
  etc).

## Tech stack

- [Next.js](https://nextjs.org) (App Router) + React + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [next-themes](https://github.com/pacocoursey/next-themes) for the
  light/dark toggle
- [react-icons](https://react-icons.github.io/react-icons/) for skill and
  social icons

## Project structure

```
src/
  app/            # Next.js App Router: layout, page, icon, globals.css
  components/     # Section components (Hero, About, Experience, ...)
  context/        # LanguageContext (i18n state)
  i18n/           # en.ts / de.ts dictionaries + shared types
public/
  images/         # Profile photo, company logos, project screenshots
```

All page content (name, bio, experience, education, projects, skills)
lives in [`src/i18n/en.ts`](src/i18n/en.ts) and
[`src/i18n/de.ts`](src/i18n/de.ts) — edit those two files to update the
site's content in both languages.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

## Build

```bash
npm run build
npm start
```
