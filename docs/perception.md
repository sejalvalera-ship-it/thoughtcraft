# Perception rules and checks

ThoughtCraft's layout rules come from vision science. Sources: R. Snowden, P. Thompson and T. Troscianko, *Basic Vision*
(attention, visual search, change blindness, acuity), and T. Ditzinger, *Illusions of Seeing* (Gestalt laws, figure and ground, contrast).
Only the principles are used; no figures are reproduced.

| Principle | Rule | Automatic check |
|---|---|---|
| **Pop-out** works for a single odd feature; many competing features force slow, serial search | one colour per meaning (problem vs fix); ≤ 3 problem-colour areas per still | `popout` counts separate problem- and fix-colour areas in each still |
| **Figure and ground; conciseness** (the simplest whole wins) | one dominant picture, not many equal boxes | visual review |
| **Proximity and common region** | a problem and its fix share a row or card | visual review |
| **Acuity** falls off fast for small, low-contrast detail | content text ≥ 22 px at 1080 wide (≈ 8 px on a phone), meta ≥ 15 px; WCAG contrast | `qa` (size, contrast), `scene-squint.png` |
| **Change blindness**: changes go unseen unless attention is already there | one region changes at a time, ≥ 0.4 s apart, each with a cue; the build-in arrives in reading order on an empty stage | `motionCheck` over `data-region`s (from `T_BUILD` to `T_RESET`) |
| **Colour vision differs** between people | problem, fix and neutral stay distinct for protan, deutan and tritan viewers | Machado et al. (2009) simulation, ΔE ≥ 20 |
| **Context changes judgement** (Müller-Lyer, Ebbinghaus, simultaneous contrast) | compared items share a baseline and background | visual review |

The checks find problems; they don't prove quality. Every render still needs a person to look at the full still, the phone
preview, the squint image and the filmstrip.
