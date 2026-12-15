---
name: Christopher Ament Portfolio
description: A warm, near-black portfolio lit by one gold signal.
colors:
  signal-gold: "#d9a441"
  signal-gold-bright: "#e5b355"
  signal-gold-soft: "rgba(217, 164, 65, 0.35)"
  darkroom: "#131110"
  scope-black: "#0e0c0a"
  surface: "#1b1815"
  surface-raised: "#221e1a"
  paper: "#ede6d8"
  muted: "#a99e8a"
  hairline: "rgba(233, 218, 189, 0.14)"
  hairline-strong: "rgba(233, 218, 189, 0.3)"
  hairline-field: "rgba(233, 218, 189, 0.42)"
typography:
  display:
    fontFamily: "Satoshi, 'Helvetica Neue', sans-serif"
    fontSize: "3.4rem"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Satoshi, 'Helvetica Neue', sans-serif"
    fontSize: "1.6rem"
    fontWeight: 700
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Satoshi, 'Helvetica Neue', sans-serif"
    fontSize: "1.3rem"
    fontWeight: 700
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Satoshi, 'Helvetica Neue', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "'Geist Mono', 'SF Mono', Menlo, monospace"
    fontSize: "max(11px, 0.7rem)"
    fontWeight: 400
    letterSpacing: "0.22em"
rounded:
  control: "2px"
  media: "3px"
  surface: "4px"
spacing:
  card: "1.25rem"
  group: "1.75rem"
  panel: "2.75rem"
  section: "3.5rem"
components:
  button-primary:
    backgroundColor: "{colors.signal-gold}"
    textColor: "{colors.darkroom}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0.85rem 1.5rem"
  button-primary-hover:
    backgroundColor: "{colors.signal-gold-bright}"
    textColor: "{colors.darkroom}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0.85rem 1.5rem"
  button-ghost-hover:
    textColor: "{colors.signal-gold}"
  nav-item:
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    height: "2.75rem"
    padding: "0 1.1rem"
  nav-item-hover:
    textColor: "{colors.signal-gold}"
  panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.surface}"
    padding: "2.75rem"
  project-card:
    backgroundColor: "{colors.surface-raised}"
    rounded: "{rounded.surface}"
    padding: "1.25rem"
  field:
    backgroundColor: "{colors.darkroom}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "0.75rem"
  scope:
    backgroundColor: "{colors.scope-black}"
    rounded: "{rounded.surface}"
    height: "240px"
---

# Design System: Christopher Ament Portfolio

## Overview

**Creative North Star: "The Warm Darkroom"**

The page is a dark room with one light in it. Everything sits on a near-black warm charcoal, and the only colour is a single gold that behaves like a signal: it draws the waveforms in the hero, traces the oscilloscope in the bio, marks the labels, and lights whatever the visitor touches. Nothing else competes with it.

The owner is an audio engineer and plugin developer, so the room's instruments are audio instruments. Motion and decoration extend one language, the audio signal (waveforms, a scope trace, drifting dust, gold flakes off the cursor), and no second metaphor is introduced. The components read as a quiet instrument panel: hairline frames, mono uppercase labels, and nothing raised until it is touched.

The system is deliberately small. Two typefaces, one accent, three corner radii, and one hover response. Designed placeholder graphics were rejected for this project; project imagery is always a real screenshot of the live site.

**Key Characteristics:**
- Near-black warm charcoal ground with a faint film grain and a soft gold glow from the top edge.
- One accent, Signal Gold, used for signal drawing, labels, the primary action, and interaction states.
- Hairline borders define every surface; shadow appears only on hover.
- Satoshi for all reading text; Geist Mono for short uppercase labels.
- Audio-signal motif carried by two canvases: the hero waveforms and the bio oscilloscope.

## Colors

A warm monochrome of charcoal and paper tones, with a single gold.

### Primary
- **Signal Gold** (`signal-gold`): the one accent. Canvas waveforms and the scope trace, mono labels and project tags, the primary button fill, the short lead on each section rule, focus rings, text selection, and the caret.
- **Signal Gold, bright** (`signal-gold-bright`): the hover state of anything already gold.
- **Signal Gold, soft** (`signal-gold-soft`): link underlines at rest and card borders on hover.

### Neutral
- **Darkroom** (`darkroom`): the page ground, and the fill of form fields so they read as recessed.
- **Scope Black** (`scope-black`): the oscilloscope screen only, darker than the ground so the trace glows.
- **Surface** (`surface`): the article panels.
- **Surface, raised** (`surface-raised`): project cards sitting inside a panel.
- **Paper** (`paper`): headings, links, field text, and nav labels at rest.
- **Muted** (`muted`): body copy, form labels, and icons at rest.
- **Hairline** (`hairline`): default borders and dividers.
- **Hairline, strong** (`hairline-strong`): borders on controls (ghost buttons, the logo ring, Close, social icon rings).
- **Hairline, field** (`hairline-field`): the edge of form fields, strong enough to reach 3:1 against the panel.

### Named Rules
**The One Light Rule.** Signal Gold is the only hue on the page. No second accent, no status colours, no tinted sections.

**The Earned Gold Rule.** At rest, gold marks only signal drawing, labels, the section-rule lead, and the single primary action in a view. Everything else turns gold only in response to hover or focus.

## Typography

**Display Font:** Satoshi (with 'Helvetica Neue', sans-serif), self-hosted in `assets/webfonts/satoshi/` at weights 400, 400 italic, 500, 700, and 900.
**Body Font:** Satoshi.
**Label/Mono Font:** Geist Mono (with 'SF Mono', Menlo, monospace).

**Character:** A heavy, tight geometric sans for the name against light, generously leaded body copy, with widely tracked mono capitals for labels that read like panel markings.

### Hierarchy
- **Display** (900, 3.4rem, line-height 1.05, tracking -0.02em): the name in the hero only. 2.3rem at 736px and below.
- **Headline** (700, 1.6rem, tracking -0.01em): the heading of each article panel, sitting on a hairline rule with a 3.5rem gold lead.
- **Title** (700, 1.3rem, tracking -0.01em): project names.
- **Body** (400, 1rem, line-height 1.75, Muted): article copy. Project descriptions and principles run slightly smaller (0.94rem, line-height 1.6 to 1.7). The hero lede is 1.15rem at line-height 1.55.
- **Label** (Geist Mono 400, max(11px, 0.62rem to 0.75rem), tracking 0.18em to 0.45em, uppercase): nav items, buttons, project tags, form labels, the hero kicker, principle names, and the scope caption.

### Named Rules
**The Two Voices Rule.** Satoshi speaks; Geist Mono labels. Never add a third family.

**The Eleven Pixel Floor Rule.** Every mono label sets its size as `max(11px, Xrem)`. New label styles keep the floor.

**The Labels Only Rule.** Mono uppercase is for short labels of a few words. Sentences are always Satoshi in sentence case.

## Layout

The landing screen is a single centred column: logo, a text block framed by a hairline above and below (max 46rem), then a three-item nav. It fills at least 92vh on desktop. The three content views are article panels that replace the landing screen; each returns to it with Close or Escape.

- **Panels:** max width 44rem for reading views, inside a 1100px main column. The projects panel takes the full 1100px.
- **Panel padding:** 2.75rem, reduced to 1.75rem by 1.25rem at 736px and below.
- **Project cards:** a two-column grid, 300px thumbnail beside the text, 1.75rem gap. At 860px and below the card stacks to one column with a 1rem gap.
- **Rhythm:** 1.75rem between groups inside a panel, 1.25rem between project cards, 3.5rem between panels.
- **Nav:** a single bordered row of four on desktop; at 736px and below it becomes a two-by-two grid.
- **Root size:** the template scales the root font size by breakpoint, so rem values shrink on small screens. This is why pixel floors exist on labels.
- **Touch targets:** nav rows, buttons, Close, and icon links are at least 44px, set in pixels because the root size shrinks on phones.
- **Jump row:** the work view opens with three ghost buttons that scroll to its groups.
- **Work view:** projects sit in three labelled groups (own products, client work, team and earlier projects), each a mono uppercase label in Paper above its cards.
- **Hero strings:** six gold strings cross the landing at the logo's height, like a guitar's across its sound hole, fading out at both ends. A pointer crossing one plucks it at that point; the string moves as a real plucked string does and settles within about three seconds. One soft strum plays after the entrance. A small "Sound off / Sound on" ghost button sits at the right end of the strings; with sound on, each pluck plays that string's note (standard tuning, an octave up). Over the strings a touch strums instead of scrolling.
- **Scope synth:** the Who I am oscilloscope is a playable pad once sound is turned on. Across sets the note (C major pentatonic, C4 to C6), up and down set the volume, and the hint line shows the note while it sounds. A control row (Wave: sine, triangle, saw, square; Echo) appears under the scope only while sound is on, and the trace draws the chosen waveform. Sound is opt-in and plays only while the pad is pressed or Space is held.
- **Step sequencer:** under the synth controls, shown only while sound is on. Eight steps across, five notes down (C4 to A4), with note names in mono at the left and a small gap between the two halves of the bar. A lit square is a translucent gold fill; the step being played takes a Paper border, and a lit square on that step goes solid gold. Play/Stop and Clear sit in a bar above. It starts with a short loop already written, plays through the chosen wave and the echo, and the scope trace follows it.
- **Close:** every panel has a Close at the top right and another at the bottom.

## Elevation & Depth

Flat by default. Depth comes from tonal layering (Darkroom, then Surface, then Surface raised) and from hairline borders, never from resting shadows. The oscilloscope and form fields go the other way and sit darker than their surroundings, so they read as recessed.

### Shadow Vocabulary
- **Card lift** (`box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45), 0 0 24px rgba(217, 164, 65, 0.07)`): project cards on hover only, together with a 3px rise and a gold-soft border.
- **Trace glow** (canvas `shadowBlur: 6`, `rgba(217, 164, 65, 0.45)`): the oscilloscope's main trace only.

### Named Rules
**The Flat Until Touched Rule.** No surface casts a shadow at rest. Lift and glow are a response to hover.

## Shapes

Nearly square. Controls use a 2px radius, thumbnails 3px, and panels and cards 4px. The only circles are the logo ring and the contact icon rings. Every surface is drawn with a 1px hairline; there are no thick or coloured side borders. Section rules are a 1px hairline the width of the heading, with a 3.5rem gold lead at the left.

## Components

The components should feel like a quiet instrument panel.

### Buttons
- **Shape:** nearly square (2px radius), mono uppercase label tracked at 0.22em, padding 0.85rem by 1.5rem.
- **Primary:** Signal Gold fill with Darkroom text. One per view: "View resume (PDF)" in Who I am, "Start a conversation" in What I've built, "Send message" in How to reach me.
- **Closing row:** each view ends with its ways forward, the primary first and a ghost beside it, above Close. Full width and stacked at 736px and below.
- **Ghost:** transparent with a strong hairline border and Paper text. Close uses this form with Muted text and a 2.75rem minimum height.
- **Hover / Focus:** primary brightens to the bright gold. Ghost turns its border and text gold over a 6% gold wash. Transitions are 0.2s ease on colour, border, and background. Keyboard focus draws a 2px Signal Gold outline offset by 3px.

### Cards / Containers
- **Article panel:** Surface fill, 1px hairline, 4px radius, 2.75rem padding.
- **Project card:** Surface raised fill, 1px hairline, 4px radius, 1.25rem padding. The whole card is one link. On hover it rises 3px, takes the card lift shadow, and its title turns gold.
- **Thumbnails:** 8:5, cropped from the top, framed by a hairline. Always a real screenshot or screen recording of the live project.
- **Destination:** each card ends with a mono label in Paper naming where it leads (Live site, Live demo, GitHub repo); it turns gold with the card on hover.

### Inputs / Fields
- **Style:** Darkroom fill, 1px field hairline, 2px radius, 0.75rem padding, Paper text at 16px minimum, with a mono uppercase label above.
- **Status:** the contact form reports its outcome in a sentence of Paper text under the button. No status colours.
- **Focus:** border and a 1px outline turn Signal Gold. The caret is gold.

### Navigation
- **Style:** a row of four cells in a strong-hairline frame, divided by hairlines, mono uppercase at 0.2em tracking, Paper text, 2.75rem tall. The fourth cell opens the resume.
- **Hover:** gold text over a 7% gold wash, with a 2px gold line along the bottom edge.
- **Labels:** each nav label uses the same words as the heading it opens.

### Links
- Paper text with a 1px gold-soft underline; text and underline turn gold on hover.

### Signal canvases (signature)
- **Hero signal:** four thin gold waveforms at low opacity, drifting dust in three depth bands, and gold flakes that trail and burst from the pointer. Paused when off screen.
- **Bio oscilloscope:** a 240px Scope Black screen (180px at 540px and below) with a faint grid, a glowing gold trace, and a mono caption. The pointer sets pitch on the horizontal axis and gain on the vertical.
- **Reduced motion:** both canvases draw a single still frame, entrance animations are removed, and project videos hold their first frame.

### Entrance
- The hero's elements rise 14px and fade in over 0.8s, staggered 0.15s apart. This is the page's one authored entrance.

## Do's and Don'ts

### Do:
- **Do** reuse the CSS custom properties at the top of the design layer in `assets/css/main.css` for every colour.
- **Do** keep gold as the only hue, and reserve its resting use for signal, labels, and one primary action per view.
- **Do** extend the audio-signal language when adding visuals.
- **Do** use real screenshots of live sites for project thumbnails (1600 by 960 capture, scaled to 800px wide).
- **Do** give every mono label a `max(11px, Xrem)` size.
- **Do** keep a visible gold focus ring on every interactive element and 44px touch targets on small screens.
- **Do** honour `prefers-reduced-motion` for any new motion.

### Don't:
- **Don't** add a third typeface.
- **Don't** add a second accent colour or coloured status states.
- **Don't** use designed placeholder graphics or generated imagery for projects.
- **Don't** introduce a visual metaphor outside the audio signal.
- **Don't** give surfaces a resting shadow.
- **Don't** set sentences in mono uppercase.
