import appleMusicLogo from '../assets/apple-music.png';
import { CONFIG } from '../data/content';
import { useLanyardListening } from '../hooks/useLanyardListening';
import { Avatar } from './Avatar';
import { Icon } from './Icon';
import { RotatingHeadline } from './RotatingHeadline';
export function Hero() {
  const { live, track } = useLanyardListening(CONFIG.discordId);
  const mailto = `mailto:${CONFIG.email}`;

  return (
    <section id="home" className="hero" aria-labelledby="name">
      <div className="hero-profile">
        <Avatar />
        <div className="hero-copy">
          <h1 id="name">{CONFIG.name}</h1>
          <RotatingHeadline />
          <div className="hero-pills">
            <a className="pill pill-solid" href={mailto}>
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
      <p className="listening" hidden={!track}>
        {track ? (
          <>
            <span className="listen-logo">
              <img
                src={appleMusicLogo}
                alt=""
                width={16}
                height={16}
                decoding="async"
              />
            </span>
            {live ? <span className="listen-live" aria-hidden="true" /> : null}
            <span>
              {live ? 'Now playing' : 'Last played'} - {track.song}
              {track.artist ? ` · ${track.artist}` : ''}
            </span>
          </>
        ) : null}
      </p>
    </section>
  );
}
