# Portfolio redesign plan

Status: built (phases 1–7 done); not yet committed or deployed. Product truth lives in `PRODUCT.md`; the visual direction contract lives in `.impeccable/surfaces/index-html.md`.

## Decisions

| Area | Decision |
|---|---|
| Stack | Vite + React + TypeScript + Tailwind CSS v4. Lenis (smooth scroll) + GSAP ScrollTrigger (scroll-scrubbed motion). GSAP also drives the journey line, so Anime.js is not added. |
| Hosting | GitHub Pages, deployed from `dist/` by a GitHub Action. Work on `main`. |
| Visual world | Exploded Assembly (patent-drawing line art) over Survey Contours (live terrain). |
| Theme | Prussian Cyanotype. Dark by default; the toggle switches to light; choice saved in `localStorage`. |
| Type | Archivo (self-hosted variable font): expanded width for display, normal width for body. |
| Motion | Scroll position drives motion directly (scrub, reversible). Cursor moves the contours. Nothing autoplays except the initial contour drift. |
| Old site | Moved to `legacy/` (not served). |

### Tokens

| Token | Dark (default) | Light |
|---|---|---|
| `--bg` | `#0D1B2A` | `#EDF2F6` |
| `--ink` | `#D9E6F2` | `#0F2A44` |
| `--contour` | `#22405F` | `#C2D2E0` |
| `--accent` | `#E8B44A` | `#B7791F` |
| `--muted` | ink at 65% | ink at 65% |

Both themes get checked for WCAG AA contrast before build sign-off; the light accent is for lines and large text only.

## Routes

| Route | Content |
|---|---|
| `/` | Hero, featured work, about, skills, journey, contact |
| `/projects` | All projects, filter by category and tag |
| `/projects/<slug>` | One project: overview, features, results, tech, links, previous/next |
| `/project-detail.html?id=N` | Redirect page that maps the old numeric id to the new slug |
| any unknown path | `404.html`, styled as a drawing sheet with a link home |

GitHub Pages has no server routing, so the build copies `index.html` to `projects/index.html` and `projects/<slug>/index.html` for every project. Deep links load directly and keep proper titles and meta.

## Home page, top to bottom

1. **Hero (FIG. 1).** Full-bleed contour canvas. Isometric four-layer assembly on the right, layers labelled Systems, Networks, Security, Web. Name and line bottom-left: "Vedant Bondekar. Builds software and studies how it breaks. CSE undergrad, IIT Gandhinagar." The section is pinned for about 1.5 viewports while scroll pulls the layers apart; scrolling back reassembles them.
2. **Featured work (FIG. 2).** The 4 projects flagged `featured: true` (PhishingShield, ZeroVPN, Trado, KYT) as figure plates: thumbnail framed like a drawing, title, category, year, summary, tags. Plates move with gentle parallax offsets. "Explore all projects" links to `/projects`.
3. **About (FIG. 3).** Bio (grammar tightened, facts unchanged), photo framed as a plate, the quote.
4. **Skills: bill of materials (FIG. 4).** A parts table grouped as Programming, Tools, Security. Hovering or focusing a skill highlights the projects that use it, matched by tags.
5. **Journey: survey traverse (FIG. 5).** A line drawn across the contours as you scroll, with one station per timeline entry; each label appears as the line reaches it.
6. **Contact.** Email with copy and open-mail actions, GitHub, LinkedIn. Footer with the title block.

## Interaction and motion

- **Contour field:** canvas marching squares over value noise. Slow drift, elevation shifts with scroll position, a swell under the cursor. Redraws only when visible, capped at 30 fps, with resolution scaled down on mobile.
- **Assembly:** SVG. A GSAP timeline scrubbed by ScrollTrigger moves layer offsets and draws leader lines. Cursor tilts it by at most 4 degrees.
- **Glow cursor:** a soft accent halo on desktop pointer devices only. The native cursor stays visible.
- **Theme toggle:** instant swap through CSS variables; the canvas re-reads its colours.
- **Page transitions:** the View Transitions API for plate-to-project navigation where supported, an instant swap otherwise.
- **Reduced motion:** no Lenis and no pinning; the assembly is shown already separated; the contours are static; the journey is shown complete.

## Data (typed, in `src/data/`)

```ts
type Project = {
  slug: string;            // "zerovpn"
  legacyId: number;        // old ?id= value, for redirects
  title: string;
  category: string;
  year: string;
  featured?: boolean;
  tags: string[];
  thumbnail: string;
  summary: string;         // one sentence
  overview: string;        // short paragraph
  features: string[];
  results?: string[];
  links: { repo?: string; live?: string };
};

type SkillGroup = { id: string; name: string; skills: { name: string; tags?: string[] }[] };
type TimelineEntry = { year: string; month: string; activity: string };
```

Migration: all 8 projects, skills (duplicate JavaScript removed), all 12 timeline entries. The emoji bullets in descriptions become `features` and `results` arrays. Adding a project means adding one object to `projects.ts`, nothing else.

## File structure

```
.github/workflows/deploy.yml
public/ (images, favicon, robots.txt, project-detail.html redirect)
scripts/postbuild.ts      route copies + sitemap.xml
src/
  main.tsx, App.tsx, routes.tsx
  data/ projects.ts skills.ts timeline.ts site.ts
  styles/ tokens.css global.css
  lib/ lenis.ts noise.ts contours.ts theme.ts
  components/ Nav ThemeToggle ContourField Assembly GlowCursor Plate BillOfMaterials Traverse Contact Footer TitleBlock
  pages/ Home.tsx Projects.tsx ProjectPage.tsx NotFound.tsx
legacy/ (old index.html, project-detail.html, assets/css, assets/js)
PRODUCT.md, DESIGN.md (written at the end)
```

## SEO

Per-route `<title>`, description, canonical, and Open Graph tags. JSON-LD Person + WebSite on home, CreativeWork on project pages. `sitemap.xml` generated from the project data.

## Phases

1. **Scaffold and data:** Vite app, move old files to `legacy/`, typed data migration, routes rendering plain content.
2. **Shell:** tokens, both themes, toggle, nav, footer, Lenis, reduced-motion switch.
3. **Hero:** contour field and scroll-scrubbed assembly. This is the signature moment and gets the most care.
4. **Sections:** featured plates, about, bill of materials, journey traverse, contact.
5. **Projects:** index with filters, project pages, legacy redirect, 404.
6. **Ship setup:** postbuild routes and sitemap, SEO meta, GitHub Action.
7. **Verify:** desktop and mobile screenshots, keyboard and reduced-motion pass, Lighthouse mobile performance 90+, impeccable finish review, then DESIGN.md.

## Needs you

- **GitHub Pages source:** In the repo's Settings → Pages, switch Source to "GitHub Actions" before the first deploy. Pages currently serves the repo root of `main`, so pushing the restructured `main` before switching would break the live site. Nothing gets pushed until you say so.
- **Copy review:** the hero line, the tightened bio, and the project feature/results lists.
- **Year of study:** "CSE Junior Undergrad" on the current site; confirm the wording to show.
