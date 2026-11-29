---
name: infographic-designer
description: Choose the right ThoughtCraft format for the content and design the graphic's composition, hierarchy and visual metaphor. Use after the central idea is approved and before building.
---
# Infographic designer

The engine chooses the format from the content. Never force every article into one layout.

## Formats
| Format | Use when | Template |
|---|---|---|
| single-insight | one mechanism or trade-off carries the argument; one dominant chart or diagram + 3–5 supports | `design-templates/single-insight` |
| comparison | problems paired with fixes, myths vs reality, before vs after | `design-templates/comparison` |
| process, framework, knowledge map, research-led, editorial guide | planned (see docs/implementation-roadmap.md) | build from components, following the same rules |

## Composition rules (from vision science; see docs/perception.md)
1. **One dominant picture.** The hero carries the idea; everything else is smaller and quieter (figure and ground).
2. **One colour per meaning.** Problem colour for the problem, fix colour for the fix, ink and neutrals for the rest.
   At most 3 problem-colour areas per still, so the eye has one clear place to land.
3. **Group by proximity and common region.** A problem and its fix sit in the same row or card.
4. **Readable on a phone.** Content text ≥ 22 px, meta text ≥ 15 px at 1080 wide. If it only works at 14 px, cut it.
5. **The first frame is a complete still.** It works as a thumbnail and as slide 1 of a carousel.
6. **Before and after.** Prefer a story the motion can tell: problem state → fixes applied → resolved state.
7. **Label illustrations.** Anything drawn to explain (curves, counts, boards) is marked "illustration" unless it plots cited data.

## Typography
Display serif (tokens `--serif`) for the headline, numerals, readouts and the takeaway; text sans (`--sans`) for everything else.
Headline 80–94 px, tight leading (.98–1.0), slight negative tracking. Small spaced capitals (15 px, .16em) for kickers and labels.

## Avoid
Generic gradients, random icons, card overload, decorative shadows, 3D, stock imagery, tiny text, repeating the same layout for every post.

## Deliverable
A brief.md "Format" line saying why this format fits, then a scene built from the template (edit the CONTENT block first,
layout CSS only where the content needs it).
