import "./Stats.css";
import roshni5 from "../../assets/roshni5.jpg";
import roshni6 from "../../assets/roshni6.jpg";
import roshni7 from "../../assets/roshni7.jpg";
import roshni8 from "../../assets/roshni8.jpg";

const stats = [
  { label: "Followers", value: "145K+" },
  { label: "Avg. reel views", value: "50K+" },
  { label: "Total posts", value: "2800+" },
];

export default function Stats() {
  return (
    <section className="stats-bar" id="stats" data-silk="#0f3d44">
      <div className="container">
        <div className="stats-numbers">
          {stats.map((s, i) => (
            <div key={s.label} className="stat-item" data-s3d="tilt" data-s3d-delay={i * 0.12}>
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        <div className="stats-community" data-s3d="rise" data-s3d-delay="0.3">
          <div className="stats-avatars">
            {[roshni5, roshni6, roshni7, roshni8].map((src) => (
              <img key={src} src={src} alt="" className="stats-avatar" loading="lazy" decoding="async" />
            ))}
          </div>
          <span className="stats-community-value">145K+ engaged fans across Instagram, Threads and Facebook</span>
        </div>
      </div>
    </section>
  );
}
