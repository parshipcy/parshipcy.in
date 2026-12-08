import avatarSrc from '../assets/Parship.png';
import { useHomeSectionNav } from '../hooks/useHomeSectionNav';
import { sectionHref } from '../utils/homeSectionNav';

export function TalkCta() {
  const onNavClick = useHomeSectionNav();

  return (
    <section className="talk-cta" aria-label="Let’s talk">
      <p className="talk-cta-copy rv">
        Still reading? That means something clicked. Let’s talk.
      </p>
      <a
        className="talk-cta-btn rv"
        href={sectionHref('mail')}
        onClick={(e) => onNavClick(e, 'mail')}
      >
        <span className="talk-cta-inner">
          <span className="talk-cta-avatar">
            <img src={avatarSrc} alt="" width={20} height={20} />
          </span>
          <span className="talk-cta-plus" aria-hidden="true">
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M5 12h14" />
              <path d="M12 5v14" />
            </svg>
            <span className="talk-cta-you">You</span>
          </span>
          <span className="talk-cta-label">Book a free call</span>
        </span>
        <span className="talk-cta-hi" aria-hidden="true">
          hi
        </span>
      </a>
    </section>
  );
}
