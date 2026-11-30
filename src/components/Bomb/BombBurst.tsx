import type { CSSProperties } from "react";
import styles from "./Bomb.module.css";

// The prop lives in the lower right. Fan the plume into the visible part of the page.
function particleFlight(angle: number, reach: number, size: number, delay: number): CSSProperties {
  const radians = angle * Math.PI / 180;
  return {
    "--travel-x": `${Math.cos(radians) * reach}vmin`,
    "--travel-y": `${Math.sin(radians) * reach}vmin`,
    "--size": `${size}vmin`,
    "--delay": `${delay}ms`,
    "--tilt": `${angle}deg`,
  } as CSSProperties;
}

export function BombBurst() {
  return (
    <div className={styles.blast} aria-hidden="true">
      <div className={styles.origin}>
        <i className={styles.shockwave} />
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} className={styles.puff}
            style={particleFlight(174 + i * 11, 12 + (i * 7) % 18, 12 + (i * 3) % 8, 35 + (i % 3) * 30)} />
        ))}
        {Array.from({ length: 26 }, (_, i) => (
          <i key={i} className={styles.emberTrail}
            style={particleFlight(169 + i * 4.5, 28 + (i * 17) % 48, 0.65 + (i % 3) * 0.24, (i % 4) * 24)} />
        ))}
        <i className={styles.fireball} />
      </div>
    </div>
  );
}
