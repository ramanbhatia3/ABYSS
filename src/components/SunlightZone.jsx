import { useEffect, useMemo, useRef } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { GitHubCalendar } from "react-github-calendar";
import { resumeSummary } from "../data/portfolio";

const FISH_POSITIONS = [
  [8, 18],
  [25, 42],
  [48, 15],
  [72, 34],
  [91, 16],
  [13, 72],
  [33, 82],
  [59, 68],
  [83, 78],
  [44, 49],
  [66, 89],
  [94, 56],
];

const Fish = ({ cursorX, cursorY, index, reduceMotion }) => {
  const fishRef = useRef(null);
  const scatterX = useMotionValue(0);
  const scatterY = useMotionValue(0);
  const springX = useSpring(scatterX, { stiffness: 170, damping: 18 });
  const springY = useSpring(scatterY, { stiffness: 170, damping: 18 });

  useEffect(() => {
    let timer;
    const handleBurst = (event) => {
      if (
        reduceMotion ||
        !fishRef.current?.classList.contains("biolum-swarm-target")
      ) {
        return;
      }
      const rect = fishRef.current.getBoundingClientRect();
      const dx = event.detail.x - (rect.left + rect.width / 2);
      const dy = event.detail.y - (rect.top + rect.height / 2);
      const distance = Math.hypot(dx, dy) || 1;
      scatterX.set((dx / distance) * 72);
      scatterY.set((dy / distance) * 72);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        scatterX.set(0);
        scatterY.set(0);
      }, 900);
    };
    window.addEventListener("abyss-biolum-burst", handleBurst);
    return () => {
      window.removeEventListener("abyss-biolum-burst", handleBurst);
      window.clearTimeout(timer);
    };
  }, [reduceMotion, scatterX, scatterY]);

  useMotionValueEvent(cursorX, "change", () => {
    if (reduceMotion || !fishRef.current) {
      return;
    }

    const rect = fishRef.current.getBoundingClientRect();
    const dx = rect.left + rect.width / 2 - cursorX.get();
    const dy = rect.top + rect.height / 2 - cursorY.get();
    const distance = Math.hypot(dx, dy);

    if (distance < 145 && distance > 0) {
      const force = (145 - distance) * 0.72;
      scatterX.set((dx / distance) * force);
      scatterY.set((dy / distance) * force);
    } else {
      scatterX.set(0);
      scatterY.set(0);
    }
  });

  const [left, top] = FISH_POSITIONS[index];

  return (
    <motion.svg
      ref={fishRef}
      viewBox="0 0 52 28"
      className="sunlight-fish"
      style={{
        left: `${left}%`,
        top: `${top}%`,
        x: springX,
        y: springY,
      }}
      initial={{ opacity: 0 }}
      animate={{
        opacity: reduceMotion ? 0.62 : [0.42, 0.78, 0.42],
      }}
      transition={
        reduceMotion
          ? { duration: 0.2 }
          : {
              opacity: {
                duration: 4.5,
                repeat: Infinity,
                delay: index * 0.24,
              },
            }
      }
      aria-hidden="true"
    >
      <path d="M4 14C13 3 29 3 39 14c-10 11-26 11-35 0Z" />
      <path d="M39 14 51 4v20L39 14Z" />
      <circle cx="14" cy="11" r="1.3" />
    </motion.svg>
  );
};

const SunlightZone = () => {
  const zoneRef = useRef(null);
  const cursorX = useMotionValue(-300);
  const cursorY = useMotionValue(-300);
  const reduceMotion = useReducedMotion();
  const fishCount = useMemo(
    () => (typeof window !== "undefined" && window.innerWidth < 640 ? 6 : 12),
    [],
  );

  useEffect(() => {
    if (reduceMotion) {
      return undefined;
    }

    const zone = zoneRef.current;
    if (!zone) {
      return undefined;
    }

    const handlePointerMove = (event) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
    };

    zone.addEventListener("pointermove", handlePointerMove);
    return () => zone.removeEventListener("pointermove", handlePointerMove);
  }, [cursorX, cursorY, reduceMotion]);

  return (
    <section
      ref={zoneRef}
      id="sunlight"
      className="sunlight-zone"
      aria-labelledby="sunlight-title"
    >
      <div className="sunlight-fish-school" aria-hidden="true">
        {Array.from({ length: fishCount }, (_, index) => (
          <Fish
            key={index}
            cursorX={cursorX}
            cursorY={cursorY}
            index={index}
            reduceMotion={reduceMotion}
          />
        ))}
      </div>

      <div className="sunlight-content">
        <p className="zone-kicker">200 M / SUNLIGHT ZONE</p>
        <h2 id="sunlight-title">A bright beginning.</h2>
        <p className="sunlight-summary">
          {resumeSummary.degree} student at {resumeSummary.institution},{" "}
          {resumeSummary.period}, with a CGPA of {resumeSummary.cgpa}. My
          focus is {resumeSummary.focus}.
        </p>
      </div>

      <div className="sonar-map">
        <div className="sonar-map-heading">
          <div>
            <span>SONAR ACTIVITY MAP</span>
            <strong>github.com/ramanbhatia3</strong>
          </div>
          <span className="sonar-map-pulse" aria-hidden="true" />
        </div>
        <GitHubCalendar
          username="ramanbhatia3"
          colorScheme="dark"
          blockSize={11}
          blockMargin={4}
          fontSize={11}
        />
      </div>
    </section>
  );
};

export default SunlightZone;
