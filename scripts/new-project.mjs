// npm run new:project -- <author-slug> <project-name> [--template single-insight|comparison]
// → workspaces/<author>/projects/<project-name>/ with scene.html, project.json, brief.md and content.md
import { cp, mkdir, writeFile, readdir, access } from 'fs/promises';
import path from 'path';
import { ROOT } from '../renderer/lib.mjs';

const args = process.argv.slice(2);
const [author, name] = args.filter(a => !a.startsWith('--') && args[args.indexOf(a) - 1] !== '--template');
const template = args.includes('--template') ? args[args.indexOf('--template') + 1] : 'single-insight';
const templates = (await readdir(path.join(ROOT, 'design-templates'), { withFileTypes: true })).filter(d => d.isDirectory()).map(d => d.name);
if (!author || !name || !templates.includes(template)) { console.error(`usage: npm run new:project -- <author-slug> <project-name> --template ${templates.join('|')}`); process.exit(2); }
const ws = path.join(ROOT, 'workspaces', author);
if (!await access(path.join(ws, 'author-profile/tokens.json')).then(() => true, () => false)) { console.error(`No workspaces/${author}/author-profile/tokens.json. Run: npm run new:author -- ${author}`); process.exit(1); }
const dir = path.join(ws, 'projects', name);
if (await access(dir).then(() => true, () => false)) { console.error(`${path.relative(ROOT, dir)} already exists`); process.exit(1); }
await mkdir(dir, { recursive: true });
await cp(path.join(ROOT, 'design-templates', template, 'scene.html'), path.join(dir, 'scene.html'));
await writeFile(path.join(dir, 'project.json'), JSON.stringify({ name, template, author: '../../author-profile', size: [1080, 1350], motion: true, fps: 25 }, null, 2) + '\n');
await writeFile(path.join(dir, 'brief.md'), `# Brief: ${name}

Status: source prepared · design generated · file rendered · layout validated · visually reviewed · approved for publication
(Keep only the stages that have actually happened.)

- **Source:** ../../articles/<file>
- **Central argument (one sentence):**
- **Audience:**
- **Most valuable insight:**
- **Author's point of view:**
- **Headline:**
- **Format:** ${template} (why this format fits the content):
- **Reading order:** 1. … 2. … 3. …
- **Density:** compact editorial | information-rich guide
- **Approved by author on:** (date, or "not yet")
`);
await writeFile(path.join(dir, 'content.md'), `# Content ledger: ${name}

Source: ../../articles/<file>

Every visible claim in scene.html gets a row. Types: \`source\` (from the supplied article), \`research\` (a cited external source),
\`illustration\` (a drawn example, labelled as such in the graphic), \`author\` (the author's own opinion, approved by them).
For \`source\` rows, put an exact phrase from the article in Evidence, in quotes; \`npm run sources\` checks it verbatim.

| # | Claim as shown | Type | Source | Evidence |
|---|---|---|---|---|
| 1 |  |  |  |  |
`);
console.log(`Created ${path.relative(ROOT, dir)} from the ${template} template.
Next: fill brief.md and get the author's approval, edit the CONTENT block in scene.html, then
  npm run preview -- ${path.relative(ROOT, dir)}
  npm run render -- ${path.relative(ROOT, dir)}`);
