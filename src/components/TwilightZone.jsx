import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import SonarReport from "./SonarReport";
import { projectsList } from "../data/portfolio";

const TwilightZone = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="twilight"
      className="twilight-zone"
      aria-labelledby="twilight-title"
    >
      <div className="twilight-heading">
        <p className="zone-kicker">1,000 M / TWILIGHT ZONE</p>
        <h2 id="twilight-title">Project signals.</h2>
        <p>Four verified project signals drift through the fading light.</p>
      </div>

      <div className="project-orbs">
        {projectsList.map((project, index) => (
          <motion.button
            key={project.id}
            type="button"
            layoutId={`project-report-${project.id}`}
            className="project-orb"
            onClick={() => setSelectedProject(project)}
            aria-label={`Open sonar report for ${project.title}`}
            initial={
              reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }
            }
            animate={
              reduceMotion
                ? { opacity: 1 }
                : {
                    opacity: [0.82, 1, 0.82],
                    y: [0, -15, 0],
                  }
            }
            transition={
              reduceMotion
                ? { duration: 0.2 }
                : {
                    opacity: {
                      duration: 5.2,
                      repeat: Infinity,
                      delay: index * 0.38,
                    },
                    y: {
                      duration: 5.2,
                      repeat: Infinity,
                      delay: index * 0.38,
                      ease: "easeInOut",
                    },
                  }
            }
            whileHover={reduceMotion ? undefined : { scale: 1.04 }}
            whileFocus={reduceMotion ? undefined : { scale: 1.04 }}
          >
            <span className="project-orb-core" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="project-orb-title">{project.title}</span>
            <span className="project-orb-preview">
              <img src={project.image} alt="" loading="lazy" />
              <span>{project.tagline}</span>
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <SonarReport
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default TwilightZone;
