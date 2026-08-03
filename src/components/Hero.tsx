"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { dict } = useLanguage();
  const { profile } = dict;

  return (
    <section className="mx-auto flex max-w-5xl flex-col-reverse items-center gap-10 px-6 py-20 sm:py-28 md:flex-row md:justify-between">
      <div className="max-w-xl text-center md:text-left">
        <p className="text-sm font-medium text-indigo-500">
          {dict.hero.greeting} {profile.name.split(" ")[0]}
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
          {profile.title}
        </h1>
        <p className="mt-4 text-lg text-foreground/70">{profile.tagline}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
          <a
            href="#projects"
            className="rounded-full bg-indigo-500 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-600"
          >
            {dict.hero.ctaWork}
          </a>
          <a
            href="#contact"
            className="rounded-full border border-black/10 px-6 py-2.5 text-sm font-semibold transition-colors hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
          >
            {dict.hero.ctaContact}
          </a>
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-foreground/70 underline underline-offset-4 hover:text-foreground"
            >
              {dict.hero.resume}
            </a>
          )}
        </div>
      </div>

      <div className="group h-40 w-40 shrink-0 rounded-full bg-linear-to-br from-indigo-500 via-purple-500 to-cyan-400 p-1 sm:h-52 sm:w-52">
        <div className="relative h-full w-full overflow-hidden rounded-full bg-background">
          <Image
            src={profile.avatar}
            alt={profile.name}
            width={208}
            height={208}
            className="h-full w-full object-cover"
            priority
          />
          <div className="animate-photo-shine pointer-events-none absolute inset-0" />
          <div className="shine-on-hover pointer-events-none absolute inset-0" />
        </div>
      </div>
    </section>
  );
}
