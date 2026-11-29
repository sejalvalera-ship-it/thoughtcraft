// node renderer/preview.mjs <project-dir> [port]  → serves the folder and prints the live, looping preview URL.
// Add ?t=4 to the URL to freeze a frame. Ctrl+C to stop.
import { loadProject, buildTokens, serve } from './lib.mjs';
const [dir, port = '4321'] = process.argv.slice(2);
if (!dir) { console.error('usage: node renderer/preview.mjs <project-dir> [port]'); process.exit(2); }
const project = await loadProject(dir);
await buildTokens(project);
const srv = await serve(+port);
console.log(`ThoughtCraft preview: ${srv.url}/${project.rel}/scene.html\n(frozen frame: add ?t=4)`);
