import { Badge } from "../Badge/Badge";
import { Button } from "../Button/Button";
import { TagList } from "../TagList/TagList";
import { cx } from "../../lib/cx";
import { placeholderOnError } from "../../lib/image";
import type { CardModel } from "../../lib/cards";
import styles from "./ProjectRow.module.css";

interface ProjectRowProps {
  card: CardModel;
  /** Which side the cover image sits on. ("center" reserved for future use.) */
  imageSide?: "left" | "right" | "center";
  tone?: "black" | "cream" | "orange";
  priority?: boolean;
}

/** Full-bleed project/game row: big cover image on one side, varied info on the other. */
export function ProjectRow({
  card,
  imageSide = "left",
  tone = "cream",
  priority = false,
}: ProjectRowProps) {
  const meta = [card.genre, card.year, card.typeLabel].filter(Boolean);

  return (
    <article
      className={cx(styles.row, styles[tone], styles[imageSide])}
      data-explodable
    >
      <div
        className={cx(styles.media, card.screenshot && styles.screenshot)}
        style={{ backgroundColor: card.screenshot?.background }}
      >
        <img
          src={card.image}
          alt={card.screenshot?.alt ?? ""}
          loading={priority ? "eager" : "lazy"}
          style={{ objectPosition: card.imageFocus ?? "center" }}
          onError={placeholderOnError(card.title)}
        />
      </div>
      <div className={styles.info}>
        <Badge
          badge={card.badge}
          inDevelopment={card.inDevelopment}
          className={cx(styles.badge, tone === "orange" && styles.altBadge)}
        />
        <h3 className={styles.title}>{card.title}</h3>
        {meta.length > 0 && (
          <p className={styles.meta}>{meta.join(" · ")}</p>
        )}
        <p className={styles.desc}>{card.description}</p>
        <TagList tags={card.tags} />
        {card.links.length > 0 && (
          <div className={styles.links}>
            {card.links.map((link) => (
              <Button key={link.label} href={link.href} variant={link.variant}>
                {link.label}
              </Button>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
