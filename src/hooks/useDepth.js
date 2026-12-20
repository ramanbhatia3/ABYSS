import { useScroll, useSpring, useTransform } from "motion/react";

export const useDepth = (targetRef, reduceMotion) => {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    mass: 0.5,
  });

  const background = useTransform(
    reduceMotion ? 0 : progress,
    [0, 0.18, 0.38, 0.62, 0.82, 1],
    [
      "#09686f",
      "#075d72",
      "#063d59",
      "#071a35",
      "#030b20",
      "#02040d",
    ],
  );

  const textColor = useTransform(
    reduceMotion ? 0 : progress,
    [0, 0.25, 0.65, 1],
    ["#effffd", "#d8fbf7", "#c8f5f1", "#b9ece8"],
  );

  const glow = useTransform(
    reduceMotion ? 0 : progress,
    [0, 0.45, 1],
    ["0.45", "0.8", "1"],
  );

  return { scrollYProgress, background, textColor, glow };
};
