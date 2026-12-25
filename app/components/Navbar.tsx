"use client";

import { useSyncExternalStore, useState } from "react";
import { EMAIL } from "../data/site";
import { ThemeToggle } from "./ThemeToggle";
import ContactModal from "./ContactModal";

const SCROLL_THRESHOLD = 28;

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

const navLink =
  "font-body text-body-md text-nav-muted transition-colors duration-150 ease-out hover:text-nav-text";

/** Floating pill navbar that docks into a full-width bar once the page scrolls. */
export function Navbar() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const scrolled = useSyncExternalStore(
    subscribe,
    () => window.scrollY > SCROLL_THRESHOLD,
    () => false,
  );

  return (
    <>
      {isContactModalOpen && <ContactModal onClose={() => setIsContactModalOpen(false)} />}
      <div
        className={`sticky top-0 z-30 w-full transition-all duration-200 ease-out ${
          scrolled ? "px-0 pt-0" : "px-page-margin pt-gutter-md"
        }`}
      >
        <header
          className={`mx-auto flex items-center justify-between gap-gutter-sm bg-nav-bg text-nav-text transition-all duration-200 ease-in-out sm:gap-gutter-md ${
            scrolled
              ? "max-w-full h-16 rounded-none border-b border-nav-border px-page-margin py-gutter-md sm:px-gutter-xl"
              : "max-w-[1120px] rounded-[50px] border border-nav-border px-gutter-md py-gutter-sm sm:px-gutter-lg"
          }`}
        >
          <a
            href="#top"
            className="flex shrink-0 items-center gap-gutter-sm rounded-full focus-visible:outline-2 focus-visible:outline-nav-text"
          >
            <span
              className="inline-block size-2.5 shrink-0 rounded-full bg-green"
              aria-hidden="true"
            />
            <span className="whitespace-nowrap font-title text-title-md text-nav-text">
              Sebastian Giraldo
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-gutter-sm sm:gap-gutter-lg"
          >
            <a
              href="#tech-stack"
              className={`hidden sm:inline-block ${navLink}`}
            >
              Tech Stack
            </a>
            <a href="#projects" className={`hidden sm:inline-block ${navLink}`}>
              Projects
            </a>
            <a
              href="/Sebastian%20Giraldo%20Resume.pdf"
              target="_blank"
              className={`hidden md:inline-block ${navLink}`}
            >
              Resume
            </a>

            <ThemeToggle />

            <button
              className="inline-flex items-center justify-center rounded-full bg-nav-cta-bg px-gutter-md py-gutter-xs text-nav-cta-text transition-opacity duration-150 ease-out hover:opacity-90 focus-visible:outline-2 focus-visible:outline-nav-text"
              onClick={() => setIsContactModalOpen(true)}
            >
              <span className="font-title text-label-lg">Contact</span>
            </button>
          </nav>
        </header>
      </div>
    </>
  );
}
