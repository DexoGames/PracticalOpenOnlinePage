import { useNavBrandTyper } from "../../hooks/useNavBrandTyper";
import styles from "./Navbar.module.css";

const BRAND_SUFFIXES = ["Games", "Software", "Photos", "Smith"];
const BRAND_HOLD_TIMES = [8000, 3000, 3000, 3000];

const NAV_ITEMS = [
  { label: "Projects", hash: "projects" },
  { label: "Games", hash: "games" },
  { label: "Experience", hash: "about" },
  { label: "Contact", hash: "contact" },
];

interface NavbarProps {
  variant?: "home" | "photos";
}

export function Navbar({ variant = "home" }: NavbarProps) {
  const typedSuffix = useNavBrandTyper(BRAND_SUFFIXES, BRAND_HOLD_TIMES, {
    enabled: variant === "home",
  });

  return (
    <nav className={styles.navbar} aria-label="Main navigation" data-explodable>
      <a className={styles.brand} href="/#hero" aria-label="Dexo Games home">
        Dexo.<span className={styles.brandSuffix}>{variant === "photos" ? "Photos" : typedSuffix}</span>
      </a>
      <ul className={styles.links}>
        {NAV_ITEMS.map(({ label, hash }) => (
          <li key={hash}>
            <a href={`/#${hash}`}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
