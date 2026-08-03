"use client";

import { useLanguage } from "@/context/LanguageContext";
import { skillIcons } from "./skillIcons";

export default function About() {
  const { dict } = useLanguage();

  return (
    <section id="about" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-16">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-indigo-500">
        {dict.about.heading}
      </h2>
      <p className="mt-4 max-w-3xl whitespace-pre-line text-lg leading-relaxed text-foreground/80">
        {dict.profile.bio}
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {dict.profile.skills.map((skill) => {
          const entry = skillIcons[skill.key];
          const Icon = entry?.icon;
          return (
            <span
              key={skill.key}
              className="flex items-center gap-1.5 rounded-full border border-black/10 px-3 py-1 text-sm text-foreground/70 dark:border-white/15"
            >
              {Icon && (
                <Icon
                  className="h-4 w-4"
                  style={{ color: entry.color }}
                  aria-hidden
                />
              )}
              {skill.label}
            </span>
          );
        })}
      </div>

      {dict.profile.languages.length > 0 && (
        <div className="mt-8">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground/50">
            {dict.about.languagesLabel}
          </h3>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-foreground/70">
            {dict.profile.languages.map((lang) => (
              <span key={lang.name}>
                {lang.name}{" "}
                <span className="text-foreground/50">({lang.level})</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
