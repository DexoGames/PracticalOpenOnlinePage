import { useEffect, useState } from "react";
import { cx } from "../../lib/cx";
import { BombArt } from "./BombArt";
import { BombBurst } from "./BombBurst";
import styles from "./Bomb.module.css";

const START_TIME = 60;
const BLAST_DURATION = 1900;
type Phase = "armed" | "defused" | "bursting" | "spent";

function countdownEnd() {
  const now = Date.now();
  const freshEnd = now + START_TIME * 1000;
  try {
    const savedEnd = Number(localStorage.getItem("bombTimestamp"))
      + Number(localStorage.getItem("bombTimeLeft")) * 1000;
    if (savedEnd > now && savedEnd <= freshEnd) return savedEnd;

    localStorage.setItem("bombTimeLeft", String(START_TIME));
    localStorage.setItem("bombTimestamp", String(now));
  } catch {
    // The countdown also works when browser storage is unavailable.
  }
  return freshEnd;
}

function clearCountdown() {
  try {
    localStorage.removeItem("bombTimeLeft");
    localStorage.removeItem("bombTimestamp");
  } catch {
    // Storage is optional.
  }
}

function tossPagePieces(wrapper: HTMLElement) {
  const pieces = wrapper.querySelectorAll<HTMLElement>("h1, h2, h3, p, img, a, button, [data-explodable] li");
  const visible = Array.from(pieces).filter((piece) => {
    if (piece.closest("[inert]") || piece.parentElement?.closest("a, button, li")) return false;
    const rect = piece.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < innerHeight
      && rect.right > 0 && rect.left < innerWidth;
  });

  return visible.slice(0, 45).map((piece) => {
    const rect = piece.getBoundingClientRect();
    const angle = Math.atan2(rect.top + rect.height / 2 - innerHeight, rect.left + rect.width / 2 - innerWidth);
    const distance = 85 + Math.random() * 180;
    const x = Math.round(Math.cos(angle) * distance);
    const y = Math.round(Math.sin(angle) * distance);
    const tilt = Math.round((Math.random() - 0.5) * 46);

    return piece.animate([
      { translate: "0 0", rotate: "0deg" },
      { translate: `${x}px ${y}px`, rotate: `${tilt}deg`, offset: 0.3 },
      { translate: `${-x * 0.06}px ${-y * 0.06}px`, rotate: `${-tilt * 0.08}deg`, offset: 0.82 },
      { translate: "0 0", rotate: "0deg" },
    ], { duration: 1060 + Math.random() * 250, easing: "ease-out" });
  });
}

export function Bomb() {
  const [seconds, setSeconds] = useState(START_TIME);
  const [phase, setPhase] = useState<Phase>("armed");
  const critical = phase === "armed" && seconds <= 10;
  const shaking = critical && seconds <= 5;

  useEffect(() => {
    if (phase === "spent") return;
    if (phase === "defused") {
      const rearm = window.setTimeout(() => setPhase("armed"), 1000);
      return () => window.clearTimeout(rearm);
    }

    if (phase === "bursting") {
      const wrapper = document.getElementById("pageWrapper")!;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const animations = reducedMotion ? [] : tossPagePieces(wrapper);
      const settle = window.setTimeout(() => setPhase("spent"), BLAST_DURATION);
      return () => {
        window.clearTimeout(settle);
        for (const animation of animations) {
          animation.cancel();
        }
      };
    }

    const end = countdownEnd();
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setSeconds(remaining);
      if (remaining === 0) {
        clearCountdown();
        setPhase("bursting");
      }
    };
    tick();
    const interval = window.setInterval(tick, 250);
    return () => window.clearInterval(interval);
  }, [phase]);

  useEffect(() => {
    if (!shaking) return;
    const wrapper = document.getElementById("pageWrapper")!;
    wrapper.classList.add("shake");
    return () => wrapper.classList.remove("shake");
  }, [shaking]);

  function defuse() {
    if (phase !== "armed") return;
    clearCountdown();
    setSeconds(START_TIME);
    setPhase("defused");
  }

  if (phase === "spent") return null;
  if (phase === "bursting") return <BombBurst />;

  const defused = phase === "defused";
  return (
    <div className={cx(styles.root, critical && styles.critical, defused && styles.defused)}>
      <BombArt seconds={seconds} fuseRemaining={seconds / START_TIME} defused={defused} />
      <span className={styles.srOnly} role="timer">{seconds} seconds left</span>
      <button type="button" className={styles.defuseBtn} onClick={defuse} aria-disabled={defused}>
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          {defused ? <path d="m4 12 5 5L20 6" /> : (
            <>
              <circle cx="5" cy="7" r="3" /><circle cx="5" cy="17" r="3" />
              <path d="m7.5 8.5 13 10m-13 -3 13 -10" />
            </>
          )}
        </svg>
        <span aria-live="polite">{defused ? "Defused!" : "Defuse"}</span>
      </button>
    </div>
  );
}
