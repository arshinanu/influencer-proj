import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import yellow from "../../assets/roshni.jpg";
import white from "../../assets/roshni11.jpg";
import green from "../../assets/roshni10.jpg";
import "./Hero.css";

const ease = [0.22, 1, 0.36, 1];
const up = (d) => ({
  initial: { opacity: 0, y: 40, filter: "blur(10px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 1, ease, delay: d },
});

// [photo, x (% of card width), y (% of card height), rotateY, rotateZ, depth]
// Staggered: left card raised, right card lowered, so all three photos show.
const STACK = [
  [white, -78, -24, 14, -5, -80],
  [green, 78, 24, -14, 5, -80],
  [yellow, 0, 0, 0, 0, 0],
];

export default function Hero() {
  const root = useRef(null);

  // Mouse tilt + scroll fly-out for the photo stack.
  useEffect(() => {
    const el = root.current;
    const cards = [...el.querySelectorAll("[data-hero-card]")];
    const stack = el.querySelector("[data-hero-stack]");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0, mx = 0, my = 0, tx = 0, ty = 0, sp = 0;
    const tick = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const goal = Math.min(1, Math.max(0, -r.top / r.height));
      sp += (goal - sp) * 0.14; tx += (mx - tx) * 0.1; ty += (my - ty) * 0.1;
      if (reduced.matches) { sp = 0; tx = ty = 0; }
      stack.style.transform = `rotateX(${-ty * 8 + sp * 18}deg) rotateY(${tx * 12}deg)`;
      cards.forEach((c, i) => {
        const [, x, y, ry, rz, z] = STACK[i];
        const spread = 1 + sp * 0.9;
        c.style.transform =
          `translate3d(${x * spread}%, calc(${y * spread}% - ${sp * 120}px), ${z + sp * (i === 2 ? 520 : 260)}px) rotateY(${ry * spread}deg) rotateZ(${rz * spread}deg)`;
        c.style.opacity = 1 - Math.max(0, sp - 0.55) * 2.2;
      });
      if (Math.abs(goal - sp) > 0.001 || Math.abs(mx - tx) + Math.abs(my - ty) > 0.001) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; kick();
    };
    addEventListener("scroll", kick, { passive: true });
    addEventListener("pointermove", move, { passive: true });
    kick();
    return () => { removeEventListener("scroll", kick); removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="hero" id="hero" ref={root} data-silk="#4a0f22">
      <div className="container hero-inner">
        <div className="hero-copy">
          <motion.span className="section-label" {...up(0.1)}>Fashion · Lifestyle · Beauty</motion.span>
          <h1 className="hero-title">
            <motion.span className="hero-word" {...up(0.25)}>Hi, I'm</motion.span>
            <motion.span className="hero-word hero-title-accent" {...up(0.4)}>Roshni</motion.span>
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
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, ease, delay: 0.3 }}
          aria-hidden="true"
        >
          <div className="hero-stack" data-hero-stack>
            {STACK.map(([src], i) => (
              <figure key={i} className="hero-card gold-frame" data-hero-card>
                <img src={src} alt="" decoding="async" fetchpriority={i === 2 ? "high" : "auto"} />
              </figure>
            ))}
          </div>
        </motion.div>
      </div>
      <a href="#sarees" className="hero-scroll">Scroll</a>
    </section>
  );
}
