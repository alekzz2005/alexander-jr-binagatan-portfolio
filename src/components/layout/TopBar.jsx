import { PROFILE_META } from '../../data/profile';

/**
 * Top metadata strip displaying the edition pill and primary track.
 */
export function TopBar() {
  return (
    <div className="pad-topbar">
      <div>
        <span className="pad-tab-pill">{PROFILE_META.editionPill}</span>
      </div>
      <div>
        <span>
          {PROFILE_META.primaryTrackLabel} <strong>{PROFILE_META.primaryTrackValue}</strong>
        </span>
      </div>
    </div>
  );
}
