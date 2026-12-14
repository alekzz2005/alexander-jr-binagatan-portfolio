import { Icon } from '../common/Icon';

/**
 * Mode switcher bar for toggling between IT, Creative, Both, Dark Mode, and Print views.
 */
export function ModeSwitcher({ viewMode, onSwitchView, theme, onToggleTheme }) {
  const isDark = theme === 'dark';

  return (
    <div className="mode-switcher-bar" role="region" aria-label="Portfolio Mode Switcher">
      <div className="mode-buttons">
        <button
          type="button"
          className={`btn-pad${viewMode === 'it' ? ' active-it' : ''}`}
          id="btnShowIT"
          onClick={() => onSwitchView('it')}
        >
          <Icon id="ico-terminal" /> IT Engineering Portfolio
        </button>
        <button
          type="button"
          className={`btn-pad creative-btn${viewMode === 'creative' ? ' active-creative' : ''}`}
          id="btnShowCreative"
          onClick={() => onSwitchView('creative')}
        >
          <Icon id="ico-film" /> Creative Side: Filmmaking &amp; Graphic Design
        </button>
      </div>
      <div className="mode-buttons">
        <button
          type="button"
          className={`btn-pad ghost-btn${viewMode === 'both' ? ' active-it' : ''}`}
          id="btnShowBoth"
          onClick={() => onSwitchView('both')}
        >
          <Icon id="ico-layers" size="sm" /> View Both Sheets
        </button>
        <button
          type="button"
          className="btn-pad ghost-btn"
          id="btnToggleTheme"
          onClick={onToggleTheme}
          aria-pressed={isDark}
        >
          <Icon id={isDark ? 'ico-sun' : 'ico-moon'} size="sm" />{' '}
          {isDark ? 'Light Mode' : 'Dark Mode'}
        </button>
        <button type="button" className="btn-pad ghost-btn" onClick={() => window.print()}>
          <Icon id="ico-printer" size="sm" /> Print / Save PDF
        </button>
      </div>
    </div>
  );
}
