import "./Footer.css";

const socials = [
  { name: "Instagram", href: "https://instagram.com/roshni878" },
  { name: "Threads", href: "https://www.threads.com/@roshni878" },
  { name: "Facebook", href: "https://facebook.com/roshni.joshy" },
];

const navLinks = [["Sarees", "sarees"], ["About", "about"], ["Content", "content"], ["Zélia", "shop"], ["Collabs", "collabs"], ["Contact", "contact"]];

export default function Footer() {
  return (
    <footer className="footer" data-silk="#1a080d">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <p className="footer-logo">Roshni Vineeth</p>
            <p className="footer-tagline">Fashion · Lifestyle · Beauty</p>
          </div>
          <nav className="footer-nav">
            {navLinks.map(([l, id]) => (
              <a key={id} href={`#${id}`}>{l}</a>
            ))}
          </nav>
          <div className="footer-socials">
            {socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer">{s.name}</a>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copy">© {new Date().getFullYear()} Roshni Vineeth. All rights reserved.</p>
          <p className="footer-sub">Kerala, India</p>
        </div>
      </div>
    </footer>
  );
}
