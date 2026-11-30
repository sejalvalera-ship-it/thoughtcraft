# ThoughtCraft

**From expertise to visual influence.**

ThoughtCraft is an open-source toolkit that lets a coding agent (Claude Code, Codex, OpenDesign or any Agent Skills-compatible
agent) turn an article, post or idea into an editorial LinkedIn infographic, as a still, a carousel pair, an MP4 and a GIF,
in the author's own brand.

<p>
<img src="examples/generic-examples/example-author/projects/feature-fatigue/exports/feature-fatigue.gif" width="49%" alt="Animated example: Features sell it. Simplicity keeps it. The page builds in reading order, the two curves draw on and the feature counter counts up; then each of five fixes lights in turn as the marker steps back to the sweet spot, and a highlight walks the fixes.">
<img src="examples/generic-examples/example-author/projects/six-myths/exports/six-myths.gif" width="49%" alt="Animated example: Factory habits in. Product speed out. The page builds in reading order; a jammed work lane with 8 tasks in progress gets a WIP limit of 3 and starts shipping, each of six myths is crossed out as its fix lights, and a highlight walks the fixes.">
</p>

*Examples by a fictional "Example Author", generated from the demonstration articles in `examples/`.
Stills: [feature-fatigue](examples/generic-examples/example-author/projects/feature-fatigue/exports/scene.png) · [six-myths](examples/generic-examples/example-author/projects/six-myths/exports/scene.png).
Video: [feature-fatigue.mp4](examples/generic-examples/example-author/projects/feature-fatigue/exports/feature-fatigue.mp4) · [six-myths.mp4](examples/generic-examples/example-author/projects/six-myths/exports/six-myths.mp4).*

## What makes it different
- **The author is the brand.** Each author has their own design tokens, voice and proof files. Nothing is shared between authors.
- **Editorial, not template soup.** Templates are built around one dominant picture, a serif display headline and a clear reading order.
- **Static and animated from one source.** Each scene is a pure function of time, so the PNG, MP4 and GIF can't drift apart.
- **Checks based on how people see.** Beyond layout checks (safe area, overlaps, ≥ 22 px text, contrast), every render
  counts pop-out areas, checks that only one region changes at a time (change blindness), simulates colour blindness and
  makes a "squint" preview. See [docs/perception.md](docs/perception.md).
- **Never invents facts.** A claims ledger traces every visible claim to the source; `npm run sources` checks quotes verbatim.
- **Nothing is published automatically.** You get editable source and files; posting is up to you.

## Quick start
```bash
git clone https://github.com/sejalvalera-ship-it/thoughtcraft.git
cd thoughtcraft
npm install          # playwright-core; uses your installed Chrome/Edge/Chromium
npm test             # renders every template and example, runs all checks
```
Needs Node 18+, a Chromium-based browser (or `npx playwright-core install chromium`), Python 3, and ffmpeg for MP4/GIF.

Then, in Claude Code inside the folder, ask: *"Use /thoughtcraft to turn this article into an infographic"* and paste or attach the article.
Or by hand:
```bash
npm run new:author -- jane-doe                                   # private workspace (git-ignored)
npm run new:project -- jane-doe feature-fatigue --template single-insight
npm run preview -- workspaces/jane-doe/projects/feature-fatigue  # live, looping preview
npm run render -- workspaces/jane-doe/projects/feature-fatigue   # PNG, @2x, phone, squint, MP4, GIF, filmstrip + checks
npm run sources -- workspaces/jane-doe/projects/feature-fatigue  # claims ledger check
```

## How it works
| Layer | Folder |
|---|---|
| Agent skills (strategist, hook writer, brand system, designers, reviewers) | [`skills/`](skills) (linked into `.claude/skills/`) |
| Rendering templates | [`design-templates/`](design-templates) |
| Author design systems | [`design-systems/author-template/`](design-systems/author-template) → `workspaces/<author>/author-profile/` |
| Reusable components (fonts, motion, charts) | [`components/`](components) |
| Renderer: server, capture, checks, export | [`renderer/`](renderer) |
| Examples, docs, tests | [`examples/`](examples), [`docs/`](docs), [`tests/`](tests) |

Read [docs/architecture.md](docs/architecture.md), [docs/workflows.md](docs/workflows.md) and [docs/author-brand-setup.md](docs/author-brand-setup.md).

## Status
v0.2.0. Phase 1 (visual engine) and most of Phase 2 (motion) are done, with two formats: single-insight and comparison.
More formats and the full thought-leadership engine are next: [docs/implementation-roadmap.md](docs/implementation-roadmap.md).

## License
MIT. Bundled fonts are SIL OFL 1.1; see [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
