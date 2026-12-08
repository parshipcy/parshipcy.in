import { useLayoutEffect } from 'react';
import { CONFIG } from '../data/content';

export function ResumeRedirect() {
  useLayoutEffect(() => {
    window.location.replace(CONFIG.resumeUrl);
  }, []);

  return null;
}