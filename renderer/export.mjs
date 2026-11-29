// node renderer/export.mjs <project-dir> [--still-only]
// Stills + checks → frames → MP4 (H.264), GIF, 14-frame filmstrip, squint image. Validates the exported files.
// A successful export is not a visual review: inspect exports/scene.png, scene-phone.png and the filmstrip yourself.
import { spawnSync } from 'child_process';
import { rm, readdir, stat } from 'fs/promises';
import path from 'path';
import { capture } from './capture.mjs';
import { loadProject } from './lib.mjs';

const ff = (args, label) => { const r = spawnSync('ffmpeg', ['-loglevel', 'error', '-y', ...args], { stdio: 'inherit' }); if (r.status !== 0) throw new Error(`ffmpeg failed: ${label}`); };
const probe = file => { const r = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], { encoding: 'utf8' }); return r.status === 0 ? +r.stdout.trim() : NaN; };

const [dir, ...flags] = process.argv.slice(2);
if (!dir) { console.error('usage: node renderer/export.mjs <project-dir> [--still-only]'); process.exit(2); }
const project = await loadProject(dir);
const out = path.join(project.dir, 'exports'), name = project.name;
if (spawnSync('ffmpeg', ['-version']).status !== 0) console.warn('ffmpeg not found: stills only. Install ffmpeg for MP4, GIF and filmstrip.');

const report = await capture(dir, 'still').catch(e => { console.error('error:', e.message); process.exit(1); });
const canMotion = project.motion && !flags.includes('--still-only') && spawnSync('ffmpeg', ['-version']).status === 0;
ff(['-i', path.join(out, 'scene-phone.png'), '-vf', 'gblur=sigma=2.2', path.join(out, 'scene-squint.png')], 'squint');

if (canMotion) {
  const { fps, end } = await capture(dir, 'frames');
  const frames = path.join(project.dir, 'frames', '%04d.png');
  const n = (await readdir(path.join(project.dir, 'frames'))).length;
  ff(['-framerate', fps, '-i', frames, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-movflags', '+faststart', path.join(out, `${name}.mp4`)], 'mp4');
  ff(['-framerate', fps, '-i', frames, '-vf', 'fps=15,scale=720:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=sierra2_4a', path.join(out, `${name}.gif`)], 'gif');
  const step = Math.ceil(n / 14);
  ff(['-i', frames, '-vf', `select='not(mod(n\\,${step}))',scale=270:-1,tile=7x2:padding=6:color=white`, '-frames:v', '1', '-update', '1', path.join(out, `${name}-filmstrip.png`)], 'filmstrip');
  await rm(path.join(project.dir, 'frames'), { recursive: true, force: true });
  const dur = probe(path.join(out, `${name}.mp4`));
  if (!(Math.abs(dur - end) < .2)) { console.error(`MP4 check failed: duration ${dur}s, expected ${end}s`); process.exitCode = 1; }
  else console.log(`exports valid: MP4 ${dur.toFixed(1)} s · GIF · filmstrip`);
}
for (const f of (await readdir(out)).sort()) console.log(`  ${((await stat(path.join(out, f))).size / 1024).toFixed(0).padStart(5)} KB  exports/${f}`);
console.log(report.pass ? '\nStatus: rendered, layout validated. Not yet visually reviewed.' : '\nStatus: rendered, checks found issues (see above).');
if (!report.pass) process.exitCode = 1;
