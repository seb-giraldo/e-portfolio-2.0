import type { StaticImageData } from "next/image";
import type { IconType } from "react-icons";
import {
  SiCss,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import skinstric from "@/public/images/skinstric.jpg";
import summarist from "@/public/images/summarist.jpg";
import camilingual from "@/public/images/camilingual.jpg";
import sebflix from "@/public/images/sebflix.jpg";
import youtubeClone from "@/public/images/youtube-clone.jpg";

export const EMAIL = "sebastiangiraldo96@gmail.com";
export const GITHUB_URL = "https://github.com/seb-giraldo";
export const LINKEDIN_URL =
  "https://www.linkedin.com/in/sebastian-giraldo-mejia/";

export const TECH_STACK: { name: string; icon: IconType }[] = [
  { name: "HTML", icon: SiHtml5 },
  { name: "CSS", icon: SiCss },
  { name: "JavaScript", icon: SiJavascript },
  { name: "TypeScript", icon: SiTypescript },
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Redux", icon: SiRedux },
];

export type ProjectCategory = "typescript" | "react" | "client";

export const PROJECT_FILTERS: { id: "all" | ProjectCategory; label: string }[] =
  [
    { id: "all", label: "All" },
    { id: "typescript", label: "TypeScript & Next.js" },
    { id: "react", label: "React & APIs" },
    { id: "client", label: "Client Work" },
  ];

/**
 * How a card shows its preview image:
 * - "featured": always visible, large
 * - "reveal": hidden until the card is hovered or focused
 * - "none": no image, full-width row
 */
export type ProjectLayout = "featured" | "reveal" | "none";

export type ProjectLink = {
  label: string;
  href: string;
  variant: "github" | "primary" | "neutral";
};

export type Project = {
  title: string;
  category: ProjectCategory;
  stack: string;
  summary: string;
  details?: string;
  image?: { src: StaticImageData; alt: string };
  layout: ProjectLayout;
  /** Column span on the 12-column md+ grid. */
  span: "md:col-span-5" | "md:col-span-6" | "md:col-span-7" | "md:col-span-12";
  links: ProjectLink[];
};

export const PROJECTS: Project[] = [
  {
    title: "Skinstric AI",
    category: "typescript",
    stack: "Next.js · TypeScript · Tailwind CSS · Redux · Axios",
    summary:
      "Skinstric.ai is an AI-driven skincare recommendation platform that recommends skincare products based off its AI detection model.",
    details:
      "Internship experience: At Skinstric.ai, I developed a functional frontend interface and backend features for the AI detection model including all pages, animations, webcam module, and account demographics interface. Utilized Redux for account-wide user demographics tracking.",
    image: { src: skinstric, alt: "Preview of Skinstric AI interface" },
    layout: "featured",
    span: "md:col-span-7",
    links: [
      {
        label: "GitHub Link",
        href: "https://github.com/seb-giraldo/skinstric-internship",
        variant: "github",
      },
      {
        label: "Live Demo",
        href: "https://skinstric-internship.vercel.app/",
        variant: "primary",
      },
      {
        label: "Company Page",
        href: "https://skinstric.ai/",
        variant: "neutral",
      },
    ],
  },
  {
    title: "Summarist",
    category: "typescript",
    stack: "React · TypeScript · CSS · Axios · Firebase/Firestore · Stripe",
    summary:
      "A paid app for users to search and listen to audiobook summaries, and save their favorites to their library.",
    details:
      "Implemented all functionality and user account pages, used Firebase for authentication and user data and Stripe for subscriptions. Wrote unit and Playwright end-to-end tests that run in GitHub Actions CI, and raised Lighthouse Accessibility and SEO scores to 100.",
    image: {
      src: summarist,
      alt: "Preview of Summarist Audiobook Summary App interface",
    },
    layout: "featured",
    span: "md:col-span-5",
    links: [
      {
        label: "GitHub Link",
        href: "https://github.com/seb-giraldo/summarist",
        variant: "github",
      },
      {
        label: "Live Demo",
        href: "https://summarist-demo.vercel.app/",
        variant: "primary",
      },
    ],
  },
  {
    title: "SebFlix",
    category: "react",
    stack: "React · JavaScript · CSS · Axios",
    summary:
      "An app where users can search movie information, similar to IMDb. Dynamically pulls data from the free OMDb API Database to gather movie information.",
    image: { src: sebflix, alt: "Preview of SebFlix movie search interface" },
    layout: "reveal",
    span: "md:col-span-6",
    links: [
      {
        label: "GitHub Link",
        href: "https://github.com/seb-giraldo/sebflix",
        variant: "github",
      },
      {
        label: "Live Demo",
        href: "https://sebflix.vercel.app/",
        variant: "primary",
      },
    ],
  },
  {
    title: "YouTube Clone",
    category: "react",
    stack: "React · JavaScript · CSS",
    summary:
      "A YouTube clone that allows users to search any video or view from their selected category. Dynamically pulls data from YouTube's API.",
    image: {
      src: youtubeClone,
      alt: "Preview of YouTube Clone video feed interface",
    },
    layout: "reveal",
    span: "md:col-span-6",
    links: [
      {
        label: "GitHub Link",
        href: "https://github.com/seb-giraldo/youtube-clone",
        variant: "github",
      },
      {
        label: "Live Demo",
        href: "https://youtube-clone-seb.vercel.app/",
        variant: "primary",
      },
    ],
  },
  {
    title: "CamiLingual",
    category: "client",
    stack: "Next.js · React · TypeScript · Tailwind CSS · React Icons",
    summary:
      "Professional English and Spanish tutoring platform providing personalized language instruction for all ages and proficiency levels (A1–C2 CEFR), including private and group sessions and staff training for professionals.",
    image: {
      src: camilingual,
      alt: "Preview of CamiLingual tutoring platform interface",
    },
    layout: "reveal",
    span: "md:col-span-12",
    links: [
      {
        label: "GitHub Link",
        href: "https://github.com/seb-giraldo/camilingual",
        variant: "github",
      },
      {
        label: "Live Site",
        href: "https://camilingual.com/",
        variant: "primary",
      },
    ],
  },
];
