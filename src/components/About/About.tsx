import type { CSSProperties } from "react";
import { PROFILE_DATA } from "../../data/profile";
import { SKILLS_DATA } from "../../data/skills";
import { Section } from "../Section/Section";
import { SectionHeader } from "../SectionHeader/SectionHeader";
import styles from "./About.module.css";

const categories = Object.entries(SKILLS_DATA).filter(([, category]) => category.skills.length > 0);
const skillTags = categories.flatMap(([key, { title, skills }]) =>
  skills.map((skill) => ({ key, title, skill })),
);

function buildBrickRows(skills: typeof skillTags, maxPerRow: number) {
  const skillCount = skills.length;
  if (skillCount === 0) return [];

  const rowCount = Math.ceil(skillCount / maxPerRow);
  const skillsPerRow = Math.floor(skillCount / rowCount);
  const longerRows = skillCount % rowCount;

  let offset = 0;
  return Array.from({ length: rowCount }, (_, row) => {
    const size = row < longerRows ? skillsPerRow + 1 : skillsPerRow;
    const staggered = row % 2 === 1;
    const background = staggered ? "var(--black-soft)" : "var(--black)";
    const weights = skills.slice(offset, offset + size).map(({ skill }, column) => {
      const stagger = staggered ? 0.36 : 0;
      const edgeOffset = (Number(column === size - 1) - Number(column === 0)) * stagger;
      return 1 + Math.min(skill.length, 28) * 0.024 + edgeOffset;
    });
    const total = weights.reduce((sum, weight) => sum + weight, 0);
    offset += size;

    return weights.map((weight) => ({ width: `${weight / total * 100}%`, background }));
  }).flat();
}

const rowLayouts = Object.entries({ narrow: 3, small: 5, medium: 8, wide: 10 }).map(
  ([layout, maxPerRow]) => ({ layout, cells: buildBrickRows(skillTags, maxPerRow) }),
);

const skillStyles = skillTags.map((_, index) => {
  const properties: Record<string, number | string> = {};

  for (const { layout, cells } of rowLayouts) {
    properties[`--${layout}-width`] = cells[index].width;
    properties[`--${layout}-background`] = cells[index].background;
  }

  return properties as CSSProperties;
});

export function About() {
  return (
    <Section id="about" tone="cream" bleed>
      <div className={styles.content}>
        <SectionHeader icon="fa-user" label="Experience" />

        <div className={styles.experience}>
          <div>
            <h3>University of Southampton</h3>
            <p>{PROFILE_DATA.education}</p>
          </div>
          <div>
            <h3>Cisco</h3>
            <p>{PROFILE_DATA.internship}</p>
          </div>
        </div>

        <details className={styles.experienceDetails}>
          <summary>More about my experience</summary>
          <div className={styles.experienceBody}>
            {PROFILE_DATA.experienceDetails.map(({ title, text }) => (
              <div key={title} className={styles.experienceEntry}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </details>

        <div className={styles.skillsHead}>
          <h3 id="skills-title" className={styles.skillsTitle}>Skills &amp; Technologies</h3>
          <div className={styles.legend}>
            {categories.map(([key, { title }]) => (
              <span key={key} className={styles.legendItem} data-category={key}>{title}</span>
            ))}
          </div>
        </div>
      </div>

      <ul className={styles.skillTags} aria-labelledby="skills-title">
        {skillTags.map(({ key, title, skill }, index) => (
          <li
            key={`${key}-${skill}`}
            className={styles.skillTag}
            data-category={key}
            data-explodable
            style={skillStyles[index]}
          >
            {skill}<span className={styles.categoryLabel}> ({title})</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
