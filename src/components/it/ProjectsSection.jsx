import { useState } from 'react';
import { PROJECT_FILTERS, PROJECTS } from '../../data/projects';
import { SectionHeading } from '../common/SectionHeading';
import { ProjectCard } from './ProjectCard';

/**
 * Section 02: Filterable grid of IT engineering projects and systems.
 */
export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  return (
    <section className="pad-section" id="projects">
      <SectionHeading number="02" title="Projects & Systems" />
      <div className="filter-row" role="group" aria-label="Filter projects">
        {PROJECT_FILTERS.map((filter) => (
          <button
            key={filter.id}
            type="button"
            className={`chip-btn${activeCategory === filter.id ? ' active' : ''}`}
            onClick={() => setActiveCategory(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="cards-grid" id="projectsGrid">
        {PROJECTS.map((project) => {
          const isVisible =
            activeCategory === 'all' || project.categories.includes(activeCategory);
          return <ProjectCard key={project.id} project={project} visible={isVisible} />;
        })}
      </div>
    </section>
  );
}
