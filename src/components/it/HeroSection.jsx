import { HERO_DATA } from '../../data/profile';
import { Icon } from '../common/Icon';

/**
 * Hero section with candidate summary, contact strip, and sticky notes card.
 */
export function HeroSection({ onSwitchView }) {
  return (
    <header className="hero-grid">
      <div className="hero-main">
        <span className="hand-note">{HERO_DATA.handNote}</span>
        <h1>{HERO_DATA.name}</h1>
        <div className="role-line">{HERO_DATA.roleLine}</div>
        <p className="hero-summary">{HERO_DATA.summary}</p>
        <div className="contact-strip">
          {HERO_DATA.contacts.map((contact) => (
            <span key={contact.label}>
              <Icon id={contact.iconId} size="sm" />{' '}
              {contact.href ? (
                <a
                  href={contact.href}
                  target={contact.external ? '_blank' : undefined}
                  rel={contact.external ? 'noopener noreferrer' : undefined}
                >
                  {contact.label}
                </a>
              ) : (
                contact.label
              )}
            </span>
          ))}
        </div>
      </div>

      <aside className="sticky-spec" aria-label="Candidate Notes">
        <h2>
          <Icon id="ico-bookmark" size="sm" /> {HERO_DATA.notesHeading}
        </h2>
        <ul className="spec-list">
          {HERO_DATA.notesSpecs.map((spec) => (
            <li key={spec.key}>
              <span className="spec-key">{spec.key}</span>
              <span className="spec-val">{spec.value}</span>
            </li>
          ))}
          <li>
            <span className="spec-key">CREATIVE</span>
            <span className="spec-val">
              <a
                href="#creative"
                onClick={(e) => {
                  e.preventDefault();
                  onSwitchView('creative');
                }}
                style={{ color: 'var(--accent-creative)' }}
              >
                Open Creative Side →
              </a>
            </span>
          </li>
        </ul>
      </aside>
    </header>
  );
}
