import { useEffect, useRef, useState } from "react";
import { motion, animate, useInView } from "framer-motion";
import "./Stats.css";
import roshni5 from "../../assets/roshni5.jpg";
import roshni6 from "../../assets/roshni6.jpg";
import roshni7 from "../../assets/roshni7.jpg";
import roshni8 from "../../assets/roshni8.jpg";

const stats = [
  { label: "Followers", value: 145, suffix: "K+" },
  { label: "Avg. Reel Views", value: 50, suffix: "K+" },
  { label: "Total Posts", value: 2800, suffix: "+" },
];

const ease = [0.22, 1, 0.36, 1];

/* Counts up from 0 the first time it scrolls into view. */
function CountUp({ to, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease,
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return <span ref={ref}>{n.toLocaleString("en-US")}{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="band band--white metrics" id="stats">
      <div className="container">

        <div className="metrics-head">
          <motion.h2
            className="sec-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease }}
          >
            <em>Performance +</em>
            <span>Metrics</span>
          </motion.h2>

          <motion.div
            className="metrics-community"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
          >
            <p>
              A growing, engaged community following along for sarees, style and everyday life —
              Kerala Kaumudi's Best Fashion Creator on Instagram.
            </p>
            <div className="metrics-avatars">
              {[roshni5, roshni6, roshni7, roshni8].map((src, i) => (
                <img key={i} src={src} alt="" loading="lazy" decoding="async" />
              ))}
            </div>
          </motion.div>
        </div>

        <div className="metrics-grid">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="metric-card"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, ease, delay: i * 0.1 }}
            >
              <span className="metric-value"><CountUp to={s.value} suffix={s.suffix} /></span>
              <span className="metric-label">{s.label}</span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
