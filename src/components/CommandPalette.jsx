import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { contactDetails } from "../data/portfolio";
import { useFocusTrap } from "../hooks/useFocusTrap";

const zoneCommands = [
  ["surface", "Surface", "surface"],
  ["sunlight", "Sunlight", "sunlight"],
  ["twilight", "Twilight", "twilight"],
  ["midnight", "Midnight", "midnight"],
  ["trench", "Trench", "trench"],
  ["hadal", "Hadal", "hadal"],
];

const CommandPalette = ({ lightsOn, onSetLights }) => {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [output, setOutput] = useState("");
  const triggerRef = useRef(null);
  const dialogRef = useRef(null);
  const inputRef = useRef(null);

  const commands = useMemo(
    () => [
      ...zoneCommands.map(([id, label, zone]) => ({
        id,
        label: `jump ${label.toLowerCase()}`,
        action: () =>
          document
            .getElementById(zone)
            ?.scrollIntoView({
              behavior: reduceMotion ? "auto" : "smooth",
            }),
      })),
      {
        id: "lights-on",
        label: "lights on",
        action: () => {
          onSetLights(true);
          return "Lights on.";
        },
      },
      {
        id: "lights-off",
        label: "lights off",
        action: () => {
          onSetLights(false);
          return "Lights off.";
        },
      },
      {
        id: "surface",
        label: "surface",
        action: () => {
          if (reduceMotion) {
            window.scrollTo({ top: 0, behavior: "auto" });
            return "Returned to the surface.";
          }
          const startY = window.scrollY;
          if (startY <= 0) {
            return "Already at the surface.";
          }
          const duration = 320;
          const startTime = performance.now();
          let cancelled = false;
          const cancel = () => {
            cancelled = true;
          };
          window.addEventListener("wheel", cancel, { once: true, passive: true });
          window.addEventListener("touchstart", cancel, { once: true, passive: true });
          const step = (now) => {
            if (cancelled) {
              return;
            }
            const t = Math.min(1, (now - startTime) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            window.scrollTo(0, startY * (1 - eased));
            if (t < 1) {
              requestAnimationFrame(step);
            }
          };
          requestAnimationFrame(step);
          return "Ascending to the surface.";
        },
      },
      {
        id: "dive",
        label: "dive",
        action: () => {
          document.getElementById("hadal")?.scrollIntoView({
            behavior: reduceMotion ? "auto" : "smooth",
          });
          return "Dived to the Hadal floor.";
        },
      },
      {
        id: "who",
        label: "who am i",
        action: () =>
          `${contactDetails.name} — ${contactDetails.role}. ${contactDetails.resumeLine}`,
      },
      {
        id: "help",
        label: "help",
        action: () =>
          "Commands: jump [zone], lights on/off, surface, dive, who am i.",
      },
    ],
    [onSetLights, reduceMotion],
  );

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return commands;
    }
    return commands.filter((command) =>
      command.label.includes(normalized),
    );
  }, [commands, query]);

  const closePalette = () => {
    setOpen(false);
  };

  useFocusTrap({
    open,
    containerRef: dialogRef,
    onEscape: closePalette,
    initialFocusRef: inputRef,
    fallbackRef: triggerRef,
  });

  useEffect(() => {
    const handleShortcut = (event) => {
      const target = event.target;
      const isTyping =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target?.isContentEditable;

      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k" &&
        !isTyping
      ) {
        event.preventDefault();
        setSelected(0);
        setOpen(true);
      }
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const runCommand = (command) => {
    const result = command.action();
    setOutput(result ?? `Executed: ${command.label}`);
    if (command.id !== "who" && command.id !== "help") {
      closePalette();
    }
  };

  const handleDialogKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filtered.length > 0) {
        setSelected((current) => (current + 1) % filtered.length);
      }
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filtered.length > 0) {
        setSelected(
          (current) => (current - 1 + filtered.length) % filtered.length,
        );
      }
    }

    if (event.key === "Enter" && filtered[selected]) {
      event.preventDefault();
      runCommand(filtered[selected]);
    }

  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="command-hint"
        onClick={() => {
          setSelected(0);
          setOpen(true);
        }}
        aria-label="Open submarine command palette"
      >
        <span>SUBMARINE TERMINAL</span>
        <kbd>Ctrl K</kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="command-backdrop"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.22 }}
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="command-title"
              className="command-dialog"
              onKeyDown={handleDialogKeyDown}
              initial={
                reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: reduceMotion ? 0 : 0.22 }}
            >
              <div className="command-terminal-bar">
                <span id="command-title">ABYSS TERMINAL / {lightsOn ? "LIGHTS ON" : "LIGHTS OFF"}</span>
                <button type="button" onClick={closePalette}>
                  ESC
                </button>
              </div>
              <label className="command-input">
                <span>&gt;</span>
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setSelected(0);
                  }}
                  placeholder="Type a command..."
                  aria-label="Command"
                />
              </label>
              <div className="command-results">
                {filtered.map((command, index) => (
                  <button
                    key={command.id}
                    type="button"
                    className={index === selected ? "is-selected" : ""}
                    onMouseEnter={() => setSelected(index)}
                    onClick={() => runCommand(command)}
                  >
                    <span>{command.label}</span>
                    <kbd>{index === selected ? "ENTER" : ""}</kbd>
                  </button>
                ))}
                {filtered.length === 0 && (
                  <p>No matching commands.</p>
                )}
              </div>
              {output && (
                <p className="command-output" aria-live="polite">
                  {output}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CommandPalette;
