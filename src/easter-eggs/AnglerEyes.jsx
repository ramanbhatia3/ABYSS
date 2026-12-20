import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const AnglerEyes = ({ discover }) => {
  const reduceMotion = useReducedMotion();
  const [caught, setCaught] = useState(0);
  const [visible, setVisible] = useState(false);
  const buttonRef = useRef(null);
  const caughtRef = useRef(0);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const zone = document.getElementById("midnight");
    if (!zone) {
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting && caughtRef.current < 5);
    });
    observer.observe(zone);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setVisible(false);
        window.clearTimeout(timeoutRef.current);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const catchEye = useCallback(() => {
    const next = caught + 1;
    caughtRef.current = next;
    setCaught(next);
    discover(`angler-${next}`);
    if (next >= 5) {
      discover("angler-badge");
    }
    setVisible(false);
    window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => {
      if (next < 5) {
        setVisible(true);
      }
    }, 1100);
  }, [caught, discover]);

  useEffect(() => {
    const attachBeam = () => {
      const beamX = window.__abyssBeamX;
      const beamY = window.__abyssBeamY;
      if (!beamX || !beamY) {
        return undefined;
      }

      const checkBeam = () => {
        if (!visible || !buttonRef.current) {
          return;
        }
        const rect = buttonRef.current.getBoundingClientRect();
        const originRect = window.__abyssBeamOrigin?.getBoundingClientRect();
        if (!originRect) {
          return;
        }
        const clientX = originRect.left + beamX.get();
        const clientY = originRect.top + beamY.get();
        const distance = Math.hypot(
          clientX - (rect.left + rect.width / 2),
          clientY - (rect.top + rect.height / 2),
        );
        if (distance < 90) {
          catchEye();
        }
      };

      const unsubscribeX = beamX.on("change", checkBeam);
      const unsubscribeY = beamY.on("change", checkBeam);
      return () => {
        unsubscribeX();
        unsubscribeY();
      };
    };

    let unsubscribe = attachBeam();
    const handleReady = () => {
      unsubscribe?.();
      unsubscribe = attachBeam();
    };
    window.addEventListener("abyss-beam-ready", handleReady);
    return () => {
      window.removeEventListener("abyss-beam-ready", handleReady);
      unsubscribe?.();
    };
  }, [catchEye, visible]);

  useEffect(
    () => () => {
      window.clearTimeout(timeoutRef.current);
    },
    [],
  );

  if (!visible || reduceMotion) {
    return null;
  }

  return (
    <button
      type="button"
      ref={buttonRef}
      className="angler-eyes"
      onClick={catchEye}
      onFocus={catchEye}
      aria-label="Catch the glowing anglerfish eyes"
    >
      <i />
      <i />
      <span>gotcha</span>
    </button>
  );
};

export default AnglerEyes;
