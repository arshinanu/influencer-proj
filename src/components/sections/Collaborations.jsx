import { motion } from "framer-motion";
import "./Collaborations.css";

/* x / y are the circle's centre as a % of the stage; s is its diameter in px. */
const brands = [
  { name: "Anayra Couture", x: 22, y: 12, s: 96, tone: "white" },
  { name: "Fab India",      x: 60, y: 4,  s: 86, tone: "blush" },
  { name: "W for Women",    x: 85, y: 24, s: 100, tone: "black" },
  { name: "Jos Alukkas",    x: 91, y: 64, s: 84, tone: "rose" },
  { name: "Jayalakshmi",    x: 68, y: 88, s: 94, tone: "outline" },
  { name: "Horlicks",       x: 34, y: 92, s: 84, tone: "black" },
  { name: "Milky Bar",      x: 7,  y: 52, s: 90, tone: "blush" },
];

const ease = [0.22, 1, 0.36, 1];

export default function Collaborations() {
  return (
    <section className="band band--maroon brands" id="collabs">
      <div className="container">

        <motion.p
          className="brands-intro"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease }}
        >
          I've partnered with brands at every stage — from heritage boutiques to household names —
          creating content that captures attention, builds trust and brings their products to life.
        </motion.p>

        <div className="brands-stage">
          <div className="brands-title">
            <span className="brands-title-light">Partner to</span>
            <span className="brands-title-bold">Global Brands</span>
          </div>

          <svg className="brands-arrow" viewBox="0 0 120 120" fill="none" aria-hidden="true">
            <path
              d="M104 14C60 6 18 34 26 88"
              stroke="currentColor" strokeWidth="5" strokeLinecap="round"
            />
            <path
              d="M6 74L26 100L48 72"
              stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"
            />
          </svg>

          {brands.map((b, i) => (
            <motion.div
              key={b.name}
              className={`brand-circle brand-circle--${b.tone}`}
              style={{ "--x": `${b.x}%`, "--y": `${b.y}%`, "--s": `${b.s}px`, "--d": `${i * 0.7}s` }}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease, delay: 0.1 + i * 0.07 }}
            >
              <span>{b.name}</span>
            </motion.div>
          ))}
        </div>

        <p className="brands-foot">
          Fashion · Beauty · Food · Jewellery · Lifestyle
        </p>
      </div>
    </section>
  );
}
