import { Link } from 'react-router-dom';
import { CONFIG } from '../data/content';
import { Icon } from './Icon';
import { useHomeSectionNav } from '../hooks/useHomeSectionNav';
import { sectionHref } from '../utils/homeSectionNav';

export function ConnectSection() {
  const onNavClick = useHomeSectionNav();
  const github = CONFIG.socials.find((s) => s.id === 'github');
  const linkedin = CONFIG.socials.find((s) => s.id === 'linkedin');

  return (
    <section id="connect" className="sec band" aria-labelledby="h-connect">
      <h2 id="h-connect" className="sec-title rv">
        Connect
      </h2>
      <ul className="connect-pills rv">
        <li>
          <Link className="pill pill-solid" to="/resume">
            <Icon name="file" />
            Resume
          </Link>
        </li>
        <li>
          <a
            className="pill pill-solid"
            href={sectionHref('mail')}
            onClick={(e) => onNavClick(e, 'mail')}
          >
            <Icon name="send" />
            Contact
          </a>
        </li>
        {github ? (
          <li>
            <a
              className="pill pill-solid"
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="github" />
              GitHub
            </a>
          </li>
        ) : null}
        {linkedin ? (
          <li>
            <a
              className="pill pill-solid"
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="linkedin" />
              LinkedIn
            </a>
          </li>
        ) : null}
        <li>
          <a className="pill pill-solid" href={`mailto:${CONFIG.email}`}>
            <Icon name="mail" />
            Email
          </a>
        </li>
      </ul>
    </section>
  );
}
