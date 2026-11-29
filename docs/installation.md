# Installation

Requirements: Node.js 18+, Python 3.9+, a Chromium-based browser, and ffmpeg (for MP4/GIF; stills work without it).

```bash
git clone https://github.com/sejalvalera-ship-it/thoughtcraft.git
cd thoughtcraft
npm install
npm test
```

**Browser.** The renderer looks for Google Chrome, Chromium or Edge in the usual places (macOS, Linux, Windows). Set `CHROME=/path/to/chrome`
to choose one, or install Playwright's own Chromium with `npx playwright-core install chromium`.

**ffmpeg.** macOS: `brew install ffmpeg`. Debian/Ubuntu: `sudo apt install ffmpeg`. Windows: `winget install ffmpeg`.

**Claude Code.** Open the folder in Claude Code. The skills are discovered from `.claude/skills/`, and `CLAUDE.md` loads automatically.
Start with `/thoughtcraft`.

**Codex and other agents.** Point the agent at `AGENTS.md`; the skills are plain `SKILL.md` files in `skills/`.

**OpenDesign.** The layers match OpenDesign's separation: functional skills (`skills/`), rendering templates (`design-templates/`)
and design systems (`design-systems/`, each with a `DESIGN.md`). Import them following your installed OpenDesign version's instructions.
