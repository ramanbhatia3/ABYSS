import { useEffect, useRef, useState } from "react";

const BiolumBurst = ({ discover }) => {
  const clicks = useRef([]);
  const [burst, setBurst] = useState(false);
  const clearTimer = useRef(null);

  useEffect(() => {
    const handleClick = (event) => {
      if (event.target.closest("button,a,input")) {
        return;
      }
      const now = Date.now();
      clicks.current = [...clicks.current.filter((time) => now - time < 2400), now];
      if (clicks.current.length >= 10) {
        setBurst(true);
        discover("biolum");
        document.documentElement.style.setProperty("--burst-x", `${event.clientX}px`);
        document.documentElement.style.setProperty("--burst-y", `${event.clientY}px`);
        document.querySelectorAll(".midnight-skill").forEach((element, index) => {
          element.classList.toggle("biolum-swarm-target", index < 12);
        });
        document.querySelectorAll(".sunlight-fish").forEach((element, index) => {
          element.classList.toggle("biolum-swarm-target", index < 6);
        });
        window.dispatchEvent(
          new CustomEvent("abyss-biolum-burst", {
            detail: { x: event.clientX, y: event.clientY },
          }),
        );
        window.clearTimeout(clearTimer.current);
        clearTimer.current = window.setTimeout(() => setBurst(false), 1800);
        clicks.current = [];
      }
    };
    document.addEventListener("click", handleClick);
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setBurst(false);
        window.clearTimeout(clearTimer.current);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("keydown", handleEscape);
      window.clearTimeout(clearTimer.current);
    };
  }, [discover]);

  return (
    <div
      className="biolum-burst"
      data-active={burst ? "on" : "off"}
      aria-hidden="true"
    />
  );
};

export default BiolumBurst;
