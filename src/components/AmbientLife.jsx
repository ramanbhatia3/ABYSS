import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const AmbientLife = () => {
  const rootRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(true);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setActive(entry.isIntersecting);
    });
    observer.observe(root);

    const handleVisibility = () => setActive(!document.hidden);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const mobile = typeof window !== "undefined" && window.innerWidth < 640;
  const bubbleCount = mobile ? 5 : 10;
  const snowCount = mobile ? 7 : 14;

  return (
    <div
      ref={rootRef}
      className="ambient-life"
      data-active={active && !reduceMotion ? "on" : "off"}
      aria-hidden="true"
    >
      {Array.from({ length: bubbleCount }, (_, index) => (
        <i
          key={`bubble-${index}`}
          className={`ambient-bubble bubble-depth-${index % 3}`}
          style={{
            "--bubble-x": `${(index * 37) % 96}%`,
            "--bubble-delay": `${-(index * 1.7)}s`,
          }}
        />
      ))}
      {Array.from({ length: snowCount }, (_, index) => (
        <i
          key={`snow-${index}`}
          className="marine-snow"
          style={{
            "--snow-x": `${(index * 53) % 100}%`,
            "--snow-delay": `${-(index * 0.83)}s`,
          }}
        />
      ))}
      <svg className="giant-silhouette" viewBox="0 0 420 150">
        <path d="M28 76c68-54 202-62 297-12 24 13 52 13 77 2-16 22-37 35-65 38-97 54-238 38-309-28Z" />
        <path d="M30 76 2 48l8 30-8 32 28-24ZM112 45c19-20 49-23 72-7-26 2-50 4-72 7Z" />
        <circle cx="277" cy="75" r="4" />
      </svg>
    </div>
  );
};

export default AmbientLife;
