import { Link } from "react-router-dom";
import ProjectCard from "./ProjectCard";
import { projectsList } from "../data/projects";

const AllProjects = () => {
  return (
    <main id="main-content" tabIndex={-1}>
      <section id="projects" className="mt-4 sm:mt-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-100 tracking-tight mb-6">
          All Projects
        </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12">
        {projectsList.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="mt-12 flex items-center justify-center">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-medium border border-black/10 dark:border-white/10 text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-[#1a1a1a] shadow-sm hover:-translate-y-0.5 transition-all duration-300"
        >
          ← Back to Home
        </Link>
      </div>
      </section>
    </main>
  );
};

export default AllProjects;