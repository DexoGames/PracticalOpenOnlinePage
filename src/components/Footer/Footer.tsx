import { PROFILE_DATA } from "../../data/profile";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <small>&copy; {PROFILE_DATA.footerYear} {PROFILE_DATA.name}</small>
        <a href="#top">Back to top</a>
      </div>
      <div className={styles.bigNameWrap} aria-hidden="true">
        <span className={styles.bigName}>{PROFILE_DATA.name}</span>
      </div>
    </footer>
  );
}
