import { motion } from "framer-motion";
import "./FlipText.css";

// Letters swing up into place in 3D, one after another.
// Put the readable text on the parent heading with aria-label.
export default function FlipText({ text, delay = 0, className = "" }) {
  const letters = [...text];
  return (
    <span className={`flip ${className}`} aria-hidden="true">
      {letters.map((ch, i) => (
        <motion.span
          key={i}
          className="flip__letter"
          style={{ "--i": i, "--n": letters.length }}
          initial={{ opacity: 0, rotateX: -100, rotateY: 35, y: "45%", z: -160 }}
          whileInView={{ opacity: 1, rotateX: 0, rotateY: 0, y: "0%", z: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 95, damping: 13, delay: delay + i * 0.055, opacity: { duration: 0.35, delay: delay + i * 0.055 } }}
        >
          {ch === " " ? "\u00a0" : ch}
        </motion.span>
      ))}
    </span>
  );
}
