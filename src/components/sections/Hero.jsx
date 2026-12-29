import { motion } from "framer-motion";
import portrait from "../../assets/roshni_portrait.jpg";
import "./Hero.css";

const ease = [0.22, 1, 0.36, 1];
const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8, ease, delay },
});

export default function Hero() {
  return (
    <section className="band band--white hero" id="hero">
      <div className="container">

        <motion.div className="hero-banner" {...rise()}>
          <span className="hero-script hero-script--first">Roshni</span>

          <div className="hero-portrait">
            <img src={portrait} alt="Roshni Vineeth" />
          </div>

          <span className="hero-script hero-script--last">Vineeth</span>
        </motion.div>

        <motion.div className="hero-intro" {...rise(0.15)}>
          <p className="hero-kicker">Fashion · Lifestyle · Beauty</p>
          <p className="hero-sub">
            I'm a fashion &amp; lifestyle creator from Kerala — a mom of two boys and certified
            pastry chef, making high fashion approachable, one saree at a time.
          </p>
          <div className="hero-actions">
            <a href="#content" className="btn btn--solid">See My Content</a>
            <a href="#contact" className="btn btn--ghost">Work With Me →</a>
          </div>
          <div className="hero-socials">
            <a href="https://instagram.com/roshni878" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.threads.com/@roshni878" target="_blank" rel="noreferrer">Threads</a>
            <a href="https://facebook.com/roshni.joshy" target="_blank" rel="noreferrer">Facebook</a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
