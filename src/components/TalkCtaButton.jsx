import avatarSrc from '../assets/Parship.png';
import { CONFIG } from '../data/content';

export function TalkCtaButton({ className = '' }) {
  return (
    <a
      className={`talk-cta-btn${className ? ` ${className}` : ''}`}
      href={CONFIG.calUrl}
      target="_blank"
      rel="noopener noreferrer"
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
    </a>
  );
}