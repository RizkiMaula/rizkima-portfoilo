import type { Project } from '../../types';

interface ProjectShotProps {
  project: Pick<Project, 'title' | 'image' | 'color'>;
  className?: string;
}

/** A screenshot on a field of the project's own color. */
const ProjectShot = ({ project, className = '' }: ProjectShotProps) => (
  <div className={className} style={{ backgroundColor: project.color }}>
    <img
      src={project.image}
      alt={`Screenshot of ${project.title}`}
      width={1346}
      height={650}
      className="aspect-[2/1] h-auto w-full object-cover object-top"
    />
  </div>
);

export default ProjectShot;
