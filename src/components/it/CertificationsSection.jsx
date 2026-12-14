import { useState } from 'react';
import { CERTIFICATION_CLUSTERS } from '../../data/certifications';
import { Icon } from '../common/Icon';
import { SectionHeading } from '../common/SectionHeading';

const TOTAL_CERTIFICATIONS = CERTIFICATION_CLUSTERS.reduce(
  (sum, cluster) => sum + cluster.items.length,
  0
);

/**
 * Section 04: Honors, awards, and technical certifications clustered by field category.
 */
export function CertificationsSection() {
  const [activeCluster, setActiveCluster] = useState('all');

  const visibleClusters =
    activeCluster === 'all'
      ? CERTIFICATION_CLUSTERS
      : CERTIFICATION_CLUSTERS.filter((cluster) => cluster.id === activeCluster);

  return (
    <section className="pad-section" id="certifications">
      <SectionHeading number="04" title="Honors, Awards & Certifications" />

      <div className="filter-row" role="group" aria-label="Filter certifications by category">
        <button
          type="button"
          className={`chip-btn${activeCluster === 'all' ? ' active' : ''}`}
          onClick={() => setActiveCluster('all')}
        >
          All ({TOTAL_CERTIFICATIONS})
        </button>
        {CERTIFICATION_CLUSTERS.map((cluster) => (
          <button
            key={cluster.id}
            type="button"
            className={`chip-btn${activeCluster === cluster.id ? ' active' : ''}`}
            onClick={() => setActiveCluster(cluster.id)}
          >
            {cluster.label} ({cluster.items.length})
          </button>
        ))}
      </div>

      <div className="cert-clusters">
        {visibleClusters.map((cluster) => (
          <div key={cluster.id} className="cert-cluster">
            <div className="cert-cluster-header">
              <h3 className="cert-cluster-title">
                <Icon id="ico-award" size="sm" /> {cluster.title}
              </h3>
              <span className="cert-cluster-count">
                {cluster.items.length} {cluster.items.length === 1 ? 'entry' : 'entries'}
              </span>
            </div>

            <div className="cert-grid">
              {cluster.items.map((cert) => (
                <div key={`${cert.year}-${cert.title}`} className="cert-card">
                  <div>
                    <span className="cert-year">{cert.year}</span>
                    <strong>{cert.title}</strong>
                    <span>{cert.description}</span>
                  </div>
                  {cert.link && (
                    <a href={cert.link} target="_blank" rel="noopener noreferrer">
                      <Icon id="ico-file" size="sm" /> {cert.linkLabel || 'View Certificate →'}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
