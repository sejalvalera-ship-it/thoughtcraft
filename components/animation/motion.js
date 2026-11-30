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

  /** build-in: an element arrives (fades in and rises `dist` px) starting at s, over d seconds.
      Returns {a, y}; TC.show applies it to an element. Use it in reading order: one thing after another. */
  TC.enter = (t, s, d = .45, dist = 18) => { const k = TC.easeOut(TC.clamp((t - s) / d)); return { a: k, y: (1 - k) * dist }; };
  TC.show = (el, t, s, d, dist) => { if (!el) return; const { a, y } = TC.enter(t, s, d, dist);
    el.style.opacity = a.toFixed(3); el.style.transform = y > .01 ? `translateY(${y.toFixed(1)}px)` : ''; };
  /** a gentle 0→1→0 bump that lasts d seconds from s (for a single emphasis, never a repeating blink) */
  TC.bump = (t, s, d = .35) => { const x = (t - s) / d; return x > 0 && x < 1 ? Math.sin(Math.PI * x) : 0; };

  /** draw-on: prepares every stroke in an SVG (or element containing SVGs) so TC.drawOn can reveal it */
  TC.prepDraw = root => root && root.querySelectorAll('path,line,polyline,polygon,circle,rect,ellipse').forEach(p => {
    p.setAttribute('pathLength', '1'); p.style.strokeDasharray = '1 1'; p.style.strokeDashoffset = '1'; });
  /** reveal strokes 0→1 (k), one stroke after another, like a pen drawing the shape */
  TC.drawOn = (root, k) => { if (!root) return; const ps = root.hasAttribute('pathLength') ? [root] : [...root.querySelectorAll('[pathLength]')], n = ps.length || 1;
    ps.forEach((p, i) => { p.style.strokeDashoffset = (1 - TC.clamp(k * n - i)).toFixed(3); }); };

  /** a Lucide line icon as inline SVG (components/icons/lucide.js). Unknown names throw, so a typo fails the render. */
  TC.icon = (name, size = 28, cls = 'ic') => {
    const body = (window.TC_ICONS || {})[name];
    if (!body) throw new Error(`Unknown icon "${name}". Add it to components/icons/icons.txt and run npm run icons.`);
    return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  };

  /** fill author fields from the generated author.js (window.AUTHOR) */
  TC.fillAuthor = () => {
    const A = window.AUTHOR || {};
    document.querySelectorAll('[data-author]').forEach(el => {
      const v = A[el.dataset.author];
      if (v) el.textContent = v; else el.remove();
    });
  };

  TC.boot = spec => {
    // T_BUILD: when the build-in is complete (everything on screen). T_RESET: when the closing fade to the empty stage starts.
    Object.assign(window, { T_END: spec.T_END, T_STILL: spec.T_STILL ?? 0, T_AFTER: spec.T_AFTER, T_RESET: spec.T_RESET ?? spec.T_END, T_BUILD: spec.T_BUILD ?? 0 });
    // spec.FADE: the last FADE seconds fade the whole board out, so a looping GIF replays the build-in from an empty stage
    const board = document.getElementById('content') || document.getElementById('board');
    const draw = spec.renderAt;
    window.renderAt = spec.FADE ? t => { draw(t); board.style.opacity = (1 - TC.clamp((t - (spec.T_END - spec.FADE)) / spec.FADE)).toFixed(3); } : spec.renderAt;
    spec = { ...spec, renderAt: window.renderAt };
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
