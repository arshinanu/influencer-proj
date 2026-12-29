import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PostCard from "../ui/PostCard";
import { posts } from "../../data/posts";
import "./ContentGrid.css";

const categories = ["All", "Fashion", "Beauty", "Promotions"];

const ease = [0.22, 1, 0.36, 1];
const vp = { once: true, amount: 0.15 };

const cardVariant = {
  hidden: { opacity: 0, y: 28 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, ease, delay: (i % 4) * 0.08 },
  }),
  exit: { opacity: 0, scale: 0.94, transition: { duration: 0.2 } },
};

export default function ContentGrid() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? posts : posts.filter((p) => p.category === active);

  return (
    <section className="band band--white content-full" id="content">
      <div className="container">

        <motion.div
          className="content-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.65, ease }}
        >
          <h2 className="sec-title"><em>Visual</em><span>Storytelling</span></h2>
          <p>
            A snapshot of recent campaigns — sarees, beauty moments and everyday elegance,
            from first look to final post.
          </p>
        </motion.div>

        <div className="content-filters">
          {categories.map((c) => (
            <button
              key={c}
              className={`filter-btn ${active === c ? "active" : ""}`}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div className="content-grid" layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.div
                key={p.id}
                variants={cardVariant}
                custom={i}
                initial="hidden"
                animate="visible"
                exit="exit"
                layout
              >
                <PostCard {...p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
