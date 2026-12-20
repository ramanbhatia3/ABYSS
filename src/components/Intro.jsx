import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const INTRO_KEY = "abyss-intro-seen";
const CHECKLIST = [
  "Hull integrity ........ OK",
  "Oxygen reserve ....... OK",
  "Sonar array .......... OK",
];

const readIntroSeen = () => {
  try {
    return sessionStorage.getItem(INTRO_KEY) === "true";
  } catch {
    return false;
  }
};

const markIntroSeen = () => {
  try {
    sessionStorage.setItem(INTRO_KEY, "true");
  } catch {
    // The sequence remains skippable when session storage is unavailable.
  }
};

const Intro = () => {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(
    () => !readIntroSeen() && !reduceMotion,
  );
  const [phase, setPhase] = useState("hatch");
  const [typedChecklist, setTypedChecklist] = useState("");
  const [countdown, setCountdown] = useState(3);

  const completeIntro = useCallback(() => {
    markIntroSeen();
    setVisible(false);
  }, []);

  useEffect(() => {
    if (!visible || reduceMotion) {
      return undefined;
    }

    const timers = [
      window.setTimeout(() => setPhase("checklist"), 850),
      window.setTimeout(() => setPhase("countdown"), 3300),
      window.setTimeout(completeIntro, 5200),
    ];

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [completeIntro, reduceMotion, visible]);

  useEffect(() => {
    if (!visible || phase !== "checklist") {
      return undefined;
    }

    const checklistText = CHECKLIST.join("\n");
    let index = 0;
    const interval = window.setInterval(() => {
      index += 1;
      setTypedChecklist(checklistText.slice(0, index));
      if (index >= checklistText.length) {
        window.clearInterval(interval);
      }
    }, 24);

    return () => window.clearInterval(interval);
  }, [phase, visible]);

  useEffect(() => {
    if (!visible || phase !== "countdown") {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setCountdown((current) => Math.max(1, current - 1));
    }, 850);

    return () => window.clearInterval(interval);
  }, [phase, visible]);

  useEffect(() => {
    if (!visible) {
      return undefined;
    }

    const handleKeyDown = () => completeIntro();
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [completeIntro, visible]);

  return (
    <AnimatePresence>
      {visible && !reduceMotion && (
        <motion.div
          className="intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.45 }}
          onClick={completeIntro}
          role="dialog"
          aria-modal="true"
          aria-label="ABYSS descent intro"
        >
          <div className="intro-hatch" aria-hidden="true">
            <motion.div
              className="intro-hatch-panel intro-hatch-top"
              initial={{ y: "-102%" }}
              animate={{ y: "0%" }}
              transition={{
                delay: reduceMotion ? 0 : 0.15,
                duration: reduceMotion ? 0 : 0.72,
                ease: [0.76, 0, 0.24, 1],
              }}
            />
            <motion.div
              className="intro-hatch-panel intro-hatch-bottom"
              initial={{ y: "102%" }}
              animate={{ y: "0%" }}
              transition={{
                delay: reduceMotion ? 0 : 0.15,
                duration: reduceMotion ? 0 : 0.72,
                ease: [0.76, 0, 0.24, 1],
              }}
            />
            <div className="intro-hatch-ring">
              <span />
            </div>
          </div>

          <motion.div
            className="intro-console"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.72, duration: 0.35 }}
          >
            <p className="intro-label">ABYSS / SUBMERSIBLE 01</p>

            {phase === "hatch" && (
              <p className="intro-status">HATCH SEALING...</p>
            )}

            {phase === "checklist" && (
              <div className="intro-checklist">
                <p>DESCENT CHECKLIST</p>
                <pre>{typedChecklist}</pre>
              </div>
            )}

            {phase === "countdown" && (
              <div className="intro-countdown">
                <span>DESCENT BEGINNING</span>
                <motion.strong
                  key={countdown}
                  initial={{ opacity: 0, scale: 0.72 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  {countdown}
                </motion.strong>
              </div>
            )}

            <button type="button" className="intro-skip" onClick={completeIntro}>
              Skip intro / press any key
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Intro;
