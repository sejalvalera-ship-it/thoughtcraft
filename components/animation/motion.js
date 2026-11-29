/* ThoughtCraft motion runtime.
   A scene is a pure function of time: renderAt(t) sets every animated property for time t (seconds).
   The same function produces the still (renderAt(T_STILL)), the "after" still, every video frame and the live preview,
   so static and animated outputs can never drift apart.

   Usage in a scene:
     TC.boot({ T_END: 10, T_STILL: 0, T_AFTER: 8.6, T_RESET: 9, setup() {...}, renderAt(t) {...}, qa: { boxes: '.card' } });

   URL parameters: ?t=4 freezes the frame at 4 s. Without it the scene loops (except under automation). */
window.TC = window.TC || {};
(TC => {
  TC.clamp = x => Math.max(0, Math.min(1, x));
  TC.easeOut = x => 1 - Math.pow(1 - x, 3);
  TC.easeIO = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  TC.back = x => { const c = 1.6; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  /** progress 0→1 of an eased step that starts at s and lasts d seconds */
  TC.step = (t, s, d = .4, ease = TC.easeIO) => ease(TC.clamp((t - s) / d));
  TC.hex = h => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
  TC.mix = (a, b, f) => { const A = TC.hex(a), B = TC.hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * f)).join(',')})`; };
  /** read a design token (CSS custom property) as a string, e.g. TC.token('fix') */
  TC.token = n => getComputedStyle(document.documentElement).getPropertyValue('--' + n).trim();

  /** fill author fields from the generated author.js (window.AUTHOR) */
  TC.fillAuthor = () => {
    const A = window.AUTHOR || {};
    document.querySelectorAll('[data-author]').forEach(el => {
      const v = A[el.dataset.author];
      if (v) el.textContent = v; else el.remove();
    });
  };

  TC.boot = spec => {
    Object.assign(window, { T_END: spec.T_END, T_STILL: spec.T_STILL ?? 0, T_AFTER: spec.T_AFTER, T_RESET: spec.T_RESET ?? spec.T_END });
    window.renderAt = spec.renderAt;
    window.ready = document.fonts.ready
      .then(() => Promise.all([...document.fonts].filter(f => f.status !== 'error').map(f => f.load().catch(() => null))))
      .then(() => {
        TC.fillAuthor();
        window.PALETTE = { name: TC.token('palette-name').replace(/"/g, '') || 'author', problem: TC.token('problem'), fix: TC.token('fix'), neutral: TC.token('neutral'), bg: TC.token('bg') };
        spec.setup && spec.setup();
        if (window.TCQA) window.qa = t => TCQA.qa(t ?? window.T_STILL, spec.qa || {});
        const q = new URLSearchParams(location.search);
        if (q.has('t')) spec.renderAt(+q.get('t'));
        else if (!navigator.webdriver && spec.T_END) { const t0 = performance.now(); const loop = () => { spec.renderAt(((performance.now() - t0) / 1000) % spec.T_END); requestAnimationFrame(loop); }; loop(); }
        else spec.renderAt(window.T_STILL);
        return true;
      });
  };
})(window.TC);
