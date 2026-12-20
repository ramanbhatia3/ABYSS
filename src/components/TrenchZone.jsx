import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { trenchTimeline } from "../data/portfolio";

const GlyphIcon = ({ kind }) => {
  if (kind === "education") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M4 12 16 5l12 7-12 7-12-7Z" />
        <path d="M8 16v7c5 4 11 4 16 0v-7M28 12v9" />
      </svg>
    );
  }

  if (kind === "certification") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="12" r="7" />
        <path d="m11 18-2 10 7-4 7 4-2-10M12 12l3 3 5-6" />
      </svg>
    );
  }

  if (kind === "hackathon") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M10 5h12v5c0 5-2 8-6 8s-6-3-6-8V5Z" />
        <path d="M10 8H5v2c0 4 3 6 7 6M22 8h5v2c0 4-3 6-7 6M16 18v6M11 27h10" />
      </svg>
    );
  }

  if (kind === "achievement") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="m16 3 3.2 6.5 7.2 1-5.2 5 1.2 7.2-6.4-3.4-6.4 3.4L10.8 15l-5.2-5 7.2-1L16 3Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M7 8h18v16H7zM11 12h10M11 16h7M11 20h4" />
      <path d="M3 5h26M3 27h26" />
    </svg>
  );
};

const TrenchZone = () => {
  const zoneRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: zoneRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
  });

  return (
    <section
      ref={zoneRef}
      id="trench"
      className="trench-zone"
      aria-labelledby="trench-title"
    >
      <div className="trench-heading">
        <p className="zone-kicker">10,000 M / ABYSSAL TRENCH</p>
        <h2 id="trench-title">Carved records.</h2>
        <p>Education, certifications, hackathons and achievements.</p>
      </div>

      <div className="trench-timeline">
        <svg
          className="trench-line"
          viewBox="0 0 10 1000"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <motion.path
            d="M5 0 C2 170 8 290 5 430 C2 610 8 760 5 1000"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            style={{
              pathLength: reduceMotion ? 1 : smoothProgress,
            }}
          />
        </svg>

        {trenchTimeline.map((entry, index) => (
          <motion.article
            key={entry.id}
            className={`trench-entry trench-${entry.kind}`}
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: reduceMotion ? 0 : 0.45, delay: 0.04 }}
          >
            <span className="trench-index">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="trench-glyph">
              <GlyphIcon kind={entry.kind} />
            </div>
            <div className="trench-copy">
              <p>{entry.date}</p>
              <h3>{entry.title}</h3>
              <strong>{entry.place}</strong>
              <span>{entry.detail}</span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default TrenchZone;
