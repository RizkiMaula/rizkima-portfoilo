import { Link, useParams } from 'react-router';
import ProjectLinks from '../components/ui/ProjectLinks';
import ProjectShot from '../components/ui/ProjectShot';
import { findProject } from '../data/projects';
import useDocumentTitle from '../hooks/useDocumentTitle';
import NotFoundPage from './NotFoundPage';

const ProjectPage = () => {
  const { slug } = useParams();
  const project = findProject(slug);
  useDocumentTitle(project ? `${project.title} by Rizki Maulana` : 'Page not found');

  if (!project) return <NotFoundPage />;

  return (
    <article className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
      <Link to="/#projects" className="font-semibold text-accent underline underline-offset-4">
        All projects
      </Link>
      <h1 className="mt-8 text-4xl font-extrabold tracking-tight md:text-6xl">{project.title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{project.summary}</p>
      <ProjectShot project={project} className="mt-10 px-5 pt-5 sm:px-16 sm:pt-16" />
      <div className="mt-12 grid gap-10 md:grid-cols-[1.7fr_1fr]">
        <div>
          <h2 className="text-2xl font-bold">What it does</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-lg marker:text-accent">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-bold">Built with</h2>
          <p className="mt-4 mb-6 text-lg">{project.stack.join(', ')}</p>
          <ProjectLinks demoUrl={project.demoUrl} repoUrl={project.repoUrl} />
        </div>
      </div>
    </article>
  );
};

export default ProjectPage;
