import { NavLink } from 'react-router-dom';
import { Icon } from './Icon';
import { toggleTheme } from '../utils/themeTransition';

export function Nav({ onPaletteOpen }) {
  return (
    <header className="nav">
      <div className="nav-in">
        <nav aria-label="Primary" className="nav-links">
          <NavLink to="/experience" data-nav="work">
            Experience
          </NavLink>
          <NavLink to="/projects" data-nav="projects">
            Projects
          </NavLink>
          <NavLink to="/opensource" data-nav="opensource">
            Open Source
          </NavLink>
        </nav>
        <div className="nav-end">
          <button
            type="button"
            className="kbd-btn tip"
            data-tip="Open command palette"
            aria-label="Open command palette"
            aria-haspopup="dialog"
            onClick={onPaletteOpen}
          >
            <Icon name="search" />
            <span className="keys">
              <kbd id="mod-key">Ctrl</kbd>
              <kbd>K</kbd>
            </span>
          </button>
          <span className="nav-split" aria-hidden="true" />
          <button
            type="button"
            className="icon-btn tip"
            id="theme-toggle"
            data-tip="Toggle theme"
            aria-label="Toggle theme"
            onClick={toggleTheme}
          >
            <span className="i-sun">
              <Icon name="sun" />
            </span>
            <span className="i-moon">
              <Icon name="moon" />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
