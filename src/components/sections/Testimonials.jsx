import { motion } from "framer-motion";
import "./Testimonials.css";

const testimonials = [
  {
    brand: "Anayra Couture",
    person: "Brand Manager",
    quote: "Roshni's authentic voice and elegant styling drove incredible engagement for our saree campaign. A true professional.",
  },
  {
    brand: "SheSight Magazine",
    person: "Editorial Team",
    quote: "A talented fashion content creator who effortlessly blends tradition with modern style. Truly inspiring.",
  },
];

const ease = [0.22, 1, 0.36, 1];

export default function Testimonials() {
  return (
    <section className="band band--maroon testimonials" id="testimonials">
      <div className="container">

        <motion.h2
          className="testimonials-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease }}
        >
          Client Testimonials
        </motion.h2>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.brand}
              className="testimonial-card"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease, delay: i * 0.12 }}
            >
              <span className="testimonial-avatar" aria-hidden="true">{t.brand[0]}</span>
              <blockquote>“{t.quote}”</blockquote>
              <figcaption>
                <strong>{t.brand}</strong>
                <span>{t.person}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>

      </div>
    </section>
  );
}
