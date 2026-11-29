# Author template

Copied into `workspaces/<author>/author-profile/` by `npm run new:author -- <slug>`.

| File | Holds |
|---|---|
| `DESIGN.md` | visual identity in words (OpenDesign-style design system file) |
| `tokens.json` | the same identity as design tokens: colours, fonts, byline. Every scene reads these. |
| `positioning.md`, `audience.md`, `proof.md`, `voice.md` | professional context and voice for content decisions |

The default `tokens.json` here is a neutral placeholder palette ("Your Name", rust for problems, slate for fixes) so templates
render out of the box. Replace it with the author's own identity; see `docs/author-brand-setup.md` and the `brand-system` skill.
