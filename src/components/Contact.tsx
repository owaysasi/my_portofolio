"use client";

import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { useLanguage } from "@/context/LanguageContext";

export default function Contact() {
  const { dict } = useLanguage();
  const { profile } = dict;

  const links = [
    { label: "GitHub", href: profile.social.github, icon: FaGithub },
    { label: "LinkedIn", href: profile.social.linkedin, icon: FaLinkedin },
    { label: "Twitter", href: profile.social.twitter, icon: FaXTwitter },
  ].filter((link) => Boolean(link.href));

  return (
    <section
      id="contact"
      className="mx-auto max-w-5xl scroll-mt-20 px-6 py-20 text-center"
    >
      <h2 className="text-sm font-semibold uppercase tracking-widest text-indigo-500">
        {dict.contact.heading}
      </h2>
      <h3 className="mt-3 text-3xl font-bold tracking-tight">
        {dict.contact.title}
      </h3>
      <p className="mx-auto mt-3 max-w-md text-foreground/70">
        {dict.contact.subtitle}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="inline-block rounded-full bg-indigo-500 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-600"
        >
          {profile.email}
        </a>
        {profile.phone && (
          <a
            href={`tel:${profile.phone.replace(/\s+/g, "")}`}
            className="inline-block rounded-full border border-black/10 px-6 py-2.5 text-sm font-semibold transition-colors hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
          >
            {profile.phone}
          </a>
        )}
      </div>

      {links.length > 0 && (
        <div className="mt-6 flex justify-center gap-6 text-sm font-medium text-foreground/70">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-foreground"
            >
              <link.icon className="h-4 w-4" aria-hidden />
              {link.label}
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
