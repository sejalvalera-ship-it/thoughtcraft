// npm run new:author -- <slug>  → workspaces/<slug>/ with an author profile to fill in (private, git-ignored).
import { cp, mkdir, writeFile, access } from 'fs/promises';
import path from 'path';
import { ROOT } from '../renderer/lib.mjs';

const slug = process.argv[2];
if (!slug || !/^[a-z0-9-]+$/.test(slug)) { console.error('usage: npm run new:author -- <slug>   (lowercase letters, digits and dashes)'); process.exit(2); }
const ws = path.join(ROOT, 'workspaces', slug);
if (await access(ws).then(() => true, () => false)) { console.error(`workspaces/${slug} already exists`); process.exit(1); }
const prof = path.join(ws, 'author-profile');
await mkdir(prof, { recursive: true });
await cp(path.join(ROOT, 'design-systems/author-template'), prof, { recursive: true });
for (const d of ['assets/photographs', 'assets/logos', 'assets/fonts', 'articles', 'projects']) await mkdir(path.join(ws, d), { recursive: true });
await writeFile(path.join(ws, 'README.md'), `# Workspace: ${slug}

Private author workspace. Git ignores \`workspaces/\`, so nothing here goes into the public ThoughtCraft repository.
To keep it under version control, make this folder its own **private** repository.

1. Fill in \`author-profile/\`: DESIGN.md, positioning.md, audience.md, proof.md, voice.md and tokens.json.
   Leave unknown fields blank. A blank field means unknown, not permission to guess.
2. Put source articles in \`articles/\`.
3. Create a project: \`npm run new:project -- ${slug} <project-name> --template single-insight\`
`);
console.log(`Created workspaces/${slug}/. Next: fill in author-profile/ (see docs/author-brand-setup.md).`);
