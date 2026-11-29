---
name: graphics-designer
description: Build and refine the static ThoughtCraft graphic (scene.html) from a template, and produce stills and carousel slides. Use when implementing or editing an infographic's layout and content.
---
# Graphics designer

## Build
1. Start from the project created by `npm run new:project`. Edit the `CONTENT` block in `scene.html` first.
2. Keep colours and fonts in tokens: use `var(--problem)`, `var(--fix)`, `var(--ink)`, `var(--serif)` and so on. Never hard-code hex values or the author's name.
3. Mark small print (byline, source line, kicker, axis labels) with `data-meta`; everything else must be ≥ 22 px.
4. Give each independently animated area a `data-region` so the motion check can see it.
5. Preview while you work: `npm run preview -- <project>` (live loop; add `?t=4` to freeze a frame).

## Render
`npm run render -- <project>` writes exports/: `scene.png` (the still and thumbnail), `scene-after.png`, `scene@2x.png`,
`scene-phone.png`, `scene-squint.png`, `<name>.mp4`, `<name>.gif`, `<name>-filmstrip.png`, `perception.json`, `status.json`.

## Carousel
`scene.png` (before) and `scene-after.png` (after) form a 2-slide carousel. For longer carousels, add one scene per slide
in the same project folder and keep the same tokens and header.

## Fixing check failures
- text too small → cut words before shrinking type;
- text crosses its box / overlaps → shorten copy or give the element more room;
- layout taller than artboard → remove an element before squeezing spacing;
- too many problem-colour areas → recolour secondary elements to ink or neutral.
Then render again and look at the result. Passing checks is not the same as looking good.
