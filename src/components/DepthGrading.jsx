import { useReducedMotion } from "motion/react";
import { useDepth } from "../hooks/useDepth";

const DepthGrading = ({ pageRef, lightsOn, className = "", children }) => {
  const reduceMotion = useReducedMotion();
  const { background, textColor, glow } = useDepth(pageRef, reduceMotion);

  return (
    <div
      data-lights={lightsOn ? "on" : "off"}
      data-reduced-motion={reduceMotion ? "on" : "off"}
      className={`abyss-depth ${className}`}
      style={{
        background,
        color: textColor,
        "--abyss-glow": glow,
      }}
    >
      {children}
    </div>
  );
};

export default DepthGrading;
