import "./Collaborations.css";

const brands = ["Anayra Couture", "Fab India", "W for Women", "Jos Alukkas", "Jayalakshmi", "Horlicks", "Milky Bar"];

const testimonials = [
  { brand: "Anayra Couture", quote: "Roshni's authentic voice and elegant styling drove incredible engagement for our saree campaign. A true professional.", person: "Brand Manager" },
  { brand: "SheSight Magazine", quote: "A talented fashion content creator who effortlessly blends tradition with modern style. Truly inspiring.", person: "Editorial Team" },
];

export default function Collaborations() {
  return (
    <section className="collabs" id="collabs" data-silk="#3a1035">
      <div className="container">
        <div className="collabs-header">
          <span className="section-label" data-s3d="rise">Partnerships</span>
          <h2 className="section-title" data-s3d="rise" data-s3d-delay="0.08">Brands I've worked with</h2>
        </div>

        <ul className="brand-grid">
          {brands.map((b, i) => (
            <li key={b} className="brand-chip" data-s3d="tilt" data-s3d-delay={i * 0.05}>
              <span className="buta-mark" aria-hidden="true" />{b}
            </li>
          ))}
        </ul>

        <div className="testimonials">
          {testimonials.map((t, i) => (
            <figure key={t.brand} className="testimonial-card silk-panel" data-s3d={i ? "right" : "left"} data-s3d-delay={i * 0.1}>
              <div className="testimonial-quote-mark" aria-hidden="true">“</div>
              <blockquote className="testimonial-quote">{t.quote}</blockquote>
              <figcaption className="testimonial-meta">{t.person} · <span>{t.brand}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
