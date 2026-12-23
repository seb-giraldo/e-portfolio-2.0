import type { Metadata } from "next";
import { Gelasio, Lato, Spline_Sans_Mono } from "next/font/google";
import { themeInitScript } from "./_lib/theme";
import "./globals.css";

const gelasio = Gelasio({
  variable: "--font-gelasio",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const splineSansMono = Spline_Sans_Mono({
  variable: "--font-spline-sans-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Sebastian Giraldo | Junior Frontend Developer",
  description:
    "Junior Frontend Software Engineer building responsive, accessible web apps with React, Next.js, TypeScript and Tailwind CSS.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${gelasio.variable} ${lato.variable} ${splineSansMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-background font-body text-ink transition-colors duration-150 ease-out selection:bg-sage selection:text-on-sage">
        {children}
      </body>
    </html>
  );
}
