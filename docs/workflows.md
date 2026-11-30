# Workflows

## Article → infographic (the `thoughtcraft` skill)
1. **Author identity**: `npm run new:author -- <slug>`, then fill `author-profile/` with what the author supplies (brand-system skill).
2. **Source**: save the article in `workspaces/<slug>/articles/`.
3. **Analyse**: central argument, audience, insight, point of view, evidence, structure (thought-leadership-strategist).
4. **Approve**: present headline options, the central idea, format and reading order. Wait for the author's yes.
5. **Build**: `npm run new:project -- <slug> <name> --template <format>`; edit the CONTENT block; fill brief.md and content.md.
6. **Render**: `npm run render -- workspaces/<slug>/projects/<name>`.
7. **Review**: `npm run sources`, then look at the stills, phone preview, squint image and filmstrip; brand review. Fix, render, look again.
8. **Deliver**: editable `scene.html` + exports. Nothing is published automatically.

## Status model
Every graphic is in exactly one of these states. Say only what has happened.

| State | Meaning | Recorded in |
|---|---|---|
| source prepared | article saved, brief written | brief.md |
| design generated | scene.html built | brief.md |
| file rendered | export ran | exports/status.json `rendered` |
| layout validated | all automatic checks passed | exports/status.json `layout_validated` |
| visually reviewed | a person (or agent) looked at the full still, phone preview and filmstrip | exports/status.json `visually_reviewed` |
| approved for publication | the author said so | exports/status.json `approved_for_publication` |

Re-rendering resets the review flags. A successful render is not proof of visual quality.

## Outputs
| File | Use |
|---|---|
| `scene.png` | the post image, and the custom thumbnail to upload with the MP4 (the video itself opens on an empty stage and builds) |
| `scene-after.png` | slide 2 of a before/after carousel |
| `scene@2x.png` | high-resolution still |
| `scene-phone.png`, `scene-squint.png` | mobile and glance checks (review only) |
| `<name>.mp4`, `<name>.gif` | animated post |
| `<name>-filmstrip.png` | 14-frame review of the animation |
| `perception.json`, `status.json` | check results and honest status |
