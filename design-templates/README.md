# Design templates

Each template is a working scene: `scene.html` (content block + layout + timeline), `project.json` and `TEMPLATE.md`.
Templates render with the neutral author-template tokens; projects render with the author's own.

| Template | Format | Status |
|---|---|---|
| [single-insight](single-insight/TEMPLATE.md) | one trade-off chart + 3–5 fixes + optional side finding | ready |
| [comparison](comparison/TEMPLATE.md) | problem → fix rows + a before/after work lane | ready |
| framework, process, knowledge-map, research-led, editorial-guide | | planned (docs/implementation-roadmap.md) |

`npm test` renders every template and fails if any automatic check fails.
