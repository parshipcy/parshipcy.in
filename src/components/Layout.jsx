import { useState } from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { useScrollToTop } from '../hooks/useScrollToTop';
import { CommandPalette, useModKeyLabel } from './CommandPalette';
import { CursorGhost } from './CursorGhost';
import { Footer } from './Footer';
import { Nav } from './Nav';

export function Layout({ children }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  useModKeyLabel();
  useSmoothScroll();
  useScrollToTop();
  useDocumentTitle();

  return (
    <>
      <a className="skip" href="/">
        Skip to content
      </a>
      <div className="site-shell">
        <div className="site-frame">
          <Nav onPaletteOpen={() => setPaletteOpen(true)} />
          {children}
          <Footer />
        </div>
      </div>
      <CursorGhost />
      <CommandPalette
        open={paletteOpen}
        onOpen={() => setPaletteOpen(true)}
        onClose={() => setPaletteOpen(false)}
      />
    </>
  );
}
