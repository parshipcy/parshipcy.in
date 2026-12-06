import { Link } from 'react-router-dom';
import { projectSlug } from '../data/content';
import { SectionHead } from './SectionHead';

export function ProjectItem({ item, compact = false }) {
  return (
    <article className={compact ? 'proj-card proj-card--row rv' : 'proj-card rv'}>
      <Link className="proj-card-link" to={`/project/${projectSlug(item)}`}>
        {item.image ? (
          <img className="proj-card-img" src={item.image} alt="" />
        ) : null}
        <div className="proj-card-copy">
          <h3>{item.title}</h3>
          {item.description ? <p className="desc">{item.description}</p> : null}
        </div>
      </Link>
    </article>
  );
}

export function ProjectSection({ items, visible }) {
  const n = visible ?? items.length;
  const shown = items.slice(0, n);

  return (
    <section id="projects" className="sec project-sec" aria-labelledby="h-projects">
      <SectionHead id="h-projects" title="Projects" to="/projects" />
      <div className="proj-scroller">
        {shown.map((item) => (
          <ProjectItem key={item.title} item={item} />
        ))}
      </div>
    </section>
  );
}
