import type { Project } from '../../types';
import ButtonLink from './ButtonLink';

type ProjectLinksProps = Pick<Project, 'demoUrl' | 'repoUrl'>;

const ProjectLinks = ({ demoUrl, repoUrl }: ProjectLinksProps) => (
  <div className="flex flex-wrap gap-3">
    {demoUrl && (
      <ButtonLink href={demoUrl} target="_blank" rel="noreferrer">
        Open site
      </ButtonLink>
    )}
    <ButtonLink href={repoUrl} target="_blank" rel="noreferrer" variant="outline">
      View code
    </ButtonLink>
  </div>
);

export default ProjectLinks;
