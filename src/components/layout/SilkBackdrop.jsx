import { useEffect, useRef } from "react";
import { initSilkEngine } from "../../styles/silkEngine";

const rand = (i, n) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
const MOTIFS = Array.from({ length: 26 }, (_, i) => ({
  x: rand(i, 1) * 130 - 65, y: rand(i, 2) * 120 - 60, z: rand(i, 3), s: 0.5 + rand(i, 4) * 0.8, rot: rand(i, 5) * 360,
}));

// Fixed silk behind the whole site. Its colour follows the section in view.
export default function SilkBackdrop() {
  const bg = useRef(null);
  const layer = useRef(null);
  useEffect(() => initSilkEngine({ backdrop: bg.current, motifLayer: layer.current }), []);
  return (
    <div className="silk-backdrop" ref={bg} aria-hidden="true">
      <div className="silk-backdrop__sheen" />
      <div className="silk-backdrop__space">
        <div className="silk-backdrop__motifs" ref={layer}>
          {MOTIFS.map((m, i) => (
            <span key={i} className="buta" data-x={m.x} data-y={m.y} data-z={m.z} data-s={m.s} data-rot={m.rot} />
          ))}
        </div>
      </div>
    </div>
  );
}
