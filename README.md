# Portfolio 2.0

The personal portfolio of Sebastian Giraldo, a junior frontend developer. It's a single page with an intro, tech stack, filterable project gallery and contact form.

**Live site:** [sebastiangiraldo.dev](https://sebastiangiraldo.dev)

**Built with** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and Resend.

## Highlights

- **Contact form:** submissions are validated on the server and emailed through the Resend API. The API key never reaches the browser.
- **Light and dark themes:** the site follows the OS setting until the visitor picks a theme, then remembers it. The theme is set before first paint, so the page never flashes the wrong one.
- **Project gallery:** projects can be filtered by stack or client work. Compact cards reveal their screenshot on hover or keyboard focus.
- **Design tokens:** colors, spacing, radii and type sizes are defined once, in [`app/globals.css`](app/globals.css).

## Configuration

The contact form needs a `RESEND_API_KEY` environment variable. Site content, including projects and links, lives in [`app/data/site.ts`](app/data/site.ts).

## Contact

[GitHub](https://github.com/seb-giraldo) · [LinkedIn](https://www.linkedin.com/in/sebastian-giraldo-mejia/)

## Copyright

© 2026 Sebastian Giraldo. All rights reserved.

This repository is public for viewing only. It is not open source, and no license is granted to copy, modify, redistribute or reuse its code, design or content, commercially or otherwise. Third-party packages, names and logos belong to their respective owners.
