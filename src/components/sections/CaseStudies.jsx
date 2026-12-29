import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { posts } from "../../data/posts";
import "./CaseStudies.css";

const byId = (id) => posts.find((p) => p.id === id);

/* Each case study is built from real posts; `side` is the post shown as the
   phone screen, `card` is the secondary image beside it. */
const studies = [
  {
    tone: "white",
    brand: "Banarasi Heritage Saree",
    side: byId(1),
    card: byId(2),
    blurb:
      "A saree feature built around the Cadbury Blue Mashru Katan Silk Heritage Banaras saree — shared on Instagram with the weave and colour front and centre.",
  },
  {
    tone: "maroon",
    brand: "Signatures by Treesa Josh",
    side: byId(10),
    card: byId(11),
    blurb:
      "Styled by Signatures by Treesa Josh, where heritage meets contemporary grace — an editorial look shared with the Instagram community.",
  },
];

const ease = [0.22, 1, 0.36, 1];
const vp = { once: true, amount: 0.25 };

function Phone({ post }) {
  return (
    <div className="phone">
      <span className="phone-notch" />
      <img src={post.image} alt={post.title} loading="lazy" decoding="async" />
    </div>
  );
}

/* 3D tilt: eases from one side to the other as the block scrolls through the
   viewport, and on desktop also leans toward the cursor. The card and phone sit
   at different depths so they shift against each other. */
function TiltVisual({ card, side }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const spring = { stiffness: 140, damping: 20, mass: 0.6 };

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scrollRY = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [-16, 0, 16]), spring);
  const scrollRX = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [8, 0, -8]), spring);

  const mx = useMotionValue(0); // -1 … 1
  const my = useMotionValue(0);
  const mouseRY = useSpring(useTransform(mx, [-1, 1], [-12, 12]), spring);
  const mouseRX = useSpring(useTransform(my, [-1, 1], [9, -9]), spring);

  const rotateY = useTransform([scrollRY, mouseRY], ([a, b]) => a + b);
  const rotateX = useTransform([scrollRX, mouseRX], ([a, b]) => a + b);

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <motion.div
      ref={ref}
      className="case-visual"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={vp}
      transition={{ duration: 0.85, ease, delay: 0.1 }}
      onMouseMove={reduce ? undefined : onMove}
      onMouseLeave={reduce ? undefined : onLeave}
    >
      <motion.div className="case-tilt" style={reduce ? undefined : { rotateX, rotateY }}>
        <div className="case-card">
          <img src={card.image} alt={card.title} loading="lazy" decoding="async" />
        </div>
        <Phone post={side} />
      </motion.div>
    </motion.div>
  );
}

export default function CaseStudies() {
  return (
    <div id="work">
      {studies.map((s, i) => (
        <section key={s.brand} className={`band band--${s.tone} case`}>
          <div className={`container case-inner${i % 2 ? " case-inner--flip" : ""}`}>

            <motion.div
              className="case-text"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={vp}
              transition={{ duration: 0.75, ease }}
            >
              <h2 className="lockup"><em>Case</em><span>Study</span></h2>
              <h3 className="case-brand">{s.brand}</h3>
              <p className="case-blurb">{s.blurb}</p>
              <ul className="case-list">
                <li>{s.side.category} collaboration</li>
                <li>Instagram feature · {s.side.date}</li>
                <li>Brand partnership</li>
              </ul>
              <a href={s.side.href} target="_blank" rel="noreferrer" className={`btn ${s.tone === "white" ? "btn--solid" : "btn--light"}`}>
                View on Instagram ↗
              </a>
            </motion.div>

            <TiltVisual card={s.card} side={s.side} />

          </div>
        </section>
      ))}
    </div>
  );
}
