import { Link } from "react-router-dom";
import ProjectCard from "./ProjectCard";
import { projectsList } from "../data/projects";

const Projects = () => {
  return (
    <section id="projects" className="mt-8">
      <p className="text-xs font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-widest mb-6">
        Featured Projects
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12">
        {projectsList.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="mt-12 flex items-center justify-center">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-medium border border-black/10 dark:border-white/10 text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-[#1a1a1a] shadow-sm hover:-translate-y-0.5 transition-all duration-300"
        >
          View All Projects →
        </Link>
      </div>
    </section>
  );
};

export default Projects;