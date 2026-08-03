"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { dict } = useLanguage();

  return (
    <footer className="border-t border-black/10 px-6 py-8 text-center text-sm text-foreground/50 dark:border-white/10">
      © {new Date().getFullYear()} {dict.profile.name}. {dict.footer.builtWith}
    </footer>
  );
}
