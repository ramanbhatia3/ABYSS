import { useScroll, useSpring, useTransform } from "motion/react";

export const useDepthTelemetry = (targetRef, reduceMotion) => {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.45,
  });

  const source = reduceMotion ? 0 : progress;

  return {
    depth: useTransform(source, [0, 1], [0, 10935]),
    pressure: useTransform(source, [0, 1], [1, 1094]),
    temperature: useTransform(source, [0, 1], [24, 2]),
  };
};
