---
name: motion-infographic
description: Build the animated version of a ThoughtCraft graphic and export MP4, GIF and a filmstrip. Use when a graphic should play as video or GIF on LinkedIn.
---
# Motion infographic

Static and animated outputs come from the same scene: `renderAt(t)` is a pure function of time, so the still is
just one moment of the animation.

## Timeline rules
Every scene runs four acts:
1. **Build-in, in reading order** (0 → `T_BUILD`, about 3–4 s). Start from an empty stage and bring things on one after another
   in the order they should be read: byline, headline line by line, dek, hero card and its parts, rows or list items, band.
   Each element takes 0.35–0.5 s with ease-out (`TC.show`), staggered 0.08–0.25 s. Lines, arrows, curves and icons draw on
   (`TC.prepDraw` + `TC.drawOn`); numbers count up to their real value.
2. **Problem state** (`T_STILL`, the thumbnail and `scene.png`): fully built, with a cue (pulse, jitter) just before the story.
3. **Story: motion carries the argument.** Each fix applied → resolved state (`T_AFTER`, `scene-after.png`). No decorative motion.
4. **Walk, then fade.** A highlight walks the fixes one at a time (it moves; the text never does), then the last `FADE` seconds
   fade the board to empty (`TC.boot({ FADE })`), so a looping GIF replays the build every time.

Rules that hold throughout:
- **One region changes at a time** (change blindness). Leave ≥ 0.4 s between changes in different `data-region`s.
  The check covers `T_BUILD` → `T_RESET`: the build-in brings new things onto an empty stage, and the closing fade is one global change.
- **Never move text the reader is reading,** never blink or flash, and never loop a cue.
- **Truthful motion:** counters end on the real number, bars and curves only plot what the ledger supports.
- Typical length 15–18 s at 25 fps. GIF under 5 MB.

## Helpers (components/animation/motion.js)
`TC.step(t, start, duration)` eased 0→1 progress, `TC.mix(a, b, f)` colour mix, `TC.back` overshoot, `TC.bump` a single 0→1→0 emphasis,
`TC.show(el, t, start, dur, dist)` build-in (fade + rise), `TC.prepDraw(svg)` + `TC.drawOn(svg, k)` pen-style draw-on,
`TC.icon(name, size)` a Lucide line icon (names in `components/icons/icons.txt`; add one there and run `npm run icons`; an unknown name fails the render).
`TC.boot({...})` wires `?t=`, the preview loop, the byline, the closing fade and QA. Declare `T_BUILD`, `T_STILL`, `T_AFTER`, `T_RESET`, `T_END`, `FADE`.

## Export and check
`npm run render -- <project>`. It fails if regions start changing within 0.4 s of each other, and it checks the MP4 duration.
Then look at `exports/<name>-filmstrip.png` (14 frames): does each step read? Is the story clear without sound?
