"use client";

import { useState, type KeyboardEvent, type MouseEvent } from "react";
import Image from "next/image";
import type { Project } from "@/i18n/types";

type Props = {
  project: Project;
  liveLabel: string;
  sourceLabel: string;
};

export default function ProjectCard({ project, liveLabel, sourceLabel }: Props) {
  const [index, setIndex] = useState(0);
  const hasMultiple = project.images.length > 1;
  const isClickable = Boolean(project.repoUrl);

  const goTo = (next: number) => {
    setIndex((next + project.images.length) % project.images.length);
  };

  const openRepo = () => {
    if (project.repoUrl) {
      window.open(project.repoUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (isClickable && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      openRepo();
    }
  };

  const stop = (e: MouseEvent) => e.stopPropagation();

  return (
    <article
      role={isClickable ? "link" : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onClick={isClickable ? openRepo : undefined}
      onKeyDown={handleKeyDown}
      className={`group overflow-hidden rounded-xl border border-black/10 transition-shadow hover:shadow-lg dark:border-white/15 ${
        isClickable ? "cursor-pointer" : ""
      }`}
    >
      <div className="relative aspect-8/5 w-full overflow-hidden bg-black/5 dark:bg-white/5">
        <Image
          src={project.images[index]}
          alt={`${project.title} screenshot ${index + 1}`}
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          className="object-contain"
        />

        {hasMultiple && (
          <>
            <button
              type="button"
              aria-label="Previous screenshot"
              onClick={(e) => {
                stop(e);
                goTo(index - 1);
              }}
              className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white opacity-100 transition-opacity hover:bg-black/70 sm:opacity-0 sm:group-hover:opacity-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4"
              >
                <path
                  fillRule="evenodd"
                  d="M12.79 5.23a.75.75 0 0 1 0 1.06L9.06 10l3.73 3.71a.75.75 0 1 1-1.06 1.06l-4.25-4.25a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 0Z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next screenshot"
              onClick={(e) => {
                stop(e);
                goTo(index + 1);
              }}
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white opacity-100 transition-opacity hover:bg-black/70 sm:opacity-0 sm:group-hover:opacity-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4"
              >
                <path
                  fillRule="evenodd"
                  d="M7.21 14.77a.75.75 0 0 1 0-1.06L10.94 10 7.21 6.29a.75.75 0 1 1 1.06-1.06l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0Z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            <span className="absolute bottom-2 right-2 rounded-full bg-black/50 px-2 py-0.5 text-xs text-white opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
              {index + 1} / {project.images.length}
            </span>
          </>
        )}
      </div>

      <div className="p-5">
        <h3 className="font-semibold">{project.title}</h3>
        <p className="mt-1.5 text-sm text-foreground/70">{project.description}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-black/5 px-2.5 py-0.5 text-xs text-foreground/60 dark:bg-white/10"
            >
              {tag}
            </span>
          ))}
        </div>

        {(project.liveUrl || project.repoUrl) && (
          <div className="mt-4 flex gap-4 text-sm font-medium">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={stop}
                className="text-indigo-500 hover:text-indigo-600"
              >
                {liveLabel} ↗
              </a>
            )}
            {project.repoUrl && (
              <span className="text-foreground/70">{sourceLabel} ↗</span>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
