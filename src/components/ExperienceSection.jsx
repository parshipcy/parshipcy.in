import { Link } from 'react-router-dom';
import { SectionHead } from './SectionHead';

export function ExpItem({ e, showDetails = false }) {
  const kind = e.type || e.program;
  const meta = [
    e.role,
    e.location && `${e.location}${e.duration ? ` - ${e.duration}` : ''}`,
  ]
    .filter(Boolean)
    .join(' • ');

  return (
    <article className="exp rv">
      <div className="exp-main">
        {e.logo ? (
          <img className="exp-logo" src={e.logo} alt="" width={40} height={40} />
        ) : null}
        <div className="exp-copy">
          <h3>{e.company}</h3>
          <p className="exp-sub">{meta || sub}</p>
        </div>
        <div className="meta">{e.period.replace(/–/g, '-')}</div>
      </div>
      {showDetails ? (
        <div className="exp-detail">
          {e.program && e.program !== kind ? (
            <p className="program">{e.program}</p>
          ) : null}
          {e.description ? <p className="desc">{e.description}</p> : null}
          {e.url ? (
            <a
              className="exp-drop-link"
              href={e.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              View program
            </a>
          ) : null}
          {e.highlights?.length ? (
            <ul className="exp-highlights">
              {e.highlights.map((item) => {
                if (typeof item === 'string') {
                  return <li key={item}>{item}</li>;
                }
                return (
                  <li key={item.href || item.text}>
                    {item.text ? `${item.text} ` : null}
                    {item.href ? (
                      <a
                        className="exp-hl-link"
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.linkLabel || 'Link'}
                      </a>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

export function ExperienceSection({ items }) {
  return (
    <section id="work" className="sec band" aria-labelledby="h-work">
      <SectionHead id="h-work" title="Experience" to="/experience" label="View all" />
      <div>
        {items.map((e) => (
          <Link
            key={e.company + e.period}
            className="exp-link"
            to="/experience"
          >
            <ExpItem e={e} />
          </Link>
        ))}
      </div>
    </section>
  );
}
