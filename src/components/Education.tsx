"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function Education() {
  const { dict } = useLanguage();

  return (
    <section
      id="education"
      className="mx-auto max-w-5xl scroll-mt-20 px-6 py-16"
    >
      <h2 className="text-sm font-semibold uppercase tracking-widest text-indigo-500">
        {dict.education.heading}
      </h2>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {dict.educationList.map((edu) => (
          <div
            key={`${edu.school}-${edu.degree}`}
            className="rounded-xl border border-black/10 p-5 dark:border-white/15"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-semibold">{edu.degree}</h3>
              <span className="text-sm text-foreground/60">
                {edu.start} — {edu.end}
              </span>
            </div>
            <p className="text-sm text-foreground/60">
              {edu.school}
              {edu.location ? ` · ${edu.location}` : ""}
            </p>
            {edu.description && (
              <p className="mt-2 text-sm text-foreground/70">
                {edu.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
