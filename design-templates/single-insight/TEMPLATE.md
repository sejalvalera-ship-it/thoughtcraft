# Template: single-insight (trade-off chart)

**Use when** one mechanism or trade-off carries the argument: more X helps now and hurts later, two curves that pull apart,
a sweet spot. Example: "Features sell it. Simplicity keeps it."

## Anatomy (reading order)
1. Byline + kicker over a thin rule.
2. Two-line serif headline: problem word in `<span class="a">`, fix word in `<em>`.
3. Dek: one sentence + a bold promise line.
4. **Hero chart** (the one dominant picture): two curves, a shaded problem zone, a marker, two live readouts, a counter row.
   Labelled "illustration" unless it plots cited data.
5. Numbered list of 3–5 fixes (title + one line), with an optional side card for a second finding.
6. Takeaway band: one italic serif sentence + source line + "Save this".

## Content slots (the CONTENT block)
`kicker`, `headline`, `dek`, `dekStrong`, `chart{ tag, readA, wordsA[2], readB, wordsB[2], zone, axis, labelA, labelB, sweet, counter, max }`,
`listTitle`, `items[[title, line]] (3–5)`, `side{ kicker, title, items[], source } | null`, `takeaway`, `source`, `cta`.
Curve shapes: `TC.shapes.saturating` and `TC.shapes.hump` in `components/charts/curves.js`.

## Motion (≈ 17 s, four acts)
1. **Build-in (≈ 4 s):** from an empty stage, in reading order: byline, headline, dek, the chart card (readouts, the two curves draw
   on, the fatigue zone sweeps in, the counter counts up as the pills fill), the list (the track grows, items arrive), side card, band.
2. **Problem:** the still frame (`T_STILL`): the marker in the problem zone; a ring pulses twice on the low point as the cue.
3. **Story:** each list item lights in turn; 0.45 s later the marker steps towards the sweet spot. Ends on "Sweet spot".
   `scene-after.png` is the resolved state.
4. **Walk:** a highlight walks the list one item at a time, then the board fades to empty so every GIF loop replays the build.

## Limits
Item titles ≤ ~30 characters, lines ≤ ~42; side-card items ≤ ~28. Longer copy fails the layout check: cut words, don't shrink type.
