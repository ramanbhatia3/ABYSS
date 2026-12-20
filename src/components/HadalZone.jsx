import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { contactDetails } from "../data/portfolio";
import { useFocusTrap } from "../hooks/useFocusTrap";

const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactDetails.email)}`;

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

const MailIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 17V7A1.5 1.5 0 0 1 4 5.5Zm0 1.5 8 5.25L20 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const HadalZone = () => {
  const reduceMotion = useReducedMotion();
  const [status, setStatus] = useState("");
  const [chestOpen, setChestOpen] = useState(false);
  const timeoutRef = useRef(null);
  const dialogRef = useRef(null);

  useFocusTrap({
    open: chestOpen,
    containerRef: dialogRef,
    onEscape: () => setChestOpen(false),
  });

  useEffect(
    () => () => {
      window.clearTimeout(timeoutRef.current);
    },
    [],
  );

  const copyEmail = useCallback(async () => {
    setStatus("");
    try {
      await navigator.clipboard.writeText(contactDetails.email);
      setStatus("Email copied to clipboard.");
    } catch {
      setStatus(contactDetails.email);
    }

    window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setStatus(""), 4500);
  }, []);

  return (
    <section
      id="hadal"
      className="hadal-zone"
      aria-labelledby="hadal-title"
    >
      <div className="hadal-heading">
        <p className="zone-kicker">10,935 M / THE HADAL FLOOR</p>
        <h2 id="hadal-title">Get in touch.</h2>
        <p>{contactDetails.email}</p>
      </div>

      <div className="hadal-contact">
        <div className="hadal-socials">
          <a
            href={GMAIL_COMPOSE_URL}
            target="_blank"
            rel="noreferrer"
            className="hadal-gmail-link"
          >
            <MailIcon />
            Email on Gmail
          </a>
          <button
            type="button"
            className="hadal-copy-btn"
            onClick={copyEmail}
          >
            Copy email
          </button>
          <a
            href={contactDetails.github}
            target="_blank"
            rel="noreferrer"
          >
            <GitHubIcon />
            GitHub
          </a>
          <a
            href={contactDetails.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <LinkedInIcon />
            LinkedIn
          </a>
        </div>

        <p aria-live="polite" className="hadal-status">
          {status}
        </p>

        <button
          type="button"
          className="hadal-treasure-box"
          onClick={() => setChestOpen(true)}
          aria-label="Open treasure box"
        >
          <svg viewBox="0 0 48 38" aria-hidden="true">
            <path d="M6 15h36v18H6zM4 15c0-8 8-11 20-11s20 3 20 11M24 15v18M18 22h12" />
          </svg>
          <span>Treasure box</span>
        </button>
      </div>

      <AnimatePresence>
        {chestOpen && (
          <motion.div
            className="hadal-treasure-backdrop"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setChestOpen(false);
              }
            }}
          >
            <motion.div
              ref={dialogRef}
              className="hadal-treasure-dialog"
              role="dialog"
              aria-modal="true"
              aria-label="Treasure box message"
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
            >
              <p>“Always eager to learn more.”</p>
              <span>— Ramandeep Bhatia</span>
              <button type="button" onClick={() => setChestOpen(false)}>
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default HadalZone;
