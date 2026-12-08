import { CONFIG } from '../data/content';
import { Icon } from './Icon';
export function ConnectSection() {
  const github = CONFIG.socials.find((s) => s.id === 'github');
  const linkedin = CONFIG.socials.find((s) => s.id === 'linkedin');

  return (
    <section id="connect" className="sec band" aria-labelledby="h-connect">
      <h2 id="h-connect" className="sec-title rv">
        Connect
      </h2>
      <ul className="connect-pills rv">
        <li>
          <a
            className="pill pill-solid"
            href={CONFIG.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="file" />
            Resume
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
