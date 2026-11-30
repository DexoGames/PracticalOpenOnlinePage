import styles from "./Bomb.module.css";

interface BombArtProps {
  seconds: number;
  fuseRemaining: number;
  defused: boolean;
}

export function BombArt({ seconds, fuseRemaining, defused }: BombArtProps) {
  // Trim a quadratic curve so the ember stays attached to the cut end of the cord.
  const t = defused ? 0.15 : fuseRemaining;
  const controlX = 71 + 4 * t;
  const controlY = 42 - 38 * t;
  const tipX = 71 + 8 * t + 35 * t * t;
  const tipY = 42 - 76 * t + 57 * t * t;
  const cord = `M71 42 Q${controlX} ${controlY} ${tipX} ${tipY}`;

  return (
    <svg className={styles.bombArt} viewBox="0 0 144 150" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="bomb-shell"><circle cx="68" cy="99" r="47" /></clipPath>
        <radialGradient id="fuse-glow">
          <stop stopColor="#fff7b6" /><stop offset=".25" stopColor="#ffc24d" />
          <stop offset="1" stopColor="#ff7830" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g fill="none" strokeLinecap="round">
        <path d={cord} stroke="#9a734c" strokeWidth="5.5" />
        <path d={cord} stroke="#ebc885" strokeWidth="4" strokeDasharray="1 5" />
      </g>
      {!defused && (
        <g transform={`translate(${tipX} ${tipY})`}>
          <circle r="10" fill="url(#fuse-glow)" />
          <g className={styles.cinders} fill="none" strokeWidth="2.4" strokeLinecap="round">
            <path stroke="#ff8240" d="M-8 -9l-4 -5 M8 8l3 4" />
            <path stroke="#ffdb63" d="M4 -12l2 -6 M12 -4l6 -2" />
          </g>
          <g className={styles.ember}>
            <path fill="#ffa843"
              d="M0 -11l2.5 7 7 -4 -4.5 7 6 2 -7.5 1L4 9 0 4l-6 4 2.5 -7 -6 -2 7 -2z" />
            <circle r="2.6" fill="#fff6b4" />
          </g>
        </g>
      )}
      <path d="M57 54l3 -12 21 2 1 12z" fill="#817d70" />
      <path d="M55 56l1 -6 29 3 -1 5z" fill="#525550" />
      <g clipPath="url(#bomb-shell)">
        <rect x="21" y="52" width="94" height="94" fill="#27292f" />
        <path d="M18 100V50h61l-6 7 -19 5 -15 11 -11 17z" fill="#383b42" />
        <path d="M21 113l18 11 23 4 20 -4 17 -13 10 -22 1 -16 13 6v72H18z" fill="#191b20" />
        <path d="M34 136l22 4 23 -2 19 -10 13 -16 6 -14v53H34z" fill="#111318" />
      </g>
      <path d="m40 77 8 -7m-2 6 4 -4m33 57 6 -4" fill="none" stroke="#80857b" strokeOpacity=".44" />
      <g transform="rotate(-5 68 99)">
        <path d="M34 81h67l4 4v23l-4 4H34l-3 -3V84z" fill="#50544e" />
        <rect x="40" y="85" width="56" height="23" rx="1" fill="#20221e" />
        <g fill="#b8b7a4"><circle cx="35.5" cy="96" r="2.2" /><circle cx="100.5" cy="96" r="2.2" /></g>
        <path d="m34 97 3 -2m62 2 3 -2" stroke="#353831" strokeWidth="1" />
        <text className={styles.digits} x="68" y="103.5" textAnchor="middle">{String(seconds).padStart(2, "0")}</text>
      </g>
    </svg>
  );
}
