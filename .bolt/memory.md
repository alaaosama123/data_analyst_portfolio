# Project memory

## Product intent & audience

- Personal portfolio website for Alaa Osama, Data Analyst.
- Audience: recruiters, hiring managers, and potential clients evaluating a data analyst's end-to-end project work.
- Goal: showcase skills, three featured projects, and contact channels in a single-page site.

## Brand personality & voice

- Professional, clean, modern; data-storytelling tone ("From raw data to insights").
- Emphasizes end-to-end capability: cleaning → EDA → dashboards → business reports.
- English-only content.

## Visual design & UX direction

- Palette: dark navy + white primary, teal accent.
- Typography: Inter font.
- Hero: circular photo placeholder, name/title/tagline, two CTAs (View My Work, Get in Touch), subtle grid texture and soft glows on navy backdrop.
- Layout: single-page scroll with anchored nav (transparent→solid white on scroll, mobile menu).
- Sections: Hero → About (bio + highlight cards + skills panel) → Projects (cards with tool tags + View Project buttons) → Contact (social buttons).
- Housing Price project card spans full width; includes key findings list and stat tiles.
- Interactions: scroll-reveal animations, hover effects on cards/buttons.
- Fully responsive phone→desktop.
- Profile photo lives at `public/images/alaa-osama.svg` (placeholder; swap file to replace).

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind CSS, Lucide React icons, `@/` path alias — no extra UI packages installed.
- Built as static site (no persistence/backend needed for a portfolio).
- Skills panel placed inside About section; nav "Skills" anchor targets that panel.
- Project links open real external URLs (Google Drive, GitHub).
- Build and typecheck both pass.

## Open questions & assumptions

- Real professional photo not yet supplied — SVG placeholder in use.
- Google Drive folder link assumed to remain publicly accessible.
- No resume/CV download included yet — may be requested later.
- No analytics or SEO meta customization discussed yet.