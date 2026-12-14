import { DESIGN_ITEMS, FILM_PRODUCTIONS, SCRIPT_EXCERPT } from '../../data/creative';
import { Icon } from '../common/Icon';
import { SectionHeading } from '../common/SectionHeading';
import { CreativeBanner } from './CreativeBanner';

const CREATIVE_BADGE_STYLE = { background: 'var(--accent-creative)' };

/**
 * Creative Portfolio View: filmmaking, video productions, script excerpt, and graphic design.
 */
export function CreativeSection({ isHidden, onSwitchView }) {
  return (
    <div id="creativePortfolioView" className={isHidden ? 'view-hidden' : undefined}>
      <CreativeBanner onSwitchView={onSwitchView} />

      <section className="pad-section">
        <SectionHeading
          number="C1"
          title="Filmmaking, Directing & Video Productions"
          badgeStyle={CREATIVE_BADGE_STYLE}
        />
        <div className="cards-grid">
          {FILM_PRODUCTIONS.map((item) => (
            <article key={item.id} className="sketch-card">
              <div>
                <div className="card-top">
                  <h3 className="card-title">{item.title}</h3>
                  <span className="tag-badge creative-badge">{item.badge}</span>
                </div>
                <div className="card-role" style={{ color: 'var(--accent-creative)' }}>
                  {item.role}
                </div>
                <p className="card-desc">{item.description}</p>
              </div>

              {item.links && (
                <div className="link-pills-row">
                  {item.links.map((link) => (
                    <a
                      key={link.label}
                      className="mini-link"
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon id={link.iconId} size="sm" /> {link.label}
                    </a>
                  ))}
                </div>
              )}

              {item.pills && (
                <div className="stack-pills">
                  {item.pills.map((pill) => (
                    <span key={pill} className="pill">
                      {pill}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>

        <h3
          style={{
            marginTop: '18px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.9rem',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <Icon id="ico-file" size="sm" /> {SCRIPT_EXCERPT.heading}
        </h3>
        <div className="script-box">{SCRIPT_EXCERPT.text}</div>
      </section>

      <section className="pad-section">
        <SectionHeading
          number="C2"
          title="Graphic Design, Photo Manipulation & Creative Tools"
          badgeStyle={CREATIVE_BADGE_STYLE}
        />
        <div className="cards-grid">
          {DESIGN_ITEMS.map((item) => (
            <div key={item.title} className="cert-card">
              <div>
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </div>
              {item.link && (
                <a href={item.link} target="_blank" rel="noopener noreferrer">
                  <Icon id="ico-file" size="sm" /> View Certificate →
                </a>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
