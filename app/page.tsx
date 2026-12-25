"use client";

import Image from "next/image";
import { useState } from "react";
import ContactModal from "./components/ContactModal";
import headshot from "@/public/images/headshot.jpg";
import { CopyEmailButton } from "./components/CopyEmailButton";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { MdArrowDownward, MdArrowOutward, MdOutlineEco } from "react-icons/md";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, TECH_STACK } from "./data/site";

const secondaryButton =
  "inline-flex items-center justify-center gap-gutter-sm rounded-base border border-line bg-raised px-gutter-md py-gutter-sm text-ink transition-colors duration-150 ease-out hover:bg-card-hover";

const footerLink =
  "font-body text-body-sm text-ink-muted transition-colors duration-150 ease-out hover:text-green";

export default function Home() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <>
      {isContactModalOpen && (
        <ContactModal onClose={() => setIsContactModalOpen(false)} />
      )}
      <div id="top" className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <main className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col gap-gutter-xl px-page-margin py-gutter-xl">
          {/* Hero */}
          <section
            aria-label="Introduction"
            className="grid grid-cols-1 items-stretch gap-gutter-md md:grid-cols-12"
          >
            <div className="flex flex-col justify-between gap-gutter-lg rounded-lg border border-line bg-card p-gutter-lg md:col-span-8 md:p-gutter-xl">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span className="inline-flex items-center gap-gutter-xs rounded-full bg-sage px-gutter-md py-gutter-xs text-on-sage">
                    <MdOutlineEco size={16} aria-hidden className="shrink-0" />
                    <span className="font-label text-label-sm">
                      Junior Frontend Developer
                    </span>
                  </span>
                </div>

                <h1 className="font-display text-display-lg-mobile text-balance text-ink md:text-display-lg">
                  Hello, I'm <span className="text-green">Sebastian.</span>
                </h1>

                <p className="max-w-prose font-body text-body-lg text-pretty text-ink-muted">
                  I am a Junior Frontend Software Engineer who builds responsive
                  web apps with React, Next.js, TypeScript and Tailwind CSS. I
                  am passionate about creating intuitive, interesting, and
                  accessible web experiences that users love.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-gutter-sm rounded-base bg-green px-gutter-lg py-gutter-sm text-on-green transition-opacity duration-150 ease-out hover:opacity-90 focus-visible:outline-2 focus-visible:outline-green"
                >
                  <span className="font-title text-label-lg">
                    Let&apos;s get to work!
                  </span>
                  <MdArrowDownward size={18} aria-hidden className="shrink-0" />
                </a>

                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={secondaryButton}
                >
                  <FaGithub size={16} aria-hidden className="shrink-0" />
                  <span className="font-title text-label-lg">GitHub</span>
                </a>

                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={secondaryButton}
                >
                  <FaLinkedin size={16} aria-hidden className="shrink-0" />
                  <span className="font-title text-label-lg">LinkedIn</span>
                </a>

                <CopyEmailButton
                  className={secondaryButton.replace(
                    "gap-gutter-sm",
                    "gap-gutter-xs",
                  )}
                />
              </div>
            </div>

            <div className="flex flex-col justify-between gap-gutter-md overflow-hidden rounded-lg border border-line bg-card-strong p-gutter-lg md:col-span-4">
              <div className="flex flex-1 items-center justify-center">
                <Image
                  src={headshot}
                  alt="Portrait headshot of Sebastian Giraldo"
                  preload
                  placeholder="blur"
                  sizes="(min-width: 1120px) 320px, (min-width: 768px) 30vw, 100vw"
                  className="aspect-square h-auto w-full rounded-md border border-line object-cover object-[58%_20%]"
                />
              </div>
              <div className="flex items-center justify-between gap-gutter-sm border-t border-line pt-gutter-sm">
                <span className="font-label text-label-sm text-ink-muted">
                  FRONTEND ENGINEER
                </span>
                <span className="font-label text-label-sm tabular-nums text-green">
                  REACT · TS
                </span>
              </div>
            </div>
          </section>

          {/* Focus, tech stack and contact */}
          <section
            id="tech-stack"
            aria-label="Technology Stack"
            className="grid scroll-mt-20 grid-cols-1 items-stretch gap-gutter-md md:grid-cols-12"
          >
            <article className="flex flex-col justify-between gap-gutter-md rounded-lg border border-line bg-card p-gutter-lg md:col-span-4">
              <header className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-green">
                  Focus
                </span>
                <h2 className="font-headline text-headline-sm text-balance text-ink">
                  Responsive &amp; Accessible Web
                </h2>
              </header>
              <p className="font-body text-body-md text-pretty text-ink-muted">
                Building intuitive, interesting, and accessible web experiences
                that users love—from interactive React apps to tested production
                interfaces.
              </p>
            </article>

            <article className="flex flex-col justify-between gap-gutter-md rounded-lg border border-line bg-sage p-gutter-lg text-on-sage md:col-span-5">
              <header className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-headline text-headline-sm">
                  This is my Technology Stack
                </h2>
                <span className="font-label text-label-sm uppercase opacity-80">
                  Stack
                </span>
              </header>
              <ul
                className="flex flex-wrap gap-gutter-sm"
                aria-label="Technologies"
              >
                {TECH_STACK.map(({ name, icon: Icon }) => (
                  <li
                    key={name}
                    className="pb-2 inline-flex items-center gap-gutter-xs rounded-full border border-line bg-raised px-gutter-md py-gutter-xs font-label text-label-sm text-ink"
                  >
                    <Icon size={14} aria-hidden className="shrink-0" />
                    {name}
                  </li>
                ))}
              </ul>
            </article>

            <article className="flex flex-col justify-between gap-gutter-md rounded-lg border border-nav-border bg-contact-bg p-gutter-lg text-contact-text md:col-span-3">
              <header className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-contact-muted">
                  Contact
                </span>
                <h2 className="font-headline text-headline-sm">
                  Let's get to work!
                </h2>
              </header>
              <div className="flex flex-col gap-gutter-sm">
                <p className="pb-4 font-body text-body-sm text-balance text-contact-muted">
                  Available for frontend software engineering roles.
                </p>
                <button
                  onClick={() => setIsContactModalOpen(true)}
                  className="inline-flex items-center justify-between gap-gutter-xs rounded-base bg-contact-btn-bg px-gutter-md py-gutter-sm text-contact-btn-text transition-opacity duration-150 ease-out hover:opacity-90"
                >
                  <span className="font-title text-label-lg">Contact</span>
                  <MdArrowOutward size={18} aria-hidden className="shrink-0" />
                </button>
              </div>
            </article>
          </section>

          <Projects />

          <footer
            id="footer-links"
            className="flex flex-col items-start justify-between gap-gutter-md border-t border-line pt-gutter-lg sm:flex-row sm:items-center"
          >
            <p className="font-body text-body-sm text-ink-muted">
              Copyright © 2026 Sebastian Giraldo
            </p>
            <div className="flex flex-wrap items-center gap-gutter-lg">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={footerLink}
              >
                GitHub
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={footerLink}
              >
                LinkedIn
              </a>
              <a href={`mailto:${EMAIL}`} className={footerLink}>
                Email
              </a>
              <a href="#top" className={footerLink}>
                Resume
              </a>
            </div>
          </footer>
        </main>
      </div>
    </>
  );
}
