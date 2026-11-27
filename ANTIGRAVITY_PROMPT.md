# Antigravity build prompt — Vedic Cards Foundation Course

You are a senior conversion-focused web designer and front-end engineer. Build/refine the Vedic Cards Foundation Course landing page using the supplied `index.html`, `css/style.css`, and `js/main.js`.

## Design target
Match the supplied visual reference: premium modern Vedic editorial, warm ivory/cream paper-like surfaces, muted champagne-gold details, restrained saffron CTAs, elegant serif headlines, clean sans-serif body copy, real photography, cinematic but subtle movement. Fonts: Newsreader for display headings and Manrope for UI/body.

## Non-negotiable mobile-first requirements
- Design for a 360px-wide phone first, then scale up to tablet and desktop.
- At 320px, 360px, 375px and 390px: no horizontal scrolling, clipped text, overlapping buttons, tiny tap targets or awkward image crops.
- The first mobile screen must communicate course name, what it is, intended audience, ₹471 fee and the primary CTA without requiring a long scroll. Keep the hero CTA visible early.
- Mobile layout is a clean single column. Stack hero text before the visual. Convert the 72-card categories into compact vertical cards. Use two-column audience cards only if they remain readable; stack when needed.
- Keep a fixed bottom mobile CTA labelled exactly `Enroll Now – ₹471`. Add sufficient body bottom padding so it never covers content or footer controls.
- Mobile navigation must open/close accessibly, close after selecting a link, and work with keyboard.
- Minimum body copy 16px where practical; small metadata must remain comfortably readable. Buttons/tap targets should be at least 44px high.
- Use responsive images with `width:100%; height:auto; object-fit:cover`, correct focal positioning, and explicit aspect ratios to avoid layout shift.
- Respect `prefers-reduced-motion`. Never make animation necessary to understand content.

## Desktop direction
- Wide editorial hero with copy on the left and real card-deck/instructor photography on the right.
- Spacious section rhythm, strong type hierarchy, thin gold dividers, restrained decorative zodiac motifs.
- Use a dark cinematic classroom/student-photo section as a contrast beat between light sections.
- Avoid generic mystical stock imagery, excessive stars, purple gradients, glowing UI, glassmorphism, clutter and template-looking icon grids.

## Motion
Use subtle entrance reveals, gentle image parallax and restrained card movement only where they improve the story. Keep motion performant and disable/reduce it for reduced-motion users and small/low-powered devices. Do not add large animation libraries unless necessary; this starter uses vanilla JS/CSS.

## Content accuracy — absolutely important
Use the provided PDF “Vedic Cards Foundation Course – Landing Page Package” as the source of truth. Keep the page visitor-facing and conversational Hinglish. Do not invent facts, modules, credentials, testimonials, student counts, scarcity, outcomes, prediction/accuracy promises, certificates, recordings, bonuses or refund terms.

Confirmed facts:
- Vedic Cards Foundation Course by Vivek Vats.
- Fee: ₹471.
- 72-card structure: 12 Zodiac Cards, 12 Planetary Cards, 48 Vision Cards.
- The system explores Rashis, Grahas, planetary periods, symbolic meanings and different life aspects.
- Live batch classes, approximately 5–6 days.
- The Advanced Vedic Cards Course is introduced during live classes; ₹471 covers the Foundation Course only.

Keep unresolved details as clearly marked working placeholders, not published claims:
- Exact role/meaning of Vision Cards.
- Final syllabus.
- Verified instructor biography and portrait.
- Class platform, timing, language, batch dates and session duration.
- Recordings, certificate, support, notes, refund/cancellation policy.
- Whether ₹471 includes taxes, payment methods and post-payment joining process.
- Whether a physical/digital deck is included or required.
- Advanced Course fee and whether it is optional.
- Approved privacy, terms and refund policy links.

Use one CTA label everywhere: `Enroll Now – ₹471`. Do not create fake countdowns or fake discount pricing.

## Asset workflow
First inventory all files in `assets/`. Prefer the client's real Vedic Cards deck photos, Vivek's approved portrait, classroom teaching and student-interaction photos. Do not replace missing real photos with AI Tarot cards or stock spiritual imagery. If an asset is missing, keep a clearly labelled neutral placeholder and report exactly which asset is needed. Optimize large photos to WebP/AVIF and videos to compressed MP4/WebM with poster images. Do not autoplay audio; use muted video only if it materially improves the section.

## Required workflow
1. Inspect all existing files and asset folders before changing anything.
2. Review the supplied design-reference image alongside this prompt.
3. Audit the current page at 320, 360, 375, 390, 768, 1024 and 1440px.
4. Improve the design and implement responsive behavior in the existing files. Do not migrate to React, Next.js, Tailwind or another framework. Keep plain HTML, CSS and vanilla JavaScript.
5. Test navigation, FAQ, sticky CTA, anchor scrolling, keyboard accessibility, reduced motion and checkout-link handling.
6. Check for horizontal overflow, console errors, broken assets and layout shifts.
7. Return a concise report: files changed, assets used, responsive tests passed, missing assets, and all content placeholders still awaiting confirmation.

Do not stop after writing a plan. Implement the page and test it.
