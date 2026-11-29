# Author brand setup, privacy and permissions

## Create a workspace
```bash
npm run new:author -- <slug>
```
This creates `workspaces/<slug>/` (git-ignored) with `author-profile/` (DESIGN.md, tokens.json, positioning, audience, proof, voice),
`assets/` (photographs, logos, fonts), `articles/` and `projects/`.

## Fill the profile
- Use the author's brand guide, LinkedIn profile, writing samples and approved professional information.
- **A blank field means unknown, not permission to guess.** Don't add a role, headshot or credential the author did not give.
  A byline can be just a name and initials.
- `tokens.json` is what the graphics use. Pick a problem colour and a fix colour, plus ink and neutrals. Offer the author a few
  palettes side by side; `npm run render` checks contrast and colour-blind separation.

## Privacy rules
- The public repository holds generic templates, skills, docs and fictional examples only.
- Author profiles, unpublished articles, drafts and exports stay in `workspaces/`, which git ignores.
- To version a workspace, make it a separate **private** repository. Never push it to the public toolkit.
- Confidential or employer-restricted material is not publishable until the author confirms permission. Anonymising names is not permission.
- Each author's context is independent: never reuse one author's facts, voice or assets for another.

## Licensed assets
- Photographs and logos: only ones the author owns or has a licence for; keep the licence note next to the file.
- Fonts: check the licence allows web embedding and video export before declaring them in `tokens.json`.
- Third-party icons or illustrations: record source and licence in the project's brief.md.
