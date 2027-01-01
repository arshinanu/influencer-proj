// Scroll-driven 3D fly-through for the saree section. No libraries needed.
// The page scroll moves a camera forward along Z; each photo card holds
// in focus for a moment, then swings past the viewer.

const DEPTH = 1700;      // px between cards along Z
const FIELD = 6 * DEPTH; // depth range the gold motifs are spread through

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

export function initSilkScroll(root) {
  const world = root.querySelector('[data-silk-world]');
  const bg = root.querySelector('[data-silk-bg]');
  const bar = root.querySelector('[data-silk-bar]');
  const intro = root.querySelector('[data-silk-intro]');
  const lines = [...root.querySelectorAll('[data-silk-line]')];
  const cards = [...root.querySelectorAll('[data-silk-card]')];
  const looks = [...root.querySelectorAll('[data-silk-look]')];
  // Phones show a third of the motifs (CSS hides the rest), so skip those here too.
  const motifs = [...root.querySelectorAll('[data-silk-motif]')].filter((el) => getComputedStyle(el).display !== 'none').map((el) => ({
    el, x: +el.dataset.x, y: +el.dataset.y, z: +el.dataset.z, s: +el.dataset.s, rot: +el.dataset.rot,
  }));
  const colours = cards.map((c) => hex(c.dataset.colour));
  const N = cards.length;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 760px)');
  const ctrl = new AbortController();

  let raf = 0, last = 0, cur = -1, near = false;
  let mx = 0, my = 0, tx = 0, ty = 0; // pointer tilt

  // Raw scroll progress -> camera position, from -1 (intro) to N-1 (last card).
  // Each whole number is a card in focus; smoothstep makes the camera dwell there.
  const target = () => {
    const r = root.getBoundingClientRect();
    const p = clamp(-r.top / Math.max(1, r.height - innerHeight));
    const raw = p * N - 1;
    const k = Math.floor(raw);
    const f = raw - k;
    const pos = Math.min(N - 1, k + smooth(0.18, 0.82, f));
    return reduced.matches ? Math.round(pos) : pos;
  };

  function paint() {
    const pos = cur;
    const flat = reduced.matches;
    const small = narrow.matches;
    const vw = innerWidth / 100;

    // Camera sway follows the pointer slightly.
    world.style.transform = flat ? 'none' : `rotateX(${-ty * 3}deg) rotateY(${tx * 4}deg)`;

    cards.forEach((el, i) => {
      const t = pos - i;                    // 0 = in focus, <0 = ahead, >0 = passed
      const side = i % 2 ? 1 : -1;          // card sits opposite its caption
      const x = small ? 0 : side * 17 * vw * (1 - smooth(-2, 0, t) * 0.35);
      const z = t * DEPTH;
      const swing = t > 0 ? t * 70 : t * 18; // turns away as it passes
      const y = small ? -0.11 * innerHeight : 0;
      const op = smooth(-1.45, -0.6, t) * (1 - smooth(0.2, 0.5, t)) * smooth(-0.95, -0.6, pos);
      el.style.opacity = op;
      el.style.visibility = op > 0.01 ? 'visible' : 'hidden';
      el.style.zIndex = 100 - Math.round(Math.abs(t) * 10);
      el.style.transform = flat
        ? 'translate(-50%, -50%)'
        : `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px) rotateY(${side * -swing}deg) rotateZ(${side * t * 3}deg)`;
    });

    motifs.forEach((m) => {
      // Motifs loop through the depth field so there is always something drifting by.
      let z = ((m.z * FIELD + (pos + 1) * DEPTH) % FIELD) - FIELD + 900;
      const fade = smooth(-FIELD + 900, -FIELD + 2600, z) * (1 - smooth(500, 880, z));
      m.el.style.opacity = flat ? 0 : fade * 0.9;
      m.el.style.transform = `translate3d(${m.x * vw}px, ${m.y * innerHeight / 100}px, ${z}px) rotate(${m.rot + pos * 40}deg) scale(${m.s})`;
    });

    // Silk colour blends between looks.
    const c = clamp(pos, 0, N - 1);
    const k = Math.min(N - 2, Math.floor(c));
    const [r, g, b] = mix(colours[k], colours[k + 1], c - k);
    bg.style.setProperty('--silk', `rgb(${r} ${g} ${b})`);
    const darkIn = 1 - smooth(-1, -0.2, pos); // intro starts in black
    bg.style.opacity = 1 - darkIn * 0.85;

    const set = (el, o, y) => {
      el.style.opacity = o;
      el.style.transform = flat ? 'none' : `translateY(${y}px)`;
      el.style.visibility = o > 0.01 ? 'visible' : 'hidden';
    };
    if (intro) { const o = 1 - smooth(-0.85, -0.45, pos); set(intro, o, (1 - o) * -40);
      // The two heading lines fold open like a hinge as the camera passes through.
      lines.forEach((el, i) => {
        const s = i ? 1 : -1;
        el.style.transform = flat || o === 1 ? '' : `perspective(900px) translate3d(0, ${s * (1 - o) * 60}px, ${(1 - o) * 260}px) rotateX(${s * (1 - o) * 65}deg)`;
      });
    }
    looks.forEach((el, i) => {
      const t = pos - i;
      const a = smooth(-0.32, -0.08, t);
      const out = i === N - 1 ? 0 : smooth(0.1, 0.32, t);
      set(el, a * (1 - out), (1 - a) * 36 - out * 36);
    });
    if (bar) bar.style.transform = `scaleX(${clamp((pos + 1) / N)})`;
  }

  function tick(now) {
    raf = 0;
    const dt = last ? Math.min(64, now - last) : 16;
    last = now;
    const t = target();
    const k = 1 - Math.exp(-dt / 110); // same feel at any refresh rate
    cur = reduced.matches ? t : cur + (t - cur) * k;
    tx += (mx - tx) * k; ty += (my - ty) * k;
    if (Math.abs(t - cur) < 0.0005) cur = t;
    paint();
    if (cur !== t || Math.abs(mx - tx) + Math.abs(my - ty) > 0.001) kick();
    else last = 0;
  }
  function kick() { if (!raf && near) raf = requestAnimationFrame(tick); }

  const io = new IntersectionObserver(([e]) => { near = e.isIntersecting; kick(); }, { rootMargin: '50% 0px' });
  io.observe(root);
  addEventListener('scroll', kick, { passive: true, signal: ctrl.signal });
  addEventListener('resize', () => { paint(); kick(); }, { signal: ctrl.signal });
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX / innerWidth - 0.5;
    my = e.clientY / innerHeight - 0.5;
    kick();
  }, { passive: true, signal: ctrl.signal });
  reduced.addEventListener('change', kick, { signal: ctrl.signal });
  cur = target();
  paint();

  return () => { ctrl.abort(); io.disconnect(); cancelAnimationFrame(raf); };
}
