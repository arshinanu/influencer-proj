import { useEffect, useRef } from "react";
import { motion, MotionConfig } from "framer-motion";
import FlipText from "../ui/FlipText";
import yellow from "../../assets/roshni.jpg";
import white from "../../assets/roshni11.jpg";
import green from "../../assets/roshni10.jpg";
import sequin from "../../assets/roshni18-web.jpg";
import red from "../../assets/roshni19.jpeg";
import "./Hero.css";

const ease = [0.22, 1, 0.36, 1];
const up = (d) => ({
  initial: { opacity: 0, y: 40, filter: "blur(10px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 1, ease, delay: d },
});

// Carousel order. The first photo starts in front, with its neighbours on either side.
const PHOTOS = [yellow, sequin, white, green, red];
const HOLD = 1.2; // seconds each photo stays in front
const TURN = 1; // seconds to bring the next one round

// Card pose by distance from the front: [x %, z px, rotateY deg, rotateZ deg, opacity, shade]
const POSES = [
  [0, 0, 0, 0, 1, 0],
  [68, -170, -20, 3, 1, 0.28],
  [104, -350, -32, 5, 1, 0.5],
  [112, -520, -40, 6, 0, 0.7], // hidden while it swaps sides at the back
];
const AT = [0, 1, 2, 2.5];
const pose = (d) => {
  const k = d < 1 ? 0 : d < 2 ? 1 : 2;
  const f = (d - AT[k]) / (AT[k + 1] - AT[k]);
  return POSES[k].map((v, i) => v + (POSES[k + 1][i] - v) * f);
};

export default function Hero() {
  const root = useRef(null);
  const stage = useRef(null);

  // Photos fan out, then turn in a 3D carousel. Inside each frame the photo drifts on its own.
  useEffect(() => {
    const el = root.current;
    const n = PHOTOS.length;
    const stack = el.querySelector("[data-hero-stack]");
    const cards = [...el.querySelectorAll("[data-hero-card]")].map((card) => ({ card, photo: card.firstElementChild, img: card.querySelector("img") }));
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const ctrl = new AbortController();
    let raf = 0, last = 0, t = 0, turn = 0, held = false, visible = true;
    let mx = 0, my = 0, tx = 0, ty = 0, sp = 0;
    const tick = (now) => {
      raf = 0;
      const dt = last ? Math.min(0.064, (now - last) / 1000) : 0.016;
      last = now;
      const flat = reduced.matches;
      t += dt;
      // Hovering lets the current photo settle in front, then holds it there.
      if (t > 1.5 && !(held && turn % (HOLD + TURN) < HOLD)) turn += dt;
      const step = Math.floor(turn / (HOLD + TURN));
      const f = Math.max(0, (turn - step * (HOLD + TURN) - HOLD) / TURN);
      const front = flat ? 0 : step + f * f * f * (f * (f * 6 - 15) + 10);

      const r = el.getBoundingClientRect();
      const goal = Math.min(1, Math.max(0, -r.top / r.height));
      const k = 1 - Math.exp(-dt / 0.12);
      sp += (goal - sp) * k; tx += (mx - tx) * k; ty += (my - ty) * k;
      if (flat) sp = tx = ty = 0;
      stack.style.transform = `rotateX(${-ty * 8 + sp * 18}deg) rotateY(${tx * 12}deg)`;

      const fan = flat ? 1 : 1 - Math.pow(1 - Math.min(1, Math.max(0, (t - 0.5) / 1.5)), 4);
      cards.forEach(({ card, photo, img }, i) => {
        const o = ((((i - front + n / 2) % n) + n) % n) - n / 2; // 0 = front, + = right, - = left
        const side = o < 0 ? -1 : 1;
        const d = Math.abs(o);
        const [x, z, ry, rz, op, shade] = pose(d);
        const near = Math.max(0, 1 - d);
        const bob = flat ? 0 : Math.sin(t * 0.9 + i * 2.1);
        card.style.transform =
          `translate3d(${side * x * fan * (1 - sp * 0.35)}%, ${bob * 7 - sp * 120}px, ${z + sp * (60 + near * 260)}px) rotateY(${side * ry * fan}deg) rotateZ(${side * rz * fan}deg)`;
        card.style.opacity = op * (1 - Math.max(0, sp - 0.55) * 2.2);
        // The photo slides against the card's movement, like a view through a window,
        // and eases closer while it is in front.
        const px = Math.max(-1, Math.min(1, o)) * 5 - tx * 4;
        const py = flat ? 0 : Math.sin(t * 0.45 + i * 1.3) * 2;
        img.style.transform = `translate3d(${px}%, ${py + ty * 3}%, 0) scale(${1.17 + near * 0.06})`;
        photo.style.setProperty("--shade", shade * fan);
        photo.style.setProperty("--shine", `${o * 240 - 130}%`); // light crosses the photo as it arrives
      });
      if (!flat) kick();
    };
    const kick = () => { if (!raf && visible) raf = requestAnimationFrame(tick); };
    const on = (target, type, fn) => target.addEventListener(type, fn, { passive: true, signal: ctrl.signal });
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = 0; kick(); });
    io.observe(el);
    on(reduced, "change", kick);
    on(window, "scroll", kick);
    on(window, "pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5;
    });
    on(stage.current, "pointerenter", (e) => { held = e.pointerType === "mouse"; });
    on(stage.current, "pointerleave", () => { held = false; });
    kick();
    return () => { ctrl.abort(); io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
    <section className="hero" id="hero" ref={root} data-silk="#4a0f22">
      <div className="container hero-inner">
        <div className="hero-copy">
          <motion.span className="section-label" {...up(0.1)}>Fashion · Lifestyle · Beauty</motion.span>
          <h1 className="hero-title" aria-label="Hi, I'm Roshni">
            <FlipText text="Hi, I'm" delay={0.25} />
            <FlipText text="Roshni" delay={0.55} className="hero-title-accent" />
          </h1>
          <motion.p className="hero-sub" {...up(0.65)}>
            Mom of two boys · Certified pastry chef · Fashionista. Making high fashion
            approachable, one saree at a time.
          </motion.p>
          <motion.div className="hero-actions" {...up(0.8)}>
            <a href="#sarees" className="btn-gold">See the sarees</a>
            <a href="#contact" className="btn-ghost">Work with me <span aria-hidden="true">→</span></a>
          </motion.div>
          <motion.div className="hero-socials" {...up(0.95)}>
            <a href="https://instagram.com/roshni878" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.threads.com/@roshni878" target="_blank" rel="noreferrer">Threads</a>
            <a href="https://facebook.com/roshni.joshy" target="_blank" rel="noreferrer">Facebook</a>
          </motion.div>
        </div>

        <motion.div
          className="hero-stage"
          ref={stage}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, ease, delay: 0.3 }}
          aria-hidden="true"
        >
          <div className="hero-stack" data-hero-stack>
            {PHOTOS.map((src, i) => (
              <figure key={src} className="hero-card gold-frame" data-hero-card>
                <div className="hero-photo">
                  <img src={src} alt="" decoding="async" fetchpriority={i === 0 ? "high" : "auto"} />
                </div>
              </figure>
            ))}
          </div>
        </motion.div>
      </div>
      <a href="#sarees" className="hero-scroll">Scroll</a>
    </section>
    </MotionConfig>
  );
}
