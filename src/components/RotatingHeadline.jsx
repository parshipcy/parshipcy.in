import { useEffect, useState } from 'react';
import { CONFIG } from '../data/content';

const ROLES = CONFIG.headlines?.length
  ? CONFIG.headlines
  : [CONFIG.headline];

export function RotatingHeadline() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState('in');

  useEffect(() => {
    if (ROLES.length < 2) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const hold = window.setTimeout(() => setPhase('out'), 2400);
    return () => window.clearTimeout(hold);
  }, [index]);

  useEffect(() => {
    if (phase !== 'out' || ROLES.length < 2) return undefined;
    const swap = window.setTimeout(() => {
      setIndex((i) => (i + 1) % ROLES.length);
      setPhase('in');
    }, 380);
    return () => window.clearTimeout(swap);
  }, [phase]);

  const longest = ROLES.reduce((a, b) => (a.length >= b.length ? a : b));
  const current = ROLES[index];

  return (
    <p className="headline">
      <span className="sr-only">{ROLES.join(' · ')}</span>
      <span className="headline-slot" aria-hidden="true">
        <span className="headline-sizer">{longest}</span>
        <span key={`${current}-${phase}`} className={`headline-word is-${phase}`}>
          {current}
        </span>
      </span>
    </p>
  );
}
