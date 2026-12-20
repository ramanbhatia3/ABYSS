import { FiGithub, FiExternalLink, FiFileText } from "react-icons/fi";
import { Link } from "react-router-dom";
import SkillItem from "./SkillItem";

/**
 * Shared project card rendered in Featured Projects and All Projects grids.
 */
const ProjectCard = ({ project }) => (
  <div className="flex flex-col group">
    <div className="w-full transition-transform duration-300 hover:-translate-y-1 mb-4">
      <img
        src={project.image}
        alt={`${project.title} Preview`}
        width={1280}
        height={720}
        loading="lazy"
        className="w-full aspect-video object-cover block opacity-90 hover:opacity-100 transition-opacity rounded-sm"
      />
    </div>

    <div className="flex flex-col flex-grow">
      <div className="flex items-center justify-between gap-3 mb-3">
        <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
          {project.title}
        </h3>
        <div className="flex items-center gap-4 shrink-0 text-neutral-500 dark:text-neutral-400">
          <Link
            to={`/projects/${project.id}`}
            aria-label="Read Article"
            className="hover:text-neutral-900 dark:hover:text-neutral-100 hover:-translate-y-0.5 transition-all duration-300"
          >
            <FiFileText size={18} />
          </Link>
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noreferrer"
              aria-label="Live Demo"
              className="hover:text-neutral-900 dark:hover:text-neutral-100 hover:-translate-y-0.5 transition-all duration-300"
            >
              <FiExternalLink size={18} />
            </a>
          )}
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Repository"
              className="hover:text-neutral-900 dark:hover:text-neutral-100 hover:-translate-y-0.5 transition-all duration-300"
            >
              <FiGithub size={18} />
            </a>
          )}
        </div>
      </div>

      <p className="text-[13px] font-medium text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6 line-clamp-5">
        {project.description}
      </p>

      <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2">
        {project.skills.map((skill) => (
          <SkillItem
            key={skill.name}
            color={skill.color}
            colorClass={skill.colorClass}
            name={skill.name}
          />
        ))}
      </div>
    </div>
  </div>
);

export default ProjectCard;
