import { SOCIALS_DATA } from "../../data/socials";
import styles from "./SocialLinks.module.css";

/** Row of square social icon links (contact). */
export function SocialLinks() {
  return (
    <div className={styles.socialLinks}>
      {SOCIALS_DATA.map((social) => (
        <a
          key={social.id}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          title={social.name}
        >
          {social.customImage ? (
            <img
              src={social.icon}
              alt={social.name}
              className={styles.customIcon}
            />
          ) : (
            <i className={social.icon}></i>
          )}
        </a>
      ))}
    </div>
  );
}
