---
name: brand-system
description: Create or update an author's visual identity and voice context for ThoughtCraft: DESIGN.md, positioning, audience, proof, voice and design tokens (tokens.json). Use when setting up a new author or changing their colours, fonts or byline.
---
# Brand system

Each author has an independent profile in `workspaces/<author>/author-profile/` (created by `npm run new:author`).
Information from one author must never appear in another author's work.

## Files
- `DESIGN.md`: name, byline, colours and why, typography, visual style, illustration preferences, density, what to avoid.
- `positioning.md`, `audience.md`, `proof.md`, `voice.md`: see `design-systems/author-template/` for the questions.
- `tokens.json`: the machine-readable design system that every scene uses (colours, fonts, byline).

## Rules
- Use only what the author supplies. **A blank field means unknown, not permission to guess.**
  No designation, headshot or credential unless the author gives it (the byline can be name and initials only).
- `proof.md` holds only verified achievements, approved statistics and published work, each with a source.
- Do not copy another creator's or an employer's identity without permission.

## Colour tokens (tokens.json → colors)
Every graphic uses one colour for the **problem** and one for the **fix**; everything else is ink and neutrals.
Required keys: bg, card, ink, muted, line, soft, problem(-soft, -deep), fix(-soft, -deep), on-fix, neutral, rule, frame, band, band-ink, band-text, band-small.
Pick muted, editorial tones over saturated ones. Then check:
- contrast: muted text on bg ≥ 4.5:1; problem-deep and fix-deep on their soft tints ≥ 4.5:1;
- colour-blind safety: render any project; `npm run render` fails if problem, fix and neutral are closer than ΔE 20 under protan, deutan or tritan simulation.
Offer the author 2–4 palettes side by side before choosing; taste is theirs.

## Fonts (tokens.json → fonts)
Default: Newsreader (display serif) + Inter (text), both OFL, bundled in `components/typography/`.
An author's own licensed fonts go in `workspaces/<author>/assets/fonts/` and are declared in `fonts.files`
(`{ "family", "src", "weight", "style" }`). Check the licence allows web embedding and video export.
