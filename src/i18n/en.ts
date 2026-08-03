// Edit this file with your real information (English).
// See also de.ts for the German version of the same content.

import type { Dictionary } from "./types";

const en: Dictionary = {
  nav: {
    about: "About",
    experience: "Experience",
    education: "Education",
    projects: "Projects",
    contact: "Contact",
  },
  hero: {
    greeting: "Hi, I'm",
    ctaWork: "View my work",
    ctaContact: "Get in touch",
    resume: "Resume",
  },
  about: {
    heading: "About",
    languagesLabel: "Languages",
  },
  experience: {
    heading: "Experience",
  },
  education: {
    heading: "Education",
  },
  projects: {
    heading: "Projects",
    subheading: "A selection of websites and apps I've built.",
    live: "Live site",
    source: "Source code",
  },
  contact: {
    heading: "Contact",
    title: "Let's work together",
    subtitle: "Have a project in mind or just want to say hi? My inbox is open.",
  },
  footer: {
    builtWith: "Built with Next.js & Tailwind CSS.",
  },

  profile: {
    name: "Oways Othman",
    title: "Frontend Developer (React.js / TypeScript)",
    tagline:
      "Frontend developer building responsive, accessible React & TypeScript applications.",
    location: "Berlin, Germany",
    email: "asioways@gmail.com",
    phone: "+49 1575 0863671",
    avatar: "/images/Oways_foto.png",
    bio: `Frontend developer with 3+ years of experience building and maintaining
responsive web applications in SaaS and enterprise environments, with a
strong foundation in React.js and TypeScript. Experienced in designing
reusable, component-based UI building blocks and connecting them to REST
APIs. Used to working closely with design and engineering teams to ship
consistent, accessible, and user-friendly interfaces within established
design systems.`,
    resumeUrl: "", // TODO: link to a hosted PDF resume, or leave blank to hide the button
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
      { key: "responsive-design", label: "Responsive Web Design" },
      { key: "flexbox-grid", label: "CSS Flexbox & Grid" },
      { key: "component-architecture", label: "Component-Based Architecture" },
      { key: "postgresql", label: "PostgreSQL" },
      { key: "accessibility", label: "Accessibility" },
      { key: "agile", label: "Agile Development" },
    ],
    languages: [
      { name: "Arabic", level: "Native" },
      { name: "English", level: "Fluent" },
      { name: "German", level: "Conversational" },
    ],
  },

  experienceList: [
    {
      role: "Fullstack Developer",
      company: "Flexpress Verwaltungs GmbH",
      logo: "/images/companies/flexpress.png",
      location: "Hamburg, Germany",
      start: "06/2026",
      end: "Present",
      description:
        "Developing and maintaining web application features across the frontend and backend.",
      highlights: [
        "Built and integrated REST APIs connecting frontend and backend",
        "Diagnosed and fixed bugs across the full application stack",
        "Contributed to code reviews and upheld established coding standards",
        "Contributed to performance improvements and technical debt reduction",
        "Used AI tools to speed up systematic, repetitive tasks",
        "Wrote clear summaries of technical changes for pull requests and ticket comments, making code changes understandable for reviewers and stakeholders",
      ],
    },
    {
      role: "Web Developer (Freelance)",
      company: "Bau Hochberg",
      logo: "/images/companies/bau-hochberg.jpg",
      location: "Berlin, Germany",
      start: "02/2026",
      end: "04/2026",
      description:
        "Implemented and optimized website layouts with a focus on UI consistency and usability.",
      highlights: [
        "Delivered responsive, visually consistent frontend pages according to design specs",
        "Contributed to design improvements and pixel-accurate layout implementation",
      ],
    },
    {
      role: "Software Developer",
      company: "IQVIA (MENA)",
      logo: "/images/companies/iqvia.png",
      location: "Nablus, West Bank",
      start: "10/2022",
      end: "09/2025",
      description:
        "Contributed to user-facing applications in an agile environment, building responsive, maintainable frontend features.",
      highlights: [
        "Analyzed complex system behavior across frontend, backend APIs, and integration layers",
        "Improved system reliability through structured debugging and root-cause analysis",
        "Participated in production releases, including live operational support",
      ],
    },
    {
      role: "Software Developer",
      company: "JustProtect",
      logo: "/images/companies/justprotect.jpg",
      location: "Nablus, West Bank",
      start: "04/2021",
      end: "06/2022",
      description:
        "Developed and maintained production web applications in an enterprise SaaS environment.",
      highlights: [
        "Integrated backend APIs, contributing to greater application stability and release quality",
        "Improved reusable frontend components with React.js and TypeScript, increasing reusability by 20%",
      ],
    },
  ],

  educationList: [
    {
      degree: "Fullstack Circle Course",
      school: "ReDi School of Digital Integration",
      location: "Berlin, Germany",
      start: "03/2026",
      end: "06/2026",
    },
    {
      degree: "German as a Foreign Language",
      school: "Volkshochschule Rostock",
      location: "Rostock, Germany",
      start: "03/2025",
      end: "12/2025",
    },
    {
      degree: "Web Development Bootcamp",
      school: "GSG",
      location: "Nablus, West Bank",
      start: "10/2020",
      end: "02/2021",
    },
    {
      degree: "Bachelor of Science, Computer Science",
      school: "An-Najah National University",
      location: "Nablus, West Bank",
      start: "09/2011",
      end: "06/2017",
    },
  ],

  projectsList: [
    {
      title: "Convo",
      description:
        "A real-time chat application with channels, direct messages, group conversations, member management, file and voice messages, and full light/dark theme and language support.",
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
        "A movie and TV show discovery app with a browsable home feed, trending titles, detailed show and actor pages, and a dark mode toggle.",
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
        "The classic Minesweeper game rebuilt for the web, with multiple difficulty levels, best-time tracking, dark mode, and English/German language support.",
      images: ["/images/Minesweeper/desktop.png", "/images/Minesweeper/mobile.png"],
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Game Dev"],
      liveUrl: "",
      repoUrl: "https://github.com/owaysasi/minesweeper-next",
    },
  ],
};

export default en;
