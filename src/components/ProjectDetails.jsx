import { useParams, Link } from "react-router-dom";
import { FiGithub, FiExternalLink, FiCheckCircle } from "react-icons/fi";
import { projectsList } from "../data/projects";

const ProjectDetails = () => {
  const { id } = useParams();
  const project = projectsList.find((item) => item.id === id);

  if (!project) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center mt-4 sm:mt-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-100 tracking-tight mb-6">
          Project Not Found
        </h1>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-medium border border-black/10 dark:border-white/10 text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-[#1a1a1a] shadow-sm hover:-translate-y-0.5 transition-all duration-300"
        >
          ← Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col mt-4 sm:mt-8">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-100 tracking-tight mb-3">
          {project.detailTitle ?? project.title}
        </h1>
        <p className="text-base font-medium text-neutral-500 dark:text-neutral-400">
          {project.tagline}
        </p>
      </div>

      <div className="w-full mb-8">
        <img
          src={project.image}
          alt={project.title}
          className="w-full block rounded-sm"
        />
      </div>

      <div className="flex flex-wrap gap-3 mb-8 pb-8 border-b border-black/10 dark:border-white/10">
        {project.liveLink && (
          <a
            href={project.liveLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-bold border border-transparent bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 hover:opacity-90 shadow-sm hover:-translate-y-0.5 transition-all duration-300"
          >
            <FiExternalLink size={16} /> Live Demo
          </a>
        )}
        {project.githubLink && (
          <a
            href={project.githubLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-bold border border-black/10 dark:border-white/10 text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-[#1a1a1a] shadow-sm hover:-translate-y-0.5 transition-all duration-300"
          >
            <FiGithub size={16} /> Source Code
          </a>
        )}
      </div>

      <article>
        <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
          Overview
        </h2>
        <p className="text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400 mb-10">
          {project.overview}
        </p>

        <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
          Key Features
        </h2>
        <div className="flex flex-col gap-5 mb-10">
          {project.features.map((feature) => (
            <div key={feature.title} className="flex items-start gap-3">
              <FiCheckCircle className="text-green-500 mt-1 shrink-0" size={16} />
              <div>
                <strong className="text-[15px] text-neutral-900 dark:text-neutral-100 block mb-0.5">
                  {feature.title}
                </strong>
                <span className="text-[14px] text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {feature.desc}
                </span>
              </div>
            </div>
          ))}
        </div>

        <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
          Tech Stack
        </h2>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 bg-neutral-100 dark:bg-[#1a1a1a] border border-black/10 dark:border-white/10 rounded-md text-[10px] font-bold uppercase tracking-widest text-neutral-600 dark:text-neutral-400"
            >
              {tech}
            </span>
          ))}
        </div>
      </article>

      <div className="mt-12 flex justify-center">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-medium border border-black/10 dark:border-white/10 text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-[#1a1a1a] shadow-sm hover:-translate-y-0.5 transition-all duration-300"
        >
          ← Back to Projects
        </Link>
      </div>
    </div>
  );
};

export default ProjectDetails;