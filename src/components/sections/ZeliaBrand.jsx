import "./ZeliaBrand.css";
import zeliaLogo from "../../assets/zelia_roshni_logo.jpg";

const tags = ["Sarees", "Ethnic wear", "Festive collections", "Curated fashion"];

export default function ZeliaBrand() {
  return (
    <section className="zelia" id="shop" data-silk="#5a3a0d">
      <div className="container zelia-inner">
        <div className="zelia-text">
          <span className="section-label" data-s3d="rise">My brand</span>
          <h2 className="section-title" data-s3d="rise" data-s3d-delay="0.08">Zélia Roshni</h2>
          <p className="zelia-desc" data-s3d="rise" data-s3d-delay="0.16">
            Zélia Roshni is my personal fashion label, born from a love of elegant Indian ethnic wear
            and a wish to make every woman feel confident and beautiful. From luxurious sarees to
            curated festive collections, each piece reflects my personal style and passion for
            timeless fashion.
          </p>
          <div className="zelia-tags">
            {tags.map((t, i) => <span key={t} data-s3d="tilt" data-s3d-delay={0.2 + i * 0.06}>{t}</span>)}
          </div>
          <a
            href="https://www.instagram.com/zelia_roshni/"
            target="_blank"
            rel="noreferrer"
            className="btn-gold zelia-btn"
            data-s3d="rise"
            data-s3d-delay="0.3"
          >
            Shop on Instagram ↗
          </a>
        </div>

        <a
          className="zelia-card gold-frame"
          href="https://www.instagram.com/zelia_roshni/"
          target="_blank"
          rel="noreferrer"
          data-s3d="right"
        >
          <div className="zelia-card-inner">
            <img src={zeliaLogo} alt="Zélia Roshni logo" className="zelia-logo-img" loading="lazy" decoding="async" />
            <span className="zelia-ig">@zelia_roshni</span>
          </div>
        </a>
      </div>
    </section>
  );
}
