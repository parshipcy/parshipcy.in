import { useEffect } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { getProjectBySlug } from '../data/content';

const HOME_TITLE = 'Parship - Software Developer';
const SITE = 'Parship Chowdhury';

function titleForPath(pathname, slug) {
  if (pathname === '/') return HOME_TITLE;
  if (pathname === '/experience') return `Experience | ${SITE}`;
  if (pathname === '/projects') return `Projects | ${SITE}`;
  if (pathname === '/opensource') return `Open Source | ${SITE}`;
  if (pathname.startsWith('/project/')) {
    const item = getProjectBySlug(slug);
    return item ? `${item.title} | ${SITE}` : `404 | ${SITE}`;
  }
  if (pathname === '/resume') return `Resume | ${SITE}`;
  return `404 | ${SITE}`;
}

export function useDocumentTitle() {
  const { pathname } = useLocation();
  const { slug } = useParams();

  useEffect(() => {
    document.title = titleForPath(pathname, slug);
  }, [pathname, slug]);
}
