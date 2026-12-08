# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + TypeScript + Tailwind CSS, built to static files and deployed to GitHub Pages (vedantb7.github.io) by a GitHub Action. Smooth scroll via Lenis; scroll-linked parallax via GSAP ScrollTrigger. Components from Aceternity UI / React Bits may be adapted. Work happens directly on `main`; old site files move to `legacy/` rather than being deleted.

## Users

Anyone who lands on the site: recruiters, engineers, professors, collaborators, college peers. They want a quick, complete overview of who Vedant is, what he has built, and what he has done, and they should come away impressed by the site itself.

## Product Purpose

Personal portfolio of Vedant Bondekar, CSE undergrad at IIT Gandhinagar. It gives an overview of him, his work (projects), skills, and experience/activities, and offers a direct way to get in touch. Success: a visitor understands who he is within the first screen, opens at least one project, and remembers the site.

## Positioning

A developer who builds across the stack and also understands how systems break: systems and security work (ZeroVPN in C++, PhishingShield NLP detection, KYT in Rust) alongside full-stack products (Trado, urlX, PassOP). The old "Build / Break / Secure" tagline may be rewritten; the idea of building and understanding failure can stay. The site does not need to read as "cyber".

## Capabilities and Constraints

- Pages: home (hero, about, featured projects, skills, journey timeline, contact), `/projects` (all projects, filterable by category/tag), `/projects/<slug>` (one page per project). Old `project-detail.html?id=N` links redirect to the slug route.
- Home shows 4 featured projects (`FEATURED_ORDER` in `src/data/projects.ts`, each also marked `featured: true`) plus a link to `/projects`. Current set, in order: Intelligent Network Assistant, Unseen Attack Generalization, ZeroVPN, KYT.
- Data lives in typed data files (projects, skills, timeline) so adding a project is a data edit only. More projects will be added over time.
- Project descriptions become structured fields (summary, features list, results list, tags, links) instead of emoji-bulleted template strings.
- Dark theme by default; a toggle switches to light and the choice is remembered.
- Contact is an inline section, not a modal: the "Get in touch" heading and three icon links (email, GitHub, LinkedIn).
- No preloader. Custom cursor only as a subtle desktop-only glow.
- Keep SEO: canonical URL, JSON-LD Person/WebSite, sitemap.xml, robots.txt; update sitemap for new routes.
- Out of scope: blog, resume download, certifications/achievements block, status line.

## Brand Commitments

- Name: Vedant Bondekar; logo mark "VB".
- Quote kept on the site: "Our lives are not defined by any one action, our lives are the sum of our choices."
- Feel: tech, cool, and calm. Smooth parallax scroll and a few interactive elements; not loud or busy.
- References the user found useful (inspiration, not binding): Aceternity glowing-effect and encrypted-text; React Bits gradient-ascii, light-rays, border-glow, fade-content, glow-cursor; Anime.js for the journey timeline; a project carousel; recent.design "bioluminescent creature scan", "WebGPU HTML text renderer", and Jesper Landberg's portfolio.

## Evidence on Hand

- Projects: 8 entries in `assets/js/projects.js` with thumbnails `assets/img/proj-1.png` to `proj-8.png`.
- Skills: `assets/js/skills.js` (Programming, Tools, Security groups; duplicate JavaScript entry to remove).
- Timeline: `assets/js/timeline.js` (12 entries, July 2024 to July 2026).
- Photo: `assets/img/photo.jpg`. Links: github.com/vedantb7, LinkedIn vedant-bondekar-937808322, email vedantbondekar@gmail.com.
- No testimonials, metrics, or employers exist; none may be invented.

## Product Principles

1. Overview first: who he is and what he builds is clear in the first viewport.
2. The work is the proof: projects get the most space and their own pages.
3. Calm motion: every animation is smooth and purposeful; nothing competes with the content.
4. Data-driven: adding a project, skill, or timeline entry never needs layout code changes.
5. Accurate copy: grammar may be tightened, facts never invented.

## Accessibility & Inclusion

Respect `prefers-reduced-motion` (disable parallax/WebGL, keep content). Heavy visual effects degrade to static or CSS versions on mobile and low-power devices. Keyboard focus visible; target Lighthouse performance 90+ on mobile.
