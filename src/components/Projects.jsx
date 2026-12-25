// Projects.jsx

import ProjectCard from "./ProjectCard";
import { projects } from "../../constants";


const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-black text-white py-16 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-16"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-10 sm:mb-16">
          <p className="text-white/30 hover:text-white-100 uppercase tracking-[0.25em] sm:tracking-[0.3em] text-xs sm:text-sm mb-4">
           Work
          </p>

          <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold projectheading">
            Featured Projects
          </h1>
        </div>

        {/* MAP PROJECTS */}
        <div className="space-y-10 sm:space-y-16 max-w-full">

          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              type={project.type}
              tech={project.tech}
              image={project.image}
              githubLink={project.githubLink}
              projectLink={project.projectLink}
            />
          ))}

        </div>
      </div>
    </section>
  );
};

export default Projects;