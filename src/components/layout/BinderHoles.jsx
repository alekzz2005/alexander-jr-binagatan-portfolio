const HOLE_COUNT = 6;

/**
 * Decorative binder holes along the left margin of the portfolio sheet.
 */
export function BinderHoles() {
  return (
    <div className="binder-holes" aria-hidden="true">
      {Array.from({ length: HOLE_COUNT }, (_, idx) => (
        <div key={idx} className="binder-hole" />
      ))}
    </div>
  );
}
