"use client";

import Image from "next/image";
import { useState } from "react";
import { PROJECT_FILTERS, PROJECTS, type Project, type ProjectLink } from "../data/site";
import { MdArrowOutward } from "react-icons/md";

type Filter = (typeof PROJECT_FILTERS)[number]["id"];

const filterBase =
  "inline-flex items-center rounded-full px-gutter-md py-gutter-xs transition-colors duration-150 ease-out";
const filterActive = "bg-green text-on-green";
const filterIdle =
  "border border-line bg-raised text-ink hover:bg-sage hover:text-on-sage";

const linkBase =
  "inline-flex items-center gap-gutter-xs rounded-base px-gutter-md py-gutter-sm duration-150 ease-out";
const linkVariants: Record<ProjectLink["variant"], string> = {
  github:
    "border border-line bg-raised text-green transition-colors hover:bg-sage",
  primary: "bg-green text-on-green transition-opacity hover:opacity-90",
  neutral:
    "border border-line bg-raised text-ink transition-colors hover:bg-card-hover",
};

export function Projects() {
  const [filter, setFilter] = useState<Filter>("all");

  return (
    <section id="projects" aria-label="Projects" className="flex scroll-mt-20 flex-col gap-gutter-md">
      <div className="flex flex-col justify-between gap-gutter-md sm:flex-row sm:items-end">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-green">Projects</span>
          <h2 className="font-headline text-headline-lg-mobile text-ink md:text-headline-lg">
            Here are some of my projects
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter projects by stack">
          {PROJECT_FILTERS.map(({ id, label }) => {
            const active = filter === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(id)}
                className={`${filterBase} ${active ? filterActive : filterIdle}`}
              >
                <span className="font-label text-label-sm">
                  {id === "all" ? `${label} (${PROJECTS.length})` : label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-gutter-md md:grid-cols-12">
        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            hidden={filter !== "all" && project.category !== filter}
          />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, hidden }: { project: Project; hidden: boolean }) {
  const { layout, span } = project;

  if (layout === "none") {
    return (
      <article
        hidden={hidden}
        className={`${span} flex flex-col justify-between gap-gutter-md rounded-lg border border-line bg-card-strong p-gutter-lg sm:flex-row sm:items-center`}
      >
        <div className="flex max-w-prose flex-col gap-gutter-xs">
          <ProjectHeader project={project} />
        </div>
        <ProjectLinks links={project.links} className="shrink-0" />
      </article>
    );
  }

  if (layout === "reveal") {
    return (
      <article
        hidden={hidden}
        className={`group ${span} flex flex-col justify-between gap-gutter-md rounded-lg border border-line bg-card-strong p-gutter-lg md:self-start`}
      >
        <div className="flex flex-col">
          {/* Preview expands on hover or keyboard focus within the card. */}
          <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-focus-within:grid-rows-[1fr] group-hover:grid-rows-[1fr]">
            <div className="overflow-hidden">
              <div className="pb-gutter-md opacity-0 transition-opacity duration-300 ease-out group-focus-within:opacity-100 group-hover:opacity-100">
                <ProjectImage project={project} heightClass="h-48" />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <ProjectHeader project={project} />
          </div>
        </div>
        <ProjectLinks links={project.links} />
      </article>
    );
  }

  return (
    <article
      hidden={hidden}
      className={`${span} flex flex-col justify-between gap-gutter-md rounded-lg border border-line bg-card p-gutter-lg`}
    >
      <div className="flex flex-col gap-gutter-md">
        <ProjectImage project={project} heightClass="h-56" />
        <header className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-green">{project.stack}</span>
          <h3 className="font-headline text-headline-md text-ink">{project.title}</h3>
        </header>
        <div className="flex flex-col gap-gutter-sm">
          <p className="font-body text-body-md text-pretty text-ink-muted">{project.summary}</p>
          {project.details && (
            <p className="font-body text-body-sm text-pretty text-ink-muted">{project.details}</p>
          )}
        </div>
      </div>
      <ProjectLinks links={project.links} className="pt-gutter-xs" />
    </article>
  );
}

/** Stack line, title and summary for the compact (reveal / no-image) cards. */
function ProjectHeader({ project }: { project: Project }) {
  return (
    <>
      <span className="font-label text-label-sm uppercase text-green">{project.stack}</span>
      <h3 className="font-headline text-headline-md text-ink">{project.title}</h3>
      <p className="pt-gutter-xs font-body text-body-md text-pretty text-ink-muted">{project.summary}</p>
    </>
  );
}

function ProjectImage({ project, heightClass }: { project: Project; heightClass: string }) {
  if (!project.image) return null;
  return (
    <div className="overflow-hidden rounded-md border border-line bg-card-strong">
      <Image
        src={project.image.src}
        alt={project.image.alt}
        placeholder="blur"
        sizes="(min-width: 1120px) 640px, (min-width: 768px) 58vw, 100vw"
        className={`w-full ${heightClass} object-cover object-center`}
      />
    </div>
  );
}

function ProjectLinks({ links, className = "" }: { links: ProjectLink[]; className?: string }) {
  return (
    <footer className={`flex flex-wrap items-center gap-gutter-sm ${className}`}>
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${linkBase} ${linkVariants[link.variant]}`}
        >
          <span className="font-title text-label-lg">{link.label}</span>
          <MdArrowOutward size={16} aria-hidden className="shrink-0" />
        </a>
      ))}
    </footer>
  );
}
