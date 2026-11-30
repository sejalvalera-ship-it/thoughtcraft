# Changelog

## Unreleased
Motion that reads like a story from the first frame.
- Both templates now run four acts: a build-in from an empty stage in reading order, the problem state (the still), the story,
  then a highlight that walks the fixes before the board fades to empty, so every GIF loop replays the build.
- Draw-on lines, arrows and curves; a counter that counts up; optional icons in the comparison template's fix chips.
- Motion kit: `TC.show`, `TC.enter`, `TC.bump`, `TC.prepDraw`, `TC.drawOn`, `TC.icon`, and `TC.boot({ T_BUILD, FADE })`.
- Curated Lucide icon set (`components/icons/`, `npm run icons`).
- The motion check now covers `T_BUILD` → `T_RESET`.

## 0.2.0 - 2026-11-29
Phase 1 (visual engine) and most of Phase 2 (motion).
- Restructured the repository to the target architecture; removed the flat upload, the zip and the author-specific sample.
- Renderer: static server, Playwright capture, exports (PNG, `@2x`, phone, squint, MP4, GIF, filmstrip) with file validation, live preview.
- Automatic checks: layout and legibility (safe area, overlaps, text crossing its box, spill-out, ≥ 22 px text, WCAG contrast),
  pop-out count, change-blindness motion check, colour-blind simulation. Honest `status.json` per render.
- Two templates built on vision-science rules: single-insight (trade-off chart) and comparison (problem → fix with a work lane).
- Author design systems as tokens.json; author workspaces (private, git-ignored) with profile templates.
- Eleven Agent Skills, including the `thoughtcraft` orchestrator; CLAUDE.md and AGENTS.md.
- Claims ledger and source checker (`npm run sources`); layout and content tests (`npm test`).
- Bundled OFL fonts: Newsreader and Inter.

## 0.1.0 - 2026-11-28
- Initial repository scaffold and MIT licence.
