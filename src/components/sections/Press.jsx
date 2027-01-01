import { useRef, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { feature, articles } from "../../data/press";
import "./Press.css";

export default function Press() {
  const reader = useRef(null);
  const [page, setPage] = useState(0);
  const other = page ? 0 : 1;

  const open = (i) => { setPage(i); reader.current.showModal(); reader.current.scrollTo(0, 0); };
  const turn = () => { setPage(other); reader.current.scrollTo(0, 0); };

  return (
    <section className="press" id="press" data-silk="#3b2a12">
      <div className="container">
        <div className="press-feature">
          <MotionConfig reducedMotion="user">
            <div className="press-spread">
              {feature.pages.map((p, i) => (
                <motion.button
                  key={p.src}
                  type="button"
                  className="press-leaf"
                  onClick={() => open(i)}
                  aria-label={`Read page ${i + 1} full size`}
                  initial={{ rotateY: i ? -88 : 88 }}
                  whileInView={{ rotateY: i ? -14 : 14 }}
                  whileHover={{ rotateY: i ? -3 : 3 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ type: "spring", stiffness: 55, damping: 14 }}
                >
                  <img src={p.src} alt={p.alt} loading="lazy" decoding="async" />
                </motion.button>
              ))}
            </div>
          </MotionConfig>

          <div className="press-copy">
            <span className="section-label" data-s3d="rise">In the news</span>
            <h2 className="section-title" data-s3d="rise" data-s3d-delay="0.08">{feature.headline}</h2>
            <p className="press-source" data-s3d="rise" data-s3d-delay="0.14"><strong>{feature.outlet}</strong> · {feature.detail}</p>
            <blockquote data-s3d="rise" data-s3d-delay="0.18">“{feature.quote}”</blockquote>
            <p className="press-summary" data-s3d="rise" data-s3d-delay="0.22">{feature.summary}</p>
            <div data-s3d="rise" data-s3d-delay="0.26">
              <button type="button" className="btn-gold" onClick={() => open(0)}>Read the feature</button>
            </div>
          </div>
        </div>

        {articles.map((a) => (
          <article key={a.url} className="press-card" data-s3d="rise">
            <div>
              <h3>{a.headline}</h3>
              <p>{a.outlet}, {a.date}</p>
            </div>
            <blockquote cite={a.url}>“{a.quote}…”</blockquote>
            <a href={a.url} target="_blank" rel="noreferrer" aria-label={`Read the article in ${a.outlet}`}>
              Read the article <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>

      <dialog
        ref={reader}
        className="press-reader"
        aria-label={`${feature.headline}, ${feature.outlet}`}
        onClick={(e) => { if (e.target === reader.current) reader.current.close(); }}
      >
        <div className="press-reader__bar">
          <span>Page {page + 1} of {feature.pages.length}</span>
          <button type="button" onClick={turn}>{page ? "Previous page" : "Next page"}</button>
          <button type="button" onClick={() => reader.current.close()}>Close</button>
        </div>
        <div className="press-reader__page">
          <img src={feature.pages[page].src} alt={feature.pages[page].alt} loading="lazy" />
        </div>
      </dialog>
    </section>
  );
}
