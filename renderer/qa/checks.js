/* ThoughtCraft visual QA, run inside the rendered page by renderer/capture.mjs.
   qa(t, opts)      layout + legibility: safe area, text size (content ≥ 22 px, [data-meta] ≥ 15 px at 1080 wide),
                    WCAG contrast, overlapping text, text crossing its box, parts spilling out of their container,
                    layout taller than the artboard.
   popout(png)      perception: how many separate areas use the problem colour (max 3) and the fix colour.
   motionCheck()    perception: change blindness. Regions ([data-region]) must not start changing within 0.4 s of each other.
   Rules and sources: docs/perception.md. Passing these checks is not a visual review: a person still inspects the output. */
window.TCQA = (() => {
  const lum = c => { const v = c.match(/[\d.]+/g).slice(0, 3).map(n => { n /= 255; return n <= .03928 ? n / 12.92 : Math.pow((n + .055) / 1.055, 2.4); }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
  function bgOf(el) { for (let e = el; e; e = e.parentElement) { const b = getComputedStyle(e).backgroundColor; const m = b.match(/[\d.]+/g); if (m && (m.length < 4 || +m[3] > .5)) return b; } return getComputedStyle(document.body).backgroundColor; }

  // Layout + legibility: safe area, size (content ≥ 22 px, [data-meta] ≥ 15 px), WCAG contrast, overlaps, text inside its box.
  function qa(t, { boxes = '', board = document.getElementById('board'), last = null, contain = [] } = {}) {
    window.renderAt(t);
    if (typeof last === 'string') last = document.querySelector(last);
    const issues = [], SAFE = 30, MIN = 22, MIN_META = 15, PHONE = 390 / 1080, b = board.getBoundingClientRect();
    const leaves = [...board.querySelectorAll('*')].filter(el => [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && +getComputedStyle(el).opacity > .05 && !el.closest('[data-hidden]'));
    const rects = leaves.map(el => { const cs = getComputedStyle(el), fs = parseFloat(cs.fontSize), r = document.createRange(); r.selectNodeContents(el);
      return { el, fs, cs, rs: [...r.getClientRects()].filter(x => x.width && x.height).map(x => ({ left: x.left, right: x.right, top: x.top + fs * .2, bottom: x.bottom - fs * .2 })), txt: el.textContent.trim().replace(/\s+/g, ' ').slice(0, 34) }; });
    for (const { el, fs, cs, rs, txt } of rects) {
      const meta = el.closest('[data-meta]');
      if (fs < (meta ? MIN_META : MIN)) issues.push(`text too small (${fs}px = ${(fs * PHONE).toFixed(1)}px on a phone): "${txt}"`);
      const fg = el instanceof SVGElement ? (cs.fill.startsWith('rgb') ? cs.fill : cs.color) : cs.color, bg = bgOf(el);
      const cr = (Math.max(lum(fg), lum(bg)) + .05) / (Math.min(lum(fg), lum(bg)) + .05);
      const need = fs >= 28 || (fs >= 22 && +cs.fontWeight >= 700) ? 3 : 4.5;
      if (cr < need) issues.push(`low contrast ${cr.toFixed(2)} < ${need}: "${txt}"`);
      for (const r of rs) if (r.left < b.left + SAFE || r.right > b.right - SAFE || r.top < b.top + SAFE || r.bottom > b.bottom - SAFE) { issues.push(`outside safe area: "${txt}"`); break; }
      const box = boxes && el.closest(boxes);
      if (box) { const c = box.getBoundingClientRect(); for (const r of rs) if (r.left < c.left - .5 || r.right > c.right + .5 || r.top < c.top - 2 || r.bottom > c.bottom + 2) { issues.push(`text crosses its box: "${txt}"`); break; } }
    }
    for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) {
      const A = rects[i], B = rects[j]; if (A.el.contains(B.el) || B.el.contains(A.el)) continue;
      if (A.rs.some(x => B.rs.some(y => x.left < y.right - 1 && y.left < x.right - 1 && x.top < y.bottom - 1 && y.top < x.bottom - 1))) issues.push(`text overlaps: "${A.txt}" / "${B.txt}"`);
    }
    // non-text parts that must stay inside their container, e.g. [['.pill', '.hero']]
    for (const [sel, box] of contain) document.querySelectorAll(sel).forEach(el => { const c = el.closest(box).getBoundingClientRect(), r = el.getBoundingClientRect();
      if (r.left < c.left || r.right > c.right || r.top < c.top || r.bottom > c.bottom) issues.push(`${sel} spills out of ${box}`); });
    if (last) { const r = last.getBoundingClientRect(); if (r.bottom > b.bottom + 1) issues.push(`layout taller than artboard by ${Math.round(r.bottom - b.bottom)}px`); }
    return [...new Set(issues)];
  }

  // Pop-out count: separate areas of the problem colour / fix colour in a screenshot.
  async function popout(b64) {
    const P = TC.hex(window.PALETTE.problem), F = TC.hex(window.PALETTE.fix);
    const near = (r, g, b, T) => Math.hypot(r - T[0], g - T[1], b - T[2]) < 48;
    const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const W = img.width, H = img.height, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const x = cv.getContext('2d'); x.drawImage(img, 0, 0); const d = x.getImageData(0, 0, W, H).data;
    const CELL = Math.round(W / 54), GW = Math.ceil(W / CELL), GH = Math.ceil(H / CELL), out = {};
    for (const [name, T] of [['coral', P], ['blue', F]]) {
      const cell = new Uint8Array(GW * GH);
      for (let gy = 0; gy < GH; gy++) for (let gx = 0; gx < GW; gx++) { let n = 0, tot = 0;
        for (let y = gy * CELL; y < Math.min(H, (gy + 1) * CELL); y += 2) for (let xx = gx * CELL; xx < Math.min(W, (gx + 1) * CELL); xx += 2) { const i = (y * W + xx) * 4; tot++; if (near(d[i], d[i + 1], d[i + 2], T)) n++; }
        cell[gy * GW + gx] = n / tot > .12 ? 1 : 0; }
      const dil = new Uint8Array(GW * GH);
      for (let gy = 0; gy < GH; gy++) for (let gx = 0; gx < GW; gx++) if (cell[gy * GW + gx]) for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const X = gx + c, Y = gy + a; if (X >= 0 && Y >= 0 && X < GW && Y < GH) dil[Y * GW + X] = 1; }
      const seen = new Uint8Array(GW * GH), areas = [];
      for (let s = 0; s < GW * GH; s++) if (dil[s] && !seen[s]) { const st = [s]; seen[s] = 1; let n = 0, y0 = 1e9;
        while (st.length) { const p = st.pop(); n += cell[p]; y0 = Math.min(y0, Math.floor(p / GW));
          for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const X = p % GW + c, Y = Math.floor(p / GW) + a, q = Y * GW + X; if (X >= 0 && Y >= 0 && X < GW && Y < GH && dil[q] && !seen[q]) { seen[q] = 1; st.push(q); } } }
        if (n >= 3) areas.push({ cells: n, y: Math.round(y0 * CELL * 1080 / W) }); }   // areas under 3 cells (a word or two) don't compete for attention
      out[name] = areas;
    }
    return out;
  }

  // Change-blindness check: regions ([data-region]) that start changing within 0.4 s of each other.
  // It covers T_BUILD → T_RESET: the build-in (things arriving in reading order on an empty stage) and the closing fade are not changes to something already seen.
  function motionCheck(fps = 25, until = window.T_RESET, from = window.T_BUILD || 0) {
    const regions = [...document.querySelectorAll('[data-region]')];
    const sig = el => [el, ...el.querySelectorAll('*')].map(e => e.style.cssText + '|' + e.getAttribute('class') + '|' + (e.getAttribute('d') || '') + '|' + (e.children.length ? '' : e.textContent)).join('#');
    // an onset is a change after ≥ 0.2 s of stillness, so one eased move counts once
    const prev = {}, last = {}, starts = [];
    for (let i = Math.ceil(from * fps); i / fps < until; i++) {
      const t = i / fps; window.renderAt(t);
      for (const r of regions) { const s = sig(r), id = r.dataset.region;
        if (prev[id] !== undefined && prev[id] !== s) { if (last[id] === undefined || t - last[id] > .2) starts.push({ id, t: +t.toFixed(2) }); last[id] = t; }
        prev[id] = s; }
    }
    const clashes = [];
    for (let i = 0; i < starts.length; i++) for (let j = i + 1; j < starts.length; j++)
      if (starts[i].id !== starts[j].id && Math.abs(starts[i].t - starts[j].t) < .4) clashes.push(`${starts[i].id}@${starts[i].t}s & ${starts[j].id}@${starts[j].t}s`);
    return { starts, clashes };
  }

  window.popout = popout; window.motionCheck = motionCheck;
  return { qa, popout, motionCheck };
})();
