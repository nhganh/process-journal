# PROCESS JOURNEY — SONIC ARCHIVE
2026–2027 · Level 6 Graphic Design
Source of truth: https://www.figma.com/design/if3uYIz9YQyWxcL9Elegxu/
Approved pages: desktop 49:985 / 57:1279 / 70:1946; tablet 75:2770 / 75:2876 / 75:2959; mobile 76:3298 / 78:3362 / 78:3445. Sixteen chapter designs per breakpoint. Implement, not redesign.

## Foundations
Klein Blue #4100F5; Citric #CDF564; Aquamarine #9BF0E1; Fuchsia #F037A5; Tangerine #FF4632; Black #191414; Reading Surface #F5F5F0.
Be Vietnam Pro (display), Inter (body), IBM Plex Mono (metadata), Playfair Display (editorial).
Desktop 1440 reference: 48px actual page margins. Tablet 768: 32px. Mobile 390: 20px.
Keep original artwork, hierarchy, rotation, and responsive reflow. Do not treat incomplete start animation variants as final visual references.

## Motion
Bold design, gentle motion. Landing entrances: approx 800ms; chapters approx 600ms; titles stagger by line; metadata immediate, graphics later. Folder hover 220ms; navigation 200ms; overlay 180ms; search state 120ms; audio controls 150ms; back to top 350ms nominal (native smooth scroll may differ). Scroll reveal once only, no delayed body copy. Respect prefers-reduced-motion. Never hide essential content when JS fails. Sticker/cassette motion is approved as a study, not a required continuous loop. Vinyl rotation only while real audio plays.

## Functionality
Sticky navigation with offsets 24/32/20px; footer Back to top, independent non-fixed top anchor. Responsive menu and chapter index. EN/VI with persisted preference; Creative/Reading mode; accessible global search, image and PDF viewer, Sonic Desk.
19 canonical pages (three landing/home and sixteen chapters) rendered responsively, not 57 separate HTML documents. FMP 10 chapters, Second Project 6 chapters. Content and media remain pending until actual evidence is supplied. Never fabricate research findings, images, recordings, references or durations.
## Quality gates
Compare complete Figma artwork at 1440, 768, 390. Test overflow, keyboard and focus, overlay dismissal and return focus, Vietnamese wrapping, link routing, reduced motion, no-JS content, asset loading, mobile touch targets and actual media playback.
Existing Figma prototype is structurally linked but runtime visual QA remains pending.
## Deployment
Build in develop/sonic-archive; main remains untouched until reviewed. Use relative URLs for GitHub Pages subdirectory. No private research data or personal identifiers in the public repository without explicit approval.
