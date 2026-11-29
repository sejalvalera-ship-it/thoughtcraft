// Layout + perception tests: every template and example renders without errors and passes the automatic checks.
// node tests/layout/run.mjs [project-dir ...]
import { readdir } from 'fs/promises';
import path from 'path';
import { capture } from '../../renderer/capture.mjs';
import { ROOT } from '../../renderer/lib.mjs';

const dirs = process.argv.slice(2);
if (!dirs.length) {
  for (const t of await readdir(path.join(ROOT, 'design-templates'), { withFileTypes: true })) if (t.isDirectory()) dirs.push(path.join('design-templates', t.name));
  const ex = path.join(ROOT, 'examples/generic-examples');
  for (const a of await readdir(ex, { withFileTypes: true })) if (a.isDirectory())
    for (const p of await readdir(path.join(ex, a.name, 'projects'), { withFileTypes: true }).catch(() => [])) if (p.isDirectory()) dirs.push(path.join('examples/generic-examples', a.name, 'projects', p.name));
}
let failed = 0;
for (const d of dirs) {
  const lines = [];
  try {
    const r = await capture(path.join(ROOT, d), 'still', l => lines.push(l));
    console.log(`${r.pass ? 'PASS' : 'FAIL'}  ${d}`); if (!r.pass) { failed++; console.log('   ' + lines.join('\n   ')); }
  } catch (e) { failed++; console.log(`FAIL  ${d}\n   ${e.message}`); }
}
console.log(failed ? `\n${failed} of ${dirs.length} failed` : `\nall ${dirs.length} passed (automatic checks only; visual review is separate)`);
process.exit(failed ? 1 : 0);
