import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PostCard from "../ui/PostCard";
import { posts } from "../../data/posts";
import "./ContentGrid.css";

const categories = ["All", "Fashion", "Beauty", "Promotions"];
const trendingPosts = posts.slice(0, 3);
const TREND_MOTION = ["left", "rise", "right"];

export default function ContentGrid() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? posts : posts.filter((p) => p.category === active);

  return (
    <>
      <section className="trending" id="content" data-silk="#1b2a78">
        <div className="container">
          <div className="trending-head">
            <span className="section-label" data-s3d="rise">This week</span>
            <h2 className="section-title" data-s3d="rise" data-s3d-delay="0.08">Trending now</h2>
            <p className="trending-desc" data-s3d="rise" data-s3d-delay="0.16">
              The freshest fashion and lifestyle content: sarees, beauty moments and everyday elegance.
            </p>
          </div>

          <div className="trending-grid">
            {trendingPosts.map((p, i) => (
              <a
                key={p.id}
                href={p.href}
                className={`trending-card gold-frame${i === 1 ? " trending-card--featured" : ""}`}
                target="_blank"
                rel="noreferrer"
                data-s3d={TREND_MOTION[i]}
                data-s3d-delay={i * 0.12}
              >
                <img src={p.image} alt={p.title} loading="lazy" decoding="async" />
                <span className="trending-card-cat">{p.category}</span>
              </a>
            ))}
          </div>

          <a href="#content-full" className="trending-see-all btn-ghost" data-s3d="rise">See all posts <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section className="content-full" id="content-full" data-silk="#1d3a1a">
        <div className="container">
          <div className="content-full-header">
            <div>
              <span className="section-label" data-s3d="rise">Latest</span>
              <h2 className="section-title" data-s3d="rise" data-s3d-delay="0.08">My content</h2>
            </div>
            <div className="content-filters" data-s3d="rise" data-s3d-delay="0.16">
              {categories.map((c) => (
                <button
                  key={c}
                  className={`filter-btn ${active === c ? "active" : ""}`}
                  onClick={() => setActive(c)}
                  aria-pressed={active === c}
                >{c}</button>
              ))}
            </div>
          </div>

          <motion.div className="content-grid" layout>
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                >
                  <div data-s3d="rise" data-s3d-delay={(i % 4) * 0.1}>
                    <PostCard {...p} />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
}
