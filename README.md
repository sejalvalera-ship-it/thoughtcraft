# ThoughtCraft

**An open toolkit for turning professional expertise into distinctive visual thought leadership.**

ThoughtCraft turns an article, idea, or professional point of view into a save-worthy LinkedIn infographic. It works with OpenDesign and Claude Code through portable Agent Skills, Markdown, and editable HTML/CSS.

> One article. One central idea. One strong visual. Three to five supporting insights.

## Quick start: Claude Code

```bash
mkdir -p .claude/skills
cp -R skills/thoughtcraft-infographic .claude/skills/
```

Start Claude Code and invoke `/thoughtcraft-infographic`, then provide the article or source text.

## OpenDesign

ThoughtCraft separates functional skills (`skills/`), rendering templates (`design-templates/`), and author design systems (`design-systems/`), matching OpenDesign's documented architecture. Import the functional skill and use the `single-insight-infographic` template in your installed OpenDesign workflow. Exact import UI may vary by release; follow your installed version's current instructions.

## Repository map

```text
thoughtcraft/
├── README.md  LICENSE  CONTRIBUTING.md  CHANGELOG.md
├── .claude/skills/thoughtcraft-infographic/SKILL.md
├── skills/thoughtcraft-infographic/
│   ├── SKILL.md
│   └── references/{content-principles,quality-checklist}.md
├── design-templates/single-insight-infographic/{SKILL.md,index.html,README.md}
├── design-systems/author-template/DESIGN.md
├── examples/{sample-article.md,ravi-collaboration-loop/index.html}
├── docs/{architecture,implementation-plan,opendesign-claude-code}.md
└── scripts/validate_content.py
```

## First template

A neutral editorial 4:5 portrait format: clear headline, framing sentence, one central model, three supporting insights, takeaway, byline, and source note. The HTML/CSS is editable and dependency-light.

## License

MIT. See `LICENSE`. The model provider or coding agent you use may have separate costs and terms.

**Status:** v0.1.0 scaffold. Real-world pilot, automated rendering/export, and additional formats remain planned.
