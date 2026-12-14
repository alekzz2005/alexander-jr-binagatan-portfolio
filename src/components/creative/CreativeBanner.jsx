import { CREATIVE_BANNER } from '../../data/creative';
import { Icon } from '../common/Icon';

/**
 * Creative sheet banner with overview and return button to the IT portfolio.
 */
export function CreativeBanner({ onSwitchView }) {
  return (
    <div className="creative-banner" id="creative">
      <span className="hand-note" style={{ color: 'var(--accent-creative)' }}>
        {CREATIVE_BANNER.handNote}
      </span>
      <h2>
        <Icon id="ico-film" /> {CREATIVE_BANNER.heading}
      </h2>
      <p style={{ margin: '0 0 12px', fontSize: '0.93rem' }}>{CREATIVE_BANNER.summary}</p>
      <button
        type="button"
        className="btn-pad active-it"
        onClick={() => onSwitchView('it')}
      >
        {CREATIVE_BANNER.backButtonLabel}
      </button>
    </div>
  );
}
