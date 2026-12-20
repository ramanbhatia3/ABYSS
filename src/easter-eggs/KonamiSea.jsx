import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const sequence = [
  "ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a",
];

const KonamiSea = ({ discover }) => {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(false);
  const touchTimer = useRef(null);
  const deactivateTimer = useRef(null);

  useEffect(() => {
    let index = 0;
    const deactivate = () => {
      window.clearTimeout(deactivateTimer.current);
      setActive(false);
    };
    const activate = () => {
      window.clearTimeout(deactivateTimer.current);
      setActive(true);
      discover("konami");
      deactivateTimer.current = window.setTimeout(deactivate, 15000);
    };
    const handleKey = (event) => {
      if (event.key === sequence[index]) {
        index += 1;
        if (index === sequence.length) {
          activate();
          index = 0;
        }
      } else {
        index = 0;
      }
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        window.clearTimeout(deactivateTimer.current);
        setActive(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    window.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("keydown", handleEscape);
      window.clearTimeout(deactivateTimer.current);
      window.clearTimeout(touchTimer.current);
    };
  }, [discover]);

  const activate = () => {
    window.clearTimeout(deactivateTimer.current);
    setActive(true);
    discover("konami");
    deactivateTimer.current = window.setTimeout(() => setActive(false), 15000);
  };

  return (
    <>
      <button
        type="button"
        className="konami-touch"
        aria-label="Activate synthwave sea touch alternative"
        onPointerDown={() => {
          touchTimer.current = window.setTimeout(activate, 1400);
        }}
        onPointerUp={() => window.clearTimeout(touchTimer.current)}
        onPointerCancel={() => window.clearTimeout(touchTimer.current)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            activate();
          }
        }}
      />
      <div
        className="konami-sea"
        data-active={active && !reduceMotion ? "on" : "off"}
        aria-hidden="true"
      />
    </>
  );
};

export default KonamiSea;
