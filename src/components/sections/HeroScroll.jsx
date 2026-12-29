import { useEffect, useRef } from "react";
import "./HeroScroll.css";

const FRAME_COUNT = 240;
const frameSrc = (i) =>
  `${process.env.PUBLIC_URL}/frames/frame-${String(i + 1).padStart(3, "0")}.webp`;

/* Height of the fixed navbar (CSS var), so the frame sits fully below it. */
const navHeight = () =>
  parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 0;

/* How quickly the shown frame chases the scroll position (0–1 per tick, at 60fps). */
const EASE = 0.12;

/* Load a sparse pass first (every 8th frame) so scrubbing works immediately,
   then fill in the rest. */
function loadOrder() {
  const coarse = [];
  const rest = [];
  for (let i = 0; i < FRAME_COUNT; i++) (i % 8 === 0 ? coarse : rest).push(i);
  return [...coarse, ...rest];
}

export default function HeroScroll() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d");
    const frames = new Array(FRAME_COUNT).fill(null);
    let cancelled = false;

    let target = 0;   // frame index implied by scroll position
    let current = 0;  // eased frame index actually shown
    let drawn = -1;
    let raf = 0;

    /* Draw the requested frame, or the closest loaded one before it. */
    const draw = (index) => {
      let i = index;
      while (i >= 0 && !frames[i]) i--;
      if (i < 0) {
        i = index;
        while (i < FRAME_COUNT && !frames[i]) i++;
      }
      const img = frames[i];
      if (!img) return false;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;

      /* Show the whole frame: scale it to fit inside the canvas (below the
         navbar), centred. Any leftover space is the stage background. */
      const navH = navHeight() * (cw / canvas.clientWidth);
      const fit = Math.min(cw / iw, (ch - navH) / ih);
      const dw = iw * fit;
      const dh = ih * fit;
      ctx.drawImage(img, (cw - dw) / 2, navH + (ch - navH - dh) / 2, dw, dh);
      drawn = index;
      return true;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      draw(Math.round(current));
    };

    const readScroll = () => {
      const rect = section.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const p = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0;
      target = p * (FRAME_COUNT - 1);
    };

    const tick = () => {
      const delta = target - current;
      current = Math.abs(delta) < 0.01 ? target : current + delta * EASE;
      const index = Math.round(current);
      if (index !== drawn) draw(index);
      raf = requestAnimationFrame(tick);
    };

    /* Preload with a small concurrency pool. */
    const order = loadOrder();
    let next = 0;
    const worker = async () => {
      while (!cancelled && next < order.length) {
        const i = order[next++];
        const img = new Image();
        img.decoding = "async";
        img.src = frameSrc(i);
        try {
          await img.decode();
        } catch {
          continue;
        }
        if (cancelled) return;
        frames[i] = img;
        // Repaint if this frame is the one on screen (or nearer to it than what's shown).
        if (drawn < 0 || i === Math.round(current)) draw(Math.round(current));
      }
    };
    for (let w = 0; w < 6; w++) worker();

    resize();
    readScroll();
    current = target;
    raf = requestAnimationFrame(tick);

    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("resize", resize);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section ref={sectionRef} className="hs-section" aria-label="Roshni scroll animation">
      <div className="hs-sticky">
        <canvas ref={canvasRef} className="hs-canvas" />
      </div>
    </section>
  );
}
