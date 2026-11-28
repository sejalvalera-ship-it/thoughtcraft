# OpenDesign and Claude Code

## Claude Code

The repository includes `.claude/skills/thoughtcraft-infographic/SKILL.md` for project-level discovery. To install into another project:

```bash
mkdir -p .claude/skills
cp -R skills/thoughtcraft-infographic .claude/skills/
```

Then invoke `/thoughtcraft-infographic` in Claude Code.

## OpenDesign

OpenDesign documents separate functional skills, rendering templates, and design systems centered on `DESIGN.md`. ThoughtCraft mirrors those layers. Import the skill from `skills/` and use `design-templates/single-insight-infographic/` as the renderable starter in the installed OpenDesign workflow. Check the import instructions for your installed version; avoid assuming undocumented auto-discovery or commands.

## Requirements

A compatible agent and local browser for preview. Automated screenshot/PDF dependencies are planned, not required in v0.1. ThoughtCraft has no hosted service or model API; provider usage may incur separate costs.
