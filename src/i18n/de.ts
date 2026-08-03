// Diese Datei mit deinen echten Angaben ausfüllen (Deutsch).
// Siehe auch en.ts für die englische Version der Inhalte.

import type { Dictionary } from "./types";

const de: Dictionary = {
  nav: {
    about: "Über mich",
    experience: "Erfahrung",
    education: "Ausbildung",
    projects: "Projekte",
    contact: "Kontakt",
  },
  hero: {
    greeting: "Hallo, ich bin",
    ctaWork: "Meine Arbeit ansehen",
    ctaContact: "Kontakt aufnehmen",
    resume: "Lebenslauf",
  },
  about: {
    heading: "Über mich",
    languagesLabel: "Sprachen",
  },
  experience: {
    heading: "Erfahrung",
  },
  education: {
    heading: "Ausbildung",
  },
  projects: {
    heading: "Projekte",
    subheading: "Eine Auswahl der Websites und Apps, die ich entwickelt habe.",
    live: "Live-Website",
    source: "Quellcode",
  },
  contact: {
    heading: "Kontakt",
    title: "Lass uns zusammenarbeiten",
    subtitle:
      "Hast du ein Projekt im Kopf oder willst einfach nur Hallo sagen? Mein Postfach ist offen.",
  },
  footer: {
    builtWith: "Erstellt mit Next.js & Tailwind CSS.",
  },

  profile: {
    name: "Oways Othman",
    title: "Frontend-Entwickler (React.js / TypeScript)",
    tagline:
      "Frontend-Entwickler für responsive, barrierefreie React- & TypeScript-Anwendungen.",
    location: "Berlin, Deutschland",
    email: "asioways@gmail.com",
    phone: "+49 1575 0863671",
    avatar: "/images/Oways_foto.png",
    bio: `Frontend-Entwickler mit über 3 Jahren Erfahrung in der Entwicklung und
Pflege responsiver Webanwendungen in SaaS- und Enterprise-Umgebungen, mit
fundierter Praxis in React.js und TypeScript. Erfahren in der Konzeption
wiederverwendbarer, komponentenbasierter UI-Bausteine sowie in der
Anbindung an REST-APIs. Gewohnt, eng mit Design- und Entwicklungsteams
zusammenzuarbeiten, um konsistente, barrierefreie und benutzerfreundliche
Oberflächen im Rahmen von Designsystemen umzusetzen.`,
    resumeUrl: "", // TODO: Link zu einem gehosteten PDF-Lebenslauf, oder leer lassen um den Button auszublenden
    social: {
      github: "", // TODO
      linkedin: "https://linkedin.com/in/oways-othman/",
      twitter: "",
    },
    skills: [
      { key: "html5", label: "HTML5" },
      { key: "css3", label: "CSS3" },
      { key: "typescript", label: "TypeScript" },
      { key: "react", label: "React.js" },
      { key: "nextjs", label: "Next.js" },
      { key: "rest-api", label: "REST APIs" },
      { key: "git", label: "Git" },
      { key: "responsive-design", label: "Responsive Webdesign" },
      { key: "flexbox-grid", label: "CSS Flexbox & Grid" },
      { key: "component-architecture", label: "Komponentenbasierte Architektur" },
      { key: "postgresql", label: "PostgreSQL" },
      { key: "accessibility", label: "Barrierefreiheit" },
      { key: "agile", label: "Agile Entwicklung" },
    ],
    languages: [
      { name: "Arabisch", level: "Muttersprache" },
      { name: "Englisch", level: "Fließend" },
      { name: "Deutsch", level: "Konversationssicher" },
    ],
  },

  experienceList: [
    {
      role: "Fullstack-Entwickler",
      company: "Flexpress Verwaltungs GmbH",
      logo: "/images/companies/flexpress.png",
      location: "Hamburg",
      start: "06/2026",
      end: "heute",
      description:
        "Entwicklung und Pflege von Webanwendungsfunktionen im Frontend und Backend.",
      highlights: [
        "Aufbau und Integration von REST-APIs zur Anbindung von Frontend und Backend",
        "Fehleranalyse und -behebung über den gesamten Anwendungsstack hinweg",
        "Mitwirkung an Code Reviews und Einhaltung etablierter Coding-Standards",
        "Beitrag zu Performance-Verbesserungen und Abbau technischer Schulden",
        "Einsatz von KI-Tools zur Beschleunigung systematischer, repetitiver Aufgaben",
        "Verfassen klarer Zusammenfassungen technischer Änderungen für Pull Requests und Ticket-Kommentare, um Code-Details verständlich für Reviewer und Stakeholder aufzubereiten",
      ],
    },
    {
      role: "Webentwickler (Freelance)",
      company: "Bau Hochberg",
      logo: "/images/companies/bau-hochberg.jpg",
      location: "Berlin",
      start: "02/2026",
      end: "04/2026",
      description:
        "Umsetzung und Optimierung von Website-Layouts mit Fokus auf UI-Konsistenz und Usability.",
      highlights: [
        "Lieferung responsiver, visuell konsistenter Frontend-Seiten gemäß Design-Vorgaben",
        "Mitgestaltung von Design-Verbesserungen und pixelgenaue Umsetzung der Layouts",
      ],
    },
    {
      role: "Software-Entwickler",
      company: "IQVIA (MENA)",
      logo: "/images/companies/iqvia.png",
      location: "Nablus, Westjordanland",
      start: "10/2022",
      end: "09/2025",
      description:
        "Mitarbeit an nutzerorientierten Anwendungen in einem agilen Umfeld; Entwicklung responsiver, wartbarer Frontend-Funktionen.",
      highlights: [
        "Analyse komplexen Systemverhaltens über Frontend, Backend-APIs und Integrationsebenen hinweg",
        "Erhöhung der Systemzuverlässigkeit durch strukturiertes Debugging und Root-Cause-Analyse",
        "Beteiligung an Produktions-Releases inklusive operativer Absicherung im Live-Betrieb",
      ],
    },
    {
      role: "Software-Entwickler",
      company: "JustProtect",
      logo: "/images/companies/justprotect.jpg",
      location: "Nablus, Westjordanland",
      start: "04/2021",
      end: "06/2022",
      description:
        "Entwicklung und Pflege produktiver Webanwendungen in einer Enterprise-SaaS-Umgebung.",
      highlights: [
        "Integration von Backend-APIs und Beitrag zu höherer Anwendungsstabilität und Release-Qualität",
        "Verbesserung wiederverwendbarer Frontend-Komponenten mit React.js und TypeScript, Steigerung der Wiederverwendbarkeit um 20 %",
      ],
    },
  ],

  educationList: [
    {
      degree: "Fullstack Circle Course",
      school: "ReDi School of Digital Integration",
      location: "Berlin",
      start: "03/2026",
      end: "06/2026",
    },
    {
      degree: "Deutsch als Fremdsprache",
      school: "Volkshochschule Rostock",
      location: "Rostock",
      start: "03/2025",
      end: "12/2025",
    },
    {
      degree: "Web Development Bootcamp",
      school: "GSG",
      location: "Nablus, Westjordanland",
      start: "10/2020",
      end: "02/2021",
    },
    {
      degree: "Bachelor of Science, Informatik",
      school: "An-Najah National University",
      location: "Nablus, Westjordanland",
      start: "09/2011",
      end: "06/2017",
    },
  ],

  projectsList: [
    {
      title: "Convo",
      description:
        "Eine Echtzeit-Chat-Anwendung mit Kanälen, Direktnachrichten, Gruppen-Unterhaltungen, Mitgliederverwaltung, Datei- und Sprachnachrichten sowie vollständiger Hell-/Dunkel-Theme- und Sprachunterstützung.",
      images: [
        "/images/Convo/01-login-page.png",
        "/images/Convo/02-dashboard-no-channel.png",
        "/images/Convo/03-new-message-dialog.png",
        "/images/Convo/04-chat-panel-group-channel.png",
        "/images/Convo/05-add-members-dialog.png",
        "/images/Convo/06-channel-menu-dropdown.png",
        "/images/Convo/07-edit-channel-dialog.png",
        "/images/Convo/08-delete-channel-dialog.png",
        "/images/Convo/09-chat-panel-dm-channel.png",
        "/images/Convo/10-user-menu-dropdown.png",
        "/images/Convo/11-edit-profile-dialog.png",
        "/images/Convo/12-settings-dialog.png",
        "/images/Convo/13-dashboard-deutsch.png",
        "/images/Convo/14-dashboard-dark-theme.png",
      ],
      tags: ["Next.js", "TypeScript", "Rocket.Chat", "MongoDB"],
      liveUrl: "",
      repoUrl: "https://github.com/owaysasi/convo",
    },
    {
      title: "Cinemap",
      description:
        "Eine App zur Entdeckung von Filmen und Serien mit durchsuchbarem Startbereich, Trending-Titeln, detaillierten Show- und Schauspielerseiten und einem Dark-Mode-Umschalter.",
      images: [
        "/images/Cinemap/home-desktop.png",
        "/images/Cinemap/home-dark.png",
        "/images/Cinemap/movies-desktop.png",
        "/images/Cinemap/movies-dark.png",
        "/images/Cinemap/tv-desktop.png",
        "/images/Cinemap/actor-modal-desktop.png",
        "/images/Cinemap/home-mobile.png",
        "/images/Cinemap/actor-modal-mobile.png",
      ],
      tags: ["React", "TypeScript", "Vite", "TMDB API"],
      liveUrl: "",
      repoUrl: "https://github.com/owaysasi/cinemap",
    },
    {
      title: "Minesweeper",
      description:
        "Das klassische Minesweeper-Spiel neu für das Web umgesetzt, mit mehreren Schwierigkeitsgraden, Bestzeiten-Tracking, Dark Mode und Deutsch/Englisch-Unterstützung.",
      images: ["/images/Minesweeper/desktop.png", "/images/Minesweeper/mobile.png"],
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Spieleentwicklung"],
      liveUrl: "",
      repoUrl: "https://github.com/owaysasi/minesweeper-next",
    },
  ],
};

export default de;
