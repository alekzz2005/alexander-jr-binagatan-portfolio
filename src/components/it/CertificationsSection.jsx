import { CERTIFICATIONS } from '../../data/certifications';
import { Icon } from '../common/Icon';
import { SectionHeading } from '../common/SectionHeading';

/**
 * Section 04: Honors, academic awards, and technical certifications.
 */
export function CertificationsSection() {
  return (
    <section className="pad-section" id="certifications">
      <SectionHeading number="04" title="Honors, Awards & Certifications" />
      <div className="cert-grid">
        {CERTIFICATIONS.map((cert) => (
          <div key={`${cert.year}-${cert.title}`} className="cert-card">
            <div>
              <span className="cert-year">{cert.year}</span>
              <strong>{cert.title}</strong>
              <span>{cert.description}</span>
            </div>
            {cert.link && (
              <a href={cert.link} target="_blank" rel="noopener noreferrer">
                <Icon id="ico-file" size="sm" /> View Certificate →
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
