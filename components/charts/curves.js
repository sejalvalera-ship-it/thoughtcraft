/* ThoughtCraft chart helpers: smooth SVG paths for conceptual curves.
   Use only for illustrations of an argument (label them "illustration") or for real data you can cite. */
window.TC = window.TC || {};
(TC => {
  /** Map a function f(u) → v (both 0..1) into an SVG path inside a plot box. */
  TC.curve = (f, { x0, x1, yBase, height, samples = 60 }) => {
    const px = u => x0 + u * (x1 - x0), py = v => yBase - v * height;
    const d = Array.from({ length: samples + 1 }, (_, i) => { const u = i / samples; return `${i ? 'L' : 'M'}${px(u).toFixed(1)} ${py(f(u)).toFixed(1)}`; }).join('');
    return { d, px, py };
  };
  /** Common conceptual shapes. */
  TC.shapes = {
    saturating: (k = 3.2, lo = .12, hi = .92) => u => lo + (hi - lo) * (1 - Math.exp(-k * u)),
    hump: (peak = .36, width = .3, lo = .1, hi = .88) => u => lo + (hi - lo) * Math.exp(-Math.pow((u - peak) / width, 2)),
  };
})(window.TC);
