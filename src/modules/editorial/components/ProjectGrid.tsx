import type { Project } from "../libs/core";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="animate-rise grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {projects.map((project, index) => (
        <ProjectCard
          key={project.slug}
          project={project}
          featured={index === 0}
        />
      ))}
    </div>
  );
}
