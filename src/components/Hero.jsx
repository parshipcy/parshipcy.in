import { CONFIG } from '../data/content';
import { Avatar } from './Avatar';
import { Icon } from './Icon';
import { RotatingHeadline } from './RotatingHeadline';
export function Hero() {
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
            <a className="pill pill-solid" href={mailto}>
              <Icon name="mail" />
              Send an email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
