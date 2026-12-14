import { PROFILE_META } from '../../data/profile';

/**
 * Bottom sheet footer with author name and back-to-top link.
 */
export function Footer() {
  return (
    <footer className="pad-footer">
      <div>
        <strong>{PROFILE_META.footerName}</strong> • {PROFILE_META.footerSuffix}
      </div>
      <div>
        <a
          href="#top"
          style={{ color: 'var(--accent-blue)', textDecoration: 'none', fontWeight: 700 }}
        >
          ↑ Back to Top
        </a>
      </div>
    </footer>
  );
}
