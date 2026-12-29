import "./Footer.css";

const socials = [
  { name: "Instagram", href: "https://instagram.com/roshni878" },
  { name: "Threads", href: "https://www.threads.com/@roshni878" },
  { name: "Facebook", href: "https://facebook.com/roshni.joshy" },
];

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Shop", href: "#shop" },
  { label: "Portfolio", href: "#content" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <p className="footer-logo">Roshni Vineeth</p>
            <p className="footer-tagline">Fashion · Lifestyle · Beauty</p>
          </div>
          <nav className="footer-nav">
            {navLinks.map((l) => (
              <a key={l.label} href={l.href}>{l.label}</a>
            ))}
          </nav>
          <div className="footer-socials">
            {socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer">{s.name}</a>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Roshni Vineeth. All rights reserved.</p>
          <p>Kerala, India</p>
        </div>
      </div>
    </footer>
  );
}
