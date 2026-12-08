import { getSkillIcon } from '../data/skillIcons';

export function SkillChip({ name, compact = false }) {
  const icon = getSkillIcon(name);
  return (
    <span className={compact ? 'skill-chip skill-chip-sm' : 'skill-chip'}>
      {icon ? (
        <img
          className={icon.invert ? 'skill-logo skill-logo-invert' : 'skill-logo'}
          src={icon.src}
          alt=""
          width={compact ? 11 : 12}
          height={compact ? 11 : 12}
        />
      ) : null}
      {name}
    </span>
  );
}
