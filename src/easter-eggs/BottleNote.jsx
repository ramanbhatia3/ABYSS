import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useFocusTrap } from "../hooks/useFocusTrap";

const BottleNote = ({ discover }) => {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const dialogRef = useRef(null);
  const clearTimer = useRef(null);

  useEffect(() => {
    const zone = document.getElementById("sunlight");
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

  if (!visible) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        className="message-bottle"
        onClick={() => {
          setOpen(true);
          discover("bottle");
        }}
        aria-label="Open message in a bottle"
      >
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M20 5h8v8l7 8v20H13V21l7-8V5ZM20 13h8M16 27h16" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            ref={dialogRef}
            className="egg-overlay bottle-note"
            role="dialog"
            aria-modal="true"
            aria-label="Message in a bottle"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button type="button" onClick={() => setOpen(false)}>Close</button>
            <p>My CGPA is 8.83 while pursuing B.Tech CSE at RBPU.</p>
            <span>— A real note from my resume</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default BottleNote;
