---
name: motion-infographic
description: Build the animated version of a ThoughtCraft graphic and export MP4, GIF and a filmstrip. Use when a graphic should play as video or GIF on LinkedIn.
---
# Motion infographic

Static and animated outputs come from the same scene: `renderAt(t)` is a pure function of time, so the still is
just one moment of the animation.

## Timeline rules
- **Frame 0 is complete.** It is the problem state and works as the thumbnail. No empty build-in at the start.
- **Motion carries the argument.** Problem state → each fix applied → resolved state → loop back. No decorative motion.
- **One region changes at a time** (change blindness). Leave ≥ 0.4 s between changes in different `data-region`s.
- **Cue every change.** A pulse, nudge or jitter draws the eye just before something changes.
- **Loop cleanly.** End with the resolved state held about 1 s, then return to frame 0 (the reset is exempt from the motion check).
- Typical length 9–12 s at 25 fps.

## Helpers (components/animation/motion.js)
`TC.step(t, start, duration)` eased 0→1 progress, `TC.mix(a, b, f)` colour mix, `TC.back` overshoot,
`TC.boot({...})` wires `?t=`, the preview loop, the byline and QA. Declare `T_END`, `T_STILL`, `T_AFTER`, `T_RESET`.

## Export and check
`npm run render -- <project>`. It fails if regions start changing within 0.4 s of each other, and it checks the MP4 duration.
Then look at `exports/<name>-filmstrip.png` (14 frames): does each step read? Is the story clear without sound?
