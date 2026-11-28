# Architecture

| Layer | Path | Responsibility |
|---|---|---|
| Workflow | `skills/` | Article analysis, editorial decisions, review |
| Renderer | `design-templates/` | Reusable HTML/CSS layout and instructions |
| Identity | `design-systems/` | Optional author-specific `DESIGN.md` |
| Examples | `examples/` | Demonstrations and test material |
| Validation | `scripts/` | Deterministic structure checks |

The root `skills/` folder is the portable source. `.claude/skills/` mirrors it for Claude Code project discovery. The renderer is plain HTML/CSS. No proprietary runtime, database, or hosted API is required in v0.1.
