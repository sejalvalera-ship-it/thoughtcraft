// node renderer/capture.mjs <project-dir> still   → exports/scene.png (+ scene-after.png, scene@2x.png, scene-phone.png),
//                                                  automatic checks, exports/perception.json, exports/status.json
// node renderer/capture.mjs <project-dir> frames  → frames/0000.png … every frame from t=0 to T_END
import { chromium } from 'playwright-core';
import { mkdir, rm, writeFile, readFile } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { loadProject, buildTokens, serve, chromePath } from './lib.mjs';

/* colour-blind simulation (Machado, Oliveira & Fernandes 2009, severity 1.0) + CIELAB ΔE76 */
const SIM = {
  protan: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deutan: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.011820, 0.042940, 0.968881]],
  tritan: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.303900]],
};
const lin = h => [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
const lab = ([r, g, b]) => { const f = t => t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116;
  const X = (.4124 * r + .3576 * g + .1805 * b) / .95047, Y = .2126 * r + .7152 * g + .0722 * b, Z = (.0193 * r + .1192 * g + .9505 * b) / 1.08883;
  return [116 * f(Y) - 16, 500 * (f(X) - f(Y)), 200 * (f(Y) - f(Z))]; };
const sim = (m, c) => m.map(row => Math.max(0, Math.min(1, row[0] * c[0] + row[1] * c[1] + row[2] * c[2])));
const dE = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]));
export function colourBlind(P) {
  const pairs = [['problem', P.problem, 'fix', P.fix], ['problem', P.problem, 'neutral', P.neutral], ['fix', P.fix, 'neutral', P.neutral]];
  const out = [];
  for (const [type, M] of Object.entries(SIM)) for (const [an, a, bn, b] of pairs) out.push({ type, pair: `${an} / ${bn}`, dE: +dE(lab(sim(M, lin(a))), lab(sim(M, lin(b)))).toFixed(1) });
  return out;
}

export async function capture(dir, mode = 'still', log = console.log) {
  const project = await loadProject(dir);
  await buildTokens(project);
  const srv = await serve();
  const url = `${srv.url}/${project.rel}/scene.html`;
  const [W, H] = project.size;
  const browser = await chromium.launch({ executablePath: chromePath() });
  const out = path.join(project.dir, 'exports');
  async function open(scale) {
    const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: scale });
    const errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('requestfailed', r => errors.push('failed to load ' + r.url()));
    page.on('response', r => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
    await page.goto(url); await page.evaluate(() => window.ready);
    if (errors.length) throw new Error(errors.join('; '));
    return page;
  }
  try {
    if (mode === 'still') {
      await mkdir(out, { recursive: true });
      const report = { project: project.rel, renderedAt: new Date().toISOString(), pass: true };
      for (const [scale, suffix] of [[1, ''], [2, '@2x'], [390 / W, '-phone']]) {
        const page = await open(scale);
        const hasAfter = await page.evaluate(() => typeof window.T_AFTER === 'number');
        if (scale === 1) {
          const P = await page.evaluate(() => window.PALETTE); report.palette = P;
          const issues = await page.evaluate(() => window.qa ? window.qa() : ['scene does not expose qa(): boot it with TC.boot and include renderer/qa/checks.js']);
          const after = hasAfter ? await page.evaluate(() => window.qa(window.T_AFTER)) : [];
          report.layout = [...new Set([...issues, ...after])];
          log(report.layout.length ? `layout + legibility: ${report.layout.length} issue(s)\n  - ${report.layout.join('\n  - ')}` : 'layout + legibility (size, contrast, safe area, overlaps, spill): PASS');
          if (report.layout.length) report.pass = false;
        }
        await page.evaluate(() => window.renderAt(window.T_STILL));
        const before = await page.screenshot({ path: path.join(out, `scene${suffix}.png`) });
        if (scale === 1) {
          const shots = [['before', before]];
          if (hasAfter) { await page.evaluate(() => window.renderAt(window.T_AFTER)); shots.push(['after', await page.screenshot({ path: path.join(out, 'scene-after.png') })]); }
          for (const [name, png] of shots) {
            const p = await page.evaluate(b => window.popout(b), png.toString('base64'));
            const ok = p.coral.length <= 3; report[`popout_${name}`] = { problem: p.coral, fix: p.blue, pass: ok };
            log(`pop-out (${name}): ${p.coral.length} problem-colour area(s), ${p.blue.length} fix-colour area(s) ${ok ? 'PASS' : 'FAIL (max 3 problem-colour areas)'}`);
            if (!ok) report.pass = false;
          }
          if (project.motion && await page.evaluate(() => !!window.T_END)) {
            const m = await page.evaluate(() => window.motionCheck()); report.motion = m;
            log(`motion: ${m.starts.length} change onsets, ${m.clashes.length ? 'FAIL: ' + m.clashes.join('; ') : 'one region at a time PASS'}`);
            if (m.clashes.length) report.pass = false;
          }
          report.colourblind = colourBlind(report.palette);
          const min = Math.min(...report.colourblind.map(c => c.dE));
          log(`colour-blind (protan/deutan/tritan): min ΔE ${min} ${min >= 20 ? 'PASS' : 'FAIL (needs ≥ 20)'}`);
          if (min < 20) report.pass = false;
        }
        await page.close();
      }
      await writeFile(path.join(out, 'perception.json'), JSON.stringify(report, null, 2));
      // honest status: what has and has not happened to this graphic (see docs/workflows.md)
      const sp = path.join(out, 'status.json');
      const prev = existsSync(sp) ? JSON.parse(await readFile(sp, 'utf8')) : {};
      await writeFile(sp, JSON.stringify({ ...prev, rendered: report.renderedAt, layout_validated: report.pass, visually_reviewed: false, approved_for_publication: false,
        note: 'Re-rendering resets the review flags. A person must inspect the full-size still, the phone preview and the filmstrip before setting visually_reviewed.' }, null, 2));
      log(report.pass ? 'checks: PASS' : 'checks: issues found');
      return report;
    }
    const fps = project.fps, frames = path.join(project.dir, 'frames');
    await rm(frames, { recursive: true, force: true }); await mkdir(frames);
    const page = await open(1);
    const end = await page.evaluate(() => window.T_END); const n = Math.round(end * fps);
    for (let i = 0; i < n; i++) { await page.evaluate(t => window.renderAt(t), i / fps); await page.screenshot({ path: path.join(frames, `${String(i).padStart(4, '0')}.png`) }); }
    log(`frames: ${n} at ${fps} fps (${end.toFixed(1)} s)`);
    return { frames: n, fps, end };
  } finally { await browser.close(); srv.close(); }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [dir, mode = 'still'] = process.argv.slice(2);
  if (!dir) { console.error('usage: node renderer/capture.mjs <project-dir> [still|frames]'); process.exit(2); }
  const r = await capture(dir, mode).catch(e => { console.error('error:', e.message); process.exit(1); });
  if (mode === 'still' && !r.pass) process.exitCode = 1;
}
