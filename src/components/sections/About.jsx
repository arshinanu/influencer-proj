import { motion } from "framer-motion";
import "./About.css";
import rosh15 from "../../assets/rosh15.jpeg";

const facts = ["Mom of two boys", "Certified Pastry Chef", "Kerala Kaumudi Best Fashion Creator", "Fashionista"];

const ease = [0.22, 1, 0.36, 1];
const vp = { once: true, amount: 0.25 };

const chipContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};
const chip = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};

export default function About() {
  return (
    <section className="band band--white about" id="about">
      <div className="container">

        <motion.h2
          className="about-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.7, ease }}
        >
          About Me
        </motion.h2>

        <div className="about-inner">
          <motion.div
            className="about-image-wrap"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={vp}
            transition={{ duration: 0.8, ease }}
          >
            <div className="about-image-shape" />
            <img src={rosh15} alt="Roshni Vineeth" className="about-photo" loading="lazy" decoding="async" />
            <div className="about-badge">
              <span className="about-badge-number">№ 1</span>
              <span className="about-badge-text">Kerala Fashion Creator</span>
            </div>
          </motion.div>

          <motion.div
            className="about-text"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={vp}
            transition={{ duration: 0.75, ease, delay: 0.1 }}
          >
            <p className="about-hi">I'm Roshni Vineeth — fashion &amp; lifestyle creator</p>
            <p className="about-desc">
              I'm based in Kerala, India. A certified pastry chef turned content creator, I'm passionate
              about making high fashion feel approachable, especially through the timeless elegance of
              Indian ethnic wear.
            </p>
            <p className="about-desc">
              Winner of the Kerala Kaumudi Best Fashion Creator on Instagram, I create content that blends
              style, culture, and real everyday life as a mom of two. No pretence — just genuine love for
              fashion and storytelling.
            </p>
            <motion.div
              className="about-facts"
              variants={chipContainer}
              initial="hidden"
              whileInView="visible"
              viewport={vp}
            >
              {facts.map((f) => (
                <motion.span key={f} className="pill" variants={chip}>{f}</motion.span>
              ))}
            </motion.div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
