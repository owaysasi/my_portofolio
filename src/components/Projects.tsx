"use client";

import { useLanguage } from "@/context/LanguageContext";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const { dict } = useLanguage();

  return (
    <section id="projects" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-16">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-indigo-500">
        {dict.projects.heading}
      </h2>
      <p className="mt-2 max-w-2xl text-foreground/70">
        {dict.projects.subheading}
      </p>

      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        {dict.projectsList.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            liveLabel={dict.projects.live}
            sourceLabel={dict.projects.source}
          />
        ))}
      </div>
    </section>
  );
}
