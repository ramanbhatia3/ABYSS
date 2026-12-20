import { useEffect, useRef } from "react";
import { useMotionValueEvent, useReducedMotion } from "motion/react";
import { useDepthTelemetry } from "../hooks/useDepthTelemetry";

const DepthHud = ({ pageRef }) => {
  const depthRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { depth } = useDepthTelemetry(pageRef, reduceMotion);

  useMotionValueEvent(depth, "change", (value) => {
    if (depthRef.current) {
      depthRef.current.textContent = Math.round(value).toLocaleString();
    }
  });

  useEffect(() => {
    if (depthRef.current) {
      depthRef.current.textContent = "0";
    }
  }, []);

  return (
    <aside className="depth-hud" aria-label="Current depth">
      <span className="depth-hud-title">DEPTH</span>
      <div className="depth-hud-reading">
        <strong ref={depthRef}>0</strong>
        <span>M</span>
      </div>
    </aside>
  );
};

export default DepthHud;
