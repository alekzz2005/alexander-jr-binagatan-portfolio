import { PROFILE_META } from '../../data/profile';
import { Icon } from '../common/Icon';

/**
 * Top metadata strip displaying the edition pill, primary track, and theme toggle.
 */
export function TopBar({ theme, onToggleTheme }) {
  const isDark = theme === 'dark';

  return (
    <div className="pad-topbar">
      <div>
        <span className="pad-tab-pill">{PROFILE_META.editionPill}</span>
      </div>
      <div className="pad-topbar-right">
        <span>
          {PROFILE_META.primaryTrackLabel} <strong>{PROFILE_META.primaryTrackValue}</strong>
        </span>
        <button
          type="button"
          className="theme-toggle-btn"
          id="btnToggleTheme"
          onClick={onToggleTheme}
          aria-pressed={isDark}
          title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          <Icon id={isDark ? 'ico-sun' : 'ico-moon'} size="sm" />{' '}
          {isDark ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>
    </div>
  );
}
