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

/** Space a tag takes beyond its letters (padding, border, breathing room), in characters. */
const TAG_PADDING = 3;
/** Extra width given to one end of a staggered row so the rows offset like bricks. */
const STAGGER = 2.5;

/** Splits skills, in order, into the fewest rows that fit `budget` characters, balanced in length. */
function splitRows(lengths: number[], budget: number, maxPerRow: number) {
  const total = lengths.reduce((sum, length) => sum + length, 0);
  for (let rowCount = Math.ceil(lengths.length / maxPerRow); ; rowCount++) {
    const target = total / rowCount;
    const rows: number[][] = [];
    let row: number[] = [];
    let used = 0;
    lengths.forEach((length, index) => {
      const remainingRows = rowCount - rows.length - 1;
      const full = row.length >= maxPerRow || used + length + STAGGER > budget;
      const pastTarget = row.length > 0 && remainingRows > 0 && used + length / 2 > target;
      if (row.length > 0 && (full || pastTarget)) {
        rows.push(row);
        row = [];
        used = 0;
      }
      row.push(index);
      used += length;
    });
    rows.push(row);
    if (rows.length <= rowCount) return rows;
  }
}

function buildBrickRows(skills: typeof skillTags, budget: number, maxPerRow: number) {
  const lengths = skills.map(({ skill }) => skill.length + TAG_PADDING);

  return splitRows(lengths, budget, maxPerRow).flatMap((row, rowIndex) => {
    const staggered = rowIndex % 2 === 1;
    const background = staggered ? "var(--black-soft)" : "var(--black)";
    const weights = row.map((index, column) => {
      const edge = staggered ? column === row.length - 1 : column === 0;
      return lengths[index] + (edge && row.length > 1 ? STAGGER : 0);
    });
    const total = weights.reduce((sum, weight) => sum + weight, 0);

    return weights.map((weight) => ({ width: `${weight / total * 100}%`, background }));
  });
}

// Budgets are the characters that fit across the narrowest screen of each layout.
const rowLayouts = Object.entries({
  narrow: [44, 3],
  small: [66, 5],
  medium: [110, 8],
  wide: [160, 10],
}).map(([layout, [budget, maxPerRow]]) => ({
  layout,
  cells: buildBrickRows(skillTags, budget, maxPerRow),
}));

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
