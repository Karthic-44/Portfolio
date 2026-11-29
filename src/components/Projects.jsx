import ProjectCard from './ProjectCard';
import { projects } from '../data/profile';

export default function Projects() {
  return (
    <div className="grid">
      {projects.map((project) => (
        <ProjectCard key={project.title} {...project} />
      ))}
    </div>
  );
}
