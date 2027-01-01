import React, { useEffect, useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import FlipText from '../ui/FlipText';
import { initSilkScroll } from './scrollEngine';
import blue from '../../assets/roshni2.jpg';
import orange from '../../assets/roshni7.jpg';
import green from '../../assets/roshni6.jpg';
import red from '../../assets/roshni13.jpg';
import home from '../../assets/roshni3.jpg';
import './SilkScroll.css';

// [name, text, photo, silk colour]
const LOOKS = [
  ['Cadbury Blue', 'Mashru Katan silk, a heritage Banaras saree.', blue, '#1f2c8f'],
  ['Yummy Orange', 'Banarasi silk Kota with small gold motifs.', orange, '#b8461a'],
  ['Forever Green', 'Always in love with green.', green, '#6f7d17'],
  ['Festive Red', 'Made for the celebration days.', red, '#9c1420'],
  ['Home', 'Some bonds don’t need words. She is my home in human form.', home, '#5c1530'],
];

// Gold "buta" motifs scattered through the depth of the scene.
const MOTIFS = Array.from({ length: 34 }, (_, i) => {
  const r = (n) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  return { x: r(1) * 120 - 60, y: r(2) * 110 - 55, z: r(3), s: 0.6 + r(4) * 0.9, rot: r(5) * 360 };
});

export default function SilkScroll() {
  const root = useRef(null);
  useEffect(() => initSilkScroll(root.current), []);
  return (
    <section className="silk" id="sarees" data-silk="#2a0b1a" ref={root} style={{ height: `${(LOOKS.length + 1) * 110}vh` }}>
      <div className="silk__stage">
        <div className="silk__bg" data-silk-bg />
        <div className="silk__sheen" aria-hidden="true" />

        <div className="silk__world" data-silk-world aria-hidden="true">
          {MOTIFS.map((m, i) => (
            <span
              key={i}
              className="silk__motif"
              data-silk-motif
              data-x={m.x} data-y={m.y} data-z={m.z} data-s={m.s} data-rot={m.rot}
            />
          ))}
          {LOOKS.map(([name, , src, colour], i) => (
            <figure className="silk__card" data-silk-card data-colour={colour} key={name}>
              <img src={src} alt="" loading={i < 2 ? 'eager' : 'lazy'} decoding="async" />
            </figure>
          ))}
        </div>

        <div className="silk__intro" data-silk-intro>
          <span className="silk__kicker">The saree edit</span>
          <MotionConfig reducedMotion="user">
            <h2 aria-label="One saree at a time">
              <span className="silk__line" data-silk-line><FlipText text="One saree" /></span>
              <span className="silk__line" data-silk-line><FlipText text="at a time" delay={0.3} /></span>
            </h2>
          </MotionConfig>
          <span className="silk__hint">Scroll</span>
        </div>

        {LOOKS.map(([name, text], i) => (
          <div className={`silk__look ${i % 2 ? 'is-left' : 'is-right'}`} data-silk-look key={name}>
            <span className="silk__count">{String(i + 1).padStart(2, '0')} / {String(LOOKS.length).padStart(2, '0')}</span>
            <h3>{name}</h3>
            <p>{text}</p>
            {i === LOOKS.length - 1 && (
              <a href="https://instagram.com/roshni878" target="_blank" rel="noreferrer">See more on Instagram</a>
            )}
          </div>
        ))}

        <div className="silk__progress" aria-hidden="true"><span data-silk-bar /></div>
      </div>
    </section>
  );
}
