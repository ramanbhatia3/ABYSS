import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useFocusTrap } from "../hooks/useFocusTrap";

const TreasureChest = ({ discover }) => {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const dialogRef = useRef(null);
  const clearTimer = useRef(null);

  useEffect(() => {
    const zone = document.getElementById("hadal");
    if (!zone) {
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    });
    observer.observe(zone);
    return () => observer.disconnect();
  }, []);

  useFocusTrap({
    open,
    containerRef: dialogRef,
    onEscape: () => setOpen(false),
  });

  useEffect(() => {
    if (!open) {
      return undefined;
    }
    window.clearTimeout(clearTimer.current);
    clearTimer.current = window.setTimeout(() => setOpen(false), 8000);
    return () => window.clearTimeout(clearTimer.current);
  }, [open]);

  const reveal = () => {
    setOpen(true);
    discover("treasure");
  };

  if (!visible) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        className="treasure-chest"
        onClick={reveal}
        aria-label="Open hidden treasure chest"
      >
        <svg viewBox="0 0 48 38" aria-hidden="true">
          <path d="M6 15h36v18H6zM4 15c0-8 8-11 20-11s20 3 20 11M24 15v18M18 22h12" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            ref={dialogRef}
            className="egg-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Treasure message"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button type="button" onClick={() => setOpen(false)}>
              Close
            </button>
            <p>“Always eager to learn more.”</p>
            <span>— Ramandeep Bhatia</span>
            <div className="pearl-burst" aria-hidden="true">
              {Array.from({ length: 12 }, (_, index) => (
                <i key={index} style={{ "--pearl": `${index * 30}deg` }} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default TreasureChest;
