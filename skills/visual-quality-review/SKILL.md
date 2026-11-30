---
name: visual-quality-review
description: Check a rendered ThoughtCraft graphic for layout, legibility, hierarchy, mobile readability, perception and animation quality, using the automatic checks and an actual visual inspection. Use after every render.
---
# Visual quality review

## 1. Automatic checks (`npm run render` or `npm run still -- <project>`)
Read the output and `exports/perception.json`:
- layout + legibility: inside the safe area, no overlaps, no text crossing its box, nothing spilling out, content ≥ 22 px, meta ≥ 15 px, WCAG contrast;
- pop-out: ≤ 3 problem-colour areas per still;
- motion: one region changes at a time;
- colour-blind: problem, fix and neutral ≥ ΔE 20 apart under protan, deutan and tritan simulation.

## 2. Look at the output yourself (required)
- `scene.png` at full size: hierarchy (headline → hero → supports → takeaway), balance, alignment, empty corners, collisions the checks cannot see (a line through a label, a pill clipped by a card edge).
- `scene-phone.png`: can you read the headline, the hero and each item title?
- `scene-squint.png`: only the headline, the hero and the item titles should survive the blur.
- `<name>-filmstrip.png`: does the story read frame by frame? Does the build-in arrive in reading order, does the walk move one row at a time, and does it fade to an empty stage before looping?

## 3. Fix, render, look again
Fix the most important weakness first. Report honestly: what passed, what you inspected, what still looks weak.
Set `visually_reviewed` in exports/status.json only after you have actually looked at the files above.
