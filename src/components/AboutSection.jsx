import { CONFIG } from '../data/content';

export function AboutSection() {
  return (
    <section id="about" className="sec band" aria-labelledby="h-about">
      <h2 id="h-about" className="sec-title rv">
        About
      </h2>
      <ul className="about-list">
        {CONFIG.about.map((line) => (
          <li key={line} className="rv">
            {line}
          </li>
        ))}
      </ul>
    </section>
  );
}
