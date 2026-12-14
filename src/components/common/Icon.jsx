/**
 * Renders an SVG icon referencing a symbol from SvgSprite.
 */
export function Icon({ id, size = 'md' }) {
  const className = size === 'sm' ? 'icon-sm' : 'icon';
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}
