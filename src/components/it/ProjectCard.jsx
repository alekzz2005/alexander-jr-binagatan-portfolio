import { Icon } from '../common/Icon';

/**
 * Reusable project card supporting featured styling, optional links, and category metadata.
 */
export function ProjectCard({ project, visible }) {
  const cardClassName = `sketch-card${project.featured ? ' featured-card' : ''}`;
  const badgeClassName =
    project.badgeVariant === 'role' ? 'tag-badge role-badge' : 'tag-badge';

  return (
    <article
      className={cardClassName}
      data-cats={project.categories.join(' ')}
      style={visible ? undefined : { display: 'none' }}
    >
      <div>
        <div className="card-top">
          <h3 className="card-title">{project.title}</h3>
          <span className={badgeClassName}>{project.badge}</span>
        </div>
        <div className="card-role">{project.role}</div>
        <p className="card-desc">{project.description}</p>
        {project.links && project.links.length > 0 && (
          <div className="project-links-row">
            {project.links.map((link) => (
              <a
                key={link.href}
                className="project-link-btn"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon id={link.iconId || 'ico-link'} size="sm" /> {link.label}
              </a>
            ))}
          </div>
        )}
        {project.note && <p className="project-note">{project.note}</p>}
      </div>
      <div className="stack-pills">
        {project.stack.map((tech) => (
          <span key={tech} className="pill">
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}
