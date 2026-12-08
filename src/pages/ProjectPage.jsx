import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Layout } from '../components/Layout';
import { SkillChip } from '../components/SkillChip';
import { getProjectBySlug } from '../data/content';
import { usePageObservers } from '../hooks/usePageObservers';
import { ErrorPage } from './ErrorPage';

export function ProjectPage() {
  const { slug } = useParams();
  const item = getProjectBySlug(slug);
  const mainRef = useRef(null);
  usePageObservers(mainRef);

  if (!item) {
    return <ErrorPage />;
  }

  return (
    <Layout>
      <main className="wrap page" ref={mainRef}>
        <header className="page-head rv">
          <Link className="page-back" to="/projects">
            <Icon name="arrowLeft" />
            All projects
          </Link>
          <h1 className="page-title">{item.title}</h1>
          <p className="proj-detail-meta">
            {[item.kind, item.period].filter(Boolean).join(' · ')}
          </p>
        </header>
        {item.image ? (
          <img className="proj-detail-img rv" src={item.image} alt="" />
        ) : null}
        {item.about ? <p className="proj-detail-about rv">{item.about}</p> : null}
        {item.tags?.length ? (
          <div className="proj-detail-tech rv">
            <span className="proj-tech-label">Technologies used</span>
            <ul className="proj-tags">
              {item.tags.map((tag) => (
                <li key={tag}>
                  <SkillChip name={tag} compact />
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {item.highlights?.length ? (
          <ul className="exp-highlights proj-detail-list rv">
            {item.highlights.slice(item.tags?.length ? 1 : 0).map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        ) : null}
        {item.url ? (
          <a
            className="proj-detail-gh rv"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            View on GitHub
            <Icon name="arrowUpRight" />
          </a>
        ) : null}
      </main>
    </Layout>
  );
}
