import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const KrakenMode = ({ discover }) => {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(false);
  const deactivateTimer = useRef(null);

  useEffect(() => {
    let typed = "";
    let tapCount = 0;
    let tapTimer;
    const deactivate = () => {
      window.clearTimeout(deactivateTimer.current);
      setActive(false);
    };
    const activate = () => {
      window.clearTimeout(deactivateTimer.current);
      setActive(true);
      discover("kraken");
      deactivateTimer.current = window.setTimeout(deactivate, 2400);
    };
    const handleKey = (event) => {
      if (event.target instanceof HTMLInputElement) {
        return;
      }
      typed = `${typed}${event.key.toLowerCase()}`.slice(-6);
      if (typed === "kraken") {
        activate();
      }
      if (event.key === "Escape") {
        deactivate();
      }
    };
    const handleTap = (event) => {
      if (!event.target.closest("#hadal") || event.target.closest("button,a,input")) {
        return;
      }
      tapCount += 1;
      window.clearTimeout(tapTimer);
      tapTimer = window.setTimeout(() => {
        tapCount = 0;
      }, 2400);
      if (tapCount >= 6) {
        activate();
        tapCount = 0;
      }
    };
    window.addEventListener("keydown", handleKey);
    window.addEventListener("pointerdown", handleTap);
    return () => {
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("pointerdown", handleTap);
      window.clearTimeout(tapTimer);
      window.clearTimeout(deactivateTimer.current);
    };
  }, [discover]);

  if (!active || reduceMotion) {
    return null;
  }

  return (
    <motion.div
      className="kraken-mode"
      initial={{ x: "-110%" }}
      animate={{ x: "110%" }}
      transition={{ duration: 2.2, ease: "easeInOut" }}
      aria-hidden="true"
    >
      {Array.from({ length: 6 }, (_, index) => <i key={index} />)}
    </motion.div>
  );
};

export default KrakenMode;
