// One scroll loop for the whole site, in the same language as the saree scroll:
//  1. the fixed silk backdrop blends to the colour of the section in view (data-silk="#hex")
//  2. gold motifs drift toward the camera as the page scrolls
//  3. any element with data-s3d swings into place in 3D as it enters the viewport
//     presets: "rise" | "left" | "right" | "tilt" | "zoom"; data-s3d-delay staggers it (0..1)
//     data-par="0.2" adds plain parallax depth instead.

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const FIELD = 9000;

const PRESETS = {
  //           x(vw) y(px) z(px) rotX rotY rotZ
  rise:  [0, 120, -420, 28, 0, 0],
  left:  [-14, 40, -600, 6, 38, -3],
  right: [14, 40, -600, 6, -38, 3],
  tilt:  [0, 80, -300, -22, 0, 2],
  zoom:  [0, 0, -900, 0, 0, 0],
};

export function initSilkEngine({ backdrop, motifLayer }) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ctrl = new AbortController();
  let raf = 0, last = 0, items = [], sections = [], scrollY = window.scrollY;
  let colour = null, docH = 0;
  const small = matchMedia('(max-width: 760px)');
  // Phones get fewer motifs: each one is a composited layer.
  const motifs = [...motifLayer.children].filter((_, i) => !small.matches || i % 3 === 0).map((el) => ({
    el, x: +el.dataset.x, y: +el.dataset.y, z: +el.dataset.z, s: +el.dataset.s, rot: +el.dataset.rot,
  }));

  [...motifLayer.children].forEach((el, i) => { if (small.matches && i % 3) el.style.display = 'none'; });

  const collect = () => {
    items = [...document.querySelectorAll('[data-s3d],[data-par]')].map((el) => ({
      el,
      preset: PRESETS[el.dataset.s3d],
      delay: +(el.dataset.s3dDelay || 0),
      par: +(el.dataset.par || 0),
      p: el._s3d ?? 0,
      w: -1, // last progress written to the DOM
    }));
    sections = [...document.querySelectorAll('[data-silk]')].map((el) => ({ el, c: hex(el.dataset.silk) }));
    measure();
  };

  // Page positions are cached, so scrolling never forces a layout read.
  // offsetTop ignores transforms, so the reveal motion does not skew it.
  const pageTop = (el) => { let y = 0; for (let n = el; n; n = n.offsetParent) y += n.offsetTop; return y; };
  function measure() {
    for (const o of [...items, ...sections]) { o.top = pageTop(o.el); o.h = o.el.offsetHeight; }
    docH = document.documentElement.scrollHeight;
    kick();
  }

  function paint(dt) {
    const vh = innerHeight, vw = innerWidth / 100;
    const flat = reduced.matches;
    const k = 1 - Math.exp(-dt / 120);
    let moving = false;

    // 1. backdrop colour: weighted by how much of each section fills the screen centre
    let acc = [0, 0, 0], wsum = 0;
    for (const s of sections) {
      const r = { top: s.top - scrollY, bottom: s.top + s.h - scrollY };
      const w = Math.max(0, Math.min(r.bottom, vh * 0.8) - Math.max(r.top, vh * 0.2));
      if (w > 0) { acc = acc.map((v, i) => v + s.c[i] * w); wsum += w; }
    }
    if (wsum) {
      const goal = acc.map((v) => v / wsum);
      colour = colour ? colour.map((v, i) => v + (goal[i] - v) * k) : goal;
      if (colour.some((v, i) => Math.abs(v - goal[i]) > 0.5)) moving = true;
      backdrop.style.setProperty('--silk', `rgb(${colour.map(Math.round).join(' ')})`);
    }

    // 2. motifs fly toward the viewer with the scroll
    motifLayer.style.display = flat ? 'none' : '';
    if (!flat) {
      for (const m of motifs) {
        const z = ((m.z * FIELD + scrollY * 1.4) % FIELD) - FIELD + 900;
        const fade = smooth(-FIELD + 900, -FIELD + 3200, z) * (1 - smooth(450, 860, z));
        m.el.style.opacity = fade * 0.75;
        m.el.style.transform = `translate3d(${m.x * vw}px, ${m.y * vh / 100}px, ${z}px) rotate(${m.rot + scrollY * 0.05}deg) scale(${m.s})`;
      }
    }

    // 3. reveals (everything still on screen finishes once the page bottom is reached)
    const atEnd = scrollY + vh >= docH - 4;
    for (const it of items) {
      const r = { top: it.top - scrollY };
      if (it.par) {
        const off = (r.top + it.h / 2 - vh / 2) * it.par;
        it.el.style.transform = flat ? '' : `translate3d(0, ${-off}px, 0)`;
        continue;
      }
      // 0 when the top edge is at the bottom of the screen, 1 once it is 40% up
      const goal = atEnd && r.top < vh ? 1 : clamp((vh - r.top) / (vh * 0.4) - it.delay * 0.5);
      it.p += (goal - it.p) * k;
      if (Math.abs(goal - it.p) < 0.001) it.p = goal; else moving = true;
      it.el._s3d = it.p;
      if (it.p === it.w) continue; // settled: no style writes
      it.w = it.p;
      if (flat) { it.el.style.opacity = it.p > 0.05 ? 1 : 0; it.el.style.transform = ''; continue; }
      const e = 1 - smooth(0, 1, it.p);
      const [x, y, z, rx, ry, rz] = it.preset;
      it.el.style.opacity = smooth(0, 0.6, it.p);
      it.el.style.transform = e < 0.001 ? '' :
        `perspective(1100px) translate3d(${x * vw * e}px, ${y * e}px, ${z * e}px) rotateX(${rx * e}deg) rotateY(${ry * e}deg) rotateZ(${rz * e}deg)`;
    }
    return moving;
  }

  function tick(now) {
    raf = 0;
    const dt = last ? Math.min(64, now - last) : 16;
    last = now;
    scrollY = window.scrollY;
    if (paint(dt)) kick(); else last = 0;
  }
  function kick() { if (!raf) raf = requestAnimationFrame(tick); }

  let pending = 0;
  const later = (fn) => () => { cancelAnimationFrame(pending); pending = requestAnimationFrame(fn); };
  const mo = new MutationObserver(later(collect));
  mo.observe(document.body, { childList: true, subtree: true });
  const ro = new ResizeObserver(later(measure)); // images loading, filters, fonts
  ro.observe(document.body);
  addEventListener('scroll', kick, { passive: true, signal: ctrl.signal });
  addEventListener('resize', later(measure), { signal: ctrl.signal });
  reduced.addEventListener('change', kick, { signal: ctrl.signal });
  collect();

  return () => { ctrl.abort(); mo.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); cancelAnimationFrame(pending); };
}
