import "./About.css";
import rosh15 from "../../assets/rosh15.jpeg";

const facts = ["Mom of two boys", "Certified Pastry Chef", "Kerala Kaumudi Best Fashion Creator", "Fashionista"];

export default function About() {
  return (
    <section className="about" id="about" data-silk="#0f3d44">
      <div className="container about-inner">
        <div className="about-image-wrap" data-s3d="left">
          <figure className="about-frame gold-frame">
            <img src={rosh15} alt="Roshni Vineeth" loading="lazy" decoding="async" />
          </figure>
          <div className="about-image-badge silk-panel" data-par="0.12">
            <span className="about-badge-number">№ 1</span>
            <span className="about-badge-text">Kerala Fashion Creator</span>
          </div>
        </div>

        <div className="about-text">
          <span className="section-label" data-s3d="rise">About me</span>
          <h2 className="section-title" data-s3d="rise" data-s3d-delay="0.1">Behind<br />the feed</h2>
          <p className="about-desc" data-s3d="rise" data-s3d-delay="0.2">
            I'm Roshni, a fashion and lifestyle creator based in Kerala, India. A certified pastry chef
            turned content creator, I'm passionate about making high fashion feel approachable, especially
            through the timeless elegance of Indian ethnic wear.
          </p>
          <p className="about-desc" data-s3d="rise" data-s3d-delay="0.28">
            Winner of the Kerala Kaumudi Best Fashion Creator on Instagram, I create content that blends
            style, culture, and real everyday life as a mom of two. No pretence, just genuine love for
            fashion and storytelling.
          </p>
          <div className="about-facts">
            {facts.map((f, i) => (
              <span key={f} className="about-chip" data-s3d="tilt" data-s3d-delay={0.32 + i * 0.06}>{f}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
