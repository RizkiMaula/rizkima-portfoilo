import { Link } from 'react-router';
import { featuredProjects, otherProjects } from '../../data/projects';
import ProjectLinks from '../ui/ProjectLinks';
import ProjectShot from '../ui/ProjectShot';

const Projects = () => (
  <section id="projects" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20 sm:px-8 md:py-28">
    <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">Projects</h2>

    <div className="mt-12 space-y-20">
      {featuredProjects.map((project) => (
        <article key={project.slug} className="grid gap-x-12 gap-y-6 lg:grid-cols-[1.7fr_1fr]">
          <ProjectShot project={project} className="px-5 pt-5 sm:px-12 sm:pt-12" />
          <div className="self-end">
            <h3 className="text-3xl font-bold">
              <Link
                to={`/projects/${project.slug}`}
                className="underline decoration-line decoration-2 underline-offset-4 hover:decoration-accent"
              >
                {project.title}
              </Link>
            </h3>
            <p className="mt-3 leading-relaxed">{project.summary}</p>
            <p className="mt-3 text-muted">Built with {project.stack.join(', ')}</p>
            <div className="mt-6">
              <ProjectLinks demoUrl={project.demoUrl} repoUrl={project.repoUrl} />
            </div>
          </div>
        </article>
      ))}
    </div>

    <h3 className="mt-24 text-2xl font-bold">Smaller projects</h3>
    <ul className="mt-6 border-t border-line">
      {otherProjects.map((project) => (
        <li
          key={project.slug}
          className="grid gap-x-8 gap-y-1 border-b border-line py-5 md:grid-cols-[15rem_1fr]"
        >
          <Link
            to={`/projects/${project.slug}`}
            className="justify-self-start font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-accent"
          >
            {project.title}
          </Link>
          <p className="text-muted">{project.summary}</p>
        </li>
      ))}
    </ul>
  </section>
);

export default Projects;
