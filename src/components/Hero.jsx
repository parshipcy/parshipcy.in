import { CONFIG } from '../data/content';
import { Avatar } from './Avatar';
import { Icon } from './Icon';
import { RotatingHeadline } from './RotatingHeadline';

export function Hero() {
  const github = CONFIG.socials.find((s) => s.id === 'github');
  const linkedin = CONFIG.socials.find((s) => s.id === 'linkedin');
  const mailto = `mailto:${CONFIG.email}`;

  return (
    <section id="home" className="hero" aria-labelledby="name">
      <div className="hero-profile">
        <Avatar />
        <div className="hero-copy">
          <h1 id="name">{CONFIG.name}</h1>
          <RotatingHeadline />
          <div className="hero-pills">
            <a
              className="pill pill-solid"
              href={CONFIG.calUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="cal" />
              Book a free call
            </a>
            <a
              className="pill pill-solid"
              href={CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="file" />
              Resume
            </a>
            {github ? (
              <a
                className="hero-social"
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Icon name="github" />
              </a>
            ) : null}
            {linkedin ? (
              <a
                className="hero-social"
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Icon name="linkedin" />
              </a>
            ) : null}
            <a className="hero-social" href={mailto} aria-label="Email">
              <Icon name="mail" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
