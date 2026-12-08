import { Link } from 'react-router-dom';
import { projectSlug } from '../data/content';
import { saveHomeScroll } from '../utils/homeScroll';
import { Icon } from './Icon';
import { SectionHead } from './SectionHead';
import { SkillChip } from './SkillChip';

export function ProjectItem({ item }) {
  const tags = item.tags?.length
    ? item.tags
    : String(item.highlights?.[0] || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

  return (
    <article className="proj-card rv">
      <Link
        className="proj-card-link"
        to={`/project/${projectSlug(item)}`}
        onClick={() => saveHomeScroll()}
      >
        {item.image ? (
          <div className="proj-thumb">
            <img className="proj-card-img" src={item.image} alt="" />
          </div>
        ) : null}
      </Link>
      <div className="proj-card-copy">
        <div className="proj-card-head">
          <h3>
            <Link to={`/project/${projectSlug(item)}`}>{item.title}</Link>
          </h3>
          <div className="proj-actions">
            {item.live ? (
              <a
                className="pill pill-mini"
                href={item.live}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="live" />
                Live
              </a>
            ) : null}
            {item.url ? (
              <a
                className="pill pill-mini"
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="github" />
                Code
              </a>
            ) : null}
          </div>
        </div>
        {item.description ? <p className="desc">{item.description}</p> : null}
        {tags.length ? (
          <ul className="proj-tags">
            {tags.map((tag) => (
              <li key={tag}>
                <SkillChip name={tag} compact />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}

export function ProjectSection({ items, visible }) {
  const n = visible ?? items.length;
  const shown = items.slice(0, n);

  return (
    <section id="projects" className="sec band" aria-labelledby="h-projects">
      <SectionHead
        id="h-projects"
        title="Projects"
        to="/projects"
        label="See all projects"
      />
      <div className="proj-grid">
        {shown.map((item) => (
          <ProjectItem key={item.title} item={item} />
        ))}
      </div>
    </section>
  );
}
