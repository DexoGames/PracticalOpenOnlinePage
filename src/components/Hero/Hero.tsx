import { PROFILE_DATA } from "../../data/profile";
import { SOCIALS_DATA } from "../../data/socials";
import { Button } from "../Button/Button";
import styles from "./Hero.module.css";

export function Hero() {
  const github = SOCIALS_DATA.find((social) => social.id === "github");

  return (
    <header className={styles.hero} id="hero" data-explodable>
      <div className={styles.inner}>
        <img className={styles.avatar} src={PROFILE_DATA.photo} alt="" width={96} height={96} />
        <div className={styles.intro}>
          <h1 className={styles.name}>{PROFILE_DATA.name}</h1>
          <p className={styles.role}>{PROFILE_DATA.role}</p>
          <p className={styles.bio}>{PROFILE_DATA.heroBio}</p>
          <div className={styles.actions}>
            <Button href="#featured" external={false}>View work</Button>
            {github && <Button href={github.url} variant="secondary">GitHub</Button>}
          </div>
        </div>
      </div>
    </header>
  );
}
