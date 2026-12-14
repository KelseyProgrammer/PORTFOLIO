# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted equally (confirmed 2026-12-14):

- **Hiring teams**: recruiters and engineering managers evaluating Christopher Ament for a full-time engineering role. They are vetting quickly, often from a link in a resume or LinkedIn profile, and want proof of shipped work and a resume.
- **Prospective freelance clients**: small-business owners and founders deciding whether to hire him for a project. They want to see work like their own and an easy way to start a conversation.

## Product Purpose

The personal portfolio of Christopher Ament, a full-stack engineer based in St. Augustine, FL. It introduces him, shows what he has built, and gives visitors a way to reach him.

A successful visit ends in any of these (all confirmed, none ranked above the others):

- a message to him, by email or the contact form;
- the resume opened;
- a click through to a live product or project;
- a follow-up on LinkedIn or GitHub.

## Positioning

Range, shipped end-to-end: the same engineer writes real-time C++ audio plugins, builds web platforms for his own businesses, and delivers client sites. The breadth is the claim to protect; founder status and the music and installation background support it rather than lead it.

## Operating Context

- Single static page, deployed at christopherament.netlify.app from the `main` branch of the GitHub repo.
- Visitors arrive from the resume, LinkedIn, GitHub, and shared links. The page is also embedded in an iframe on LinkedIn, and `index.html` carries dedicated in-iframe behavior for that.
- Content lives in three views opened from the landing screen: Who I am, What I've built, How to reach me.
- The contact form posts to Getform; email is the parallel channel.

## Capabilities and Constraints

- Plain HTML, CSS, and jQuery on the HTML5 UP "Dimension" template, with a custom design layer appended to `assets/css/main.css`. No build step.
- Design, copy, layout, and UX decisions follow `DESIGN-PRINCIPLES.md` (Perception-First Design and Design with Intent); every decision needs a stated reason.
- Project thumbnails are real screenshots of the live sites, never designed placeholder graphics.
- `images/og-image.jpg` is a screenshot of the hero and must be regenerated when the hero changes.
- Kindred and Deckbook are client work (confirmed 2026-12-14). **Open:** which parts he built and the stack are not yet stated on the site. RESUME.md mentions "Crewmarket, a marketplace connecting sportfishing crews with charter work"; whether that is Deckbook is unconfirmed.
- The contact form submits in place to Getform and reports success or failure on the page. **Open:** a real submission has not been tested end to end since this change.

## Brand Commitments

- Name and titles as used on the site: Christopher (Chris) Ament, full-stack engineer; founder of Ament Audio and Ament Home & Tech.
- First-person, conversational voice. Section names are plain statements in that voice ("Who I am", "What I've built", "How to reach me"), and the nav uses the same words as the headings it opens.
- The committed visual direction and its audio-signal motif are recorded in the code and are not to be replaced without a deliberate redesign.

## Evidence on Hand

- Live products: amentaudio.com (three commercial VST plugins: FREECODER, HALATION, LIMINAL) and amenttech.com.
- Live projects: growkindred.com, deckbook-demo.vercel.app, juanditobandito.com, the Pulse Health app, DevSync, Spectral Salon, and the Venu repository on GitHub.
- Resume: `resume.pdf`, `resume.html`, and `RESUME.md`.
- Stated figures already on the site: DevSync "over 100 users"; Pulse built on a five-developer team; Juandito Bandito's archive of 24 series and 169 frames.
- **Absent, do not fabricate:** client testimonials. A placeholder block is commented out in `index.html` until real quotes arrive, verbatim and with permission. No usage metrics, revenue, or customer counts beyond the figures above.

## Product Principles

1. **Proof over description.** Every claim points at something live that the visitor can open.
2. **Both audiences, one page.** Nothing that helps a hiring team may cost a prospective client their path, and the reverse.
3. **Every route out is a win.** Message, resume, live product, and profile links all stay easy to find; none is hidden to favor another.
4. **Say only what is true.** No invented testimonials, numbers, or roles; unknowns stay marked as unknown.
5. **Reasons, not taste.** A change ships with a cognitive or evidence-based reason, per `DESIGN-PRINCIPLES.md`.

## Accessibility & Inclusion

Non-negotiable per the project instructions: no dark patterns, fully keyboard-navigable, screen-reader viable, and sufficient contrast. Motion respects `prefers-reduced-motion`.
