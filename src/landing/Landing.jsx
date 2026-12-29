import { useState } from "react";
import "./landing.css";

import heroPhoto from "../assets/roshni.jpg";
import closePhoto from "../assets/rosh15.jpeg";
import blue from "../assets/roshni2.jpg";
import lime from "../assets/roshni6.jpg";
import orange from "../assets/roshni7.jpg";
import georgette from "../assets/roshni9.jpg";
import bottle from "../assets/roshni10.jpg";
import flora from "../assets/roshni13.jpg";
import zeliaLogo from "../assets/zelia_roshni_logo.jpg";

const IG = "https://www.instagram.com/roshni878/";
const ZELIA = "https://www.instagram.com/zelia_roshni/";
const THREADS = "https://www.threads.com/@roshni878";
const FACEBOOK = "https://facebook.com/roshni.joshy";
const EMAIL = "roshnifuture@gmail.com";

/* Real posts from src/data: each strip is dyed the colour of the look. */
const looks = [
  { id: "blue", name: "Cadbury blue", stain: "var(--stain-blue)", title: "Mashru Katan silk Banarasi saree", meta: "Fashion, March 12, 2025", img: blue, href: "https://www.instagram.com/p/DW05TNwFEo2/", pos: "50% 30%" },
  { id: "lime", name: "Forever green", stain: "var(--stain-lime)", title: "A green saree for spring", meta: "Promotion, February 14, 2025", img: lime, href: "https://www.instagram.com/p/DUQmHLpAdQD/", pos: "50% 25%" },
  { id: "orange", name: "Kota orange", stain: "var(--stain-orange)", title: "Banarasi silk Kota saree in orange", meta: "Promotion, February 7, 2025", img: orange, href: "https://www.instagram.com/p/DT45MH8AXKv/", pos: "50% 25%" },
  { id: "ivory", name: "Pleated ivory", stain: "var(--stain-ivory)", title: "Pleated georgette, asymmetric neckline", meta: "Beauty, January 22, 2025", img: georgette, href: "https://www.instagram.com/p/DS1b8arAfjV/", pos: "50% 45%" },
  { id: "bottle", name: "Bottle green", stain: "var(--stain-bottle)", title: "Modal silk dress with a V-neck", meta: "Promotion, January 15, 2025", img: bottle, href: "https://www.instagram.com/p/DRTnD4GAUZB/", pos: "60% 35%" },
  { id: "flora", name: "Flora", stain: "var(--stain-flora)", title: "Flora, a summer of blooms", meta: "Beauty, December 20, 2024", img: flora, href: "https://www.instagram.com/p/DHFpNKnRGtl/", pos: "50% 30%" },
];

const feed = [
  { title: "Some bonds don't need words", tag: "Fashion", date: "Mar 5, 2025", href: "https://www.instagram.com/p/DWvXD48lDQE/" },
  { title: "Hair colour done right", tag: "Beauty", date: "Feb 28, 2025", href: "https://www.instagram.com/p/DU8WnaKAa0j/" },
  { title: "Living the golden life", tag: "Fashion", date: "Feb 20, 2025", href: "https://www.instagram.com/p/DUxnePkAbRh/" },
  { title: "Monochrome mode", tag: "Fashion", date: "Jan 30, 2025", href: "https://www.instagram.com/p/DTAiJ7YAfBI/" },
  { title: "Styled by Signatures by Treesa Josh", tag: "Promotion", date: "Jan 8, 2025", href: "https://www.instagram.com/p/DNxBA2-wmHa/" },
];

const figures = [
  { value: "145K+", label: "Instagram followers" },
  { value: "50K+", label: "Average reel views" },
  { value: "2,800+", label: "Posts" },
];

const partners = ["Anayra Couture", "Fab India", "W for Women", "Jos Alukkas", "Jayalakshmi", "Horlicks", "Milky Bar"];

export default function Landing() {
  const [chosen, setChosen] = useState(looks[0].id);
  const look = looks.find((l) => l.id === chosen);

  return (
    <div className="lp">
      <header className="slab">
        <div className="container slab-row">
          <a className="wordmark" href="#top">Roshni Vineeth</a>
          <nav aria-label="Sections">
            <ul className="slab-links">
              <li><a href="#looks">Looks</a></li>
              <li><a href="#zelia">Zélia</a></li>
              <li><a href="#partners">Partners</a></li>
            </ul>
          </nav>
          <a className="slab-cta" href={IG} target="_blank" rel="noreferrer">Follow<span className="cta-long">&nbsp;on Instagram</span></a>
        </div>
      </header>

      <main id="top">
        {/* Hero: Ledge — the head rests low, the print stands beside it */}
        <section className="hero air">
          <div className="container hero-grid">
            <div className="hero-text">
              <h1>Sarees, worn the Kerala way.</h1>
              <p className="lead">Fashion, lifestyle and beauty, made approachable one saree at a time.</p>
              <div className="actions">
                <a className="btn" href={IG} target="_blank" rel="noreferrer">Follow @roshni878</a>
                <a className="text-link" href="#looks">See the looks</a>
              </div>
            </div>

            <figure className="print stock">
              <div className="photo photo--hero" data-slot="hero" data-alt="Roshni in a yellow silk saree, seated by a window">
                <img src={heroPhoto} width="2774" height="4160" alt="Roshni Vineeth in a yellow silk saree with a gold border" fetchpriority="high" decoding="async" style={{ objectPosition: "50% 28%" }} />
              </div>
              <figcaption className="wall-label">
                <span>Yellow silk, gold border</span>
                <span className="pencil"><span className="pencil-rule" aria-hidden="true" />@roshni878</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Signature: the sarees as dyed sample strips on a rail */}
        <section className="looks" id="looks" aria-labelledby="looks-h">
          <div className="container looks-grid">
            <div className="looks-left">
              <div className="head-block">
                <h2 id="looks-h">Six looks from the feed</h2>
                <p className="lead">Pick a colour.</p>
              </div>
              <fieldset className="strips">
                <legend className="visually-hidden">Choose a look</legend>
                {looks.map((l, i) => (
                  <div className="strip-wrap" key={l.id} style={{ "--stain": l.stain, "--i": i }}>
                    <input type="radio" name="look" id={`look-${l.id}`} value={l.id} checked={chosen === l.id} onChange={() => setChosen(l.id)} />
                    <label htmlFor={`look-${l.id}`} className="strip">
                      <span className="strip-name"><span className="strip-no">No. {i + 1}</span> {l.name}</span>
                    </label>
                  </div>
                ))}
              </fieldset>
            </div>

            <figure className="look" aria-live="polite">
              <div className="photo photo--look" data-slot="look" data-alt="The chosen look, full length">
                <img key={look.id} src={look.img} alt={`Roshni wearing the ${look.title.toLowerCase()}`} loading="lazy" decoding="async" style={{ objectPosition: look.pos }} />
              </div>
              <figcaption className="look-label">
                <h3>{look.title}</h3>
                <p className="muted">{look.meta}</p>
                <a className="text-link" href={look.href} target="_blank" rel="noreferrer">See the post</a>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Statement */}
        <section className="statement" aria-label="About Roshni">
          <div className="container">
            <p className="statement-line">High fashion made approachable, by a mom of two boys and a certified pastry chef.</p>
            <div className="statement-foot">
              <span className="pencil"><span className="pencil-rule" aria-hidden="true" />About Roshni</span>
              <p className="dropcap">Kerala Kaumudi named Roshni the best fashion creator on Instagram. The feed runs from heritage Banarasi silk to everyday monochrome, with family close by.</p>
            </div>
          </div>
        </section>

        {/* Index of recent posts */}
        <section className="feed" aria-labelledby="feed-h">
          <div className="container feed-grid">
            <div className="head-block">
              <h2 id="feed-h">The feed, lately</h2>
            </div>
            <ol className="ruled feed-list">
              {feed.map((p) => (
                <li key={p.href}>
                  <a href={p.href} target="_blank" rel="noreferrer" className="feed-row">
                    <span className="feed-title">{p.title}</span>
                    <span className="muted">{p.tag}</span>
                    <span className="muted num">{p.date}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Zélia Roshni, on the maroon band */}
        <section className="zelia" id="zelia" aria-labelledby="zelia-h">
          <div className="container zelia-grid">
            <div className="zelia-text">
              <h2 id="zelia-h">Zélia Roshni, her own label</h2>
              <p className="lead">Sarees, ethnic wear and festive collections, chosen piece by piece.</p>
              <a className="btn btn--light" href={ZELIA} target="_blank" rel="noreferrer">Shop Zélia on Instagram</a>
            </div>
            <div className="zelia-card stock">
              <div className="zelia-crop"><img src={zeliaLogo} width="1440" height="960" alt="Zélia Roshni logo" loading="lazy" decoding="async" /></div>
            </div>
          </div>
        </section>

        {/* The record: real figures and partners */}
        <section className="record" id="partners" aria-labelledby="record-h">
          <div className="container">
            <div className="head-block">
              <h2 id="record-h">The record</h2>
            </div>
            <dl className="figures">
              {figures.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd className="figure">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="partners">
              <p className="muted">Worked with</p>
              <ul>
                {partners.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* Close: the hero's action again */}
        <section className="close" aria-labelledby="close-h">
          <div className="container close-grid">
            <figure className="print stock print--small">
              <div className="photo photo--close" data-slot="close" data-alt="A portrait of Roshni from a studio shoot">
                <img src={closePhoto} width="960" height="1280" alt="Roshni Vineeth in a white off-shoulder top" loading="lazy" decoding="async" style={{ objectPosition: "50% 20%" }} />
              </div>
            </figure>
            <div className="close-text">
              <h2 id="close-h">Follow along</h2>
              <a className="handle" href={IG} target="_blank" rel="noreferrer">@roshni878</a>
              <div className="actions">
                <a className="btn" href={IG} target="_blank" rel="noreferrer">Follow on Instagram</a>
                <a className="text-link" href={THREADS} target="_blank" rel="noreferrer">Threads</a>
                <a className="text-link" href={FACEBOOK} target="_blank" rel="noreferrer">Facebook</a>
              </div>
              <p className="muted">For collaborations, write to <a className="text-link" href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            </div>
          </div>
        </section>
      </main>

      <footer className="letter">
        <div className="container letter-row">
          <p className="signoff">With love, Roshni</p>
          <p className="muted">Roshni Vineeth, Kerala, 2026</p>
        </div>
      </footer>
    </div>
  );
}
