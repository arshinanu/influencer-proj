import { motion } from "framer-motion";
import { posts } from "../../data/posts";
import "./Services.css";

const img = (id) => posts.find((p) => p.id === id).image;

const services = [
  {
    title: "Fashion & Saree Campaigns",
    items: ["Saree & ethnic wear styling", "Festive collection launches", "Lookbooks & photoshoots", "Boutique & designer collaborations"],
    image: img(6),
  },
  {
    title: "Reels & Short-form Video",
    items: ["Storytelling reels", "Styling & get-ready videos", "Product showcases", "Behind-the-scenes content"],
    image: img(9),
  },
  {
    title: "Brand Partnerships",
    items: ["Long-term collaborations", "Beauty & lifestyle promotions", "Event coverage", "Giveaways & launches"],
    image: img(3),
  },
];

const ease = [0.22, 1, 0.36, 1];

export default function Services() {
  return (
    <section className="band band--maroon services" id="services">
      <div className="container">

        <motion.h2
          className="services-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease }}
        >
          My services
        </motion.h2>

        <div className="services-list">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              className="service-card"
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease, delay: i * 0.08 }}
            >
              <div className="service-body">
                <h3>{s.title}</h3>
                <ul>
                  {s.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
                <a href="#contact" className="service-link">Enquire →</a>
              </div>
              <div className="service-photo">
                <img src={s.image} alt="" loading="lazy" decoding="async" />
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
