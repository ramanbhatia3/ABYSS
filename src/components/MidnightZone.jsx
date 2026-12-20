import { motion, useReducedMotion } from "motion/react";
import { skillGroups } from "../data/portfolio";

const MidnightZone = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="midnight"
      className="midnight-zone"
      aria-labelledby="midnight-title"
    >
      <div className="midnight-heading">
        <p className="zone-kicker">4,000 M / MIDNIGHT ZONE</p>
        <h2 id="midnight-title">Technical skills.</h2>
        <p>
          Languages, frameworks, databases, tools, and computer science
          fundamentals.
        </p>
      </div>

      <div className="midnight-skills-grid">
        {skillGroups.map((group) => (
          <motion.div
            key={group.id}
            className="midnight-skill-group"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.35 }}
          >
            <h3>{group.label}</h3>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill} className="midnight-skill">
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default MidnightZone;
