# DJ RIAN QA handoff

Status: source audit complete; rendered QA and token documentation pending dist/index.html and styles.css.

## Source facts

- Visually inspected tmp/pdfs/page-1-preview.png and page-2.png against extraction records.
- Verified DJ RIAN; booking 0896387033; five years; Vinahouse, Houselak, Open Format; RIAN IN DA HOUSE.
- Facebook Duong Rian and TikTok Rian are display names only. No verified social URLs. Do not guess links.
- Do not infer a start year or increment the source experience claim.
- Minor copy issue: content.json page 2 says “ngắn bó”; the visible PDF says “gắn bó”. Use the visible wording.
- Download PDF SHA256 matches source: 5F883DAB136DE8A94233A9608236E889D923E0CA837D5444CC410438D8F0DE89.

## Crops and provenance

- Seven PNG dimensions match asset-manifest.json; all have provenance.json entries.
- Five derived crops sampled every 23 pixels match declared parents and crop origins: 2,508 samples, zero mismatches.
- hero-portrait is rectangular page-2 artwork with full head and original background, not a transparent cutout.
- performance-01 and performance-02 are crops from page-1 collage, retaining neon borders and adjacent artwork; performance-02 includes poster lettering. Do not invent venues/dates or describe them as independent original event photos.
- stage-wide is artwork, not proof of a specific audience/event. Use decorative alt when atmospheric.
- Existing extraction scripts support lineage. This audit checks existing renders and crop pixels; extraction itself has not been independently rerun.

## motion.js static review

- node --check passes. No static blocker found; browser integration remains pending.
- Reduced-motion preference is read before entrance; disabling cancels animations/rAF, clears transforms, sets data-motion=off.
- Parallax capped at 32px; pointer displacement 6px and fine-hover only; passive scroll/resize; rAF scheduled on demand, canceled when document hidden.
- Base CSS must keep content visible for no-JS and observer fallback. CSS animations/smooth-scroll must also honor manual pause and OS preference.
- Menu closes on nav click/Escape; Escape returns focus to toggle. Verify mobile hidden menu links are removed from focus order by CSS.
- Gallery uses native showModal with alt/caption and outside-click/close button. Verify dialog name, Escape and focus restoration.
- Copy uses verified phone with failure fallback. HTML .copy-status must be a live region.
- Hooks: .hero, .hero-portrait, .hero-title, .hero-copy, .hero-bottom, .motion-toggle, .menu-toggle, #site-nav, .gallery-dialog, .dialog-image, .dialog-caption, .dialog-close, .gallery-frame, .copy-phone, .copy-status.

## Pending rendered acceptance

- Desktop/tablet/390px/320px: no overflow, deliberate portrait crops, legible booking CTA, no nav overlap, anchors clear fixed header.
- Keyboard: skip link, visible focus/order, menu toggle/Escape, gallery open/close/Escape/focus return, telephone/download/copy.
- Reduced motion before load, live OS changes, manual toggle; no blank content without JS.
- Booking phone links correct, download original PDF, copy success/failure announcements; no fake form/guessed socials/invented music releases, venues or testimonials.
- Gallery images/captions/alt, accessible dialog name, close target, bounded mobile image and native modal background isolation.
- Landmarks, one h1, heading order, button names/states, live status, dimensions, decorative images, text contrast 4.5:1 (large 3:1), 200% zoom, mobile tap targets.
- Craft: real fonts; visible base states; palette selection/focus/scrollbars; hover/focus; measured type/spacing.

## Documentation

After CSS completion, extract actual used tokens into root DESIGN.md canonical YAML and eight ordered sections. Put motion, breakpoints, shadows and self-contained component snippets in schemaVersion 2 .impeccable/design.json. Qualitative authority is the committed stage-poster brief. No new end-user questions.
