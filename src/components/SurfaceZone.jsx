import { motion, useReducedMotion } from "motion/react";

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.25a9.75 9.75 0 0 0-3.08 19c.49.09.67-.21.67-.47v-1.72c-2.73.59-3.31-1.16-3.31-1.16-.45-1.14-1.1-1.44-1.1-1.44-.9-.61.07-.6.07-.6 1 .07 1.52 1.02 1.52 1.02.88 1.51 2.31 1.07 2.88.82.09-.64.35-1.07.63-1.32-2.18-.25-4.47-1.09-4.47-4.85 0-1.07.38-1.95 1.01-2.64-.1-.25-.44-1.25.1-2.61 0 0 .82-.26 2.69 1.01A9.36 9.36 0 0 1 12 7.8c.83 0 1.66.11 2.44.33 1.87-1.27 2.69-1.01 2.69-1.01.54 1.36.2 2.36.1 2.61.63.69 1.01 1.57 1.01 2.64 0 3.77-2.29 4.6-4.48 4.84.35.31.67.92.67 1.86v2.7c0 .26.18.57.68.47A9.75 9.75 0 0 0 12 2.25Z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5.2 7.7H1.9V21h3.3V7.7ZM3.55 2.25A1.93 1.93 0 1 0 3.55 6.1a1.93 1.93 0 0 0 0-3.85ZM21.1 13.3c0-4-2.14-5.86-5-5.86a4.32 4.32 0 0 0-3.9 2.14V7.7H8.9V21h3.3v-6.6c0-1.74.33-3.43 2.49-3.43 2.13 0 2.16 1.99 2.16 3.54V21h3.3l-.05-7.7Z" />
  </svg>
);

const SurfaceZone = () => {
  const reduceMotion = useReducedMotion();
  return (
  <section id="surface" className="surface-zone" aria-labelledby="surface-title">
    <div className="surface-sun" aria-hidden="true" />
    <div className="surface-content">
      <p className="surface-depth">0 M / SURFACE</p>
      <p className="surface-role">COMPUTER SCIENCE STUDENT · MERN DEVELOPER</p>
      <h1 id="surface-title" className="surface-name">
        RAMANDEEP
        <br />
        BHATIA
      </h1>

      <div className="surface-links">
        <a
          href="https://github.com/ramanbhatia3"
          target="_blank"
          rel="noreferrer"
        >
          <GitHubIcon />
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/ramandeep-bhatia"
          target="_blank"
          rel="noreferrer"
        >
          <LinkedInIcon />
          LinkedIn
        </a>
      </div>
    </div>

    <svg
      className="surface-waves"
      viewBox="0 0 1440 280"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <motion.path
        d="M0 95 C260 25 420 165 700 92 C970 20 1180 154 1440 72 L1440 280 L0 280 Z"
        fill="rgb(130 255 240 / 0.08)"
        animate={reduceMotion ? undefined : {
          d: [
            "M0 95 C260 25 420 165 700 92 C970 20 1180 154 1440 72 L1440 280 L0 280 Z",
            "M0 72 C260 154 430 20 700 96 C970 168 1180 22 1440 92 L1440 280 L0 280 Z",
            "M0 95 C260 25 420 165 700 92 C970 20 1180 154 1440 72 L1440 280 L0 280 Z",
          ],
        }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 9, repeat: Infinity, ease: "easeInOut" }
        }
      />
      <motion.path
        d="M0 125 C290 45 500 190 780 113 C1020 49 1220 178 1440 106 L1440 280 L0 280 Z"
        fill="none"
        stroke="rgb(185 236 232 / 0.36)"
        strokeWidth="2"
        animate={reduceMotion ? undefined : {
          d: [
            "M0 125 C290 45 500 190 780 113 C1020 49 1220 178 1440 106 L1440 280 L0 280 Z",
            "M0 106 C290 178 500 45 780 121 C1020 194 1220 48 1440 126 L1440 280 L0 280 Z",
            "M0 125 C290 45 500 190 780 113 C1020 49 1220 178 1440 106 L1440 280 L0 280 Z",
          ],
        }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 11, repeat: Infinity, ease: "easeInOut" }
        }
      />
    </svg>
  </section>
  );
};

export default SurfaceZone;
