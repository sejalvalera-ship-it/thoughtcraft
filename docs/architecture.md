# Architecture

ThoughtCraft is a toolkit, not an app: agent skills + templates + design systems + a renderer, all plain files.

```
article ──► thought-leadership-strategist ──► brief.md (approved by the author)
                                               │
author-profile/tokens.json ──► tokens.css ─┐   ▼
design-templates/<format>/scene.html ──────┴─► project/scene.html  (CONTENT block + layout + renderAt(t))
                                               │
renderer/capture.mjs (Playwright, static server rooted at the repo)
   ├─ stills: renderAt(T_STILL), renderAt(T_AFTER), @2x, phone
   ├─ checks: renderer/qa/checks.js in the page + colour-blind maths in Node
   └─ frames: renderAt(i / fps)
renderer/export.mjs ──► ffmpeg ──► MP4, GIF, filmstrip, squint ──► exports/ + perception.json + status.json
```

## Key decisions
- **Scenes are pure functions of time.** `renderAt(t)` sets every animated property for time t. The still, the "after" still,
  every video frame and the live preview all call the same function, so outputs stay consistent and reproducible.
- **Tokens, not hard-coded styles.** Colours, fonts and the byline come from the author's `tokens.json`, generated into
  `tokens.css` and `author.js` next to the scene at render time. Swapping authors never touches scene code.
- **Served, not opened as files.** The renderer serves the repository root over HTTP, so scenes load shared components by
  absolute path (`/components/...`) from any depth. Projects must live inside the repository folder (`workspaces/` or `examples/`).
- **Checks run in the real page.** Layout, legibility, pop-out and motion checks measure the rendered DOM and screenshots,
  not the source code.

## Folders
| Folder | Contents |
|---|---|
| `skills/` | Agent Skills (`SKILL.md`), linked into `.claude/skills/` for Claude Code |
| `design-templates/` | working template scenes with `TEMPLATE.md` |
| `design-systems/author-template/` | the profile and tokens copied into each new author workspace |
| `components/typography/` | bundled OFL fonts and `fonts.css` |
| `components/animation/motion.js` | easing, colour mixing, token access, `TC.boot` |
| `components/charts/curves.js` | conceptual curve helpers |
| `renderer/` | `lib.mjs` (projects, tokens, server, browser), `capture.mjs`, `export.mjs`, `preview.mjs`, `qa/checks.js` |
| `scripts/` | `new-author.mjs`, `new-project.mjs`, `check_sources.py` |
| `examples/` | demonstration articles and the fictional Example Author's projects |
| `tests/` | `layout/run.mjs` (render + checks), `content/test_sources.py` |
| `workspaces/` | private author workspaces (git-ignored) |
