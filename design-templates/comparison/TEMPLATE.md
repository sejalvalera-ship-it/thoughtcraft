# Template: comparison (problem → fix rows + work lane)

**Use when** the content is a set of problems with matching fixes: myths vs reality, bad habit vs good habit, before vs after.
Example: "Factory habits in. Product speed out."

## Anatomy (reading order)
1. Initials + byline, kicker.
2. Centred two-line serif headline (problem phrase in `<span class="a">`, fix phrase in `<em>`) and a one-line dek.
3. **Hero work lane** (the one dominant picture): To do → Doing → Shipped. Frame 0 shows the overloaded "before" state.
   Labelled "illustration".
4. Column heads and 3–6 rows: number, problem, arrow, fix chip.
5. Takeaway band: italic serif takeaway, optional "why" line, source, "Save this".

## Content slots
`kicker`, `headline`, `dek`, `lane{ tag, statusBefore, statusAfter, gate, zones[3], noteBefore, noteAfter }`, `heads[2]`,
`rows[[problem, fix]] (3–6)`, `takeaway`, `why`, `source`, `cta`.

## Motion (≈ 10–11 s)
Frame 0: 8 jammed tasks jitter in "Doing". A WIP gate drops and extra work returns to To do. Then, for each row: a task ships
(the Shipped counter pulses), then that row's arrow nudges, its fix fills and the problem is struck through. Ends flowing, holds, loops.

## Limits
Problem text ≤ ~24 characters, fix text ≤ ~24. The lane metaphor suits flow and delivery topics; for other subjects replace
the lane with a different before/after picture and keep the rows.
