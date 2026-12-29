import { motion } from "framer-motion";
import "./ZeliaBrand.css";
import zeliaLogo from "../../assets/zelia_roshni_logo.jpg";

const ease = [0.22, 1, 0.36, 1];
const vp = { once: true, amount: 0.25 };
const tags = ["Sarees", "Ethnic Wear", "Festive Collections", "Curated Fashion"];
const IG = "https://www.instagram.com/zelia_roshni/";

export default function ZeliaBrand() {
  return (
    <section className="band band--maroon zelia" id="shop">
      <div className="container zelia-inner">

        <motion.div
          className="zelia-card"
          initial={{ opacity: 0, y: 36, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={vp}
          transition={{ duration: 0.85, ease }}
        >
          <img src={zeliaLogo} alt="Zélia Roshni" loading="lazy" decoding="async" />
        </motion.div>

        <motion.div
          className="zelia-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.8, ease, delay: 0.1 }}
        >
          <h2 className="sec-title"><em>My Brand</em><span>Zélia Roshni</span></h2>
          <p className="zelia-desc">
            Zélia Roshni is my personal fashion label — born from a love of elegant Indian ethnic wear
            and a desire to make every woman feel confident and beautiful. From luxurious sarees to
            curated festive collections, each piece reflects my personal style and passion for timeless
            fashion.
          </p>
          <div className="zelia-tags">
            {tags.map((t) => <span key={t} className="pill pill--blush">{t}</span>)}
          </div>
          <a href={IG} target="_blank" rel="noreferrer" className="btn btn--light">
            Shop on Instagram ↗
          </a>
        </motion.div>

      </div>
    </section>
  );
}
