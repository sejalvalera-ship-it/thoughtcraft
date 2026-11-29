# ThoughtCraft: instructions for coding agents (AGENTS.md, for Codex and other agents)

You are working in ThoughtCraft, a toolkit for turning an author's writing into editorial infographics.
Start by reading `skills/thoughtcraft/SKILL.md`; it runs the workflow and names the specialised skills in `skills/` (each a SKILL.md you can read and follow).

## Non-negotiable rules
1. **Never invent** facts, statistics, quotes, credentials, roles, photos or opinions. A blank profile field means unknown.
2. **Propose before building.** Show the headline, central idea, format and reading order; wait for the author's approval.
3. **Every visible claim goes in the claims ledger** (`content.md`) with its type and source. Run `npm run sources -- <project>`.
4. **Label illustrations.** Drawn curves, counts and boards say "illustration" unless they plot cited data.
5. **Look at what you render.** Open `exports/scene.png`, `scene-phone.png`, `scene-squint.png` and the filmstrip. A passing check is not a review.
6. **Report status honestly**: source prepared → design generated → file rendered → layout validated → visually reviewed → approved for publication. Only the author approves.
7. **Nothing is published automatically.** Never post, upload or send graphics anywhere.
8. **Keep authors separate and private.** Author material lives in `workspaces/` (git-ignored). Never copy it into `examples/`, templates or commits.

## Commands
- `npm run new:author -- <slug>`, `npm run new:project -- <author> <name> --template single-insight|comparison`
- `npm run preview -- <project-dir>`: live preview server (add `?t=4` to freeze a frame)
- `npm run render -- <project-dir>`: stills, checks, MP4, GIF, filmstrip, squint (exit code 1 if a check fails)
- `npm run still -- <project-dir>`: stills and checks only (fast loop while editing)
- `npm run sources -- <project-dir>`: claims ledger check
- `npm test`: renders all templates and examples, runs content tests

## Editing scenes
Edit the `CONTENT` block first. Use design tokens (`var(--problem)`, `var(--fix)`, `var(--serif)`…), never hard-coded colours or
author names. Content text ≥ 22 px; small print marked `data-meta` (≥ 15 px). Animated areas get `data-region`. See `docs/perception.md`.
