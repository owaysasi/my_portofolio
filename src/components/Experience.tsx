"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function Experience() {
  const { dict } = useLanguage();

  return (
    <section
      id="experience"
      className="mx-auto max-w-5xl scroll-mt-20 px-6 py-16"
    >
      <h2 className="text-sm font-semibold uppercase tracking-widest text-indigo-500">
        {dict.experience.heading}
      </h2>

      <ol className="mt-8 space-y-10 border-l border-black/10 pl-6 dark:border-white/15">
        {dict.experienceList.map((job) => (
          <li key={`${job.company}-${job.role}`} className="relative">
            <span className="absolute -left-11 top-0 flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-black/10 bg-white dark:border-white/15">
              {job.logo ? (
                <Image
                  src={job.logo}
                  alt={job.company}
                  width={40}
                  height={40}
                  className="h-full w-full object-contain p-1"
                />
              ) : (
                <span className="h-3 w-3 rounded-full bg-indigo-500" />
              )}
            </span>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold">
                {job.role} · {job.company}
              </h3>
              <span className="text-sm text-foreground/60">
                {job.start} — {job.end}
              </span>
            </div>
            {job.location && (
              <p className="text-sm text-foreground/50">{job.location}</p>
            )}
            <p className="mt-2 text-foreground/80">{job.description}</p>
            {job.highlights && job.highlights.length > 0 && (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-foreground/70">
                {job.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
