export type ExperienceEntry = {
  role: string;
  company: string;
  logo?: string;
  location?: string;
  start: string;
  end: string;
  description: string;
  highlights?: string[];
};

export type EducationEntry = {
  degree: string;
  school: string;
  location?: string;
  start: string;
  end: string;
  description?: string;
};

export type Project = {
  title: string;
  description: string;
  images: string[];
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
};

export type Dictionary = {
  nav: {
    about: string;
    experience: string;
    education: string;
    projects: string;
    contact: string;
  };
  hero: {
    greeting: string;
    ctaWork: string;
    ctaContact: string;
    resume: string;
  };
  about: {
    heading: string;
    languagesLabel: string;
  };
  experience: {
    heading: string;
  };
  education: {
    heading: string;
  };
  projects: {
    heading: string;
    subheading: string;
    live: string;
    source: string;
  };
  contact: {
    heading: string;
    title: string;
    subtitle: string;
  };
  footer: {
    builtWith: string;
  };
  profile: {
    name: string;
    title: string;
    tagline: string;
    location: string;
    email: string;
    phone: string;
    avatar: string;
    bio: string;
    resumeUrl: string;
    social: {
      github: string;
      linkedin: string;
      twitter: string;
    };
    skills: { key: string; label: string }[];
    languages: { name: string; level: string }[];
  };
  experienceList: ExperienceEntry[];
  educationList: EducationEntry[];
  projectsList: Project[];
};

export type Locale = "en" | "de";
