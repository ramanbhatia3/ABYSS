import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

const PressureLayer = () => {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 1], [0.12, 0.72]);

  return (
    <motion.div
      className="pressure-layer"
      data-reduced-motion={reduceMotion ? "on" : "off"}
      style={reduceMotion ? { opacity: 0.35 } : { opacity }}
      aria-hidden="true"
    />
  );
};

export default PressureLayer;
