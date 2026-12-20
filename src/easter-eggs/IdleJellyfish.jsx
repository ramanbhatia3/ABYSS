import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const IdleJellyfish = ({ discover }) => {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const idleTimer = useRef(null);
  const clearTimer = useRef(null);

  useEffect(() => {
    const reset = () => {
      window.clearTimeout(idleTimer.current);
      setVisible(false);
      idleTimer.current = window.setTimeout(() => {
        setVisible(true);
        discover("idle");
        clearTimer.current = window.setTimeout(() => setVisible(false), 8000);
      }, 30000);
    };
    ["pointerdown", "keydown", "scroll"].forEach((event) =>
      window.addEventListener(event, reset),
    );
    reset();
    return () => {
      window.clearTimeout(idleTimer.current);
      window.clearTimeout(clearTimer.current);
      ["pointerdown", "keydown", "scroll"].forEach((event) =>
        window.removeEventListener(event, reset),
      );
    };
  }, [discover]);

  useEffect(() => {
    if (!visible) {
      return undefined;
    }
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setVisible(false);
        window.clearTimeout(clearTimer.current);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && !reduceMotion && (
        <motion.button
          type="button"
          className="idle-jellyfish"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          onClick={() => setVisible(false)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              setVisible(false);
            }
          }}
          aria-live="polite"
        >
          <span aria-hidden="true">◉</span>
          <p>Still diving? The abyss is patient.</p>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default IdleJellyfish;
