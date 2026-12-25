import { SectionHeader } from "../SectionHeader/SectionHeader";
import { ProjectRow } from "../ProjectRow/ProjectRow";
import type { CardModel } from "../../lib/cards";
import styles from "./ProjectsList.module.css";

interface ProjectsListProps {
  id: string;
  icon: string;
  label: string;
  cards: CardModel[];
}

/** Section header + stacked full-bleed rows that alternate tone and image side. */
export function ProjectsList({
  id,
  icon,
  label,
  cards,
}: ProjectsListProps) {
  return (
    <section id={id} className={styles.section}>
      <SectionHeader icon={icon} label={label} tone="black" />

      {cards.map((card, i) => (
        <ProjectRow
          key={card.id}
          card={card}
          tone={i % 2 === 0 ? "cream" : "black"}
          imageSide={i % 2 === 0 ? "left" : "right"}
        />
      ))}
    </section>
  );
}
