/**
 * Reusable project card supporting featured styling and category metadata.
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
