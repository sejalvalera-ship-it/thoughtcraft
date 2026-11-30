# Template: comparison (problem → fix rows + work lane)

**Use when** the content is a set of problems with matching fixes: myths vs reality, bad habit vs good habit, before vs after.
Example: "Factory habits in. Product speed out."

## Anatomy (reading order)
1. Initials + byline, kicker.
2. Centred two-line serif headline (problem phrase in `<span class="a">`, fix phrase in `<em>`) and a one-line dek.
3. **Hero work lane** (the one dominant picture): To do → Doing → Shipped. The still (`T_STILL`) shows the overloaded "before" state.
   Labelled "illustration".
4. Column heads and 3–6 rows: number, problem, arrow, fix chip.
5. Takeaway band: italic serif takeaway, optional "why" line, source, "Save this".

## Content slots
`kicker`, `headline`, `dek`, `lane{ tag, statusBefore, statusAfter, gate, zones[3], noteBefore, noteAfter }`, `heads[2]`,
`rows[[problem, fix, icon?]] (3–6)` (icon: a name from `components/icons/icons.txt`, drawn in the fix chip), `takeaway`, `why`, `source`, `cta`.

## Motion (≈ 17 s, four acts)
1. **Build-in (≈ 3.5 s):** from an empty stage the page assembles in reading order: byline, headline lines, dek, the lane card
   (status, counters, tasks popping in), then the rows one by one (arrow and icon draw on), then the band.
2. **Problem:** the still frame (`T_STILL`): 8 jammed tasks in "Doing"; they jitter as the cue.
3. **Story:** a WIP gate drops and extra work returns to To do. For each row: a task ships (the Shipped counter pulses), then that
   row's arrow nudges, its fix fills and the problem is struck through. `scene-after.png` is the resolved state.
4. **Walk:** a highlight walks the rows one at a time, then the board fades to empty so every GIF loop replays the build.

## Limits
Problem text ≤ ~24 characters, fix text ≤ ~22 with an icon (≤ ~24 without). The lane metaphor suits flow and delivery topics; for other subjects replace
the lane with a different before/after picture and keep the rows.
