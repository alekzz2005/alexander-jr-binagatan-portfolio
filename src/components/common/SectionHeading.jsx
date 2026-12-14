/**
 * Reusable numbered section heading for notebook sheet sections.
 */
export function SectionHeading({ number, title, badgeStyle }) {
  return (
    <h2 className="section-heading">
      <span className="sec-num" style={badgeStyle}>
        {number}
      </span>{' '}
      {title}
    </h2>
  );
}
