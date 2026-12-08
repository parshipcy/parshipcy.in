import { useRef } from 'react';
import { AboutSection } from '../components/AboutSection';
import { ConnectSection } from '../components/ConnectSection';
import { ExperienceSection } from '../components/ExperienceSection';
import { Hero } from '../components/Hero';
import { HeroBanner } from '../components/HeroBanner';
import { Layout } from '../components/Layout';
import { MailSection } from '../components/MailSection';
import { OpenSourceSection } from '../components/OpenSourceSection';
import { ProjectSection } from '../components/ProjectSection';
import { SkillsSection } from '../components/SkillsSection';
import { TalkCta } from '../components/TalkCta';
import { CONFIG, EXPERIENCE, PROJECTS, VISIBLE } from '../data/content';
import { useHomeScrollRestore } from '../hooks/useHomeScrollRestore';
import { usePageObservers } from '../hooks/usePageObservers';
import { useScrollToFromLocation } from '../hooks/useScrollToFromLocation';

export function HomePage() {
  const mainRef = useRef(null);
  usePageObservers(mainRef);
  useScrollToFromLocation();
  useHomeScrollRestore();

  return (
    <Layout>
      <main className="wrap" ref={mainRef}>
        <HeroBanner />
        <Hero />
        <AboutSection />
        <ConnectSection />
        <ExperienceSection items={EXPERIENCE} />
        <OpenSourceSection />
        <ProjectSection items={PROJECTS} visible={VISIBLE.projects} />
        <SkillsSection />
        <MailSection />
        <TalkCta />
        <figure className="quote quote--scene rv">
          <div className="quote-body">
            <span className="qmark" aria-hidden="true">
              &ldquo;
            </span>
            <blockquote>
              <p>&quot;{CONFIG.quote.text}&quot;</p>
            </blockquote>
            <figcaption>{CONFIG.quote.by}</figcaption>
          </div>
        </figure>
      </main>
    </Layout>
  );
}
