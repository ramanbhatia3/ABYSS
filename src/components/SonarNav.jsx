import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const zones = [
  ["surface", "Surface", "0 m"],
  ["sunlight", "Sunlight", "200 m"],
  ["twilight", "Twilight", "1,000 m"],
  ["midnight", "Midnight", "4,000 m"],
  ["trench", "Trench", "10,000 m"],
  ["hadal", "Hadal", "10,935 m"],
];

const SonarNav = () => {
  const [open, setOpen] = useState(false);
  const [ping, setPing] = useState(0);
  const reduceMotion = useReducedMotion();
  const triggerRef = useRef(null);
  const blipRefs = useRef([]);

  const closeMenu = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  useEffect(() => {
    if (open) {
      blipRefs.current[0]?.focus();
    }
  }, [open]);

  const jumpTo = (id) => {
    const target = document.getElementById(id);
    if (!target) {
      return;
    }

    setPing((current) => current + 1);
    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    setOpen(false);
  };

  const handleBlipKeyDown = (event, index) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
      return;
    }

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      blipRefs.current[(index + 1) % zones.length]?.focus();
    }

    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      blipRefs.current[(index - 1 + zones.length) % zones.length]?.focus();
    }
  };

  return (
    <div className="sonar-nav">
      <AnimatePresence>
        {open && (
          <motion.div
            className="sonar-menu"
            role="menu"
            aria-label="Jump to ocean zone"
            initial={
              reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 8 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 8 }
            }
            transition={{ duration: reduceMotion ? 0 : 0.22 }}
          >
            {zones.map(([id, label, depth], index) => (
              <button
                key={id}
                ref={(element) => {
                  blipRefs.current[index] = element;
                }}
                type="button"
                role="menuitem"
                className="sonar-blip"
                onClick={() => jumpTo(id)}
                onKeyDown={(event) => handleBlipKeyDown(event, index)}
                aria-label={`Jump to ${label}, ${depth}`}
              >
                <span aria-hidden="true" />
                <strong>{label}</strong>
                <small>{depth}</small>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {ping > 0 && !reduceMotion && (
        <motion.span
          key={ping}
          className="sonar-ping"
          initial={{ opacity: 0.8, scale: 0.4 }}
          animate={{ opacity: 0, scale: 2.8 }}
          transition={{ duration: 0.7 }}
          aria-hidden="true"
        />
      )}

      <button
        ref={triggerRef}
        type="button"
        className="sonar-trigger"
        aria-expanded={open}
        aria-label={open ? "Close sonar navigation" : "Open sonar navigation"}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            closeMenu();
          }
        }}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v4M22 12h-4M12 22v-4M2 12h4" />
        </svg>
      </button>
    </div>
  );
};

export default SonarNav;
