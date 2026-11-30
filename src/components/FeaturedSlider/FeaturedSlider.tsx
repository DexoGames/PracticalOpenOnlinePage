import { useEffect, useState } from "react";
import { GAMES_DATA } from "../../data/games";
import { PROJECTS_DATA } from "../../data/projects";
import { gameToCard, projectToCard, type CardModel } from "../../lib/cards";
import { SectionHeader } from "../SectionHeader/SectionHeader";
import { ProjectRow } from "../ProjectRow/ProjectRow";
import styles from "./FeaturedSlider.module.css";

/** Ordered featured cards, drawn from games and projects flagged as featured. */
function buildFeaturedCards(): CardModel[] {
  const games = GAMES_DATA.filter((g) => g.featured).map((g) => ({
    order: g.featuredOrder ?? 999,
    card: gameToCard(g),
  }));
  const projects = PROJECTS_DATA.filter((p) => p.featured).map((p) => ({
    order: p.featuredOrder ?? 999,
    card: projectToCard(p),
  }));
  return [...games, ...projects]
    .sort((a, b) => a.order - b.order)
    .map((e) => e.card);
}

const cards = buildFeaturedCards();
const slideDuration = 6000;
const pad = (number: number) => String(number).padStart(2, "0");

export function FeaturedSlider() {
  const [index, setIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [readingSlide, setReadingSlide] = useState(false);
  const rotating = autoplay && !hovering && !readingSlide && cards.length > 1;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAutoplay(false);
    }
  }, []);

  useEffect(() => {
    if (!rotating) return;

    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % cards.length);
    }, slideDuration);

    return () => window.clearTimeout(timer);
  }, [index, rotating]);

  if (cards.length === 0) return null;

  const move = (direction: number) => {
    setIndex((current) => (current + direction + cards.length) % cards.length);
  };

  return (
    <section id="featured" className={styles.section} aria-label="Featured work" aria-roledescription="carousel" data-explodable>
      <div className={styles.headerBand}>
        <div className={styles.headerInner}>
          <SectionHeader icon="fa-star" label="Featured work" tone="black" />
        </div>
      </div>

      <div
        id="featured-slides"
        className={styles.viewport}
        aria-live={rotating ? "off" : "polite"}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onFocus={() => setReadingSlide(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setReadingSlide(false);
          }
        }}
      >
        <div className={styles.track} style={{ transform: `translateX(-${index * 100}%)` }}>
          {cards.map((card, position) => (
            <div
              key={card.id}
              className={styles.slide}
              aria-hidden={position !== index}
              {...(position !== index ? { inert: "" } : {})}
            >
              <ProjectRow card={card} tone="black" priority={position === index} />
            </div>
          ))}
        </div>
      </div>

      {cards.length > 1 && (
        <div className={styles.controls}>
          <span className={styles.counter} aria-label={`Slide ${index + 1} of ${cards.length}`}>
            {pad(index + 1)} <span className={styles.slash}>/</span> {pad(cards.length)}
          </span>
          <div className={styles.btns}>
            <button type="button" aria-controls="featured-slides" aria-label="Previous featured project" onClick={() => move(-1)}>
              <i className="fas fa-arrow-left" aria-hidden="true"></i>
            </button>
            <button type="button" aria-controls="featured-slides" aria-label="Next featured project" onClick={() => move(1)}>
              <i className="fas fa-arrow-right" aria-hidden="true"></i>
            </button>
            <button
              type="button"
              aria-controls="featured-slides"
              aria-label={autoplay ? "Pause carousel" : "Play carousel"}
              onClick={() => setAutoplay((playing) => !playing)}
            >
              <i className={autoplay ? "fas fa-pause" : "fas fa-play"} aria-hidden="true"></i>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
