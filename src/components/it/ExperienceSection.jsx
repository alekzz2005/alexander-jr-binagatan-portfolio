import { EXPERIENCE_ITEMS } from '../../data/experience';
import { SectionHeading } from '../common/SectionHeading';

/**
 * Section 01: Experience and practical training timeline.
 */
export function ExperienceSection() {
  return (
    <section className="pad-section" id="experience">
      <SectionHeading number="01" title="Experience & Training" />
      <div className="exp-list">
        {EXPERIENCE_ITEMS.map((item) => (
          <article key={item.id} className="exp-item">
            <div className="exp-header">
              <span className="exp-title">{item.title}</span>
              <span className="exp-meta">{item.meta}</span>
            </div>
            <ul>
              {item.bullets.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
