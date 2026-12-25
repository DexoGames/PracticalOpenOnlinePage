import { cx } from "../../lib/cx";
import styles from "./SectionHeader.module.css";

interface SectionHeaderProps {
  /** Font Awesome icon name without the "fas" prefix, e.g. "fa-gamepad". */
  icon: string;
  label: string;
  tone?: "black" | "cream";
}

/** Section label block: orange icon badge + bold mono label. */
export function SectionHeader({
  icon,
  label,
  tone = "cream",
}: SectionHeaderProps) {
  const header = (
    <header className={cx(styles.header, styles[tone])}>
      <span className={styles.badge} aria-hidden="true">
        <i className={`fas ${icon}`}></i>
      </span>
      <h2 className={styles.label}>{label}</h2>
    </header>
  );

  // The black tone sits in its own band above full-bleed content.
  if (tone !== "black") return header;
  return (
    <div className={styles.headerBand}>
      <div className={styles.headerInner}>{header}</div>
    </div>
  );
}
