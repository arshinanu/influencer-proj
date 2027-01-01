import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "./Navbar.css";

const links = [["Sarees", "sarees"], ["About", "about"], ["Press", "press"], ["Content", "content"], ["Zélia", "shop"], ["Collabs", "collabs"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="navbar-inner container">
        <a href="/" className="navbar-logo">Roshni Vineeth</a>
        <ul className={`navbar-links ${open ? "open" : ""}`}>
          {links.map(([l, id]) => (
            <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)}>{l}</a></li>
          ))}
          <li><a href="#contact" className="navbar-cta" onClick={() => setOpen(false)}>Work with me</a></li>
        </ul>
        <button className="navbar-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? "✕" : "☰"}
        </button>
      </div>
    </motion.nav>
  );
}
