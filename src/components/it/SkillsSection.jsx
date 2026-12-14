import { SKILLS_MATRIX } from '../../data/skills';
import { SectionHeading } from '../common/SectionHeading';

/**
 * Section 03: Technical competencies and engineering tools table.
 */
export function SkillsSection() {
  return (
    <section className="pad-section" id="skills">
      <SectionHeading number="03" title="Technical Matrix & Engineering Tools" />
      <div className="table-wrap">
        <table className="sketch-table">
          <thead>
            <tr>
              <th>Domain / Stack</th>
              <th>Competencies &amp; Focus Areas</th>
              <th>Tools &amp; Platforms</th>
            </tr>
          </thead>
          <tbody>
            {SKILLS_MATRIX.map((row) => (
              <tr key={row.domain}>
                <td>
                  <strong>{row.domain}</strong>
                </td>
                <td>{row.competencies}</td>
                <td>{row.tools}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
