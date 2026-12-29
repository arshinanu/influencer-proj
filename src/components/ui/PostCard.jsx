import "./PostCard.css";

export default function PostCard({ title, category, date, image, href }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="post-card">
      <div className="post-image">
        {image && <img src={image} alt={title} loading="lazy" decoding="async" />}
        <span className="post-category">{category}</span>
        <span className="post-view">View post ↗</span>
      </div>
      <p className="post-date">{date}</p>
      <h3 className="post-title">{title}</h3>
    </a>
  );
}
