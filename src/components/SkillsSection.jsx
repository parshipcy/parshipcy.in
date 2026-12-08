import { SKILLS } from '../data/content';
import { SkillChip } from './SkillChip';
import { SectionHead } from './SectionHead';

export function SkillsSection() {
  return (
    <section id="skills" className="sec band" aria-labelledby="h-skills">
      <SectionHead id="h-skills" title="Skills" />
      <ul className="skill-row rv">
        {SKILLS.map((skill) => (
          <li key={skill.name}>
            <SkillChip name={skill.name} />
          </li>
        ))}
      </ul>
    </section>
  );
}
