---
name: DJ RIAN
description: Artist portfolio derived from the supplied neon stage profile.
colors:
  stage: "#060c1a"
  surface: "#0a1426"
  text: "#edf3ff"
  secondary-text: "#b4c4de"
  cyan: "#5ae4ff"
  magenta: "#ed72f4"
  line: "#27364d"
typography:
  display:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "clamp(80px, 8vw, 96px)"
    fontWeight: 800
    lineHeight: 0.84
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "clamp(38px, 4.3vw, 60px)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Be Vietnam Pro, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "Be Vietnam Pro, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.8
rounded:
  square: "0px"
spacing:
  small: "20px"
  group: "24px"
  medium: "36px"
  column: "64px"
  section: "112px"
components:
  button-primary:
    backgroundColor: "{colors.cyan}"
    textColor: "{colors.stage}"
    rounded: "{rounded.square}"
    padding: "13px 22px"
    height: "52px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    rounded: "{rounded.square}"
    padding: "13px 22px"
    height: "52px"
---

## Overview

**Creative North Star: "RIAN in the stage lights"**

The supplied artist profile sets the visual authority: navy stage darkness, cyan and magenta lighting, and actual portraits and performance imagery. The landing page keeps those materials and gives the artist room to lead.

Condensed display lettering establishes the stage presence. Vietnamese body text remains open and readable, with restrained interface controls and a clear booking action. Motion adds light and photographic depth while preserving a complete static experience.

**Key Characteristics:**

- Source photography leads the first viewport.
- Navy surfaces, cyan actions and magenta secondary accents.
- Condensed display type with locally hosted Vietnamese body typography.
- Square controls, hairline boundaries and varied image scale.
- Optional lighting, entrance, pointer and scroll motion.

## Colors

Cyan and magenta are drawn from the supplied stage artwork. Cyan marks actions and emphasis, magenta distinguishes secondary accents. White and muted blue text sit on navy fields; primary buttons use navy text on cyan. Measured solid-color text pairs exceed 4.5:1 contrast.

## Typography

Barlow Condensed 700/800 supplies display and brand lettering; Be Vietnam Pro 400/600 supplies copy and controls. Both are served locally under their bundled OFL licenses. Body paragraphs are 1rem on all breakpoints, with 2 line-height in the bilingual statements. Controls use 0.875rem; secondary captions use 0.8125rem. Mobile headings use 42px; the hero name uses 86px, reduced to 76px below 360px.

## Layout

Desktop content is capped at 1200px with 56px outer clearance. The fixed masthead is 88px tall. Two-column statements and staggered photographs create the main reading rhythm. Sections use 112px vertical padding, reduced to 88px below 1100px and 64px below 760px. Narrow layouts use 20px side margins, a 72px masthead and single-column content. Navigation folds into a menu below 760px. Anchor scroll padding clears the masthead.

## Elevation & Depth

Photographic lighting, dark overlays and overlap create depth. There are no box shadows. The native gallery dialog uses a dark backdrop and a one-pixel boundary. Pointer motion is limited to six pixels; scroll movement is capped at 32px.

## Shapes

Controls and frames use square corners. One-pixel hairlines separate content and image regions. The source artwork supplies its own angular neon geometry; the page does not reconstruct photographic contours with CSS.

## Components

Primary booking links use navy text on cyan, a telephone icon and a minimum 52px height. The outline download action uses a document icon. Gallery buttons open a named native dialog, with a 44px close button and Escape support. The copy button announces success or recovery through a live region. Focus uses a 2px cyan outline at 6px offset. Mobile navigation exposes aria-expanded and returns focus on Escape. A footer button pauses motion; the operating system preference is applied before entrance animation.

## Do's and Don'ts

- Do preserve facts, names and source imagery from the PDF.
- Do retain readable 1rem body copy on narrow screens.
- Do keep the base content visible without JavaScript or animation.
- Do use cyan focus and action treatments consistently.
- Don't invent social URLs, recordings, clients, venues or testimonials.
- Don't treat the source collage crops as higher-resolution original photographs.
- Don't add audio playback controls without a supplied recording.

