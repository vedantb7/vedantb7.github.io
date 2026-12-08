---
name: Vedant Bondekar
description: Personal portfolio drawn as an exploded-view technical drawing laid over a live survey terrain.
colors:
  prussian-ground: "#0d1b2a"
  prussian-raise: "#112236"
  chalk-ink: "#d9e6f2"
  chalk-ink-soft: "#a9bccf"
  contour-line: "#22405f"
  contour-index: "#2e5479"
  survey-yellow: "#e8b44a"
  paper-ground: "#edf2f6"
  paper-raise: "#e3eaf0"
  prussian-ink: "#0a2138"
  prussian-ink-soft: "#304a65"
  paper-contour-line: "#adc1d4"
  paper-contour-index: "#8aa5be"
  ochre-accent: "#7d500d"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 7.4vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.02em"
    fontVariation: "\"wdth\" 125"
  headline:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.2vw, 3.6rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontVariation: "\"wdth\" 125"
  title:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 2.2vw, 1.9rem)"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.01em"
    fontVariation: "\"wdth\" 125"
  body:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.01em"
    fontVariation: "\"wdth\" 125"
rounded:
  none: "0px"
  focus: "2px"
  pill: "999px"
spacing:
  plate-inset: "10px"
  gutter: "20px"
  gutter-wide: "40px"
  column-gap: "64px"
  stack: "80px"
  section: "96px"
  section-wide: "128px"
components:
  button-primary:
    backgroundColor: "{colors.survey-yellow}"
    textColor: "{colors.prussian-ground}"
    rounded: "{rounded.none}"
    padding: "0.7em 1.3em"
    typography: "{typography.label}"
  button-primary-hover:
    backgroundColor: "transparent"
    textColor: "{colors.survey-yellow}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.chalk-ink}"
    rounded: "{rounded.none}"
    padding: "0.7em 1.3em"
    typography: "{typography.label}"
  button-outline-hover:
    backgroundColor: "{colors.chalk-ink}"
    textColor: "{colors.prussian-ground}"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.chalk-ink}"
    rounded: "{rounded.pill}"
    padding: "0.25em 0.8em"
  chip-selected:
    backgroundColor: "{colors.survey-yellow}"
    textColor: "{colors.prussian-ground}"
    rounded: "{rounded.pill}"
  nav-bar:
    textColor: "{colors.chalk-ink}"
    height: "64px"
  theme-toggle:
    rounded: "{rounded.pill}"
    size: "40px"
---

# Design System: Vedant Bondekar

## Overview

**Creative North Star: "The Prussian Cyanotype"**

The site is a set of drawing sheets: an exploded-view technical drawing laid over a live survey terrain, printed in cyanotype blue with one survey-yellow pencil. Everything is drawn with line: 1px ink rules, 45-degree hatching for tone, leader lines that tie a label to its part, dash-dot centre axes, title blocks, and registration ticks at frame corners. Content is numbered as figures (Fig. 1, Fig. 2a, Fig. 4) so the page reads as a single drawing set from the first viewport to the footer's title block.

Density is calm and spacious. Large unprinted areas let the contour terrain show through; sections sit on a wide 1440px sheet with generous vertical travel between them. Motion is scrubbed by scroll rather than played on a timer: the hero assembly comes apart as the visitor scrolls and goes back together when they scroll up, the contours drift in elevation with scroll and swell under the cursor, and the journey traverse draws its line as it is read.

The dark sheet (Prussian ground, chalk ink) is the default. The light sheet (pale paper, Prussian ink, darkened ochre accent) is reached through the toggle and is a full second print of the same drawing, not an afterthought. The system rejects the dark developer-portfolio default: no glow cards, no gradient blobs, no typing hero, no shadows.

**Key Characteristics:**
- One typeface, Archivo Variable, in two widths: expanded (125%) for display and drawing lettering, normal for reading.
- One accent, survey yellow, used as a pencil mark: ticks, leader dots, a single highlighted stroke, the primary action, selected state.
- Line, hatch and tonal fill instead of shadow; square corners everywhere except chips and the round theme toggle.
- A full-viewport canvas of contour lines behind every page, tinted from the theme tokens.
- Project images print as duotones on index sheets and return to colour on hover or focus.
- Scroll-scrubbed, reversible motion; reduced motion gets the finished drawing, not a lesser one.

## Colors

A two-sheet cyanotype palette: deep Prussian blues and chalk ink, with one warm survey mark. Every role exists in both themes and components read only the role tokens (`--bg`, `--bg-raise`, `--ink`, `--ink-soft`, `--contour`, `--contour-strong`, `--accent`, `--accent-ink`).

### Primary
- **Survey Yellow** (dark sheet): the pencil. Registration ticks on plate frames, leader dots and leader lines, the one highlighted stroke in each assembly layer, the traverse line and station markers, the primary button, selected chips, the focus ring, text selection, link underlines (at 70% mix).
- **Darkened Ochre** (light sheet): the same role on paper. It is darkened from the planned #B7791F so that accent text and the filled primary button meet AA contrast on the paper ground.

### Neutral
- **Prussian Ground** / **Paper Ground**: the page sheet (`--bg`). Also the fill of assembly slab tops so upper layers occlude lower ones.
- **Prussian Raise** / **Paper Raise**: one step off the ground (`--bg-raise`), used only for the side faces of the isometric slabs. It is the system's only tonal depth.
- **Chalk Ink** / **Prussian Ink**: all primary text, drawing strokes, frame borders, button outlines and table rules (`--ink`).
- **Chalk Ink Soft** / **Prussian Ink Soft**: secondary copy, captions, table headers, figure references, dates (`--ink-soft`).
- **Contour Line** / **Paper Contour Line**: the regular contour iso-lines on the terrain canvas (`--contour`).
- **Contour Index** / **Paper Contour Index**: every fifth index contour, the duotone tint under plate images, and the scrollbar thumb (`--contour-strong`).
- **Accent Ink**: text on an accent fill; equals the ground of the active sheet (`--accent-ink`).

Hairlines and soft borders are mixed from ink, not separate tokens: ink at 18% (row and nav dividers), 25% (list rules), 30-35% (title blocks, footer, toggle ring), 40% (chips, empty-state dashed box).

### Named Rules
**The One Pencil Rule.** Survey yellow is the only chromatic colour. It marks, it never fills an area larger than a button. One highlighted stroke per drawing layer, one dot per leader.

**The Two-Sheet Rule.** No component hard-codes a hex. Everything reads the role tokens so the light sheet is a complete reprint; the contour canvas re-reads the tokens when `data-theme` changes.

## Typography

**Display Font:** Archivo Variable at `font-stretch: 125%` (with Archivo, system-ui, sans-serif)
**Body Font:** Archivo Variable at normal width
**Label Font:** Archivo Variable at 125% (the "lettering" voice)

**Character:** One grotesque family split by width, like a draughtsman's hand lettering against typeset notes. The expanded cut carries names, titles, figure numbers and title-block keys; the normal cut carries everything meant to be read at length.

### Hierarchy
- **Display** (700, clamp(2.75rem, 7.4vw, 6rem), 0.98, -0.02em, balanced): the hero name and page titles (Projects, project names at clamp(2.25rem, 6vw, 5.25rem)), and the contact email link.
- **Headline** (700, clamp(2rem, 4.2vw, 3.6rem), 1, -0.02em): section titles on the home sheet.
- **Title** (700, clamp(1.4rem, 2.2vw, 1.9rem), about 1.25): plate titles, skill-group heads, detail-page subsection heads (1.25rem), prev/next project names.
- **Body** (400, 1.0625rem, 1.6): running copy, capped at 64ch (`.measure`); detail overview at 1.1rem within 70ch; plate summaries within 52ch.
- **Label** (500, 0.875rem, 0.01em, expanded): "Fig." references, traverse dates, the VB mark (1.25rem, 700), button text (0.95rem). Sentence case; never uppercase-tracked.

Tables use tabular numerals; item numbers are zero-padded (01, 02).

### Named Rules
**The Drafted Lettering Rule.** Expanded width is for drawing lettering only: display, headlines, titles, figure references, buttons. Paragraphs, captions and table cells stay at normal width.

**The Figure Caption Rule.** A figure reference ("Fig. 3") sits inline at the start of a caption or beside a title, in expanded ink, followed by the caption in soft ink. It is never a standalone line above a heading.

## Layout

The sheet is a centred 1440px container with 20px side gutters on phones and 40px from 768px up. Home sections are two-column asymmetric grids on desktop using fractional splits (5/7 hero, 7/5 about, skills and journey full width, 7/4 project detail) and collapse to one column below 768px. Vertical travel is generous: sections pad 96px, 128-144px on desktop; plates stack 80px apart with a 64px column gap.

Featured plates run in two columns that travel at different scroll speeds on desktop, the right column starting 160px lower. The journey sheet pins under the nav while its route draws. The hero is a full small-viewport-height sheet (min 640px), pinned for 130% of a viewport while the assembly explodes.

On phones the assembly sits above the name, its labels enlarge (numbers and names to 46 SVG units) and the layer detail lines are dropped; the cursor-driven effects are off.

## Elevation & Depth

The system is flat. There are no box shadows anywhere. Depth comes from drawing conventions: isometric projection, a one-step tonal fill on slab side faces (`--bg-raise`), 45-degree hatching (7px pitch, 0.8px stroke) for cores and chips, stroke weight (1.3px for objects, 0.9px for axes and leaders), and occlusion (upper slab tops filled with the ground colour). The contour canvas is the backmost layer; the nav gains a hairline rule and an 88% ground wash with a blur only once the page has scrolled past 24px.

### Named Rules
**The Flat Sheet Rule.** Surfaces never lift. If something needs separation, give it a rule, a frame, a hatch or the raise tone.

## Shapes

Square corners throughout: buttons, plate frames, title blocks, tables, the footer block and the empty-state box all have 0 radius. The only round forms are the pill chips, the 40px circular theme toggle, leader dots and node ellipses in the drawing, and a 2px softening on the focus ring. Frames are 1px ink lines; plate frames carry 14px L-shaped registration ticks in accent at the top-left and bottom-right corners, offset 6px outside the frame. Axes are dash-dot (14/6/3/6 in the drawing, a 10/6/2/6 repeat as a CSS rule).

### Named Rules
**The Square Corner Rule.** Corners are drafted, not rounded. Pills are reserved for chips and the toggle.

## Components

### Buttons
Drafted, rectangular, and quiet until touched.
- **Shape:** square (0 radius), 1px border, expanded label type at 0.95rem, 500.
- **Social (contact):** 64px circles (76px from 768px) with a 24-28px icon, ground fill and ink border; hover or focus fills accent with accent-ink icon. Labelled by aria-label and title only.
- **Primary (accent):** survey-yellow fill and border, accent-ink text, padding 0.7em 1.3em. One per view at most: "See the work", "Open live site".
- **Primary hover:** fill drops out, leaving a yellow outline and yellow text.
- **Outline:** transparent with an ink border and ink text. Hover inverts to an ink fill with ground-colour text. Used for secondary routes (Explore all projects, Email, GitHub, LinkedIn, Back to all projects at a compact size).
- **Transitions:** 0.3s on background and colour with the expo-out easing.

### Chips
- **Style:** pill (999px), 1px border of ink at 40%, transparent fill, 0.875rem (0.8rem for tool filters).
- **Hover:** border turns accent.
- **Selected (`aria-pressed`):** accent fill and border, accent-ink text. On plates, chips are static tags with the default cursor.

### Figure Plates (signature)
A project drawn as a plate: a 1px ink frame with a 10px inset around a 3:2 image, accent registration ticks at two corners, then the title in expanded lettering with the "Fig. 2a" reference at the right, a soft summary, category and year, and tag chips.
- **Leader:** an accent hairline drops from the frame's bottom-right registration tick, elbows left along the title baseline and ends in a 5px accent dot at the figure reference. It ties the image to its figure number.
- **Duotone at rest:** on the home sheet and the /projects index, plate images print as cyanotype duotones (greyscale image in luminosity blend over the contour-index tint, 0.92 opacity). On hover or keyboard focus within the plate they return to full colour, scale to 1.03, the frame border turns accent and the title underlines; all over 0.7s expo-out.
- **Full colour on detail pages:** on /projects/<slug> the framed image is shown in its source colours with no duotone. The detail page is where the work itself is shown.
- **Transition:** the image carries a view-transition name so it travels from plate to detail page (0.35s).

### Title Blocks
The project detail spec sheet and the footer use the drafting title block: a grid of cells ruled with ink at 35%, keys in soft ink in a 7.5rem column, values in ink with the first value in expanded bold. The footer block reads name, "Sheet: <page>", year and links. On desktop the detail title block is sticky beside the copy.

### Skills
Skills render as chip rows: one row per group (Programming, Tools, Security) under an ink rule, the group name in accent lettering on the left, skills as outlined pill chips that fill accent and lift 2px on hover. Skills are independent of projects: no "used in" links.

### Traverse
The journey is a switchback route across the full sheet width: it runs left to right through a row of checkpoints, makes a rounded U-turn at the edge, runs right to left through the next row, and so on (4 checkpoints a row from 1024px, 3 from 600px, 2 on phones). Each checkpoint is a transit-style stop: a 15px ring on ground fill with a centre dot, with its date and activity centred under it. A 1px contour-strong route shows the whole path from the left edge to the last checkpoint; a 2px accent line draws along it with scroll, and a 9px accent dot rides its tip so the direction of travel reads on the reversed rows. The background contour map under this section is kept faint so it never reads as a second route. When the line reaches a checkpoint its ring and dot turn accent; the current stop gets a faint accent fill, a larger dot and a soft pulse ring (none under reduced motion); its text goes from soft ink to full ink, and a large accent year (Archivo expanded bold) rolls to that checkpoint's year beside an "07 of 12" progress bar. On screens at least 768px wide where the drawing fits, the section pins under the nav for 140% of a viewport while the route draws; otherwise it draws against a reading line at 70% of the viewport. Under reduced motion the route is drawn in full. Upcoming text stays readable in soft ink.

### Touch and small screens
Every tap target is at least 44px tall (nav links, footer links, theme toggle, menu rows); filter chips grow to 40px on touch or below 768px. The selected-work rows keep the thumbnail layout through tablets and switch to the five-column index from 1024px, which shows no images (no hover preview). On phones the journey's year and progress bar stick under the nav while the route scrolls and release when the route ends.

### Navigation
No bar. Top-left, the VB initials as plain text in expanded bold 1.25rem (accent on hover; 44px tap area). Top-right, section links in soft ink at 0.95rem; the link for the section in view turns ink and gets a 5px accent dot above it. "All projects" is a pill with a 35% ink ring, accent when on a projects page; then the 44px theme toggle. Over the hero the nav sits on nothing; once scrolled, a solid ground fades out 28px below it so content never shows through. It slides up out of view when scrolling down and returns on any scroll up, near the top, with the menu open, or when focused; sticky elements (the journey stage and phone year bar) follow it via `--nav-h`. Below 768px the links fold into a pill "Menu" button (two-line icon that crosses into an X) that drops a full-width panel of 56px rows in expanded bold 1.5rem: Work, About, Journey, Contact, All projects; it opens with focus on the first link and closes on a link, Escape or a tap outside. The favicon is the circular version: light VB initials on a ground-colour circle with a contour-strong ring.

### Scene Field (home page background)
On the home page the background is a fixed canvas with one drawn scene per section, all in the same line-drawing vocabulary: the hero shows drafting fragments (dimension lines, section marks, isometric blocks) drifting in three parallax layers and pushing away from the pointer; Work is a cipher tunnel whose frames are hex characters that decrypt to the project names around the pointer, with accent packets flying out (a click sends a burst); About is six ridgelines with drifting fog and a hatched moon; Skills is a triangulation network with accent pulses and a bearing-and-distance readout to the nearest station (a click fixes a station); Journey is a topographic map (the section draws its own route); Contact is first light, rays rising over a wireframe planet horizon and leaning toward the pointer. Over the last 30% of each section the current scene sinks and fades while the next rises, so backgrounds hand over with depth. Frames are drawn every display refresh with time-based easing, so motion speed does not depend on the frame rate; if a frame costs more than 9ms (7ms on phones) the field drops to about 30fps until it is cheap again. Phones get fewer elements; under reduced motion the scenes are still frames redrawn on scroll, crossfading without the slide. Source: `src/lib/scenes.ts`, `src/components/SceneField.tsx`.

### Interactions
Section titles arrive as hex glyphs and resolve left to right once when they enter (and again on hover); the real text stays in `aria-label`. Project plates tilt up to 8° toward a fine pointer with a soft sheen, and an accent glow travels along the border under the pointer. Buttons pull a few pixels toward the pointer and carry an accent spotlight inside. Each hero layer is a button: selecting it highlights the slab and opens a panel with that layer's skills and the projects that use it (Escape or Close dismisses it). All pointer effects are off on touch and under reduced motion. Source: `src/lib/interactions.ts`.

### Contour Field and Assembly (signature)
The contour field is a fixed canvas behind every page except home: value noise traced with marching squares into 15 levels, every fifth an index contour, capped at about 30fps and 1.5x pixel ratio, coarser cells on phones. It drifts slowly, shifts elevation with scroll and swells under a fine pointer. The hero assembly is an isometric four-slab drawing on a dash-dot axis, each slab with a line motif and one accent stroke, with no leaders or figure caption; on phones each slab gains a short tick and its name in expanded bold that fades in late in the explosion, while desktop stays unlabelled; the whole drawing tilts a few degrees toward a fine pointer.

### Motion
Lenis smooth scroll shares GSAP's ticker with ScrollTrigger. Scroll-linked effects use scrub so they reverse with scroll. Lenis runs at lerp 0.085 with a 0.95 wheel multiplier; ScrollTrigger ignores mobile address-bar resizes. Route changes use the View Transitions API: the old page fades out in 0.22s and the new one rises 14px and fades in over 0.55s. The nav hides on scroll down and returns once the visitor scrolls up 8px from the last turning point. State transitions use `cubic-bezier(0.16, 1, 0.3, 1)` at 0.25-0.7s. Under `prefers-reduced-motion` there is no smooth scroll, no pinning or parallax, the assembly renders already exploded, the contours are drawn once and stay still, the scroll cue is hidden page transitions are off and CSS transitions collapse to 0.01ms.

### Glow Cursor
A user-requested accent light for desktop only: a 420px radial wash of accent at 9% that trails a fine pointer behind content, fading out when the pointer leaves. The native cursor stays. Off on touch and under reduced motion. It is the system's one sanctioned soft gradient.

### Station Cursor
On a fine pointer the native cursor is replaced by a survey station, the same ring-and-dot as the journey checkpoints: a 6px accent dot sits on the pointer and a 26px ink ring at 70% trails it with time-based easing. Over links, buttons, chips and hero layers the ring opens to 56px and turns accent; pressing shrinks it to 20px and sends out an accent ping that grows threefold and fades in 0.6s. Over an accent fill the marks switch to the sheet colour. Text fields keep the native caret. It hides when the pointer leaves the window. Touch keeps native behaviour; under reduced motion the ring follows without lag and there is no ping. Source: `src/components/StationCursor.tsx`.

## Do's and Don'ts

### Do:
- **Do** draw with line: 1px ink frames, 45-degree hatching for tone, leader lines with an accent dot, dash-dot axes, title blocks.
- **Do** number content as figures and place the "Fig." reference inline in a caption or beside a title.
- **Do** keep survey yellow to marks: ticks, dots, one stroke per drawing, the primary action, selected state, focus.
- **Do** read colour from the role tokens so both sheets stay complete; check accent text against AA on both grounds.
- **Do** use expanded Archivo (125%) for lettering and normal width for reading text.
- **Do** print index-sheet plate images as duotones that return to colour on hover and focus, and show detail-page images in full colour.
- **Do** tie motion to scroll with scrub so it reverses, and give reduced-motion visitors the finished, exploded drawing with still contours.

### Don't:
- **Don't** use box shadows, glow cards or gradient blobs; the glow cursor is the only soft gradient.
- **Don't** round corners on buttons, frames, tables or blocks; pills are for chips and the toggle only.
- **Don't** add a second accent hue or fill large areas with survey yellow.
- **Don't** set paragraphs, captions or table cells in the expanded width.
- **Don't** use a typing hero, preloader or timer-driven looping animation.
- **Don't** fade body text on scroll; only drawing marks (markers, leaders, labels) animate opacity.
