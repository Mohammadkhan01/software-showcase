---
name: Mohammad Khan, Software Showcase
description: A bilingual software portfolio set as a Bangladeshi taka note: guilloche, microprint, red serial numbers, and a see-through window holding the real product.
world: "bd1d08bb7286fd2e"
colors:
  note-stock: "#f1f4ec"
  note-stock-deep: "#e6ebe0"
  hairline: "#b4c2b6"
  rule-dark: "#7f9a8a"
  ink-text: "#14201b"
  muted-text: "#3f4f46"
  ink-green: "#0a3d31"
  working-green: "#0f6b4f"
  working-green-hover: "#0b5640"
  mint: "#8fd9b8"
  serial-red: "#b3261e"
  serial-red-on-ink: "#ffb4ab"
  on-ink: "#f1f4ec"
  pure-white: "#ffffff"
typography:
  display-hero:
    fontFamily: "'Tiro Bangla', 'Anek Bangla', Georgia, serif"
    fontSize: "clamp(2.1rem, 5.6vw, 4.4rem)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "'Tiro Bangla', 'Anek Bangla', Georgia, serif"
    fontSize: "clamp(1.9rem, 4vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.005em"
  title:
    fontFamily: "'Tiro Bangla', 'Anek Bangla', Georgia, serif"
    fontSize: "clamp(1.6rem, 2.6vw, 2.1rem)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.005em"
  numeral-denomination:
    fontFamily: "'Tiro Bangla', 'Anek Bangla', Georgia, serif"
    fontSize: "clamp(4.5rem, 9vw, 7.5rem)"
    fontWeight: 400
    lineHeight: 0.82
  numeral-serial-big:
    fontFamily: "'Tiro Bangla', 'Anek Bangla', Georgia, serif"
    fontSize: "clamp(3rem, 7vw, 5rem)"
    fontWeight: 400
    lineHeight: 1
    fontFeature: "'tnum'"
  lede:
    fontFamily: "'Anek Bangla', system-ui, -apple-system, 'Segoe UI', 'Noto Sans Bengali', sans-serif"
    fontSize: "clamp(1.05rem, 1.7vw, 1.28rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "'Anek Bangla', system-ui, -apple-system, 'Segoe UI', 'Noto Sans Bengali', sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Anek Bangla', system-ui, -apple-system, 'Segoe UI', 'Noto Sans Bengali', sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
    lineHeight: 1.6
  serial:
    fontFamily: "'Anek Bangla', system-ui, -apple-system, 'Segoe UI', 'Noto Sans Bengali', sans-serif"
    fontSize: "0.9rem"
    fontWeight: 600
    lineHeight: 1.6
    letterSpacing: "0.1em"
    fontFeature: "'tnum'"
  micro:
    fontFamily: "'Anek Bangla', system-ui, -apple-system, 'Segoe UI', 'Noto Sans Bengali', sans-serif"
    fontSize: "8px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.22em"
rounded:
  hairline: "2px"
  inner-rule: "3px"
  control: "4px"
  note: "6px"
  pill: "999px"
spacing:
  chip-gap: "6px"
  gap-sm: "8px"
  gap-md: "12px"
  gap-lg: "18px"
  gutter: "clamp(16px, 4vw, 40px)"
  note-gap: "clamp(20px, 3vw, 36px)"
  section: "clamp(48px, 8vw, 104px)"
  wrap: "1180px"
components:
  button-primary:
    backgroundColor: "{colors.working-green}"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.control}"
    padding: "10px 22px"
    height: "48px"
    typography: "{typography.label}"
  button-primary-hover:
    backgroundColor: "{colors.working-green-hover}"
    textColor: "{colors.pure-white}"
  button-primary-on-ink:
    backgroundColor: "{colors.note-stock}"
    textColor: "{colors.ink-green}"
    rounded: "{rounded.control}"
    padding: "10px 22px"
    height: "48px"
  button-primary-on-ink-hover:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.ink-green}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink-green}"
    rounded: "{rounded.control}"
    padding: "10px 22px"
    height: "48px"
    typography: "{typography.label}"
  button-line-hover:
    backgroundColor: "{colors.ink-green}"
    textColor: "{colors.on-ink}"
  filter-pill:
    backgroundColor: "transparent"
    textColor: "{colors.ink-green}"
    rounded: "{rounded.pill}"
    padding: "6px 18px"
    height: "40px"
    typography: "{typography.label}"
  filter-pill-hover:
    backgroundColor: "{colors.note-stock-deep}"
    textColor: "{colors.ink-green}"
  filter-pill-pressed:
    backgroundColor: "{colors.ink-green}"
    textColor: "{colors.on-ink}"
  switch-pill-on-ink:
    backgroundColor: "transparent"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.pill}"
    padding: "6px 16px"
    height: "40px"
  switch-pill-on-ink-pressed:
    backgroundColor: "{colors.note-stock}"
    textColor: "{colors.ink-green}"
  note-face:
    backgroundColor: "{colors.ink-green}"
    textColor: "{colors.on-ink}"
  window:
    backgroundColor: "{colors.note-stock}"
    rounded: "{rounded.note}"
    padding: "10px"
  note-card:
    backgroundColor: "{colors.note-stock-deep}"
    textColor: "{colors.ink-text}"
    rounded: "{rounded.note}"
    padding: "clamp(18px, 2.4vw, 28px)"
  note-specimen:
    backgroundColor: "transparent"
    textColor: "{colors.muted-text}"
    rounded: "{rounded.note}"
    padding: "clamp(24px, 4vw, 44px)"
  chip:
    backgroundColor: "{colors.note-stock}"
    textColor: "{colors.muted-text}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  serial-label:
    backgroundColor: "{colors.note-stock}"
    textColor: "{colors.serial-red}"
    rounded: "{rounded.inner-rule}"
    padding: "1px 10px"
    typography: "{typography.serial}"
  points-band:
    backgroundColor: "{colors.note-stock-deep}"
    textColor: "{colors.ink-text}"
  gallery-thumb:
    backgroundColor: "{colors.note-stock}"
    rounded: "{rounded.control}"
    padding: "3px"
    width: "96px"
---

# Design System: Mohammad Khan, Software Showcase

## Overview

**Creative North Star: "The Security-Print Taka Note"**

The site is a Bangladeshi banknote and the software is the thing it guarantees. The hero is a deep ink-green note face worked with fine mint guilloche and microprint edges; each project is a numbered note with an inset rule and a see-through window holding a real screenshot; serial numbers in red are the catalog map. It reads as official, exact, and calm: something printed to be trusted, not a dark-mode portfolio grid.

Density is moderate and structured. Everything is flat paper with hairlines: there are no shadows, no gradients, no glass. Ornament is limited to where a note would carry it (the hero field, the thin microprint strips, and one quiet ink rosette at the contact section); content surfaces stay quiet so the screenshots do the persuading. Bangla and English are set with equal care in a Bengali-capable serif for display and a Bengali-capable sans for text.

**Key Characteristics:**
- Pale cool note stock as the ground; deep ink green owns the hero and footer.
- Red appears only as serial numbers and as the keyboard focus ring.
- Fine-line mint guilloche on green, drawn from maths at 0.6px stroke, never bitmap. One ink-colored rosette of the same engraving repeats on paper at the contact section, with microprint dividers marking the band edges.
- Screenshots are cropped to a zoomed window (150%, top left by default) so the product's interface reads at note size; a screenshot whose useful panel is elsewhere is offset to that panel (the business project shows its right-hand panel).
- Cards are notes: 1px border, an inner rule inset 6px, and a window frame around every screenshot.
- Project serials (`№ 001`, `№ 002`, ...) are the only wayfinding system.
- Flat: depth comes from borders, tone steps, and rules, never from shadow.
- Bangla is first-class: looser line height, no negative tracking.

## Colors

A restrained banknote palette: one pale paper, one deep ink, one working green for actions, a mint for hairlines on ink, and a single red kept for serials.

### Primary
- **Ink Green** (#0a3d31): The note's printed ink. Hero field, footer, headings and links on paper, nav hover rule, outlined button borders, pressed pill fill, selection highlight, double top rule of each "what you get" point, and the ink rosette on the contact section.
- **Working Green** (#0f6b4f): The filled primary action on paper (`See the software` style buttons) and the tick marks in project feature lists. Hover darkens to #0b5640 (Working Green Hover).

### Secondary
- **Guilloche Mint** (#8fd9b8): Everything drawn on the ink field: guilloche strokes (0.6px), microprint text, microprint edge rules (at 30% alpha), the denomination numeral and its label, the window's offset outline, focus ring on ink, back link on the project header.

### Tertiary
- **Serial Red** (#b3261e): Serial numbers on paper (project windows and the gallery stage frame), the big specimen serial, and the default keyboard focus ring (3px). Nothing else is red.
- **Serial Red on Ink** (#ffb4ab): The lightened red used where a serial sits on ink green (footer serial, project page serial line) so it keeps legibility.

### Neutral
- **Note Stock** (#f1f4ec): Page ground, header, window panels, chips, button text on ink. Also the on-ink text color (`on-ink`, same value).
- **Note Stock Deep** (#e6ebe0): Cards, the "what you get" band, gallery stage, pill hover fill.
- **Hairline** (#b4c2b6): All borders, dividers, scrollbar thumb, thumbnail borders, paper microprint divider rules.
- **Dark Rule** (#7f9a8a): The inset inner rule inside every note card (solid, dashed on the specimen); one step darker than Hairline so the security border reads against Note Stock Deep.
- **Ink Text** (#14201b): Body text on paper.
- **Muted Text** (#3f4f46): Secondary copy, taglines, captions, chip text, fact labels.
- **Pure White** (#ffffff): Text on Working Green buttons, hover fill for paper buttons on ink, and the backing behind screenshots.

### Named Rules
**The Serial-Only Red Rule.** Red marks serial numbers and focus, nothing else. It is never a button, a link, an alert color, or decoration; its scarcity is what makes a serial read as a serial.

**The Ink Owns the Field Rule.** Green fills are reserved for the hero note face, the footer, and active (pressed) controls. Content sections sit on paper, never on green.

**The Paper Steps Rule.** Surface hierarchy is two paper tones (Note Stock, Note Stock Deep) plus Hairline. A new surface picks one of these; it does not invent a third tint.

## Typography

**Display Font:** Tiro Bangla (with Anek Bangla, Georgia, serif), self-hosted woff2
**Body Font:** Anek Bangla (with system-ui, Segoe UI, Noto Sans Bengali, sans-serif), self-hosted variable 400-700
**Label/Mono Font:** none; labels are Anek Bangla at 600.

**Character:** Tiro Bangla gives headings and numerals the engraved authority of a banknote; Anek Bangla keeps long reading plain and clear in both scripts. Both ship Latin and Bengali subsets so English and Bangla share one voice.

### Hierarchy
- **Display** (400, clamp(2.1rem, 5.6vw, 4.4rem), 1.12; Bangla clamp(2rem, 5vw, 3.7rem) at 1.3): The single hero sentence on ink, capped near 15-16ch. Project page title uses clamp(2.4rem, 6.4vw, 5rem).
- **Headline** (400, clamp(1.9rem, 4vw, 3rem), 1.12): Section headings; contact heading is slightly larger, clamp(2rem, 4.6vw, 3.4rem), max 18ch.
- **Title** (400, clamp(1.6rem, 2.6vw, 2.1rem), 1.12): Project note names. Point headings are 1.35rem.
- **Numerals** (400, denomination clamp(4.5rem, 9vw, 7.5rem) at 0.82; specimen serial clamp(3rem, 7vw, 5rem) at 1, tabular figures): The denomination (count of working programs) in mint, the specimen serial in red.
- **Body** (400, 17px, 1.6; Bangla 1.8): Running text. Lede is clamp(1.05rem, 1.7vw, 1.28rem), max 46ch. Prose is held to 60-62ch, taglines 40ch.
- **Label** (600, 0.95rem; pills 0.92-0.95rem, chips 0.82rem at 500): Buttons, pills, links, nav (500).
- **Serial** (600, 0.9rem, 0.1em tracking, tabular figures): Serial numbers in the form `№ 001`, Bangla digits when the language is Bangla.
- **Microprint** (400, 8px, 0.22em tracking, uppercase, mint at 0.75 opacity on ink; Ink Green at 0.5 opacity between hairlines on paper): Decorative repeated strip of the name and "SOFTWARE" on the edges of the note face, the footer, and as dividers above the "what you get" band and the contact section. Always `aria-hidden`.

### Named Rules
**The Engraved Numeral Rule.** Numbers that are part of the note (denomination, serials) use the display serif or tabular figures; they are never set in a generic sans at display size.

**The Bangla Leading Rule.** Under Bengali language, headings use line-height 1.3 with zero letter-spacing and body 1.8. Bangla is never squeezed to Latin proportions.

**The Microprint Is Texture Rule.** The 8px microprint carries no information. Anything a visitor must read is at 0.82rem or larger.

## Layout

A single centered wrap of 1180px with a fluid gutter (16px to 40px, `4vw`) and generous vertical section rhythm (48px to 104px). Pages run header, note-face hero, project notes, a paper-deep "what you get" band, contact, ink footer.

- **Hero:** two-column grid (1.25fr text, 1fr window), centered vertically, collapsing to one column at 860px with extra bottom padding so the denomination clears. The denomination numeral pins to the lower right of the note face, inside the wrap's right edge.
- **Project notes:** auto-fit grid, minimum 420px (or 100% on narrow screens), gap 20px to 36px. The specimen note spans the full row.
- **Points band:** auto-fit grid, minimum 240px, preceded by a paper microprint divider; a second divider sits above contact.
- **Contact:** left-aligned text on paper with the ink rosette anchored right (up to 760px wide, 80vw max, bleeding 4% off the edge) behind it.
- **Project page:** header on the note face, then a gallery stack (serial on the stage frame, "sample data" caption below the thumbnails), then a two-column prose and facts layout (1.2fr, 1fr) that collapses at 860px. Facts are a definition list with an 8.5em label column.
- **Breakpoints:** 620px (all header links hide except the last, Contact, which turns semibold; below 400px the brand, link and language switch shrink), 760px (specimen note stacks to one column), 860px (hero and project columns collapse).
- Header is sticky, 64px minimum, paper with a hairline underneath; anchor scrolling offsets 76px.
- Touch targets: buttons 48px high, pills 40px, language switch buttons 32px inside a pill.

## Elevation & Depth

There are no shadows. Depth is printed, not lifted: a 1px Hairline border, an inset second rule 6px inside every note (the security-border device), tonal steps between Note Stock and Note Stock Deep, a 5px double Ink Green rule heading each "what you get" point, and a mint outline offset 5px around the hero window so it reads as a framed aperture. Surfaces are flat at rest; the only state response is a color fill change and a 3% scale of the cropped screenshot inside its card window on hover.

### Named Rules
**The No-Shadow Rule.** No `box-shadow` anywhere. If something must stand out, add a rule, an outline, or a tone step.

**The Inner Rule Rule.** Every note card carries its inset rule in Dark Rule (#7f9a8a; 6px inside, 3px radius). Specimen notes keep the same inset but dashed.

## Shapes

Small, near-square corners to match printed stock: 6px on notes, windows, and stages; 4px on buttons and thumbnails; 3px on the inner rule and serial label; 2px on screenshots inside frames. Pill (999px) is reserved for toggles that behave like a switch or filter: language switch, filter pills, hero screenshot switcher, chips. Borders are 1px hairline (1.5px on buttons and thumbnails, 2px for the pressed thumbnail outline, a 5px double rule for point tops). The "window" is the signature silhouette: a paper frame with a smaller bordered, cropped screenshot inside and a serial label breaking the top edge; the project gallery stage borrows it with the serial on the stage frame. Arrows and external-link marks are authored line SVGs (1.8px round stroke, 1.05em), never text glyphs.

## Components

### Buttons
- **Shape:** Square-ish (4px), 48px tall, padding 10px 22px, semibold label, 1.5px border.
- **Primary (on paper):** Working Green fill, white text. Hover to Working Green Hover. Active nudges down 1px.
- **Primary (on ink):** Note Stock fill, Ink Green text; hover goes white.
- **Line (secondary):** Transparent with Ink Green border and text; hover fills Ink Green with paper text. On ink it uses a paper border and text and fills paper on hover.
- **Icons:** Text links, back link, pager buttons and the code button carry an inline line SVG arrow (left, right, or outward) after or before the label, 6px gap, inheriting the label color.
- **Focus:** 3px Serial Red ring (3px offset) on paper; 3px Mint on ink, note face and footer.
- **Transition:** 0.25s with the shared out-expo easing on background, color, border, transform.

### Filter Pills and Switches
- **Style:** Pill, 40px tall, 1px Ink Green border, Ink Green label at 600, transparent.
- **State:** Hover fills Note Stock Deep; `aria-pressed="true"` fills Ink Green with paper text. The hero screenshot switcher mirrors this on ink (paper outline at 55% alpha, pressed fills paper). The language switch is a pill container holding two pill buttons, pressed one filled Ink Green.

### The Note Face (hero)
A full-bleed Ink Green section with a mint guilloche SVG behind everything (z-index -1; two rosettes and a band of waves, 46 paths in all), a microprint strip along top and bottom edges separated by a 30% mint hairline, the one-sentence headline and lede at left, the window at right, and the denomination pinned in the lower right. Its guilloche carries the page's one entrance animation (see Motion).

### Ink Rosette (contact)
The same hypotrochoid engraving drawn in Ink Green (0.6px non-scaling strokes, 20 paths at 16% opacity) on a paper section, right-anchored behind the contact heading and actions. Texture only; the text sits above it and keeps full contrast.

### Window
Paper frame, 10px padding, 6px radius, with a 1px Mint outline offset 5px on ink. Holds a bordered 16:10 crop (2px radius, white backing) in which the screenshot is scaled to 150% and anchored top left, so the interface reads at a glance; for the business project the image is shifted left by 50% and up by 7% of the frame width to show the right-hand panel. A red serial label sits across the top-left edge (-13px) on a paper plate. Caption below in Muted Text at 0.85rem.

### Note Card
Note Stock Deep, 1px Hairline border, 6px radius, padding 18px to 28px, an inset 6px inner rule in Dark Rule. Order: window with serial (the 150% crop, top left or panel-offset; hover scales the image 1.03 over 0.6s), title as a link (underline on hover), tagline in Muted Text, chips, then actions (primary and text links). The window inside a card drops its mint outline and takes a hairline border.

### Specimen Note
The "next note" slot: transparent, dashed border and dashed inner rule, full row width. Three columns: large Serial Red numeral, title and one-line text, and a button; stacks at 760px.

### Chips
Pill, Note Stock fill, 1px Hairline border, Muted Text at 0.82rem, padding 2px 10px, 6px gap. Informational only, not interactive.

### Points Band
A paper-deep band with hairline rules above and below, holding auto-fit points. Each point is double-ruled like printed stock: a 5px double Ink Green top rule, then a title and a Muted Text sentence. No icons and no serials; the double rule alone marks each point.

### Project Gallery
A paper-deep stage (6px radius, hairline, 10px padding) that carries the red serial across its top-left edge, holding one uncropped screenshot at a time (phone shots capped at 340px wide), and a thumbnail row of 96px buttons (3px padding, 4px radius, 56px crop). Pressed thumbnail gets an Ink Green border plus a 2px outline offset 1px. Below: prose with tick-mark feature lists (Working Green check drawn in CSS), facts definition list, video with 6px radius and hairline, and a previous/next pager with line-arrow buttons. A "Screens show sample data, not real customers" caption (0.92rem, Muted Text) sits under the gallery, and a matching note under the home section heading.

### Navigation
Brand wordmark in the display serif (1.35rem, Ink Green), inline anchor links (500) with a 2px Ink Green underline on hover, and the language switch. Under 620px only the last link (Contact) stays, set semibold in Ink Green.

### Motion
- **Guilloche reveal:** the hero guilloche SVG as a whole fades from 0 to full opacity while easing from scale 1.06 to 1 over 1.6s with an out-expo curve (`cubic-bezier(0.16, 1, 0.3, 1)`), backwards-filled. One element, one gesture; individual paths are not animated. The pattern is generated from hypotrochoids (two rosettes and wave bands) so it stays crisp at any size. The contact rosette is static.
- **State motion:** 0.25s color and fill transitions, a 1px press on buttons, and the 0.6s screenshot scale in note cards and the hero window. Smooth anchor scrolling.
- **Reduced motion:** the reveal is removed (the pattern is simply present), all transitions collapse to 0.01ms, and smooth scrolling is turned off.
- **Print:** header, guilloche, and microprint are hidden; ink faces become plain black on white.

## Do's and Don'ts

### Do:
- **Do** keep red (#b3261e, or #ffb4ab on ink) for serial numbers and focus only.
- **Do** frame every product screenshot in a window (or the gallery stage): paper plate, hairline-bordered image, red serial across the top edge; crop hero and card screenshots to 150%, top left unless another panel is the point.
- **Do** give every new project a note in the grid with the next serial in sequence; adding a project is a data change.
- **Do** draw ornament as thin vector lines: 0.6px non-scaling strokes, mint on ink and Ink Green at 16% opacity on paper.
- **Do** draw arrows and link marks as authored line SVGs that inherit the label color.
- **Do** mark transitions between paper sections with a paper microprint divider and head each "what you get" point with a double rule alone.
- **Do** build depth from the inset 6px rule, hairline borders, and the two paper tones.
- **Do** use `aria-pressed` pills for any toggle or filter, 40px tall minimum, and show focus with the 3px ring (mint on ink).
- **Do** set Bangla with line-height 1.8 body, 1.3 headings, and zero letter-spacing.
- **Do** keep decorative layers (`guilloche`, microprint, denomination duplicate) `aria-hidden` and provide the real value to screen readers.
- **Do** honor reduced motion by removing the guilloche reveal and zeroing transitions.
- **Do** say that screens show sample data wherever real-looking screenshots appear.

### Don't:
- **Don't** add `box-shadow`, gradients, glass, or glow to any surface.
- **Don't** fill content sections with Ink Green, or put guilloche behind reading text beyond the hero note face and the single right-anchored 16% ink rosette in contact.
- **Don't** use icons as decoration in the points band, or text glyphs for arrows.
- **Don't** use a dark-mode portfolio grid or a split hero with a badge row; the hero is the note face.
- **Don't** put any information into microprint or text under 0.82rem.
- **Don't** use rounded corners above 6px on rectangles, or pills for anything that is not a switch, filter, or chip.
- **Don't** show invented clients, counts, prices, phone numbers, or demo URLs; only the real screenshots, videos, and GitHub link.
- **Don't** introduce a third paper tint or a new accent hue.
